import React from "react";

export class RowErrorBoundary extends React.Component<{ children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(err: unknown) {
    if (__DEV__) {
      console.warn("[SDUI] row crashed, contained:", err);
    }
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}
