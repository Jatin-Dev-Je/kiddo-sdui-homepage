import React, { useCallback } from "react";
import { StyleSheet } from "react-native";
import { FlashList, ListRenderItemInfo } from "@shopify/flash-list";

import { RawBlock } from "../contracts";
import { BlockRenderer } from "./BlockRenderer";

export function HomeRenderer({ blocks }: { blocks: RawBlock[] }) {
  const renderItem = useCallback(
    ({ item }: ListRenderItemInfo<RawBlock>) => <BlockRenderer block={item} />,
    [],
  );
  const keyExtractor = useCallback((item: RawBlock) => item.id, []);
  const getItemType = useCallback((item: RawBlock) => item.type, []);

  return (
    <FlashList
      contentContainerStyle={styles.content}
      data={blocks}
      getItemType={getItemType}
      keyExtractor={keyExtractor}
      renderItem={renderItem}
      showsVerticalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: 108,
  },
});
