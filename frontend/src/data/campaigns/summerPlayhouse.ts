import { HomePayloadInput } from "../../contracts";
import { products } from "../products";

export const summerPlayhousePayload: HomePayloadInput = {
  campaignId: "summer_playhouse",
  theme: {
    primary: "#0086C9",
    background: "#E7F8FF",
    text: "#133747",
  },
  // Brief assigns WebP (not Lottie) to Summer Playhouse — "animated Water Splash WebP overlay".
  // The asset URL is a stable hosted webp placeholder; drop in your own animated water-splash
  // file and the engine renders it through the same expo-image cache path.
  overlay: {
    type: "FULL_SCREEN_OVERLAY",
    media: "webp",
    animation_url: "https://www.gstatic.com/webp/gallery/2.webp",
  },
  blocks: [
    {
      type: "BANNER_HERO",
      id: "summer-hero",
      data: {
        imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
        title: "Summer playhouse",
        subtitle: "Splash, shade, and one-tap weekend activities.",
        action: { type: "NAVIGATE", payload: { screen: "SummerPlayhouse" } },
      },
    },
    {
      type: "DYNAMIC_COLLECTION",
      id: "summer-zoo",
      data: { title: "Petting Zoo Tickets", products: products.slice(16, 20) },
    },
    {
      type: "PRODUCT_GRID_2X2",
      id: "summer-grid",
      data: { title: "Heat-day kit", products: [products[17], products[18], products[14], products[7]] },
    },
    {
      type: "DYNAMIC_COLLECTION",
      id: "summer-play",
      data: { title: "Outdoor play cart", products: products.slice(2, 10) },
    },
  ],
};
