/* eslint-disable react-hooks/static-components -- SDUI factory pattern: the
   component is resolved from a module-level registry hash-map at runtime,
   not created during render. The lint rule cannot see through that
   indirection. Suppressed file-wide with the reason documented here. */
import React from "react";

import { RawBlock } from "../contracts";
import { resolveComponent } from "../registry/componentRegistry";
import { RowErrorBoundary } from "./RowErrorBoundary";

function Inner({ block }: { block: RawBlock }) {
  const Component = resolveComponent(block.type);

  if (!Component) {
    if (__DEV__) {
      console.warn(`[SDUI] Unknown block dropped: ${block.type}`);
    }
    return null;
  }

  return (
    <RowErrorBoundary>
      <Component id={block.id} data={block.data} />
    </RowErrorBoundary>
  );
}

export const BlockRenderer = React.memo(Inner);
