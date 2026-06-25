import React from "react";
import { ImageBackground, Pressable, StyleSheet, Text, View } from "react-native";

import { BannerHeroSchema } from "../../contracts";
import { handleAction } from "../../dispatcher/handleAction";
import { BlockComponentProps } from "../../registry/componentRegistry";
import { useTheme } from "../../theme/ThemeContext";
import { useResponsive } from "../../theme/useResponsive";

function Inner({ data }: BlockComponentProps) {
  const theme = useTheme();
  const { heroHeight } = useResponsive();
  const result = BannerHeroSchema.shape.data.safeParse(data);

  if (!result.success) {
    if (__DEV__) {
      console.warn("[SDUI] BANNER_HERO bad data, dropped", result.error.issues);
    }
    return null;
  }

  const parsed = result.data;

  // Brief calls for "fluid, full-width" — no side padding, no rounded corners,
  // image bleeds edge to edge. The scrim provides legibility regardless of asset.
  return (
    <Pressable
      accessibilityHint={parsed.subtitle ?? "Opens the featured collection"}
      accessibilityLabel={parsed.title}
      accessibilityRole="button"
      onPress={() => handleAction(parsed.action)}
    >
      <ImageBackground resizeMode="cover" source={{ uri: parsed.imageUrl }} style={[styles.hero, { height: heroHeight }]}>
        <View style={styles.scrim}>
          <View style={styles.deliveryPill}>
            <Text style={styles.deliveryText}>Delivered in 10 min</Text>
          </View>
          <Text style={styles.title}>{parsed.title}</Text>
          {parsed.subtitle ? <Text style={styles.subtitle}>{parsed.subtitle}</Text> : null}
          <View style={[styles.cta, { backgroundColor: theme.primary }]}>
            <Text style={styles.ctaText}>Shop now</Text>
          </View>
        </View>
      </ImageBackground>
    </Pressable>
  );
}

export const BannerHero = React.memo(Inner);

const styles = StyleSheet.create({
  hero: {
    justifyContent: "flex-end",
    overflow: "hidden",
  },
  scrim: {
    backgroundColor: "rgba(0,0,0,0.35)",
    padding: 18,
    paddingBottom: 22,
  },
  deliveryPill: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(255,255,255,0.95)",
    borderRadius: 12,
    marginBottom: 10,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  deliveryText: {
    color: "#111827",
    fontSize: 11,
    fontWeight: "900",
    letterSpacing: 0.3,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 30,
    fontWeight: "900",
    letterSpacing: -0.5,
  },
  subtitle: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
    marginTop: 6,
    opacity: 0.95,
  },
  cta: {
    alignItems: "center",
    alignSelf: "flex-start",
    borderRadius: 12,
    marginTop: 14,
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  ctaText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "900",
    letterSpacing: 0.3,
  },
});
