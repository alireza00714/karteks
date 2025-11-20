"use client";

import dynamic from "next/dynamic";
import type { PropsWithChildren } from "react";
import { ThemeProviders } from "./ThemeProviders";

const NextTopLoader = dynamic(() => import("nextjs-toploader"), {
  ssr: false,
});

const SnackbarProvider = dynamic(
  () => import("notistack").then((mod) => ({ default: mod.SnackbarProvider })),
  { ssr: false }
);

export function Providers({ children }: Readonly<PropsWithChildren>) {
  return (
    <>
      <NextTopLoader />
      <ThemeProviders>
        {children}
        <SnackbarProvider />
      </ThemeProviders>
    </>
  );
}
