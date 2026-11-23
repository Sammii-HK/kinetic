"use client";
import { useSyncExternalStore } from "react";

// Colours that Framer Motion animates between need concrete values, so the few
// demos that animate page-tinted colours read the system scheme here. Demos
// mount on the client as they scroll into view, so the first render already
// sees the right scheme, and the listener keeps them live if it changes.
const QUERY = "(prefers-color-scheme: light)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

export function useLightScheme() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
}
