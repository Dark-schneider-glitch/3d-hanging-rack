"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { Container } from "@/components/ui/Container";
import { Card, CardContent, CardFooter } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { RACK_ITEMS } from "@/lib/constants";
import { useState } from "react";

export function ProductGrid() {
  const [viewMode, setViewMode] = useState<"grid" | "carousel">("grid");

  useGSAP(() => {
    gsap.from(".product-card", {
      scrollTrigger: {
        trigger: ".product-grid-section",
        start: "top 80%",
      },
      y: 30,
      opacity: 0,
      duration: 0.6,
      stagger: 0.08,
      ease: "power3.out",
    });
  }, []);

  // Group items by category for filtering
  const categories = [
    { id: "all", label: "All", count: RACK_ITEMS.length },
    { id: "shirt", label: "Shirts", count: RACK_ITEMS.filter((i) => i.type === "shirt").length },
    { id: "dress", label: "Dresses", count: RACK_ITEMS.filter((i) => i.type === "dress").length },
    { id: "jacket", label: "Jackets", count: RACK_ITEMS.filter((i) => i.type === "jacket").length },
    { id: "pants", label: "Trousers", count: RACK_ITEMS.filter((i) => i.type === "pants").length },
    { id: "tshirt", label: "T-Shirts", count: RACK_ITEMS.filter((i) => i.type === "tshirt").length },
    { id: "undergarment", label: "Intimates", count: RACK_ITEMS.filter((i) => i.type === "undergarment").length },
    { id: "jewelry", label: "Jewelry", count: RACK_ITEMS.filter((i) => i.type === "jewelry").length },
    { id: "saree", label: "Sarees", count: RACK_ITEMS.filter((i) => i.type === "saree").length },
    { id: "suit", label: "Suits", count: RACK_ITEMS.filter((i) => i.type === "suit").length },
  ];

  const [activeCategory, setActiveCategory] = useState("all");

  const filteredItems = activeCategory === "all"
    ? RACK_ITEMS
    : RACK_ITEMS.filter((item) => item.type === activeCategory);

  return (
    <section className="product-grid-section section-spacing" aria-labelledby="products-heading">
      <Container size="lg">
        <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
          <div>
            <h2 id="products-heading" className="text-3xl sm:text-4xl font-semibold text-brand-900 tracking-tight mb-2">
              The Collection
            </h2>
            <p className="text-brand-600">
              {filteredItems.length} piece{filteredItems.length !== 1 ? "s" : ""} — each numbered, each considered
            </p>
          </div>

          {/* Category filter - scrollable on mobile */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Product categories">
            {categories.map((cat) => (
              <button
                key={cat.id}
                role="tab"
                aria-selected={activeCategory === cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                  activeCategory === cat.id
                    ? "bg-brand-900 text-brand-50 shadow-sm"
                    : "bg-white text-brand-600 border border-brand-200 hover:border-accent-gold hover:text-brand-900"
                }`}
              >
                {cat.label} <span className="ml-2 opacity-60">({cat.count})</span>
              </button>
            ))}
          </div>
        </header>

        {/* Desktop Grid */}
        <div className="hidden lg:grid grid-cols-2 xl:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <ProductCard key={item.id} item={item} index={RACK_ITEMS.indexOf(item)} />
          ))}
        </div>

        {/* Mobile Carousel */}
        <div className="lg:hidden">
          <div className="flex gap-4 overflow-x-auto pb-4 snap-x scrollbar-hide" style={{ scrollSnapType: "x mandatory" }}>
            {filteredItems.map((item) => (
              <div key={item.id} className="w-[280px] flex-shrink-0 snap-center">
                <ProductCard item={item} index={RACK_ITEMS.indexOf(item)} isMobile={true} />
              </div>
            ))}
          </div>
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-16 text-brand-500">
            <p>No items in this category.</p>
          </div>
        )}
      </Container>
    </section>
  );
}

interface ProductCardProps {
  item: typeof RACK_ITEMS[0];
  index: number;
  isMobile?: boolean;
}

function ProductCard({ item, index, isMobile = false }: ProductCardProps) {
  const typeLabels: Record<string, string> = {
    shirt: "Shirt",
    dress: "Dress",
    jacket: "Jacket",
    pants: "Trousers",
    tshirt: "T-Shirt",
    undergarment: "Intimates",
    jewelry: "Jewelry",
    saree: "Saree",
    suit: "Suit",
  };

  return (
    <article className="product-card group relative">
      <Card variant="elevated" className="h-full flex flex-col overflow-hidden">
        {/* Image placeholder with color swatch */}
        <div className="relative aspect-[3/4] bg-brand-100 overflow-hidden">
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{ backgroundColor: item.colorHex + "20" }}
          >
            <div className="text-center p-6">
              <div
                className="w-24 h-24 mx-auto mb-4 rounded-lg"
                style={{
                  backgroundColor: item.colorHex,
                  boxShadow: "inset 0 -20px 40px rgba(0,0,0,0.1), inset 0 20px 40px rgba(255,255,255,0.1)",
                }}
              />
              <p className="text-sm font-medium text-brand-700">{item.name}</p>
              <p className="text-xs text-brand-500 capitalize">{typeLabels[item.type]}</p>
            </div>
          </div>

          {/* Color indicator */}
          <div className="absolute top-3 right-3 flex gap-1">
            <span
              className="w-5 h-5 rounded-full border border-brand-200"
              style={{ backgroundColor: item.colorHex }}
              title={item.color}
            />
          </div>

          {/* Quick add button on hover */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0">
            <Button size="sm" variant="ghost" className="bg-white/90 backdrop-blur px-4">
              Quick View
            </Button>
          </div>
        </div>

        <CardContent className="flex-1 flex flex-col p-4 sm:p-5">
          <div className="flex items-start justify-between gap-2 mb-2">
            <p className="text-xs font-medium text-brand-500 uppercase tracking-wider">{typeLabels[item.type]}</p>
            <span className="text-xs text-brand-400 whitespace-nowrap">#{String(index + 1).padStart(3, "0")}</span>
          </div>

          <h3 className="font-medium text-brand-900 text-lg mb-1 leading-snug">{item.name}</h3>
          <p className="text-sm text-brand-500 mb-3">{item.color}</p>
          <p className="text-xs text-brand-400 line-clamp-2 mb-4 flex-1">{item.material}</p>

          <div className="flex items-baseline justify-between pt-3 border-t border-brand-100">
            <span className="text-xl font-bold text-brand-900">${item.price}</span>
            <span className="text-xs text-brand-400">{item.material.split(",")[0]}</span>
          </div>
        </CardContent>

        <CardFooter className="p-4 sm:p-5 pt-0">
          <Button className="w-full" size={isMobile ? "sm" : "md"}>
            Add to Bag
          </Button>
        </CardFooter>
      </Card>
    </article>
  );
}