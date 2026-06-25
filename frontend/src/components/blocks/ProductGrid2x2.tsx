import React from "react";
import { StyleSheet, View } from "react-native";

import { ProductGrid2x2Schema } from "../../contracts";
import { handleAction } from "../../dispatcher/handleAction";
import { BlockComponentProps } from "../../registry/componentRegistry";
import { useResponsive } from "../../theme/useResponsive";
import { SectionHeader } from "../atoms/SectionHeader";
import { ProductCard } from "../atoms/ProductCard";

function Inner({ data }: BlockComponentProps) {
  const { horizontalPadding } = useResponsive();
  const result = ProductGrid2x2Schema.shape.data.safeParse(data);

  if (!result.success) {
    if (__DEV__) {
      console.warn("[SDUI] PRODUCT_GRID_2X2 bad data, dropped", result.error.issues);
    }
    return null;
  }

  const products = result.data.products.slice(0, 4);
  const title = result.data.title;

  // Flexbox grid instead of a second nested list — keeps virtualization tidy
  // (only one nested list per block type) and avoids measurement quirks.
  return (
    <View style={styles.section}>
      <SectionHeader
        title={title}
        onSeeAll={
          title
            ? () => handleAction({ type: "DEEP_LINK", payload: { url: `kiddo://grid/${title}` } })
            : undefined
        }
      />
      {/* Card outer padding contributes 6px of horizontal space per side, so the grid
          container subtracts that so its outer edge lines up with section headers. */}
      <View style={[styles.grid, { paddingHorizontal: Math.max(horizontalPadding - 6, 0) }]}>
        {products.map((product) => (
          <View key={product.id} style={styles.cell}>
            <ProductCard product={product} width="100%" />
          </View>
        ))}
      </View>
    </View>
  );
}

export const ProductGrid2x2 = React.memo(Inner);

const styles = StyleSheet.create({
  section: {
    paddingBottom: 6,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  cell: {
    width: "50%",
  },
});
