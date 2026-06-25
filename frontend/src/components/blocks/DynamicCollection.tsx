import React, { useCallback } from "react";
import { FlatList, ListRenderItemInfo, StyleSheet, View } from "react-native";

import { DynamicCollectionSchema, Product } from "../../contracts";
import { handleAction } from "../../dispatcher/handleAction";
import { BlockComponentProps } from "../../registry/componentRegistry";
import { useResponsive } from "../../theme/useResponsive";
import { SectionHeader } from "../atoms/SectionHeader";
import { ProductCard } from "../atoms/ProductCard";

function Inner({ data }: BlockComponentProps) {
  const { collectionCardWidth, horizontalPadding } = useResponsive();
  // Hooks must run on every render in stable order, so `useCallback` is hoisted
  // above the early-return guard. The callback itself is cheap when the safeParse
  // fails — we just never use it.
  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<Product>) => <ProductCard product={item} width={collectionCardWidth} />,
    [collectionCardWidth],
  );

  const result = DynamicCollectionSchema.shape.data.safeParse(data);
  if (!result.success) {
    if (__DEV__) {
      console.warn("[SDUI] DYNAMIC_COLLECTION bad data, dropped", result.error.issues);
    }
    return null;
  }
  const parsed = result.data;

  // Brief: "horizontal FlatList completely nested deep inside the core master vertical feed".
  // Fixed card width + removeClippedSubviews + windowSize keep heap bounded and momentum
  // smooth — the outer vertical FlashList stays the only master virtualized surface.
  return (
    <View style={styles.section}>
      <SectionHeader
        title={parsed.title}
        onSeeAll={() => handleAction({ type: "DEEP_LINK", payload: { url: `kiddo://collection/${parsed.title}` } })}
      />
      <FlatList
        contentContainerStyle={{ paddingHorizontal: Math.max(horizontalPadding - 6, 0) }}
        data={parsed.products}
        horizontal
        initialNumToRender={5}
        keyExtractor={(product) => product.id}
        nestedScrollEnabled
        removeClippedSubviews
        renderItem={renderItem}
        showsHorizontalScrollIndicator={false}
        windowSize={5}
      />
    </View>
  );
}

export const DynamicCollection = React.memo(Inner);

const styles = StyleSheet.create({
  section: {
    paddingBottom: 6,
  },
});
