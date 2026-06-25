import React, { useEffect, useRef } from "react";
import { DimensionValue, Image, Pressable, StyleSheet, Text, View } from "react-native";

import { Product } from "../../contracts";
import { handleAction } from "../../dispatcher/handleAction";
import { useCartStore } from "../../store/cartStore";
import { useTheme } from "../../theme/ThemeContext";

function Inner({ product, width = 160 }: { product: Product; width?: DimensionValue }) {
  const theme = useTheme();
  // Selector-scoped slice: this component only re-renders when *this* product's
  // qty changes. Every other card subscribes to a different key and stays still.
  const qty = useCartStore((s) => s.items[product.id]?.qty ?? 0);
  // Setter references in Zustand are stable, so picking them up via a selector
  // doesn't subscribe us to anything that re-renders.
  const decrementItem = useCartStore((s) => s.decrementItem);
  const commits = useRef(0);

  // Counts commits (post-render) instead of mutating a ref mid-render. The
  // demo signal is unchanged — only the tapped card and the header counter
  // should log a new commit. Counting in useEffect is also concurrent-safe.
  useEffect(() => {
    commits.current += 1;
    if (__DEV__) {
      console.log(`commit ${product.id}: ${commits.current}`);
    }
  });

  const inCart = qty > 0;

  return (
    <View style={[styles.outer, { width }]}>
      <View style={styles.card}>
        <View style={styles.imageFrame}>
          <Image
            accessibilityIgnoresInvertColors
            resizeMode="cover"
            source={{ uri: product.imageUrl }}
            style={styles.image}
          />
          {inCart ? (
            <View style={[styles.qtyBadge, { backgroundColor: theme.primary }]}>
              <Text style={styles.qtyText}>{qty}</Text>
            </View>
          ) : null}
        </View>
        <View style={styles.body}>
          <Text accessibilityRole="header" numberOfLines={2} style={[styles.name, { color: theme.text }]}>
            {product.name}
          </Text>
          <Text style={[styles.price, { color: theme.text }]}>
            <Text style={{ color: theme.primary }}>₹</Text>
            {product.price}
          </Text>
          {inCart ? (
            <View style={[styles.stepper, { borderColor: theme.primary, backgroundColor: theme.primary }]}>
              <Pressable
                accessibilityHint={`Removes one ${product.name} from your cart`}
                accessibilityLabel={`Decrease quantity of ${product.name}`}
                accessibilityRole="button"
                hitSlop={8}
                onPress={() => decrementItem(product.id)}
                style={({ pressed }) => [styles.stepBtn, { opacity: pressed ? 0.6 : 1 }]}
              >
                <Text style={styles.stepBtnText}>−</Text>
              </Pressable>
              <Text accessibilityLiveRegion="polite" style={styles.stepperQty}>
                {qty}
              </Text>
              <Pressable
                accessibilityHint={`Adds another ${product.name} to your cart`}
                accessibilityLabel={`Increase quantity of ${product.name}`}
                accessibilityRole="button"
                hitSlop={8}
                onPress={() => handleAction(product.action)}
                style={({ pressed }) => [styles.stepBtn, { opacity: pressed ? 0.6 : 1 }]}
              >
                <Text style={styles.stepBtnText}>+</Text>
              </Pressable>
            </View>
          ) : (
            <Pressable
              accessibilityHint={`Adds ${product.name} for ₹${product.price} to your cart`}
              accessibilityLabel={`Add ${product.name} to cart`}
              accessibilityRole="button"
              onPress={() => handleAction(product.action)}
              style={({ pressed }) => [
                styles.addButton,
                { borderColor: theme.primary, opacity: pressed ? 0.78 : 1 },
              ]}
            >
              <Text style={[styles.addButtonText, { color: theme.primary }]}>Add</Text>
            </Pressable>
          )}
        </View>
      </View>
    </View>
  );
}

export const ProductCard = React.memo(Inner);

const styles = StyleSheet.create({
  outer: {
    padding: 6,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    overflow: "hidden",
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },
  imageFrame: {
    aspectRatio: 1,
    backgroundColor: "#F3F4F6",
  },
  image: {
    height: "100%",
    width: "100%",
  },
  qtyBadge: {
    alignItems: "center",
    borderRadius: 11,
    minWidth: 22,
    paddingHorizontal: 7,
    paddingVertical: 3,
    position: "absolute",
    right: 8,
    top: 8,
  },
  qtyText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "900",
  },
  body: {
    padding: 10,
  },
  name: {
    fontSize: 13,
    fontWeight: "700",
    minHeight: 32,
  },
  price: {
    fontSize: 16,
    fontWeight: "900",
    marginTop: 4,
  },
  addButton: {
    alignItems: "center",
    borderRadius: 10,
    borderWidth: 1.5,
    marginTop: 8,
    paddingVertical: 7,
  },
  addButtonText: {
    fontSize: 12,
    fontWeight: "900",
    letterSpacing: 0.4,
  },
  stepper: {
    alignItems: "center",
    borderRadius: 10,
    borderWidth: 1.5,
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
    paddingHorizontal: 2,
  },
  stepBtn: {
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  stepBtnText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "900",
    lineHeight: 22,
  },
  stepperQty: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "900",
  },
});
