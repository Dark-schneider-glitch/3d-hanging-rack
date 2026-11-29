import { Hero } from "@/components/sections/Hero";
import { Features } from "@/components/sections/Features";
import { ProductGrid } from "@/components/sections/ProductGrid";

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <ProductGrid />

      {/* Footer */}
      <footer className="border-t border-brand-100 bg-brand-50/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid md:grid-cols-4 gap-12">
            <div className="md:col-span-2">
              <p className="text-xl font-semibold text-brand-900 tracking-tight mb-4">
                Hanging Rack
              </p>
              <p className="text-brand-600 leading-relaxed max-w-sm">
                Curated garments, considered design. Every piece numbered.
                Every material traced. Made to last.
              </p>
            </div>

            <nav>
              <h4 className="font-medium text-brand-900 mb-4">Shop</h4>
              <ul className="space-y-2 text-brand-600 text-sm">
                <li><a href="#" className="hover:text-brand-900 transition-colors">All Garments</a></li>
                <li><a href="#" className="hover:text-brand-900 transition-colors">Shirts & Tops</a></li>
                <li><a href="#" className="hover:text-brand-900 transition-colors">Dresses</a></li>
                <li><a href="#" className="hover:text-brand-900 transition-colors">Outerwear</a></li>
                <li><a href="#" className="hover:text-brand-900 transition-colors">Trousers</a></li>
                <li><a href="#" className="hover:text-brand-900 transition-colors">Intimates</a></li>
                <li><a href="#" className="hover:text-brand-900 transition-colors">Jewelry</a></li>
                <li><a href="#" className="hover:text-brand-900 transition-colors">Sarees</a></li>
                <li><a href="#" className="hover:text-brand-900 transition-colors">Suits</a></li>
              </ul>
            </nav>

            <nav>
              <h4 className="font-medium text-brand-900 mb-4">About</h4>
              <ul className="space-y-2 text-brand-600 text-sm">
                <li><a href="#" className="hover:text-brand-900 transition-colors">Our Materials</a></li>
                <li><a href="#" className="hover:text-brand-900 transition-colors">Our Makers</a></li>
                <li><a href="#" className="hover:text-brand-900 transition-colors">Repair Program</a></li>
                <li><a href="#" className="hover:text-brand-900 transition-colors">Sustainability</a></li>
                <li><a href="#" className="hover:text-brand-900 transition-colors">Journal</a></li>
              </ul>
            </nav>
          </div>

          <div className="mt-12 pt-8 border-t border-brand-200 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <p className="text-sm text-brand-500">
              © {new Date().getFullYear()} Hanging Rack. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-brand-500 hover:text-brand-900 transition-colors" aria-label="Instagram">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a href="#" className="text-brand-500 hover:text-brand-900 transition-colors" aria-label="Email">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}