import React, { createContext, useContext, useMemo } from "react";

import { Theme } from "../contracts";
import { defaultTheme } from "./defaultTheme";

const ThemeContext = createContext<Theme>(defaultTheme);

export function ThemeProvider({ theme, children }: { theme: Theme; children: React.ReactNode }) {
  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const theme = useContext(ThemeContext);

  return useMemo(
    () => ({
      primary: theme.primary,
      background: theme.background,
      text: theme.text ?? defaultTheme.text ?? "#1F2933",
    }),
    [theme.background, theme.primary, theme.text],
  );
}
