import React from "react";

import { BannerHero } from "../components/blocks/BannerHero";
import { DynamicCollection } from "../components/blocks/DynamicCollection";
import { ProductGrid2x2 } from "../components/blocks/ProductGrid2x2";

export interface BlockComponentProps {
  id: string;
  data: unknown;
}

type BlockComponent = React.ComponentType<BlockComponentProps>;

const registry: Record<string, BlockComponent> = {
  BANNER_HERO: BannerHero,
  PRODUCT_GRID_2X2: ProductGrid2x2,
  DYNAMIC_COLLECTION: DynamicCollection,
};

export const resolveComponent = (type: string): BlockComponent | null => registry[type] ?? null;
