import { HomePayloadInput, RawBlock } from "../contracts";
import { products } from "./products";

const collection = (id: string, title: string, start: number): RawBlock => ({
  type: "DYNAMIC_COLLECTION",
  id,
  data: {
    title,
    products: Array.from({ length: 7 }, (_, index) => products[(start + index) % products.length]),
  },
});

const grid = (id: string, title: string, start: number): RawBlock => ({
  type: "PRODUCT_GRID_2X2",
  id,
  data: {
    title,
    products: Array.from({ length: 4 }, (_, index) => products[(start + index) % products.length]),
  },
});

export const basePayload: HomePayloadInput = {
  campaignId: "base",
  theme: {
    primary: "#FF7A1A",
    background: "#FFF7EA",
    text: "#1F2933",
  },
  blocks: [
    {
      type: "BANNER_HERO",
      id: "base-hero",
      data: {
        imageUrl: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1200&q=80",
        title: "Baby essentials in minutes",
        subtitle: "Diapers, wipes, toys, snacks, and care basics.",
        action: { type: "NAVIGATE", payload: { screen: "Essentials" } },
      },
    },
    grid("base-grid-1", "Daily care picks", 0),
    collection("base-collection-1", "Tiny toy shelf", 2),
    { type: "NEW_COMPONENT_V2", id: "exp-unknown-block", data: { headline: "Future slot" } },
    grid("base-grid-2", "Feeding helpers", 4),
    {
      type: "DYNAMIC_COLLECTION",
      id: "bad-dynamic-fixture",
      data: { title: "Malformed fixture", products: "this should be an array" },
    },
    collection("base-collection-2", "Bath and bedtime", 6),
    collection("base-collection-3", "Parent favorites", 8),
    grid("base-grid-3", "Quick add under Rs 300", 10),
    collection("base-collection-4", "Weekend play cart", 12),
    collection("base-collection-5", "School-ready extras", 14),
    grid("base-grid-4", "Soft goods", 8),
    collection("base-collection-6", "Summer-ready minis", 16),
    collection("base-collection-7", "Carnival treats", 18),
    grid("base-grid-5", "Nursery shelf", 1),
    collection("base-collection-8", "Diaper run", 0),
    collection("base-collection-9", "Snack-time setup", 5),
    grid("base-grid-6", "Learning corner", 13),
    collection("base-collection-10", "Travel day kit", 11),
    collection("base-collection-11", "New arrivals", 3),
    grid("base-grid-7", "Top-rated care", 7),
    collection("base-collection-12", "Outdoor play", 15),
    collection("base-collection-13", "Giftable picks", 17),
    grid("base-grid-8", "Morning routine", 9),
    collection("base-collection-14", "Under Rs 500", 4),
    collection("base-collection-15", "Soft textures", 8),
    grid("base-grid-9", "Last-minute basket", 0),
    collection("base-collection-16", "Bath splash picks", 6),
    collection("base-collection-17", "Bedtime wind-down", 2),
    grid("base-grid-10", "Playroom basics", 12),
    collection("base-collection-18", "Care refills", 1),
    collection("base-collection-19", "Tiny traveler", 14),
    grid("base-grid-11", "Party shelf", 18),
  ],
};
