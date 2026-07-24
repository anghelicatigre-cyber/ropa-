import React, { useState } from 'react';
import { X, Star, ShoppingBag, Heart, ShieldCheck, Truck, RotateCcw, Ruler, Check, Sparkles, Flame } from 'lucide-react';
import { Product, ApparelSize, ColorOption } from '../types';

interface ProductQuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size: ApparelSize, color: ColorOption, qty: number) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: boolean;
  onOpenSizeChart: () => void;
}

export const ProductQuickViewModal: React.FC<ProductQuickViewModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
  onOpenSizeChart
}) => {
  if (!product) return null;

  const [selectedSize, setSelectedSize] = useState<ApparelSize>(product.sizes[0] || 'M');
  const [selectedColor, setSelectedColor] = useState<ColorOption>(product.colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(product.image);
  const [addedToast, setAddedToast] = useState(false);

  const handleAddToCart = () => {
    onAddToCart(product, selectedSize, selectedColor, quantity);
    setAddedToast(true);
    setTimeout(() => {
      setAddedToast(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md animate-fadeIn" id="quick-view-modal">
      <div
        className="relative bg-[#181818] border border-[#27272A] rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl my-8 text-white max-h-[90vh] flex flex-col md:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Modal Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 bg-black/70 hover:bg-[#E50914] text-white p-2 rounded-full transition-colors border border-white/10"
          id="close-quickview-btn"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Side: Product Gallery */}
        <div className="w-full md:w-1/2 bg-[#0A0A0A] p-6 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#27272A]">
          <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#181818] border border-[#27272A]">
            <img
              src={activeImage}
              alt={product.name}
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
            <span className="absolute top-3 left-3 bg-[#E50914] text-white font-black text-[10px] tracking-widest px-3 py-1 rounded-md uppercase red-glow-sm">
              OFFICIAL {product.brand}
            </span>
          </div>

          {/* Alternate Image Thumbnails */}
          <div className="flex items-center gap-3 mt-4 overflow-x-auto pb-2">
            <button
              onClick={() => setActiveImage(product.image)}
              className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                activeImage === product.image ? 'border-[#E50914] scale-105' : 'border-[#27272A] opacity-60'
              }`}
            >
              <img src={product.image} alt="Main" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </button>
            {product.hoverImage && (
              <button
                onClick={() => setActiveImage(product.hoverImage!)}
                className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                  activeImage === product.hoverImage ? 'border-[#E50914] scale-105' : 'border-[#27272A] opacity-60'
                }`}
              >
                <img src={product.hoverImage} alt="Alternate Angle" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </button>
            )}
          </div>
        </div>

        {/* Right Side: Product Details & Controls */}
        <div className="w-full md:w-1/2 p-6 sm:p-8 overflow-y-auto space-y-6 flex-1">
          
          {/* Header & Title */}
          <div>
            <div className="flex items-center justify-between text-xs text-[#A1A1AA] uppercase font-bold mb-2">
              <span className="text-[#E50914] tracking-widest">{product.brand} • {product.category}</span>
              <span className="font-mono text-zinc-500">SKU: {product.sku}</span>
            </div>

            <h2 className="text-xl sm:text-2xl font-black uppercase text-white leading-tight">
              {product.name}
            </h2>

            {/* Rating */}
            <div className="flex items-center gap-2 mt-2">
              <div className="flex items-center text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="font-bold text-sm text-white">{product.rating}</span>
              <span className="text-xs text-[#A1A1AA]">({product.reviewsCount} Streetwear Reviews)</span>
            </div>
          </div>

          {/* Pricing */}
          <div className="flex items-baseline gap-3 bg-[#0A0A0A] p-4 rounded-xl border border-[#27272A]">
            <span className="text-2xl font-black text-white">${product.price}</span>
            {product.originalPrice && (
              <span className="text-sm font-semibold text-[#A1A1AA] line-through">${product.originalPrice}</span>
            )}
            {product.originalPrice && (
              <span className="ml-auto bg-[#E50914]/20 border border-[#E50914] text-[#E50914] font-black text-xs px-2.5 py-1 rounded">
                SAVE ${product.originalPrice - product.price}
              </span>
            )}
          </div>

          {/* Description */}
          <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
            {product.description}
          </p>

          {/* Key Features Bullet List */}
          <div className="space-y-1.5">
            <span className="text-xs font-bold uppercase text-white block">Key Features & Fabric:</span>
            <ul className="text-xs text-[#A1A1AA] space-y-1">
              {product.features.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#E50914] shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Size Selector + Size Chart Link */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold uppercase">
              <span className="text-white">Select Size: <strong className="text-[#E50914]">{selectedSize}</strong></span>
              <button
                onClick={onOpenSizeChart}
                className="text-[#E50914] hover:underline flex items-center gap-1 font-bold text-xs"
                id="open-size-chart-link"
              >
                <Ruler className="w-3.5 h-3.5" />
                <span>Size Chart</span>
              </button>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              {product.sizes.map((sz) => (
                <button
                  key={sz}
                  onClick={() => setSelectedSize(sz)}
                  className={`min-w-[44px] h-11 px-3 rounded-xl font-black text-xs uppercase transition-all border ${
                    selectedSize === sz
                      ? 'bg-[#E50914] border-[#E50914] text-white red-glow-sm'
                      : 'bg-[#0A0A0A] border-[#27272A] text-[#A1A1AA] hover:text-white hover:border-zinc-500'
                  }`}
                  id={`qv-size-${sz}`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          {/* Color Selector */}
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase text-white block">
              Color: <strong className="text-[#E50914]">{selectedColor.name}</strong>
            </span>
            <div className="flex items-center gap-3">
              {product.colors.map((color) => (
                <button
                  key={color.name}
                  onClick={() => setSelectedColor(color)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-bold transition-all ${
                    selectedColor.name === color.name
                      ? 'border-[#E50914] bg-[#27272A] text-white'
                      : 'border-[#27272A] bg-[#0A0A0A] text-[#A1A1AA]'
                  }`}
                >
                  <span className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: color.hex }} />
                  <span>{color.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Quantity Controls */}
          <div className="flex items-center gap-4 pt-2">
            <span className="text-xs font-bold uppercase text-white">Quantity:</span>
            <div className="flex items-center bg-[#0A0A0A] border border-[#27272A] rounded-xl overflow-hidden">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-3 py-2 text-white hover:bg-[#27272A] font-bold"
              >
                -
              </button>
              <span className="px-4 font-mono font-bold text-sm text-white">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-3 py-2 text-white hover:bg-[#27272A] font-bold"
              >
                +
              </button>
            </div>
            <span className="text-xs text-amber-500 font-bold flex items-center gap-1">
              <Flame className="w-3.5 h-3.5" /> Only {product.stockCount} Left!
            </span>
          </div>

          {/* Action Buttons: Add to Cart & Wishlist */}
          <div className="flex items-center gap-3 pt-4">
            <button
              onClick={handleAddToCart}
              className={`flex-1 py-4 rounded-xl font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${
                addedToast
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[#E50914] hover:bg-[#CC0812] text-white red-glow-lg'
              }`}
              id="qv-add-to-cart-btn"
            >
              {addedToast ? (
                <>
                  <Check className="w-5 h-5 animate-bounce" />
                  <span>Added to Cart!</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-5 h-5" />
                  <span>ADD TO BAG • ${(product.price * quantity).toFixed(2)}</span>
                </>
              )}
            </button>

            <button
              onClick={() => onToggleWishlist(product)}
              className={`p-4 rounded-xl border transition-all ${
                isWishlisted
                  ? 'bg-[#E50914] border-[#E50914] text-white'
                  : 'bg-[#0A0A0A] border-[#27272A] text-[#A1A1AA] hover:text-white'
              }`}
              title="Save to Wishlist"
            >
              <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-white' : ''}`} />
            </button>
          </div>

          {/* Guarantees */}
          <div className="grid grid-cols-2 gap-2 text-[11px] font-bold text-[#A1A1AA] pt-2 border-t border-[#27272A]">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#E50914]" />
              <span>100% Brand Guarantee</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-[#E50914]" />
              <span>30 Days Free Returns</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
