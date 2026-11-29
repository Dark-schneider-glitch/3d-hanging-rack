"use client";

import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { createHangerGeometry, createMetalMaterial } from "@/lib/three-utils";
import { RACK_CONFIG } from "@/lib/constants";
import { useMemo, useRef } from "react";
import { gsap } from "gsap";

interface HangerProps {
  index: number;
  x: number;
  isSelected?: boolean;
  onSelect?: (index: number) => void;
  swingOffset?: number;
}

export function Hanger({
  index,
  x,
  isSelected = false,
  onSelect,
  swingOffset = 0,
}: HangerProps) {
  const hangerRef = useRef<THREE.Group>(null);
  const swingPhase = useMemo(() => index * 0.7 + swingOffset, [index, swingOffset]);

  useFrame((state, delta) => {
    if (!hangerRef.current) return;

    // Gentle swing animation
    const time = state.clock.getElapsedTime();
    const swing = Math.sin(time * 0.8 + swingPhase) * 0.03;
    hangerRef.current.rotation.z = swing;

    // Subtle rotation on Y for dimension
    hangerRef.current.rotation.y = Math.sin(time * 0.5 + swingPhase) * 0.02;
  });

  const handleClick = () => {
    if (onSelect) {
      onSelect(index);
    }
  };

  const geometry = useMemo(() => createHangerGeometry(), []);
  const material = useMemo(() => createMetalMaterial(RACK_CONFIG.colors.hanger), []);

  return (
    <group ref={hangerRef} position={[x, RACK_CONFIG.height - 0.08, 0]} onClick={handleClick}>
      <primitive object={geometry.clone()} />
      {/* Shadow */}
      <mesh
        geometry={new THREE.PlaneGeometry(0.25, 0.08)}
        material={new THREE.MeshBasicMaterial({
          color: 0x000000,
          transparent: true,
          opacity: 0.08,
          depthWrite: false,
        })}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -RACK_CONFIG.height + 0.12, 0]}
      />
    </group>
  );
}