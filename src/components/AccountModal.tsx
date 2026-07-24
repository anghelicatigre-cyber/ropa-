import React, { useState } from 'react';
import { X, User, Package, Heart, LogOut, Check, ShieldCheck, Mail } from 'lucide-react';
import { UserOrder } from '../types';

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderHistory: UserOrder[];
}

export const AccountModal: React.FC<AccountModalProps> = ({ isOpen, onClose, orderHistory }) => {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState<'profile' | 'orders'>('profile');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn" id="account-modal-backdrop">
      <div className="relative bg-[#181818] border border-[#27272A] rounded-3xl max-w-lg w-full p-6 text-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-[#27272A] hover:bg-[#E50914] text-white transition-colors"
          id="close-account-modal-btn"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-[#E50914] flex items-center justify-center font-black text-xl text-white red-glow-sm">
            <User className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-black uppercase text-white">VIP Streetwear Account</h3>
            <span className="text-xs text-[#E50914] font-bold uppercase tracking-wider">HYPEBEAST STATUS: GOLD</span>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex bg-[#0A0A0A] p-1 rounded-xl border border-[#27272A] mb-6">
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex-1 py-2 text-xs font-black uppercase rounded-lg transition-all ${
              activeTab === 'profile' ? 'bg-[#E50914] text-white' : 'text-[#A1A1AA] hover:text-white'
            }`}
          >
            Profile Info
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`flex-1 py-2 text-xs font-black uppercase rounded-lg transition-all ${
              activeTab === 'orders' ? 'bg-[#E50914] text-white' : 'text-[#A1A1AA] hover:text-white'
            }`}
          >
            Order History ({orderHistory.length})
          </button>
        </div>

        {activeTab === 'profile' ? (
          <div className="space-y-4 text-xs">
            <div className="bg-[#0A0A0A] border border-[#27272A] rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-[#27272A] pb-2">
                <span className="font-bold text-[#A1A1AA]">MEMBER NAME:</span>
                <span className="font-extrabold text-white">Alex Streetwear</span>
              </div>
              <div className="flex items-center justify-between border-b border-[#27272A] pb-2">
                <span className="font-bold text-[#A1A1AA]">EMAIL:</span>
                <span className="font-extrabold text-white">alex@streetstyle.com</span>
              </div>
              <div className="flex items-center justify-between border-b border-[#27272A] pb-2">
                <span className="font-bold text-[#A1A1AA]">FAVORITE BRANDS:</span>
                <span className="font-extrabold text-[#E50914]">NIKE, ADIDAS, PUMA</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#A1A1AA]">EARNED DROPS REWARD:</span>
                <span className="font-mono font-bold text-emerald-400">$20 OFF UNLOCKED</span>
              </div>
            </div>

            <div className="p-4 bg-[#E50914]/10 border border-[#E50914]/40 rounded-2xl text-xs space-y-1">
              <span className="font-black text-[#E50914] uppercase block">🔥 VIP DROP NOTIFICATIONS ACTIVE</span>
              <p className="text-[#A1A1AA]">You are priority-queued for early access to the upcoming Nike Tech Fleece and Adidas Y-3 drops.</p>
            </div>
          </div>
        ) : (
          <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
            {orderHistory.length === 0 ? (
              <div className="py-10 text-center text-[#A1A1AA] space-y-2">
                <Package className="w-8 h-8 mx-auto text-zinc-600" />
                <p className="text-xs font-bold uppercase text-white">No past orders found</p>
                <p className="text-[11px]">When you place orders, your receipt tickets and tracking will show up here.</p>
              </div>
            ) : (
              orderHistory.map((ord) => (
                <div key={ord.orderId} className="bg-[#0A0A0A] border border-[#27272A] rounded-2xl p-4 space-y-2">
                  <div className="flex justify-between items-center text-xs font-bold">
                    <span className="text-[#E50914] font-mono">{ord.orderId}</span>
                    <span className="text-[#A1A1AA]">{ord.date}</span>
                  </div>
                  <div className="text-xs text-white">
                    {ord.items.map(i => `${i.quantity}x ${i.product.name} (${i.selectedSize})`).join(', ')}
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t border-[#27272A] text-xs font-black">
                    <span className="text-emerald-400 uppercase">DISPATCHED</span>
                    <span className="font-mono text-white">${ord.total.toFixed(2)}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

      </div>
    </div>
  );
};
