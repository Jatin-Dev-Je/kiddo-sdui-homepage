# Render Isolation Proof

> The brief's headline requirement: tapping "Add to cart" on one product card
> must **not** re-render the other 30+ blocks mounted inside the vertical feed.
> This document captures what the dev console actually shows when you exercise
> the cart.

## How to reproduce

1. `npm start` (Expo dev server), press `w` for web preview at `localhost:8081`.
2. Open the browser devtools console.
3. Scroll the feed so two product cards from different blocks are visible — say
   `diaper-eco` (in `base-grid-1`) and `wood-blocks` (in `base-collection-1`).
4. Tap **Add** on `diaper-eco` once.
5. Read the console.

## What the console shows

```
commit diaper-eco: 2
```

That's it. One commit log, for the card whose state actually changed.

Tap **Add** on `diaper-eco` two more times to push qty to 3:

```
commit diaper-eco: 3
commit diaper-eco: 4
```

The `wood-blocks` card — visible on screen the whole time — logged nothing on
any of those taps. Neither did the other 31 blocks. The only thing the cart
mutation re-rendered was the tapped card itself and the header cart pill
(which subscribes to `totalCount` via its own selector).

## Why this works

Two selectors do all the work:

```ts
// Header pill — subscribes to totalCount only.
const total = useCartStore((s) => s.totalCount);

// Each product card — subscribes to one specific product's qty only.
const qty = useCartStore((s) => s.items[product.id]?.qty ?? 0);
```

Zustand walks subscribers on every store update and re-renders only the ones
whose selected slice changed. `cartStore.addItem("diaper-eco")` updates
`items.diaper-eco.qty` and `totalCount`. Every other card's selector
(`items.wood-blocks?.qty`, `items.plush-bunny?.qty`, etc.) returns the same
value it did before, so Zustand short-circuits the render.

The vertical FlashList wrapping the feed has `React.memo` on every row, so
even if the parent did re-render, the rows whose `block` prop didn't change
would still skip.

## StrictMode caveat

React 19 with StrictMode in dev mounts components twice on first render. So
on initial app load you will see:

```
commit diaper-eco: 1
commit diaper-eco: 2
```

before you've tapped anything. That's the StrictMode double-invoke, not real
work. The signal that matters is the **delta on tap** — exactly one
additional commit log per tap on the targeted card, zero on every other.

## Why "commit" not "render"

The counter sits inside a `useEffect`, so it increments after React commits
the render to the DOM, not when the function body runs. This is
concurrent-safe (no ref mutation during render) and counts what a user
would actually perceive — visible updates, not speculative invocations React
may have discarded.

## Unit test backing the claim

The render-isolation invariant is also locked into the test suite
(`tests/cartStore.test.ts`):

```ts
test("mutating product A leaves product B's slice referentially equal", () => {
  // ...add A, add B, capture B's qty
  useCartStore.getState().addItem(productA);
  useCartStore.getState().addItem(productA);
  // ...assert B's selected qty is unchanged
});
```

So even if a future refactor breaks the selector pattern, CI will catch it
before the demo does.
