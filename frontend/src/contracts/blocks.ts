import { z } from "zod";

import { ActionSchema } from "./actions";

export const ProductSchema = z.object({
  id: z.string(),
  name: z.string(),
  price: z.number(),
  imageUrl: z.string(),
  action: ActionSchema,
});
export type Product = z.infer<typeof ProductSchema>;

export const BannerHeroSchema = z.object({
  type: z.literal("BANNER_HERO"),
  id: z.string(),
  data: z.object({
    imageUrl: z.string(),
    title: z.string(),
    subtitle: z.string().optional(),
    action: ActionSchema,
  }),
});

export const ProductGrid2x2Schema = z.object({
  type: z.literal("PRODUCT_GRID_2X2"),
  id: z.string(),
  data: z.object({
    title: z.string().optional(),
    products: z.array(ProductSchema),
  }),
});

export const DynamicCollectionSchema = z.object({
  type: z.literal("DYNAMIC_COLLECTION"),
  id: z.string(),
  data: z.object({
    title: z.string(),
    theme: z.string().optional(),
    products: z.array(ProductSchema),
  }),
});

export const RawBlockSchema = z.object({
  type: z.string(),
  id: z.string(),
  data: z.unknown(),
});
export type RawBlock = z.infer<typeof RawBlockSchema>;
