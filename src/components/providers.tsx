"use client";

import * as React from "react";
import { ThemeProvider } from "next-themes";

export default function Providers({ children }: { children: React.ReactNode }) {
  // Keep attribute="class" so themes are applied via the html class on the client.
  // defaultTheme set to 'system' to respect user OS preference by default.
  // disable enableColorScheme to avoid updating the html style (color-scheme) on the client,
  // which can cause a hydration mismatch with the server-rendered markup.
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem={true}
      enableColorScheme={false}
    >
      {children}
    </ThemeProvider>
  );
}
