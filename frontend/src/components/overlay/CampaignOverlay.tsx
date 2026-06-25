import React, { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import * as FileSystem from "expo-file-system/legacy";
import { Image as ExpoImage } from "expo-image";
import LottieView from "lottie-react-native";

import { OverlayConfig } from "../../contracts";

function cacheKey(url: string, ext: string) {
  const directory = FileSystem.cacheDirectory ?? "";
  return `${directory}sdui-overlay-${encodeURIComponent(url).replace(/%/g, "")}.${ext}`;
}

export function CampaignOverlay({ overlay }: { overlay?: OverlayConfig }) {
  const [sourceUri, setSourceUri] = useState<string | null>(overlay?.animationUrl ?? null);

  useEffect(() => {
    let cancelled = false;

    async function warmCache(url: string, ext: string) {
      setSourceUri(url);
      if (!FileSystem.cacheDirectory) {
        return;
      }
      try {
        const localUri = cacheKey(url, ext);
        const info = await FileSystem.getInfoAsync(localUri);
        if (!info.exists) {
          await FileSystem.downloadAsync(url, localUri);
        }
        if (!cancelled) {
          setSourceUri(localUri);
        }
      } catch (err) {
        if (__DEV__) {
          console.warn("[SDUI] overlay cache failed, falling back to remote URI", err);
        }
        if (!cancelled) {
          setSourceUri(url);
        }
      }
    }

    if (overlay?.animationUrl) {
      void warmCache(overlay.animationUrl, overlay.media === "webp" ? "webp" : "json");
    } else {
      // Clearing the cached URI on overlay removal is the *intended* state
      // change — the new render needs to NOT show stale animation. The
      // `set-state-in-effect` rule flags this as a possible cascade trigger,
      // but here the cascade is exactly what we want.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSourceUri(null);
    }

    return () => {
      cancelled = true;
    };
  }, [overlay?.animationUrl, overlay?.media]);

  if (!overlay || !sourceUri) {
    return null;
  }

  // Both branches sit under absoluteFill with pointerEvents="none" so the user can keep
  // scrolling and tapping the feed underneath while the overlay plays.
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {overlay.media === "webp" ? (
        <ExpoImage
          cachePolicy="memory-disk"
          contentFit="cover"
          source={{ uri: sourceUri }}
          style={StyleSheet.absoluteFill}
        />
      ) : (
        <LottieView autoPlay loop source={{ uri: sourceUri }} style={styles.overlay} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFill,
  },
});
