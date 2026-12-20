"use client";
import dynamic from "next/dynamic";
// three.js only loads on pages that render a scene, after hydration
export const Scene3D = dynamic(() => import("./Scene"), { ssr: false, loading: () => null });
