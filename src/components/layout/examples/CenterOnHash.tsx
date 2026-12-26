"use client";

import { useCenterOnHash } from "@/hooks/use-center-on-hash";

type CenterOnHashProps = { ids: readonly string[] };

/** Centers the example named by `#id` in the screen (no markup of its own). */
export function CenterOnHash({ ids }: CenterOnHashProps) {
  useCenterOnHash(ids);
  return null;
}
