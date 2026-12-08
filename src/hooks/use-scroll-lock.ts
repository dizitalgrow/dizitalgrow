"use client";

import { useEffect } from "react";

/**
 * Locks page scroll while a modal, drawer or full-screen menu is open, and
 * restores it on close and on unmount.
 *
 * The lock goes on <html>, which owns the page scroll. Putting it on <body>
 * would turn body into its own scroll container (because <html> already sets
 * overflow-x), which leaves the page scrollable and makes sticky elements
 * such as the header jump back to the top of the document.
 *
 * @param isLocked Whether scrolling should be locked
 */
export function useScrollLock(isLocked: boolean): void {
  useEffect(() => {
    if (!isLocked || typeof document === "undefined") return;

    const root = document.documentElement;
    const originalOverflow = root.style.overflow;
    root.style.overflow = "hidden";

    return () => {
      root.style.overflow = originalOverflow;
    };
  }, [isLocked]);
}
