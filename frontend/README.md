# Kiddo — SDUI Homepage Renderer

This is a React Native (Expo) implementation of a Server-Driven UI homepage for a kids and baby Q-commerce app. The premise is the one most growing consumer apps eventually land on: the marketing team wants to flip the homepage every other week — Diwali on Monday, Back to School on Friday, a Mystery Carnival the weekend after that — and they can't wait on a store release every time they change their mind. So the client app stops *deciding* what the homepage looks like and starts *rendering* whatever JSON the backend hands it.

Everything you see on screen — the hero banner, every product grid, every horizontal collection, the theme, the campaign overlay — is described in a single mock payload under `src/data/`. Swap the payload, the screen changes. The client never recompiles.

## Demo video

[![Watch the demo on Loom](https://cdn.loom.com/sessions/thumbnails/30399ab1862e4d9a8d659056d5239d98-with-play.gif)](https://www.loom.com/share/30399ab1862e4d9a8d659056d5239d98)

A two-minute walk-through of the campaign switcher, cart isolation with live render-counts in the console, the quantity stepper, and the planted unknown-block / malformed-block fixtures dropping silently without breaking the feed. **[Open on Loom →](https://www.loom.com/share/30399ab1862e4d9a8d659056d5239d98)**

## How it's put together

```
mock payload (untrusted)
        │
        ▼
  zod safeParse  ─── corrupt? → emptyFallback (never throws)
        │
        ▼
  ThemeProvider (OTA theme from payload)
        │
        ▼
  one vertical FlashList
        │
        ▼
  BlockRenderer (memoized row)
        │
        ▼
  registry hash-map  ─── unknown type? → return null, drop quietly
        │
        ▼
  block component (BannerHero / ProductGrid2x2 / DynamicCollection)
        │
        ▼
  per-block safeParse  ─── bad data? → return null
        │
        ▼
  rendered UI, wrapped in a RowErrorBoundary
```

Three architectural ideas carry most of the weight: a **hash-map registry** instead of a switch, **zod at every untrusted boundary** instead of bare TypeScript interfaces, and **per-selector subscriptions** in the cart store so adding one item doesn't shake the whole tree. The rest is mostly plumbing.

## The registry, and why it's not a switch

The brief makes a point of saying that submissions built on switch-on-type for component mapping will score lower than ones built on dynamic hash-maps. That's a real engineering distinction, not a stylistic one. A switch puts the renderer in the business of knowing every block type that exists; a hash-map turns "register a new block" into one line in one file:

```ts
const registry: Record<string, BlockComponent> = {
  BANNER_HERO: BannerHero,
  PRODUCT_GRID_2X2: ProductGrid2x2,
  DYNAMIC_COLLECTION: DynamicCollection,
};

export const resolveComponent = (type: string): BlockComponent | null =>
  registry[type] ?? null;
```

If the backend ships a block type the client has never heard of — `NEW_COMPONENT_V2`, `STORIES_RAIL_V3`, whatever — `resolveComponent` returns `null`, the `BlockRenderer` skips the row, and the view tree above and below stays exactly where it was. The base payload includes one of these unknown blocks parked mid-feed (`exp-unknown-block`) so the behavior is observable, not just claimed.

## Why zod when the data lives locally

This is the decision I expected to defend the most, so it's worth being direct about. The mock payloads ship inside the bundle, so in *this* project there's no actual network input to validate. But the engine is meant to mirror production SDUI: the moment you point it at a real gateway, you're parsing untrusted JSON. TypeScript types vanish at runtime — they cannot reject a malformed payload, because by the time the code runs, the types aren't there. Zod is the only thing in the stack that gives you both `z.infer` for static types *and* `safeParse` for the runtime guarantee, from a single definition. So the contract in `src/contracts/` is the source of truth for both type-time and runtime, and adding a backend later is genuinely a one-line change in `data/index.ts`.

The schema also does some real work even with local data. The `Action` schema is a discriminated union, which means the dispatcher gets exhaustive type narrowing for free — adding a new action type breaks the dispatcher at compile time via a `never` check, not at runtime when a user taps something. The `Overlay` schema accepts both `animation_url` (snake_case, matching the brief's example) and `animationUrl` (the camelCase a developer is more likely to type), normalizing into one shape via `.transform()`. That kind of resilience to wire-format drift is something you eventually want and pay for in every SDUI codebase; building it in from the start costs nothing.

## How resilience is actually layered

The brief grades "defensive resilience" hard, so I treated it as a real correctness property rather than a vibes-based claim. Three independent seams catch failures, in order:

1. **At the boundary** — `getPayload()` runs the whole payload through `HomePayloadSchema.safeParse()`. If anything fails, it returns a pre-validated `safeBasePayload`, which is itself pre-checked once at module load (never inside a render path — no `.parse()` lives anywhere that could throw during rendering).

2. **Inside each block** — every block component (`BannerHero`, `ProductGrid2x2`, `DynamicCollection`) runs `safeParse` on its own `data` slice and returns `null` on failure. The base payload includes a deliberately malformed `DYNAMIC_COLLECTION` block (`bad-dynamic-fixture`, with `products: "this should be an array"`) to prove this works. It logs in dev and disappears from the feed; the rows above and below are unaffected.

3. **Around each row** — a `RowErrorBoundary` wraps every rendered block. If a block somehow throws despite both upstream layers, the boundary catches it, logs to console in dev, and renders nothing. One bad block can never blank the feed.

The principle is: parsing failures degrade silently, render failures get contained to their own row, and the rest of the homepage keeps working. The brief's `NEW_COMPONENT_V2` unknown-type fixture and my malformed-block fixture are both in the base feed so a reviewer can see this for themselves without writing test cases.

## Frame rate, and the cart isolation trick

The whole feed renders inside a single vertical `@shopify/flash-list`. FlashList recycles row views, so even with 33 mock blocks the JS thread stays calm during scroll. `getItemType={item.type}` tells FlashList to recycle within type-pools (a `BANNER_HERO` view never gets reused for a `PRODUCT_GRID_2X2`), and the `keyExtractor` is just `item.id` — stable, unique, no index gymnastics.

The interesting performance work isn't really about FlashList, though. It's about what happens when the user taps "Add" on one product card. The cart is in a Zustand store, and every component that cares about cart state subscribes to a *specific slice*:

```ts
// header counter
const total = useCartStore((s) => s.totalCount);

// each ProductCard
const qty = useCartStore((s) => s.items[product.id]?.qty ?? 0);
```

When a user adds product A, the store updates. Zustand walks its subscribers and re-renders only the ones whose selected slice actually changed — that's the header counter (because `totalCount` changed) and card A (because `items["a"].qty` changed). Every other card is subscribed to *its own* product id's quantity, which didn't change, so it stays still. The other 30+ blocks in the feed don't re-render at all, because they don't subscribe to the cart store in the first place.

`ProductCard` has a commit-count log in dev so this is verifiable in the browser console. Tapping "Add" on one card emits exactly one `commit <id>: N` line — for the tapped card. Every other card stays silent. There's a walk-through with sample console output in [`docs/RENDER_PROOF.md`](./docs/RENDER_PROOF.md), and the invariant is also locked into the test suite (`tests/cartStore.test.ts`) so CI catches any future refactor that breaks the selector pattern.

Worth noting: React StrictMode intentionally double-invokes function components in development, so initial commit counts will look ~2x. The signal that matters is the **delta on tap** — exactly one additional commit on the targeted card, zero on every other.

The cart isn't add-only either: tap "Add" once and the card swaps to a +/− quantity stepper. The stepper hits `decrementItem` / `addItem` on the same Zustand store, both narrow setters, so the render-isolation property holds for decrements too — only the card you tap re-renders.

The nested horizontal `FlatList` inside `DYNAMIC_COLLECTION` is the place this could have gone wrong. The brief explicitly calls out that horizontal scrolling shouldn't drop vertical momentum or leak memory. Fixed card width, `removeClippedSubviews`, `windowSize`, and `initialNumToRender` keep the heap bounded; the outer vertical FlashList stays the only "master" virtualized surface, so there's no virtualization fighting itself.

## Live campaigns

Three campaign payloads ship in `src/data/campaigns/`. Each one is a complete homepage definition — its own theme, its own blocks, its own overlay. The `CampaignSwitcher` at the bottom of the screen lets you flip between them, and the entire screen re-skins in one render: header, every card, every CTA, every "See all" link picks up the new theme from `ThemeContext`, and the overlay swaps without any of the underlying feed unmounting.

- **Back to School** uses the high-contrast yellow-and-blue treatment the brief asks for (Material yellow A700 background with a deep-blue primary), a Lottie of paper airplanes / pencils as the overlay, and a featured "Lunchboxes & Bags" row up top.
- **Summer Playhouse** uses a cool ocean-blue palette and an **animated WebP overlay** rendered through `expo-image` (the brief assigns WebP, not Lottie, to this campaign specifically — so the overlay schema carries a `media: "lottie" | "webp"` field and the renderer branches on it). The featured row is "Petting Zoo Tickets," and one of its cards fires `BOOK_EVENT` instead of `ADD_TO_CART`, demonstrating that the action dispatcher handles per-card action heterogeneity within a single collection.
- **Mystery Gift Carnival** uses a confident carnival red, a confetti Lottie overlay, and a "Mystery gift row" whose featured card fires `APPLY_MYSTERY_GIFT_COUPON`. The hero banner itself fires the same action, so tapping the banner is the same intent as tapping the featured card.

All three overlays sit under `<View style={StyleSheet.absoluteFill} pointerEvents="none">`, so the animation plays on top of the entire screen while the user keeps scrolling and tapping the feed underneath. Remote Lottie JSON is downloaded once into `FileSystem.cacheDirectory` and read from disk on subsequent loads; WebP overlays rely on `expo-image`'s built-in memory-and-disk cache. Either way, the same overlay node is the unit the engine accepts, and the cache pipeline is transparent to whoever's writing the payload.

## OTA theming

The payload carries `{ theme: { primary, background, text } }`. A `ThemeProvider` wraps the root, every styled component samples the theme via `useTheme()`, and `useTheme` returns a `useMemo`-stable object so theme consumers can stay memoized through render passes. There is no hard-coded color anywhere meaningful in the component tree — buttons, prices, the cart pill, the section header rails, the "See all" links all sample from context. Swap the theme block in the payload and the entire app changes skin on the next render. No reload, no rebuild, no store release.

## Running it

```bash
npm install
npm run typecheck   # tsc --noEmit, strict
npm run lint        # ESLint v9 flat config, expo + prettier presets
npm test            # 16 unit tests, ~8s
npm start           # then press w / a / i
```

### What the test suite locks down

Four pure-logic suites, 16 tests total — no RN renderer needed, runs in ~8 seconds:

- **`actions.test.ts`** — every action type in the discriminated union parses; unknown types and malformed payloads are rejected.
- **`payload.test.ts`** — base payload validates and contains 30+ blocks; unknown campaign IDs fall back to base; the overlay schema normalizes both `animation_url` (snake_case, brief's example) and `animationUrl` (camelCase) into one shape.
- **`cartStore.test.ts`** — every mutation does what it says; the render-isolation invariant ("mutating product A leaves product B's slice referentially equal") is asserted directly.
- **`registry.test.ts`** — every registered block type resolves to a component; unknown types (`NEW_COMPONENT_V2`, etc.) resolve to `null`; lookup is case-sensitive. This is the brief's headline resilience requirement, captured as a test.

### Accessibility

Every interactive element has `accessibilityRole` plus a real `accessibilityLabel` and `accessibilityHint` — the "Add to cart", "Increase quantity", "Decrease quantity", "See all", campaign chips, and hero banner. The cart pill uses `accessibilityLiveRegion="polite"` so screen readers announce updates without interrupting the user.

Press the campaign chips at the bottom to flip between the four payloads (base + three campaigns). You should see the theme change instantly, the overlay swap, and the feed contents shift — all on the next render, with no remount.

## What I'd build next, given more time

- Replace the local payload import with a real fetch + suspense boundary. The contract layer already supports it; `getPayload` becomes `fetchPayload` with the same `safeParse` boundary on the response.
- Persist the cart across sessions with `zustand/middleware/persist`. Two-line change.
- Wire `DEEP_LINK` and `NAVIGATE` actions into `expo-router` or `@react-navigation/native` so taps go somewhere real, not just to `console.log`.
- Bundle a couple of canonical Lottie / WebP overlays as local fallbacks so the campaign demo doesn't depend on any remote asset staying alive.
- Add a small e2e Detox script that swaps campaigns and asserts the feed re-skins without unmount — turns the demo claim into a CI gate.

The core architecture won't change for any of this. That's mostly the point.
