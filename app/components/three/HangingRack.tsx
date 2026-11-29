"use client";

import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Environment, Html, ContactShadows } from "@react-three/drei";
import { Suspense, useState, useCallback, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RackFrame } from "./RackFrame";
import { Hanger } from "./Hanger";
import { ClothingItem } from "./ClothingItem";
import { createClothingGeometry, createFabricMaterial } from "@/lib/three-utils";
import { RACK_ITEMS, RACK_CONFIG } from "@/lib/constants";

gsap.registerPlugin(ScrollTrigger);

interface HangingRackProps {
  className?: string;
  autoRotate?: boolean;
}

export function HangingRack({ className = "", autoRotate = true }: HangingRackProps) {
  const [selectedItem, setSelectedItem] = useState<typeof RACK_ITEMS[0] | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Handle mobile detection
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Handle selection
  const handleItemSelect = useCallback((item: typeof RACK_ITEMS[0]) => {
    setSelectedItem(item);
  }, []);

  const handleCloseDetail = useCallback(() => {
    setSelectedItem(null);
  }, []);

  const hangerPositions = Array.from({ length: RACK_CONFIG.hangerCount }).map((_, i) =>
    -RACK_CONFIG.width / 2 + 0.3 + i * RACK_CONFIG.hangerSpacing
  );

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full ${className}`}
      style={{ touchAction: "none" }}
    >
      <Canvas
        camera={{ position: [0, 1.5, 4], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        shadows={true}
        style={{ width: "100%", height: "100%", display: "block" }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.1;
        }}
      >
        <Suspense fallback={<LoadingFallback />}>
          <SceneContent
            hangerPositions={hangerPositions}
            onItemSelect={handleItemSelect}
            selectedItem={selectedItem}
            autoRotate={autoRotate}
            isMobile={isMobile}
          />
        </Suspense>
      </Canvas>

      {/* Item Detail Panel */}
      {selectedItem && (
        <ItemDetailPanel
          item={selectedItem}
          onClose={handleCloseDetail}
        />
      )}

      {/* Mobile hint */}
      {isMobile && !selectedItem && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-brand-600/70 text-sm font-medium flex items-center gap-2 px-4 py-2 bg-brand-50/80 backdrop-blur rounded-full">
          <span className="animate-bounce" style={{ animationDelay: "0s" }}>←</span>
          <span>Drag to rotate</span>
          <span className="animate-bounce" style={{ animationDelay: "0.3s" }}>→</span>
        </div>
      )}

      {/* Desktop hint */}
      {!isMobile && !selectedItem && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-brand-600/60 text-sm font-medium flex items-center gap-2 px-4 py-2 bg-brand-50/80 backdrop-blur rounded-full">
          <span>Click item to inspect</span>
        </div>
      )}
    </div>
  );
}

function SceneContent({
  hangerPositions,
  onItemSelect,
  selectedItem,
  autoRotate,
  isMobile,
}: {
  hangerPositions: number[];
  onItemSelect: (item: typeof RACK_ITEMS[0]) => void;
  selectedItem: typeof RACK_ITEMS[0] | null;
  autoRotate: boolean;
  isMobile: boolean;
}) {
  const rotationRef = useRef(0);
  const targetRotationRef = useRef(0);
  const isDraggingRef = useRef(false);
  const lastTouchXRef = useRef(0);

  // Auto-rotate on desktop
  useFrame((state, delta) => {
    if (autoRotate && !isMobile && !isDraggingRef.current && !selectedItem) {
      rotationRef.current += RACK_CONFIG.autoRotateSpeed * delta;
      targetRotationRef.current = rotationRef.current;
    }
  });

  // Sync scene rotation for auto-rotate effect
  useFrame((state) => {
    if (autoRotate && !isMobile && !isDraggingRef.current && !selectedItem) {
      state.scene.rotation.y = rotationRef.current;
    }
  });

  // Smooth rotation interpolation
  useFrame(() => {
    if (!isDraggingRef.current) {
      rotationRef.current = THREE.MathUtils.lerp(
        rotationRef.current,
        targetRotationRef.current,
        0.05
      );
    }
  });

  // Touch/mouse drag handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    if (isMobile) {
      isDraggingRef.current = true;
      lastTouchXRef.current = e.touches[0].clientX;
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (isMobile && isDraggingRef.current) {
      const deltaX = e.touches[0].clientX - lastTouchXRef.current;
      targetRotationRef.current += deltaX * 0.005;
      lastTouchXRef.current = e.touches[0].clientX;
    }
  };

  const handleTouchEnd = () => {
    isDraggingRef.current = false;
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!isMobile) {
      isDraggingRef.current = true;
      lastTouchXRef.current = e.clientX;
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isMobile && isDraggingRef.current) {
      const deltaX = e.clientX - lastTouchXRef.current;
      targetRotationRef.current += deltaX * 0.005;
      lastTouchXRef.current = e.clientX;
    }
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
  };

  return (
    <>
      {/* Attach drag handlers to the canvas wrapper via events on the group */}
      <group
        onPointerDown={(e) => {
          if (e instanceof PointerEvent) {
            if ("touches" in e) {
              handleTouchStart(e as unknown as React.TouchEvent);
            } else {
              handleMouseDown(e as unknown as React.MouseEvent);
            }
          }
        }}
        onPointerMove={(e) => {
          if (e instanceof PointerEvent) {
            if ("touches" in e) {
              handleTouchMove(e as unknown as React.TouchEvent);
            } else {
              handleMouseMove(e as unknown as React.MouseEvent);
            }
          }
        }}
        onPointerUp={handleTouchEnd}
        onPointerLeave={handleMouseUp}
      >
        {/* Environment lighting */}
        <Environment preset="warehouse" background={false} />

        {/* Lights */}
        <directionalLight
          position={[3, 5, 3]}
          intensity={2.5}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-camera-near={0.1}
          shadow-camera-far={20}
          shadow-camera-left={-5}
          shadow-camera-right={5}
          shadow-camera-top={5}
          shadow-camera-bottom={-5}
          shadow-bias={-0.0005}
        />
        <directionalLight position={[-2, 4, -2]} intensity={1.2} />
        <ambientLight intensity={0.6} color="#fff8f0" />

        {/* Ground shadow catcher */}
        <ContactShadows
          position={[0, 0.01, 0]}
          opacity={0.15}
          scale={15}
          blur={2}
          far={5}
        />

        {/* Rack frame */}
        <RackFrame />

        {/* Hangers and clothing */}
        {hangerPositions.map((x, i) => {
          const item = RACK_ITEMS[i];
          const isSelected = selectedItem?.id === item.id;

          return (
            <group key={item.id}>
              <Hanger
                index={i}
                x={x}
                isSelected={isSelected}
                swingOffset={i * 0.2}
              />
              <ClothingItem
                item={item}
                index={i}
                x={x}
                isSelected={isSelected}
                onSelect={onItemSelect}
                swingOffset={i * 0.2}
              />
            </group>
          );
        })}
      </group>
    </>
  );
}

function LoadingFallback() {
  return (
    <Html
      wrapperClass="absolute inset-0 flex items-center justify-center"
      style={{ pointerEvents: "none" }}
    >
      <div className="text-center">
        <div className="w-12 h-12 border-2 border-accent-gold/30 border-t-accent-gold rounded-full animate-spin mx-auto mb-4" />
        <p className="text-brand-600 text-sm font-medium">Loading rack...</p>
      </div>
    </Html>
  );
}

function ItemDetailPanel({
  item,
  onClose,
}: {
  item: typeof RACK_ITEMS[0];
  onClose: () => void;
}) {
  return (
    <Html
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ pointerEvents: "auto" }}
    >
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-300"
        role="dialog"
        aria-modal="true"
        aria-labelledby="item-title"
      >
        {/* 3D Preview in panel */}
        <div className="relative h-64 bg-brand-50">
          <ItemPreview item={item} />
        </div>

        <div className="p-6 space-y-4">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-brand-100 hover:bg-brand-200 flex items-center justify-center text-brand-700 transition-colors"
            aria-label="Close detail"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          <h2 id="item-title" className="text-2xl font-semibold text-brand-900 tracking-tight">
            {item.name}
          </h2>
          <p className="text-brand-500 text-sm font-medium uppercase tracking-wide">{item.color}</p>
          <p className="text-brand-700 text-base leading-relaxed">{item.description}</p>

          <div className="flex items-center justify-between pt-2 border-t border-brand-100">
            <span className="text-2xl font-bold text-brand-900">${item.price}</span>
            <span className="text-sm text-brand-600">{item.material}</span>
          </div>

          <div className="flex gap-3 pt-2">
            <button className="flex-1 bg-brand-900 text-brand-50 py-3 px-6 rounded-lg font-medium text-sm hover:bg-brand-800 transition-colors focus:ring-2 focus:ring-accent-gold focus:ring-offset-2">
              Add to Bag
            </button>
            <button className="flex-1 bg-white text-brand-900 py-3 px-6 rounded-lg font-medium text-sm border border-brand-200 hover:border-brand-300 hover:bg-brand-50 transition-colors focus:ring-2 focus:ring-accent-gold focus:ring-offset-2">
              Save
            </button>
          </div>
        </div>
      </div>
    </Html>
  );
}

function ItemPreview({ item }: { item: typeof RACK_ITEMS[0] }) {
  const rotationRef = useRef(0);

  useFrame(() => {
    rotationRef.current += 0.003;
  });

  return (
    <Canvas
      camera={{ position: [0, 0, 1.5], fov: 30 }}
      gl={{ antialias: true, alpha: true }}
      style={{ width: "100%", height: "100%" }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.1;
      }}
    >
      <ambientLight intensity={1.2} color="#fff8f0" />
      <directionalLight position={[1, 2, 1]} intensity={2} />
      <group rotation={[0, 0, 0]}>
        <ItemPreviewMesh item={item} rotationRef={rotationRef} />
      </group>
    </Canvas>
  );
}

function ItemPreviewMesh({
  item,
  rotationRef,
}: {
  item: typeof RACK_ITEMS[0];
  rotationRef: React.MutableRefObject<number>;
}) {
  const meshRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y = rotationRef.current;
    }
  });

  const geometry = createClothingGeometry(item.type);
  const material = createFabricMaterial(
    THREE.Color.prototype.setStyle(item.colorHex).getHex()
  );

  return (
    <group ref={meshRef} scale={1.5}>
      <primitive object={geometry} material={material} castShadow receiveShadow />
    </group>
  );
}