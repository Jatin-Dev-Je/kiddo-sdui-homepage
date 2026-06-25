import { HomePayloadSchema, OverlaySchema } from "../src/contracts/payload";
import { getPayload } from "../src/data";

describe("HomePayloadSchema", () => {
  test("validates the base payload exactly as shipped", () => {
    const payload = getPayload("base");
    expect(payload.campaignId).toBe("base");
    expect(payload.blocks.length).toBeGreaterThanOrEqual(30);
  });

  test("falls back to the safe base payload for an unknown campaign id", () => {
    const payload = getPayload("does_not_exist_2099");
    // The data layer falls through to the base payload when the lookup misses.
    expect(payload.campaignId).toBe("base");
  });

  test("rejects a payload missing the theme block — boundary catches it", () => {
    const result = HomePayloadSchema.safeParse({
      campaignId: "x",
      blocks: [],
    });
    expect(result.success).toBe(false);
  });
});

describe("OverlaySchema — wire-format drift normalization", () => {
  test("accepts snake_case animation_url (the brief's example shape)", () => {
    const result = OverlaySchema.safeParse({
      type: "FULL_SCREEN_OVERLAY",
      animation_url: "https://example.com/x.json",
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.animationUrl).toBe("https://example.com/x.json");
      expect(result.data.media).toBe("lottie"); // default
    }
  });

  test("accepts camelCase animationUrl and normalizes to the same shape", () => {
    const result = OverlaySchema.safeParse({
      type: "FULL_SCREEN_OVERLAY",
      animationUrl: "https://example.com/x.json",
      media: "webp",
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.animationUrl).toBe("https://example.com/x.json");
      expect(result.data.media).toBe("webp");
    }
  });
});
