/* eslint-disable import/first */
// The block components import react-native + expo-image + lottie + flash-list.
// We don't render anything here, so stub them out — the test targets the
// resolver's lookup behaviour, not the components themselves. Jest hoists
// jest.mock() calls to the top of the file, so the import order is fine even
// though it visually reads "import below the mocks".
jest.mock("../src/components/blocks/BannerHero", () => ({ BannerHero: () => null }));
jest.mock("../src/components/blocks/ProductGrid2x2", () => ({ ProductGrid2x2: () => null }));
jest.mock("../src/components/blocks/DynamicCollection", () => ({ DynamicCollection: () => null }));

import { resolveComponent } from "../src/registry/componentRegistry";

describe("componentRegistry — resilience invariant", () => {
  test("every registered block type resolves to a component", () => {
    expect(resolveComponent("BANNER_HERO")).not.toBeNull();
    expect(resolveComponent("PRODUCT_GRID_2X2")).not.toBeNull();
    expect(resolveComponent("DYNAMIC_COLLECTION")).not.toBeNull();
  });

  test("an unknown block type resolves to null — never throws", () => {
    // This is the brief's headline resilience requirement, captured as a unit test.
    // Add a new block type to the backend without a client release, and this is
    // the line that decides whether the view tree stays stable.
    expect(resolveComponent("NEW_COMPONENT_V2")).toBeNull();
    expect(resolveComponent("STORIES_RAIL_V3")).toBeNull();
    expect(resolveComponent("")).toBeNull();
  });

  test("registry lookup is case-sensitive — does not silently match similar strings", () => {
    expect(resolveComponent("banner_hero")).toBeNull();
    expect(resolveComponent("Banner_Hero")).toBeNull();
  });
});
