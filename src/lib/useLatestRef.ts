"use client";

import { useEffect, useRef } from "react";

/** Keeps a ref in sync with the latest value via an effect, instead of mutating during render. */
export function useLatestRef<T>(value: T) {
  const ref = useRef(value);
  useEffect(() => {
    ref.current = value;
  });
  return ref;
}
