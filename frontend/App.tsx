import React, { useMemo, useState } from "react";
import { SafeAreaView, StyleSheet, Text, View } from "react-native";

import { CampaignOverlay } from "./src/components/overlay/CampaignOverlay";
import { CampaignSwitcher } from "./src/dev/CampaignSwitcher";
import { campaignList, getPayload } from "./src/data";
import { HomeRenderer } from "./src/renderer/HomeRenderer";
import { useCartStore } from "./src/store/cartStore";
import { ThemeProvider, useTheme } from "./src/theme/ThemeContext";
import { useResponsive } from "./src/theme/useResponsive";

// Header counter sits in its own component so it can subscribe to the cart store's
// `totalCount` slice in isolation. Adding a product to the cart re-renders only this
// view and the tapped ProductCard — the other 30+ feed blocks stay still.
function CartCounter() {
  const theme = useTheme();
  const total = useCartStore((s) => s.totalCount);

  return (
    <View
      accessibilityLabel={`Cart, ${total} ${total === 1 ? "item" : "items"}`}
      accessibilityLiveRegion="polite"
      accessibilityRole="text"
      style={[styles.cartPill, { backgroundColor: theme.primary }]}
    >
      <Text style={styles.cartText}>Cart · {total}</Text>
    </View>
  );
}

function Header({ horizontalPadding }: { horizontalPadding: number }) {
  const theme = useTheme();
  return (
    <View style={[styles.header, { paddingHorizontal: horizontalPadding }]}>
      <View style={{ flex: 1 }}>
        <Text style={[styles.brand, { color: theme.text }]}>Kiddo</Text>
        <Text style={[styles.subhead, { color: theme.primary }]}>Delivery in 10 min · Home</Text>
      </View>
      <CartCounter />
    </View>
  );
}

export default function App() {
  const [campaignId, setCampaignId] = useState("base");
  // Memo so app-level re-renders don't replay zod validation on every tick.
  const payload = useMemo(() => getPayload(campaignId), [campaignId]);
  const responsive = useResponsive();

  return (
    <ThemeProvider theme={payload.theme}>
      <SafeAreaView style={[styles.safeArea, { backgroundColor: payload.theme.background }]}>
        {/* Centered max-width shell so the app keeps a mobile silhouette on tablet/web
            instead of stretching the feed across a 1920px monitor. */}
        <View style={[styles.shell, { width: responsive.contentWidth }]}>
          <Header horizontalPadding={responsive.horizontalPadding} />
          <HomeRenderer blocks={payload.blocks} />
          <CampaignSwitcher
            campaigns={campaignList}
            current={campaignId}
            onChange={setCampaignId}
          />
        </View>
        {/* Overlay sits outside the centered shell — full-screen by spec, pointerEvents
            none so taps pass through to the shell underneath. */}
        <CampaignOverlay overlay={payload.overlay} />
      </SafeAreaView>
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    alignItems: "center",
  },
  shell: {
    flex: 1,
  },
  header: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingTop: 6,
    paddingBottom: 10,
  },
  brand: {
    fontSize: 30,
    fontWeight: "900",
    letterSpacing: -0.5,
  },
  subhead: {
    fontSize: 12,
    fontWeight: "800",
    marginTop: -2,
    letterSpacing: 0.2,
  },
  cartPill: {
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 8,
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 2,
  },
  cartText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "900",
    letterSpacing: 0.3,
  },
});
