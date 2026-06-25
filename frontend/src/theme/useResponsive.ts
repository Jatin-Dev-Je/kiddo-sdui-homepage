import { useMemo } from "react";
import { useWindowDimensions } from "react-native";

// Phone-first viewport breakpoints. The app is mobile-shaped on purpose — on
// tablet / web the screen caps to a phone-width column rather than stretching.
// `useWindowDimensions` only re-renders on actual viewport change, so this is
// safe to call from any component without churn.
const TABLET = 600;
const DESKTOP = 900;
const WIDE = 1280;

export type Breakpoint = "phone" | "tablet" | "desktop" | "wide";

export interface Responsive {
  width: number;
  breakpoint: Breakpoint;
  contentWidth: number;
  collectionCardWidth: number;
  heroHeight: number;
  horizontalPadding: number;
  isWide: boolean;
}

function pickBreakpoint(width: number): Breakpoint {
  if (width >= WIDE) return "wide";
  if (width >= DESKTOP) return "desktop";
  if (width >= TABLET) return "tablet";
  return "phone";
}

export function useResponsive(): Responsive {
  const { width } = useWindowDimensions();

  return useMemo(() => {
    const breakpoint = pickBreakpoint(width);
    // Capped column width so the app keeps its mobile rhythm on a 1920px monitor.
    const contentWidth =
      breakpoint === "phone"
        ? width
        : breakpoint === "tablet"
          ? Math.min(width, 540)
          : breakpoint === "desktop"
            ? 600
            : 640;
    const collectionCardWidth = breakpoint === "phone" ? 148 : breakpoint === "tablet" ? 160 : 172;
    const heroHeight = breakpoint === "phone" ? 240 : breakpoint === "tablet" ? 280 : 320;
    const horizontalPadding = breakpoint === "phone" ? 16 : 20;

    return {
      width,
      breakpoint,
      contentWidth,
      collectionCardWidth,
      heroHeight,
      horizontalPadding,
      isWide: breakpoint !== "phone",
    };
  }, [width]);
}
