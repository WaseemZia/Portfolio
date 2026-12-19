"use client";

import dynamic from "next/dynamic";

/*
 * 3D scenes are client-only and code-split at the DOM level, so three.js
 * never blocks the first paint — the HTML renders immediately and each
 * canvas fades in once its chunk has loaded.
 */
export const GlobeScene = dynamic(() => import("./GlobeCanvas"), { ssr: false });
export const RingsScene = dynamic(() => import("./RingsCanvas"), { ssr: false });
