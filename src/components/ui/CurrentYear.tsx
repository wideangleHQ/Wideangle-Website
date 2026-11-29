"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * Current year, read in the browser. The page is prerendered (Cache Components), where `new Date()` is not allowed;
 * the server snapshot renders nothing and the client fills in the year on hydration — no effect, no extra render pass.
 */
export function CurrentYear() {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => null,
  );
  return <>{year}</>;
}
