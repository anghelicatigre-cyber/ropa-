import React, { useState } from 'react';
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowRight, Tag, ShieldCheck, Truck, Sparkles, Check } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, size: string, colorName: string, delta: number) => void;
  onRemoveItem: (productId: string, size: string, colorName: string) => void;
  onProceedToCheckout: (discountAmount: number, promoCode: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout
}) => {
  if (!isOpen) return null;

  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [discount, setDiscount] = useState(0);
  const [promoError, setPromoError] = useState('');

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const freeShippingThreshold = 150;
  const shipping = subtotal >= freeShippingThreshold || subtotal === 0 ? 0 : 15;
  const total = Math.max(0, subtotal - discount + shipping);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError('');
    if (promoInput.trim().toUpperCase() === 'STREET20') {
      if (subtotal < 50) {
        setPromoError('Minimum subtotal for STREET20 is $50');
        return;
      }
      setDiscount(20);
      setAppliedPromo('STREET20');
      setPromoInput('');
    } else {
      setPromoError('Invalid code. Try "STREET20"');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" id="cart-drawer-backdrop">
      {/* Dimmed Background Overlay */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#181818] border-l border-[#27272A] shadow-2xl text-white flex flex-col justify-between">
          
          {/* Header */}
          <div className="p-6 border-b border-[#27272A] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#E50914] flex items-center justify-center font-bold text-white red-glow-sm">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-black text-lg uppercase tracking-wider text-white">Your Cart</h2>
                <span className="text-xs text-[#A1A1AA]">
                  {cartItems.reduce((sum, item) => sum + item.quantity, 0)} Items Selected
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 text-[#A1A1AA] hover:text-white rounded-lg hover:bg-[#27272A] transition-colors"
              id="close-cart-btn"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Indicator */}
          <div className="bg-[#0A0A0A] p-4 border-b border-[#27272A] space-y-2">
            <div className="flex items-center justify-between text-xs font-bold uppercase">
              <span className="flex items-center gap-1.5 text-white">
                <Truck className="w-4 h-4 text-[#E50914]" />
                {subtotal >= freeShippingThreshold ? 'FREE SHIPPING UNLOCKED!' : `ADD $${freeShippingThreshold - subtotal} FOR FREE EXPRESS SHIPPING`}
              </span>
            </div>
            <div className="w-full h-2 bg-[#27272A] rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#E50914] to-red-500 transition-all duration-500"
                style={{ width: `${Math.min(100, (subtotal / freeShippingThreshold) * 100)}%` }}
              />
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cartItems.length === 0 ? (
              <div className="py-20 text-center space-y-4 text-[#A1A1AA]">
                <ShoppingBag className="w-12 h-12 mx-auto text-zinc-600" />
                <p className="font-bold uppercase text-sm text-white">Your bag is currently empty</p>
                <p className="text-xs max-w-xs mx-auto">Explore Nike, Adidas, Puma & Under Armour drops to add heat to your outfit.</p>
              </div>
            ) : (
              cartItems.map((item, idx) => (
                <div
                  key={`${item.product.id}-${item.selectedSize}-${item.selectedColor.name}`}
                  className="bg-[#0A0A0A] border border-[#27272A] rounded-2xl p-4 flex gap-4 relative group"
                  id={`cart-item-${idx}`}
                >
                  {/* Thumbnail */}
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-20 h-24 object-cover rounded-xl bg-[#181818] border border-[#27272A]"
                    referrerPolicy="no-referrer"
                  />

                  {/* Details */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-black uppercase text-[#E50914]">
                          {item.product.brand}
                        </span>
                        <button
                          onClick={() => onRemoveItem(item.product.id, item.selectedSize, item.selectedColor.name)}
                          className="text-[#A1A1AA] hover:text-[#E50914] p-1 transition-colors"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <h4 className="font-extrabold text-xs text-white line-clamp-1 mt-0.5">
                        {item.product.name}
                      </h4>

                      <div className="text-[11px] text-[#A1A1AA] font-semibold mt-1 flex items-center gap-3">
                        <span>Size: <strong className="text-white">{item.selectedSize}</strong></span>
                        <span className="flex items-center gap-1">
                          Color: <span className="w-2.5 h-2.5 rounded-full inline-block border border-white/20" style={{ backgroundColor: item.selectedColor.hex }} />
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-[#27272A]">
                      {/* Quantity Controls */}
                      <div className="flex items-center bg-[#181818] border border-[#27272A] rounded-lg">
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.selectedSize, item.selectedColor.name, -1)}
                          className="px-2 py-1 text-white hover:bg-[#27272A] rounded-l-lg"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-3 font-mono font-bold text-xs text-white">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.selectedSize, item.selectedColor.name, 1)}
                          className="px-2 py-1 text-white hover:bg-[#27272A] rounded-r-lg"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Price */}
                      <span className="font-black text-sm text-white">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Cart Footer Summary */}
          {cartItems.length > 0 && (
            <div className="p-6 border-t border-[#27272A] bg-[#0A0A0A] space-y-4">
              
              {/* Promo Code Form */}
              <form onSubmit={handleApplyPromo} className="space-y-1">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Promo Code (e.g. STREET20)"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    className="flex-1 bg-[#181818] border border-[#27272A] focus:border-[#E50914] rounded-xl px-3 py-2 text-xs text-white uppercase placeholder-[#A1A1AA] focus:outline-none"
                    id="cart-promo-input"
                  />
                  <button
                    type="submit"
                    className="bg-[#27272A] hover:bg-[#E50914] text-white font-bold text-xs uppercase px-4 py-2 rounded-xl transition-colors"
                    id="apply-promo-btn"
                  >
                    Apply
                  </button>
                </div>

                {appliedPromo && (
                  <div className="text-xs text-emerald-400 font-bold flex items-center gap-1 pt-1">
                    <Check className="w-3.5 h-3.5" /> Code "{appliedPromo}" applied ($20 OFF)!
                  </div>
                )}
                {promoError && (
                  <div className="text-xs text-red-500 font-semibold pt-1">{promoError}</div>
                )}
              </form>

              {/* Price Calculation */}
              <div className="space-y-2 text-xs text-[#A1A1AA] font-bold uppercase">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="text-white font-mono">${subtotal.toFixed(2)}</span>
                </div>

                {discount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Discount (STREET20):</span>
                    <span className="font-mono">-${discount.toFixed(2)}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Express Shipping:</span>
                  <span className="text-white font-mono">{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                </div>

                <div className="flex justify-between text-base font-black text-white pt-2 border-t border-[#27272A]">
                  <span>Total Amount:</span>
                  <span className="text-[#E50914] font-mono">${total.toFixed(2)}</span>
                </div>
              </div>

              {/* Checkout CTA */}
              <button
                onClick={() => onProceedToCheckout(discount, appliedPromo || '')}
                className="w-full bg-[#E50914] hover:bg-[#CC0812] text-white font-black text-sm uppercase py-4 rounded-xl flex items-center justify-center gap-2 transition-all red-glow-lg"
                id="proceed-to-checkout-btn"
              >
                <span>PROCEED TO CHECKOUT</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <p className="text-[10px] text-center text-zinc-500 font-semibold">
                🔒 256-Bit Encrypted Secure Checkout • Instant Order Dispatch
              </p>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};
