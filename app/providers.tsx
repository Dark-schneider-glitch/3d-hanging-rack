"use client";

import { Canvas } from "@react-three/fiber";
import { ReactNode } from "react";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <Canvas
      camera={{ position: [0, 1.5, 4], fov: 45 }}
      gl={{ antialias: true, alpha: true, preserveDrawingBuffer: false }}
      shadows={true}
      style={{ width: "100%", height: "100%", display: "block" }}
    >
      {children}
    </Canvas>
  );
}