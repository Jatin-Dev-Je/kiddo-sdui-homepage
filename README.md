# Kiddo

Server-Driven UI homepage for a kids & baby Q-commerce app. The mobile client renders whatever JSON the backend hands it — theme, blocks, campaign overlay — so the homepage can change without a store release.

## Demo

[![Watch the demo on Loom](https://cdn.loom.com/sessions/thumbnails/30399ab1862e4d9a8d659056d5239d98-with-play.gif)](https://www.loom.com/share/30399ab1862e4d9a8d659056d5239d98)

> [▶ Open in Loom](https://www.loom.com/share/30399ab1862e4d9a8d659056d5239d98) — campaign switching, cart isolation, render-count proof, graceful degradation.

## Layout

The app lives in [`./frontend`](./frontend) (Expo + React Native + TypeScript). See [`frontend/README.md`](./frontend/README.md) for the architecture writeup, the resilience model, and how to run it locally.

The `frontend/` folder is in its own subdirectory deliberately — a backend can be added as a sibling later without restructuring.

## Quick start

```bash
cd frontend
npm install
npm start          # press w for web, or scan QR with Expo Go for a real device
npm test           # 16 unit tests (~8s)
npm run typecheck  # strict, with noUncheckedIndexedAccess
npm run lint       # ESLint v9 flat config, 0 warnings
```
