import React from 'react';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { Product, ApparelSize, ColorOption } from '../types';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistProducts: Product[];
  onRemoveFromWishlist: (product: Product) => void;
  onAddToCart: (product: Product, size: ApparelSize, color: ColorOption) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  wishlistProducts,
  onRemoveFromWishlist,
  onAddToCart
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" id="wishlist-drawer-backdrop">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#181818] border-l border-[#27272A] shadow-2xl text-white flex flex-col justify-between">
          
          {/* Header */}
          <div className="p-6 border-b border-[#27272A] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#E50914] flex items-center justify-center text-white red-glow-sm">
                <Heart className="w-5 h-5 fill-white" />
              </div>
              <div>
                <h2 className="font-black text-lg uppercase tracking-wider text-white">Your Favorites</h2>
                <span className="text-xs text-[#A1A1AA]">{wishlistProducts.length} Saved Streetwear Items</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 text-[#A1A1AA] hover:text-white rounded-lg hover:bg-[#27272A]"
              id="close-wishlist-btn"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {wishlistProducts.length === 0 ? (
              <div className="py-20 text-center space-y-4 text-[#A1A1AA]">
                <Heart className="w-12 h-12 mx-auto text-zinc-600" />
                <p className="font-bold uppercase text-sm text-white">No saved items yet</p>
                <p className="text-xs max-w-xs mx-auto">Click the heart icon on any Nike, Adidas, Puma or Under Armour clothing card to save for later.</p>
              </div>
            ) : (
              wishlistProducts.map((p) => (
                <div key={p.id} className="bg-[#0A0A0A] border border-[#27272A] rounded-2xl p-4 flex gap-4 relative">
                  <img src={p.image} alt={p.name} className="w-20 h-24 object-cover rounded-xl bg-[#181818]" referrerPolicy="no-referrer" />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-black uppercase text-[#E50914]">{p.brand}</span>
                        <button
                          onClick={() => onRemoveFromWishlist(p)}
                          className="text-[#A1A1AA] hover:text-[#E50914] p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <h4 className="font-extrabold text-xs text-white line-clamp-1">{p.name}</h4>
                      <span className="font-black text-sm text-white block mt-1">${p.price}</span>
                    </div>

                    <button
                      onClick={() => {
                        onAddToCart(p, p.sizes[0], p.colors[0]);
                        onRemoveFromWishlist(p);
                      }}
                      className="w-full mt-2 bg-[#E50914] hover:bg-[#CC0812] text-white font-black text-xs uppercase py-2 rounded-lg flex items-center justify-center gap-1.5"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Move to Cart</span>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

        </div>
      </div>
    </div>
  );
};
