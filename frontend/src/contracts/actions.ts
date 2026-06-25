import { z } from "zod";

export const ActionSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("ADD_TO_CART"),
    payload: z.object({ id: z.string(), name: z.string(), price: z.number() }),
  }),
  z.object({
    type: z.literal("DEEP_LINK"),
    payload: z.object({ url: z.string() }),
  }),
  z.object({
    type: z.literal("NAVIGATE"),
    payload: z.object({ screen: z.string() }),
  }),
  z.object({
    type: z.literal("APPLY_MYSTERY_GIFT_COUPON"),
    payload: z.object({ couponId: z.string() }),
  }),
  z.object({
    type: z.literal("BOOK_EVENT"),
    payload: z.object({ eventId: z.string() }),
  }),
]);

export type Action = z.infer<typeof ActionSchema>;
export type ActionType = Action["type"];
