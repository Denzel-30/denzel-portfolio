"use client";

import dynamic from "next/dynamic";

/** Prerendered as usual; only its JavaScript loads after the hero's. */
export const LazyBelowFold = dynamic(() => import("./BelowFold").then((m) => m.BelowFold));
