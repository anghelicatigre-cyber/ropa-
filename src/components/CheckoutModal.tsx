import React, { useState } from 'react';
import { X, CheckCircle, ShieldCheck, CreditCard, Lock, ArrowRight, Truck, Sparkles, Building2, PackageCheck } from 'lucide-react';
import { CartItem, UserOrder } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  discountAmount: number;
  promoCode: string;
  onOrderPlaced: (order: UserOrder) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  discountAmount,
  promoCode,
  onOrderPlaced
}) => {
  if (!isOpen) return null;

  const [step, setStep] = useState<'details' | 'confirmation'>('details');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'applepay' | 'klarna'>('card');
  const [formData, setFormData] = useState({
    fullName: 'Alex Streetwear',
    email: 'alex@streetstyle.com',
    address: '450 Fairfax Ave',
    city: 'Los Angeles',
    postalCode: '90036',
    country: 'United States',
    cardNumber: '•••• •••• •••• 4242',
    cardExpiry: '12/28',
    cardCvc: '888'
  });

  const [completedOrder, setCompletedOrder] = useState<UserOrder | null>(null);

  const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shipping = subtotal >= 150 || subtotal === 0 ? 0 : 15;
  const total = Math.max(0, subtotal - discountAmount + shipping);

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const newOrder: UserOrder = {
      orderId: 'KTX-' + Math.floor(100000 + Math.random() * 900000),
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      items: [...cartItems],
      subtotal,
      discount: discountAmount,
      shipping,
      total,
      shippingAddress: { ...formData },
      paymentMethod: paymentMethod.toUpperCase()
    };

    setCompletedOrder(newOrder);
    setStep('confirmation');
    onOrderPlaced(newOrder);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-md animate-fadeIn" id="checkout-modal-backdrop">
      <div className="relative bg-[#181818] border border-[#27272A] rounded-3xl max-w-2xl w-full p-6 sm:p-8 text-white shadow-2xl my-8" onClick={(e) => e.stopPropagation()}>
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-[#27272A] hover:bg-[#E50914] text-white transition-colors"
          id="close-checkout-btn"
        >
          <X className="w-5 h-5" />
        </button>

        {step === 'details' ? (
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-[#E50914] flex items-center justify-center text-white red-glow-sm">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl font-black uppercase tracking-wider text-white">Express Streetwear Checkout</h2>
                <p className="text-xs text-[#A1A1AA]">256-Bit SSL Encrypted Payment</p>
              </div>
            </div>

            <form onSubmit={handleSubmitOrder} className="space-y-6">
              {/* Shipping Information */}
              <div className="space-y-3">
                <h3 className="text-xs font-black uppercase text-[#E50914] tracking-widest flex items-center gap-1.5">
                  <Truck className="w-4 h-4" /> 1. Shipping Address
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] font-bold uppercase text-[#A1A1AA] block mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full bg-[#0A0A0A] border border-[#27272A] focus:border-[#E50914] rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold uppercase text-[#A1A1AA] block mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#0A0A0A] border border-[#27272A] focus:border-[#E50914] rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2">
                    <label className="text-[10px] font-bold uppercase text-[#A1A1AA] block mb-1">Street Address</label>
                    <input
                      type="text"
                      required
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      className="w-full bg-[#0A0A0A] border border-[#27272A] focus:border-[#E50914] rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold uppercase text-[#A1A1AA] block mb-1">City</label>
                    <input
                      type="text"
                      required
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full bg-[#0A0A0A] border border-[#27272A] focus:border-[#E50914] rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method Selection */}
              <div className="space-y-3 pt-2 border-t border-[#27272A]">
                <h3 className="text-xs font-black uppercase text-[#E50914] tracking-widest flex items-center gap-1.5">
                  <CreditCard className="w-4 h-4" /> 2. Payment Method
                </h3>

                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'card', name: 'Credit Card', sub: 'Visa/MC' },
                    { id: 'applepay', name: 'Apple Pay', sub: 'Instant' },
                    { id: 'klarna', name: 'Klarna', sub: '4 Payments' }
                  ].map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setPaymentMethod(m.id as any)}
                      className={`p-3 rounded-xl border text-center transition-all ${
                        paymentMethod === m.id
                          ? 'border-[#E50914] bg-[#E50914]/10 text-white red-glow-sm'
                          : 'border-[#27272A] bg-[#0A0A0A] text-[#A1A1AA] hover:text-white'
                      }`}
                    >
                      <span className="font-extrabold text-xs block">{m.name}</span>
                      <span className="text-[10px] text-zinc-500 font-mono block">{m.sub}</span>
                    </button>
                  ))}
                </div>

                {paymentMethod === 'card' && (
                  <div className="p-4 bg-[#0A0A0A] border border-[#27272A] rounded-2xl space-y-3 mt-3">
                    <div>
                      <label className="text-[10px] font-bold uppercase text-[#A1A1AA] block mb-1">Card Number</label>
                      <input
                        type="text"
                        value={formData.cardNumber}
                        onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                        className="w-full bg-[#181818] border border-[#27272A] rounded-xl px-3 py-2 text-xs font-mono text-white"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[10px] font-bold uppercase text-[#A1A1AA] block mb-1">Expiry Date</label>
                        <input
                          type="text"
                          value={formData.cardExpiry}
                          onChange={(e) => setFormData({ ...formData, cardExpiry: e.target.value })}
                          className="w-full bg-[#181818] border border-[#27272A] rounded-xl px-3 py-2 text-xs font-mono text-white"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold uppercase text-[#A1A1AA] block mb-1">CVC Code</label>
                        <input
                          type="text"
                          value={formData.cardCvc}
                          onChange={(e) => setFormData({ ...formData, cardCvc: e.target.value })}
                          className="w-full bg-[#181818] border border-[#27272A] rounded-xl px-3 py-2 text-xs font-mono text-white"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Order Total Breakdown */}
              <div className="bg-[#0A0A0A] border border-[#27272A] rounded-2xl p-4 space-y-2 text-xs font-bold uppercase">
                <div className="flex justify-between text-[#A1A1AA]">
                  <span>Subtotal ({cartItems.length} items):</span>
                  <span className="text-white font-mono">${subtotal.toFixed(2)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Discount ({promoCode}):</span>
                    <span className="font-mono">-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#A1A1AA]">
                  <span>Express Shipping:</span>
                  <span className="text-white font-mono">{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-base font-black text-white pt-2 border-t border-[#27272A]">
                  <span>Total Due Now:</span>
                  <span className="text-[#E50914] font-mono">${total.toFixed(2)}</span>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-[#E50914] hover:bg-[#CC0812] text-white font-black text-sm uppercase py-4 rounded-2xl flex items-center justify-center gap-2 transition-all red-glow-lg"
                id="place-order-btn"
              >
                <span>PLACE ORDER NOW • ${total.toFixed(2)}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          </div>
        ) : (
          /* Confirmation Step Ticket */
          <div className="py-6 text-center space-y-6" id="order-success-screen">
            <div className="w-20 h-20 bg-emerald-500/20 text-emerald-400 border border-emerald-500/50 rounded-full flex items-center justify-center mx-auto red-glow-sm">
              <CheckCircle className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <span className="bg-[#E50914] text-white font-black text-[10px] tracking-widest px-3 py-1 rounded-md uppercase">
                ORDER CONFIRMED & DISPATCHED
              </span>
              <h2 className="text-3xl font-black uppercase text-white tracking-tight">
                THANK YOU, {completedOrder?.shippingAddress.fullName.split(' ')[0]}!
              </h2>
              <p className="text-xs text-[#A1A1AA]">
                Your streetwear drop locker has been locked in. Confirmation email sent to <strong className="text-white">{completedOrder?.shippingAddress.email}</strong>.
              </p>
            </div>

            {/* Receipt Ticket Box */}
            <div className="bg-[#0A0A0A] border-2 border-dashed border-[#27272A] rounded-2xl p-6 text-left space-y-4 max-w-md mx-auto">
              <div className="flex justify-between items-center border-b border-[#27272A] pb-3">
                <span className="font-mono text-xs font-bold text-[#A1A1AA]">ORDER REF:</span>
                <span className="font-mono text-sm font-black text-[#E50914]">{completedOrder?.orderId}</span>
              </div>

              <div className="space-y-2 text-xs">
                <span className="font-bold text-white uppercase block">Purchased Items:</span>
                {completedOrder?.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between text-[#A1A1AA] text-xs">
                    <span>{item.quantity}x {item.product.name} ({item.selectedSize})</span>
                    <span className="font-mono text-white">${(item.product.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-[#27272A] pt-3 flex justify-between font-black text-sm text-white">
                <span>TOTAL PAID:</span>
                <span className="font-mono text-[#E50914]">${completedOrder?.total.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="bg-[#E50914] hover:bg-[#CC0812] text-white font-black text-xs uppercase px-8 py-3.5 rounded-xl transition-all"
              id="continue-shopping-after-order-btn"
            >
              CONTINUE SHOPPING
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
