import { HomePayloadInput } from "../../contracts";
import { products } from "../products";

export const backToSchoolPayload: HomePayloadInput = {
  campaignId: "back_to_school",
  // Brief: "intense, high-contrast bright yellow and primary blue". Material yellow A700
  // background + deep blue primary gives the high-contrast mega-sale energy the brief asks for.
  theme: {
    primary: "#1565C0",
    background: "#FFD600",
    text: "#0D1B3F",
  },
  overlay: {
    type: "FULL_SCREEN_OVERLAY",
    animation_url: "https://lottie.host/4ac7404d-c19a-4f70-b44c-e0f43e8f65f9/R3ti6rmc9T.json",
  },
  blocks: [
    {
      type: "BANNER_HERO",
      id: "school-hero",
      data: {
        imageUrl: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80",
        title: "Back-to-school sprint",
        subtitle: "Lunchboxes, bottles, bags, and labels before assembly.",
        action: { type: "DEEP_LINK", payload: { url: "kiddo://campaign/back-to-school" } },
      },
    },
    {
      type: "DYNAMIC_COLLECTION",
      id: "school-lunchboxes",
      data: { title: "Lunchboxes & Bags", products: products.slice(12, 16) },
    },
    {
      type: "PRODUCT_GRID_2X2",
      id: "school-grid",
      data: { title: "Classroom-ready kit", products: products.slice(12, 16) },
    },
    {
      type: "DYNAMIC_COLLECTION",
      id: "school-care-refills",
      data: { title: "After-school care refills", products: products.slice(0, 8) },
    },
  ],
};
