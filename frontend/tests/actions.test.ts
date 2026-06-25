import { ActionSchema } from "../src/contracts/actions";

describe("ActionSchema", () => {
  test("parses every action type in the contract", () => {
    const actions = [
      { type: "ADD_TO_CART", payload: { id: "p1", name: "Item", price: 199 } },
      { type: "DEEP_LINK", payload: { url: "kiddo://x" } },
      { type: "NAVIGATE", payload: { screen: "Home" } },
      { type: "APPLY_MYSTERY_GIFT_COUPON", payload: { couponId: "c1" } },
      { type: "BOOK_EVENT", payload: { eventId: "e1" } },
    ];
    for (const action of actions) {
      const result = ActionSchema.safeParse(action);
      expect(result.success).toBe(true);
    }
  });

  test("rejects an unknown action type — discriminated union closed at runtime", () => {
    const result = ActionSchema.safeParse({ type: "BURN_THE_DATABASE", payload: {} });
    expect(result.success).toBe(false);
  });

  test("rejects an action with the right type but the wrong payload shape", () => {
    const result = ActionSchema.safeParse({
      type: "ADD_TO_CART",
      payload: { id: "p1" }, // missing name + price
    });
    expect(result.success).toBe(false);
  });
});
