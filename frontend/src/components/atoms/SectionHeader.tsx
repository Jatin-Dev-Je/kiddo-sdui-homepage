import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { useTheme } from "../../theme/ThemeContext";
import { useResponsive } from "../../theme/useResponsive";

// Shared header for product grids and horizontal collections. Keeps the visual
// rhythm consistent across block types so the feed reads as one feed.
export function SectionHeader({ title, onSeeAll }: { title?: string; onSeeAll?: () => void }) {
  const theme = useTheme();
  const { horizontalPadding } = useResponsive();
  if (!title) {
    return null;
  }

  return (
    <View style={[styles.row, { paddingHorizontal: horizontalPadding }]}>
      <View style={styles.titleWrap}>
        <View style={[styles.rail, { backgroundColor: theme.primary }]} />
        <Text numberOfLines={1} style={[styles.title, { color: theme.text }]}>
          {title}
        </Text>
      </View>
      {onSeeAll ? (
        <Pressable
          accessibilityHint={`Opens the full ${title} list`}
          accessibilityLabel={`See all ${title}`}
          accessibilityRole="button"
          onPress={onSeeAll}
          style={({ pressed }) => [styles.seeAll, { opacity: pressed ? 0.6 : 1 }]}
        >
          <Text style={[styles.seeAllText, { color: theme.primary }]}>See all ›</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingTop: 14,
    paddingBottom: 8,
  },
  titleWrap: {
    alignItems: "center",
    flexDirection: "row",
    flex: 1,
  },
  rail: {
    borderRadius: 2,
    height: 18,
    marginRight: 10,
    width: 4,
  },
  title: {
    flex: 1,
    fontSize: 17,
    fontWeight: "900",
    letterSpacing: -0.2,
  },
  seeAll: {
    paddingHorizontal: 4,
    paddingVertical: 4,
  },
  seeAllText: {
    fontSize: 13,
    fontWeight: "900",
  },
});
