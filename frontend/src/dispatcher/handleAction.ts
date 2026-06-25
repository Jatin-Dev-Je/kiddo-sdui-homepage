import { Action } from "../contracts";
import { useCartStore } from "../store/cartStore";

export function handleAction(action: Action): void {
  switch (action.type) {
    case "ADD_TO_CART":
      useCartStore.getState().addItem(action.payload);
      break;
    case "DEEP_LINK":
      console.log("[DEEP_LINK]", action.payload.url);
      break;
    case "NAVIGATE":
      console.log("[NAVIGATE]", action.payload.screen);
      break;
    case "APPLY_MYSTERY_GIFT_COUPON":
      console.log("[COUPON]", action.payload.couponId);
      break;
    case "BOOK_EVENT":
      console.log("[BOOK_EVENT]", action.payload.eventId);
      break;
    default: {
      const exhaustive: never = action;
      console.warn("[SDUI] unhandled action", exhaustive);
    }
  }
}
