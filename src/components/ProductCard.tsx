import React, { useState } from 'react';
import { Heart, ShoppingBag, Eye, Star, Check, Sparkles, Flame } from 'lucide-react';
import { Product, ApparelSize, ColorOption } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, size: ApparelSize, color: ColorOption) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: boolean;
  onQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
  onQuickView
}) => {
  // Active size state
  const [selectedSize, setSelectedSize] = useState<ApparelSize>(product.sizes[0] || 'M');
  
  // Active color state
  const [selectedColor, setSelectedColor] = useState<ColorOption>(product.colors[0]);

  // Hover state for image transition
  const [isHovered, setIsHovered] = useState(false);

  // Added animation state
  const [justAdded, setJustAdded] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product, selectedSize, selectedColor);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
  };

  const getBadgeColor = (badge?: string) => {
    switch (badge) {
      case 'NEW DROP': return 'bg-white text-black font-black';
      case 'BESTSELLER': return 'bg-[#E50914] text-white font-black red-glow-sm';
      case 'LIMITED': return 'bg-amber-500 text-black font-black';
      case 'SALE 30%': return 'bg-red-600 text-white font-black';
      case 'HOT': return 'bg-orange-600 text-white font-black';
      default: return 'bg-[#27272A] text-white';
    }
  };

  return (
    <div
      className="group relative bg-[#181818] border border-[#27272A] hover:border-[#E50914] rounded-2xl overflow-hidden transition-all duration-300 flex flex-col justify-between shadow-lg hover:shadow-2xl hover:-translate-y-1"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      id={`product-card-${product.id}`}
    >
      {/* Top Image Container with Badges & Wishlist */}
      <div className="relative w-full aspect-[3/4] overflow-hidden bg-[#0F0F0F] cursor-pointer" onClick={() => onQuickView(product)}>
        
        {/* Main Product Image with Object-Fit Cover */}
        <img
          src={isHovered && product.hoverImage ? product.hoverImage : product.image}
          alt={product.name}
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          referrerPolicy="no-referrer"
          loading="lazy"
        />

        {/* Dark Gradient Overlay at Bottom of Image */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-transparent to-black/30 pointer-events-none" />

        {/* Top Badges: Brand & Drop Type */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          <span className="bg-black/80 backdrop-blur-md text-white text-[10px] font-black tracking-widest px-2.5 py-1 rounded-md uppercase border border-white/20">
            {product.brand}
          </span>

          {product.badge && (
            <span className={`text-[9px] tracking-wider px-2 py-0.5 rounded uppercase shadow ${getBadgeColor(product.badge)}`}>
              {product.badge}
            </span>
          )}
        </div>

        {/* Wishlist Heart Toggle */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          className={`absolute top-3 right-3 p-2.5 rounded-full z-20 transition-all ${
            isWishlisted
              ? 'bg-[#E50914] text-white red-glow-sm scale-110'
              : 'bg-black/60 text-white hover:bg-black hover:text-[#E50914] border border-white/10'
          }`}
          title={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
          id={`wishlist-btn-${product.id}`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-white' : ''}`} />
        </button>

        {/* Quick View Button Overlay on Hover */}
        <div className="absolute inset-x-3 bottom-3 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="w-full bg-white/90 hover:bg-white text-black font-extrabold text-xs uppercase py-2.5 rounded-xl flex items-center justify-center gap-2 shadow-xl backdrop-blur-md transition-all"
            id={`quickview-btn-${product.id}`}
          >
            <Eye className="w-4 h-4" />
            <span>Quick View</span>
          </button>
        </div>
      </div>

      {/* Product Information Body */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        
        <div>
          {/* Rating & Reviews */}
          <div className="flex items-center justify-between text-xs text-[#A1A1AA] mb-1">
            <span className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wider">{product.category}</span>
            <div className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              <span className="font-bold text-white text-xs">{product.rating}</span>
              <span className="text-[10px]">({product.reviewsCount})</span>
            </div>
          </div>

          {/* Product Title */}
          <h3
            onClick={() => onQuickView(product)}
            className="font-extrabold text-sm text-white hover:text-[#E50914] transition-colors line-clamp-2 cursor-pointer leading-tight"
            id={`product-title-${product.id}`}
          >
            {product.name}
          </h3>
        </div>

        {/* Price & Discounts */}
        <div className="flex items-baseline gap-2 pt-1 border-t border-[#27272A]/60">
          <span className="text-lg font-black text-white" id={`product-price-${product.id}`}>
            ${product.price}
          </span>
          {product.originalPrice && (
            <span className="text-xs font-semibold text-[#A1A1AA] line-through">
              ${product.originalPrice}
            </span>
          )}
          {product.originalPrice && (
            <span className="text-[10px] font-black text-[#E50914] uppercase ml-auto">
              Save ${product.originalPrice - product.price}
            </span>
          )}
        </div>

        {/* Size Selection Pills (Interactive JS) */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[11px] text-[#A1A1AA] font-bold uppercase">
            <span>Size: <strong className="text-white">{selectedSize}</strong></span>
            <span className="text-[10px] text-zinc-500 font-mono">Stock: {product.stockCount}</span>
          </div>
          <div className="flex items-center gap-1.5 flex-wrap" id={`size-selector-${product.id}`}>
            {product.sizes.map((sz) => (
              <button
                key={sz}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedSize(sz);
                }}
                className={`size-btn min-w-[32px] h-7 px-1.5 rounded text-[11px] font-black uppercase transition-all border ${
                  selectedSize === sz
                    ? 'selected bg-[#E50914] border-[#E50914] text-white red-glow-sm'
                    : 'bg-[#27272A] border-transparent text-[#A1A1AA] hover:text-white hover:border-zinc-500'
                }`}
                id={`size-btn-${product.id}-${sz}`}
              >
                {sz}
              </button>
            ))}
          </div>
        </div>

        {/* Color Swatch Dots */}
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-1.5" id={`color-swatches-${product.id}`}>
            {product.colors.map((color) => (
              <button
                key={color.name}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedColor(color);
                }}
                className={`w-5 h-5 rounded-full border-2 transition-all p-0.5 ${
                  selectedColor.name === color.name ? 'border-[#E50914] scale-125' : 'border-zinc-700 opacity-70 hover:opacity-100'
                }`}
                style={{ backgroundColor: color.hex }}
                title={color.name}
              />
            ))}
          </div>
          <span className="text-[10px] text-[#A1A1AA] font-bold uppercase truncate max-w-[100px]">
            {selectedColor.name}
          </span>
        </div>

        {/* Quick Add To Cart CTA Button */}
        <button
          onClick={handleAddToCart}
          className={`w-full py-3 px-4 rounded-xl font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-300 ${
            justAdded
              ? 'bg-emerald-600 text-white shadow-lg'
              : 'bg-[#E50914] hover:bg-[#CC0812] text-white red-glow-sm transform active:scale-95'
          }`}
          id={`add-to-cart-btn-${product.id}`}
        >
          {justAdded ? (
            <>
              <Check className="w-4 h-4 animate-bounce" />
              <span>Added to Bag!</span>
            </>
          ) : (
            <>
              <ShoppingBag className="w-4 h-4" />
              <span>Add to Cart</span>
            </>
          )}
        </button>

      </div>
    </div>
  );
};
