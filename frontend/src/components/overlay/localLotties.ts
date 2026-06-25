// Local Lottie registry. Production SDUI payloads send string IDs that the
// client resolves to bundled assets — this keeps the app independent of any
// third-party CDN going down (lottie.host has been returning 403s in the
// wild). The schema stays untouched: `animation_url` is still just a string;
// if it doesn't start with "http", we look it up here.
import paperPlanes from "../../../assets/lottie/paper-planes.json";
import confetti from "../../../assets/lottie/confetti.json";
import waterSplash from "../../../assets/lottie/water-splash.json";

export const localLotties: Record<string, unknown> = {
  "paper-planes": paperPlanes,
  confetti: confetti,
  "water-splash": waterSplash,
};

export function resolveLottieSource(key: string): unknown | null {
  return localLotties[key] ?? null;
}
