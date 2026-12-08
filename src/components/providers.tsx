"use client";

import React from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { getQueryClient } from "@/lib/query-client";

export interface ProvidersProps {
  children: React.ReactNode;
}

/**
 * Client providers, mounted once in the root layout.
 * The site has a single white theme, so there is no theme provider.
 */
export function Providers({ children }: ProvidersProps) {
  const queryClient = getQueryClient();

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
