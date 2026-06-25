import { HomePayloadInput } from "../../contracts";
import { products } from "../products";

export const mysteryCarnivalPayload: HomePayloadInput = {
  campaignId: "mystery_carnival",
  theme: {
    primary: "#D72638",
    background: "#FFF0F1",
    text: "#3B1419",
  },
  // Local Lottie key — resolves to assets/lottie/confetti.json.
  overlay: {
    type: "FULL_SCREEN_OVERLAY",
    animation_url: "confetti",
  },
  blocks: [
    {
      type: "BANNER_HERO",
      id: "carnival-hero",
      data: {
        imageUrl: "https://images.unsplash.com/photo-1513889961551-628c1e5e2ee9?auto=format&fit=crop&w=1200&q=80",
        title: "Mystery carnival",
        subtitle: "Tap the gift row to apply today's hidden coupon.",
        action: { type: "APPLY_MYSTERY_GIFT_COUPON", payload: { couponId: "kiddo-mystery-2026" } },
      },
    },
    {
      type: "DYNAMIC_COLLECTION",
      id: "carnival-gifts",
      data: { title: "Mystery gift row", products: [products[19], ...products.slice(2, 8)] },
    },
    {
      type: "PRODUCT_GRID_2X2",
      id: "carnival-grid",
      data: { title: "Party basket", products: [products[19], products[6], products[7], products[15]] },
    },
    {
      type: "DYNAMIC_COLLECTION",
      id: "carnival-care",
      data: { title: "Restock before the party", products: products.slice(0, 8) },
    },
  ],
};
