"use client";

import { useLayoutEffect } from "react";
import { applyCurrency, currencyInitScript } from "./currency";
import { applyTheme, themeInitScript } from "./theme";

const applyPreferences = () => {
  applyTheme();
  applyCurrency();
};

export function PreferencesScript() {
  useLayoutEffect(applyPreferences, []);

  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{
        __html: `${themeInitScript};${currencyInitScript}`,
      }}
    />
  );
}
