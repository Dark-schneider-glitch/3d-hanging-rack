"use client";

import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { createClothingGeometry, createFabricMaterial } from "@/lib/three-utils";
import { RACK_CONFIG } from "@/lib/constants";
import { ClothingItem as ClothingItemType } from "@/lib/constants";
import { useMemo, useRef } from "react";
import { gsap } from "gsap";

interface ClothingItemProps {
  item: ClothingItemType;
  index: number;
  x: number;
  isSelected?: boolean;
  onSelect?: (item: ClothingItemType) => void;
  swingOffset?: number;
}

export function ClothingItem({
  item,
  index,
  x,
  isSelected = false,
  onSelect,
  swingOffset = 0,
}: ClothingItemProps) {
  const meshRef = useRef<THREE.Group>(null);
  const swingPhase = useMemo(() => index * 0.7 + swingOffset + 0.3, [index, swingOffset]);

  useFrame((state) => {
    if (!meshRef.current) return;

    const time = state.clock.getElapsedTime();

    // Swing with hanger but slightly delayed
    const swing = Math.sin(time * 0.8 + swingPhase) * 0.04;
    meshRef.current.rotation.z = swing;

    // Subtle Y rotation
    meshRef.current.rotation.y = Math.sin(time * 0.5 + swingPhase) * 0.03;

    // Selected item lifts and faces camera
    if (isSelected) {
      meshRef.current.position.y = THREE.MathUtils.lerp(
        meshRef.current.position.y,
        0.3,
        0.1
      );
      meshRef.current.rotation.y = THREE.MathUtils.lerp(
        meshRef.current.rotation.y,
        0,
        0.1
      );
      meshRef.current.rotation.z = THREE.MathUtils.lerp(
        meshRef.current.rotation.z,
        0,
        0.1
      );
    } else {
      meshRef.current.position.y = THREE.MathUtils.lerp(
        meshRef.current.position.y,
        0,
        0.1
      );
    }
  });

  const handleClick = () => {
    if (onSelect) {
      onSelect(item);
    }
  };

  const geometry = useMemo(() => createClothingGeometry(item.type), [item.type]);
  const material = useMemo(
    () => createFabricMaterial(THREE.Color.prototype.setStyle(item.colorHex).getHex()),
    [item.colorHex]
  );

  // Calculate hang position (below hanger)
  const hangY = -0.25;

  return (
    <group
      ref={meshRef}
      position={[x, RACK_CONFIG.height + hangY, 0]}
      onClick={handleClick}
      onPointerOver={() => {}}
      onPointerOut={() => {}}
    >
      <primitive
        object={geometry}
        material={material}
        castShadow
        receiveShadow
      />
    </group>
  );
}