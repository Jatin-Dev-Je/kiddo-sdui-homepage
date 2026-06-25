import React, { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import * as FileSystem from "expo-file-system/legacy";
import { Image as ExpoImage } from "expo-image";
import LottieView, { AnimationObject } from "lottie-react-native";

import { OverlayConfig } from "../../contracts";
import { resolveLottieSource } from "./localLotties";

function cacheKey(url: string, ext: string) {
  const directory = FileSystem.cacheDirectory ?? "";
  return `${directory}sdui-overlay-${encodeURIComponent(url).replace(/%/g, "")}.${ext}`;
}

function isRemote(source: string): boolean {
  return source.startsWith("http://") || source.startsWith("https://");
}

export function CampaignOverlay({ overlay }: { overlay?: OverlayConfig }) {
  const [cachedRemoteUri, setCachedRemoteUri] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    // Reset cached URI on overlay change so we don't briefly show the
    // previous campaign's animation while the new one warms up.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCachedRemoteUri(null);

    // Only remote URLs go through the cache pipeline. Local Lottie keys resolve
    // synchronously below via require() — they're bundled, so no fetch needed.
    if (!overlay?.animationUrl || !isRemote(overlay.animationUrl)) {
      return;
    }

    async function warmCache(url: string, ext: string) {
      if (!FileSystem.cacheDirectory) {
        if (!cancelled) setCachedRemoteUri(url);
        return;
      }
      try {
        const localUri = cacheKey(url, ext);
        const info = await FileSystem.getInfoAsync(localUri);
        if (!info.exists) {
          await FileSystem.downloadAsync(url, localUri);
        }
        if (!cancelled) {
          setCachedRemoteUri(localUri);
        }
      } catch (err) {
        if (__DEV__) {
          console.warn("[SDUI] overlay cache failed, falling back to remote URI", err);
        }
        if (!cancelled) setCachedRemoteUri(url);
      }
    }

    void warmCache(overlay.animationUrl, overlay.media === "webp" ? "webp" : "json");

    return () => {
      cancelled = true;
    };
  }, [overlay?.animationUrl, overlay?.media]);

  if (!overlay) return null;

  const animationKey = overlay.animationUrl;
  const remote = isRemote(animationKey);

  // Local Lottie path — bundled asset, no network, no CORS. The SDUI payload
  // just sends a string id ("paper-planes") and the client maps it to the
  // bundled JSON via `localLotties`. Production-safe: independent of any
  // third-party CDN going down.
  if (!remote) {
    if (overlay.media === "webp") {
      // Local WebP path isn't wired in this build — local Lotties only for now.
      if (__DEV__) console.warn("[SDUI] local WebP overlays not implemented", animationKey);
      return null;
    }
    const localSource = resolveLottieSource(animationKey);
    if (!localSource) {
      if (__DEV__) console.warn(`[SDUI] unknown local Lottie key: ${animationKey}`);
      return null;
    }
    return (
      <View pointerEvents="none" style={StyleSheet.absoluteFill}>
        <LottieView autoPlay loop source={localSource as AnimationObject} style={styles.overlay} />
      </View>
    );
  }

  // Remote path — wait for cache warm-up to avoid one render with the raw URL
  // (saves a flicker). If cache fails, we fall back to the raw URL anyway.
  if (!cachedRemoteUri) return null;

  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {overlay.media === "webp" ? (
        <ExpoImage
          cachePolicy="memory-disk"
          contentFit="cover"
          source={{ uri: cachedRemoteUri }}
          style={StyleSheet.absoluteFill}
        />
      ) : (
        <LottieView autoPlay loop source={{ uri: cachedRemoteUri }} style={styles.overlay} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFill,
  },
});
