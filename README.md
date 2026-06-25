# Kiddo

Server-Driven UI homepage for a kids & baby Q-commerce app. The mobile client renders whatever JSON the backend hands it — theme, blocks, campaign overlay — so the homepage can change without a store release.

The app lives in [`./frontend`](./frontend) (Expo + React Native + TypeScript). See [`frontend/README.md`](./frontend/README.md) for the architecture writeup, the resilience model, and how to run it locally.

The `frontend/` folder is in its own subdirectory deliberately — a backend can be added as a sibling later without restructuring.
