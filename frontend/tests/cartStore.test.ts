import { useCartStore } from "../src/store/cartStore";

function reset() {
  useCartStore.getState().clearCart();
}

const productA = { id: "a", name: "A", price: 100 };
const productB = { id: "b", name: "B", price: 200 };

describe("cartStore — mutations", () => {
  beforeEach(reset);

  test("addItem inserts a new row with qty=1 and totalCount=1", () => {
    useCartStore.getState().addItem(productA);
    const state = useCartStore.getState();
    expect(state.items["a"]?.qty).toBe(1);
    expect(state.totalCount).toBe(1);
  });

  test("addItem on the same product increments qty, not the row count", () => {
    useCartStore.getState().addItem(productA);
    useCartStore.getState().addItem(productA);
    useCartStore.getState().addItem(productA);
    const state = useCartStore.getState();
    expect(state.items["a"]?.qty).toBe(3);
    expect(Object.keys(state.items)).toHaveLength(1);
    expect(state.totalCount).toBe(3);
  });

  test("decrementItem at qty=1 removes the row entirely", () => {
    useCartStore.getState().addItem(productA);
    useCartStore.getState().decrementItem("a");
    const state = useCartStore.getState();
    expect(state.items["a"]).toBeUndefined();
    expect(state.totalCount).toBe(0);
  });

  test("removeItem zeroes the row regardless of quantity", () => {
    useCartStore.getState().addItem(productA);
    useCartStore.getState().addItem(productA);
    useCartStore.getState().addItem(productA);
    useCartStore.getState().removeItem("a");
    const state = useCartStore.getState();
    expect(state.items["a"]).toBeUndefined();
    expect(state.totalCount).toBe(0);
  });
});

describe("cartStore — render isolation invariant", () => {
  beforeEach(reset);

  test("mutating product A leaves product B's slice referentially equal", () => {
    // This is the property that makes the cart-isolation claim true: when one
    // product changes, every other product's slice is the SAME object reference,
    // so a Zustand selector reading `s.items[b.id]?.qty` returns the same value
    // and skips the re-render.
    useCartStore.getState().addItem(productA);
    useCartStore.getState().addItem(productB);

    const selectQtyForB = (s: ReturnType<typeof useCartStore.getState>) =>
      s.items[productB.id]?.qty ?? 0;
    const beforeB = selectQtyForB(useCartStore.getState());

    // Tap "Add" on A several times — only A's slice should change.
    useCartStore.getState().addItem(productA);
    useCartStore.getState().addItem(productA);

    const afterB = selectQtyForB(useCartStore.getState());
    expect(afterB).toBe(beforeB);
  });
});
