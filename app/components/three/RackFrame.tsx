"use client";

import * as THREE from "three";
import { createRackFrameGeometry, createWoodMaterial, createMetalMaterial } from "@/lib/three-utils";
import { RACK_CONFIG } from "@/lib/constants";
import { useMemo } from "react";

export function RackFrame() {
  const frameGeometry = useMemo(
    () => createRackFrameGeometry({
      width: RACK_CONFIG.width,
      height: RACK_CONFIG.height,
      depth: RACK_CONFIG.depth,
    }),
    []
  );

  const woodMaterial = useMemo(() => createWoodMaterial(RACK_CONFIG.colors.frame), []);
  const metalMaterial = useMemo(() => createMetalMaterial(RACK_CONFIG.colors.metal), []);

  return (
    <group>
      {/* Wooden frame */}
      <primitive object={frameGeometry} />

      {/* Metal rods for hangers */}
      {Array.from({ length: RACK_CONFIG.hangerCount }).map((_, i) => {
        const x = -RACK_CONFIG.width / 2 + 0.3 + i * RACK_CONFIG.hangerSpacing;
        return (
          <mesh
            key={`rod-${i}`}
            geometry={new THREE.CylinderGeometry(0.008, 0.008, RACK_CONFIG.depth - 0.1, 16)}
            material={metalMaterial}
            position={[x, RACK_CONFIG.height - 0.06, 0]}
            rotation={[0, 0, Math.PI / 2]}
            castShadow
            receiveShadow
          />
        );
      })}
    </group>
  );
}