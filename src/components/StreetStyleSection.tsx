import React from 'react';
import { Heart, ShoppingBag, Flame, Sparkles, ExternalLink } from 'lucide-react';
import { LOOKBOOK_ITEMS, PRODUCTS } from '../data/products';
import { Product } from '../types';

interface StreetStyleSectionProps {
  onQuickViewProduct: (product: Product) => void;
}

export const StreetStyleSection: React.FC<StreetStyleSectionProps> = ({ onQuickViewProduct }) => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-[#27272A]" id="street-style-community">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#181818] border border-[#27272A] text-xs font-black uppercase text-[#E50914] mb-2">
            <Flame className="w-3.5 h-3.5" />
            <span>COMMUNITY LOOKBOOK</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black uppercase text-white tracking-tight">
            TAGGED ON THE STREETS <span className="text-[#E50914]">#KINETIXFIT</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#A1A1AA] mt-1">
            Real streetwear fits styled by our global community. Click any outfit photo to shop the look directly.
          </p>
        </div>

        <span className="text-xs font-mono font-bold text-zinc-500 uppercase">
          12.4K OUTFITS SUBMITTED
        </span>
      </div>

      {/* Lookbook Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {LOOKBOOK_ITEMS.map((item) => {
          const matchedProduct = PRODUCTS.find(p => p.id === item.productId) || PRODUCTS[0];
          return (
            <div
              key={item.id}
              onClick={() => onQuickViewProduct(matchedProduct)}
              className="group relative rounded-2xl overflow-hidden bg-[#181818] border border-[#27272A] hover:border-[#E50914] transition-all cursor-pointer shadow-xl hover:-translate-y-1"
            >
              {/* Image */}
              <div className="aspect-[3/4] overflow-hidden relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                {/* Brand Tag Badge */}
                <span className="absolute top-3 left-3 bg-black/80 backdrop-blur-md text-white font-black text-[10px] tracking-wider px-2.5 py-1 rounded-md uppercase border border-white/20">
                  {item.brand}
                </span>

                {/* Likes count */}
                <div className="absolute top-3 right-3 bg-black/80 backdrop-blur-md text-white font-bold text-xs px-2.5 py-1 rounded-full flex items-center gap-1 border border-white/20">
                  <Heart className="w-3.5 h-3.5 fill-[#E50914] text-[#E50914]" />
                  <span>{item.likes}</span>
                </div>
              </div>

              {/* Card Footer Info */}
              <div className="p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-[#E50914] uppercase">{item.author}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#A1A1AA] group-hover:text-white transition-colors" />
                </div>
                <h4 className="font-black text-xs text-white uppercase">{item.title}</h4>

                <div className="pt-2 border-t border-[#27272A] flex items-center justify-between text-xs text-[#A1A1AA]">
                  <span className="truncate max-w-[150px] font-medium">{matchedProduct.name}</span>
                  <span className="font-mono font-black text-white">${matchedProduct.price}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

    </section>
  );
};
