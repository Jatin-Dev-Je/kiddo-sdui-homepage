import { z } from "zod";

import { RawBlockSchema } from "./blocks";

export const ThemeSchema = z.object({
  primary: z.string(),
  background: z.string(),
  text: z.string().optional(),
});
export type Theme = z.infer<typeof ThemeSchema>;

// The brief shows `animation_url` in snake_case; engineers writing fixtures tend to type
// camelCase. Accept both shapes and normalize. `media` lets the same overlay node carry
// Lottie or animated WebP — Summer Playhouse uses webp per the brief's per-campaign asset
// assignment, the other two stay on Lottie.
export const OverlaySchema = z
  .union([
    z.object({
      type: z.literal("FULL_SCREEN_OVERLAY"),
      animation_url: z.string(),
      media: z.enum(["lottie", "webp"]).optional(),
    }),
    z.object({
      type: z.literal("FULL_SCREEN_OVERLAY"),
      animationUrl: z.string(),
      media: z.enum(["lottie", "webp"]).optional(),
    }),
  ])
  .transform((overlay) => ({
    type: overlay.type,
    animationUrl: "animationUrl" in overlay ? overlay.animationUrl : overlay.animation_url,
    media: overlay.media ?? "lottie",
  }));
export type OverlayConfig = z.infer<typeof OverlaySchema>;

export const HomePayloadSchema = z.object({
  campaignId: z.string(),
  theme: ThemeSchema,
  overlay: OverlaySchema.optional(),
  blocks: z.array(RawBlockSchema),
});
export type HomePayload = z.infer<typeof HomePayloadSchema>;
export type HomePayloadInput = z.input<typeof HomePayloadSchema>;
