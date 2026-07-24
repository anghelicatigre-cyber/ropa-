import React from 'react';
import { ProductCard } from './ProductCard';
import { Product, ApparelSize, ColorOption } from '../types';
import { Sparkles, PackageX, RotateCcw } from 'lucide-react';

interface ProductGridProps {
  products: Product[];
  onAddToCart: (product: Product, size: ApparelSize, color: ColorOption) => void;
  onToggleWishlist: (product: Product) => void;
  wishlistIds: string[];
  onQuickView: (product: Product) => void;
  onResetFilters: () => void;
  searchQuery: string;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  onAddToCart,
  onToggleWishlist,
  wishlistIds,
  onQuickView,
  onResetFilters,
  searchQuery
}) => {
  if (products.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center" id="empty-product-grid">
        <div className="bg-[#181818] border border-[#27272A] rounded-3xl p-12 max-w-lg mx-auto space-y-4">
          <div className="w-16 h-16 bg-[#27272A] rounded-full flex items-center justify-center mx-auto text-[#E50914]">
            <PackageX className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-black uppercase text-white">No Streetwear Heat Found</h3>
          <p className="text-sm text-[#A1A1AA]">
            We couldn't find any clothing items matching <strong className="text-white">"{searchQuery || 'your active filters'}"</strong>. Try adjusting your brand, category, or size selection.
          </p>
          <button
            onClick={onResetFilters}
            className="mt-4 inline-flex items-center gap-2 bg-[#E50914] hover:bg-[#CC0812] text-white font-extrabold text-xs uppercase px-6 py-3 rounded-xl red-glow-sm transition-all"
            id="empty-grid-reset-btn"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Show All Collection</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10" id="clothing-product-grid">
      
      {/* Grid: 4 columns on desktop, 2 on tablet, 1 on mobile */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
            onToggleWishlist={onToggleWishlist}
            isWishlisted={wishlistIds.includes(product.id)}
            onQuickView={onQuickView}
          />
        ))}
      </div>

    </section>
  );
};
