import React, { useState } from 'react';
import { Zap, Send, Check, ShieldCheck, Truck, RotateCcw, Instagram, Twitter, Youtube } from 'lucide-react';

interface FooterProps {
  onOpenSizeChart: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenSizeChart }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#080808] border-t border-[#27272A] text-[#A1A1AA] pt-16 pb-12" id="main-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Newsletter Banner Row */}
        <div className="bg-[#181818] border border-[#27272A] rounded-3xl p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 red-glow-sm">
          <div className="max-w-xl space-y-2 text-center lg:text-left">
            <span className="text-xs font-black uppercase tracking-widest text-[#E50914] flex items-center justify-center lg:justify-start gap-1.5">
              <Zap className="w-4 h-4 fill-[#E50914]" /> VIP STREETWEAR DROP CLUB
            </span>
            <h3 className="text-2xl sm:text-3xl font-black uppercase text-white">
              GET 15% OFF YOUR FIRST HYPED DROP
            </h3>
            <p className="text-xs sm:text-sm text-[#A1A1AA]">
              Subscribe to get SMS & email drop lockers before Nike, Adidas, Puma, and Under Armour releases sell out.
            </p>
          </div>

          <form onSubmit={handleNewsletterSubmit} className="w-full lg:w-auto flex flex-col sm:flex-row gap-2 max-w-md">
            {subscribed ? (
              <div className="bg-emerald-600/20 border border-emerald-500 text-emerald-400 font-bold text-xs px-6 py-3.5 rounded-2xl flex items-center gap-2">
                <Check className="w-4 h-4" />
                <span>YOU'RE IN! DISCOUNT CODE "STREET20" UNLOCKED.</span>
              </div>
            ) : (
              <>
                <input
                  type="email"
                  required
                  placeholder="Enter your email address..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-[#0A0A0A] border border-[#27272A] focus:border-[#E50914] text-white text-xs rounded-2xl px-4 py-3.5 focus:outline-none min-w-[240px]"
                  id="newsletter-email-input"
                />
                <button
                  type="submit"
                  className="bg-[#E50914] hover:bg-[#CC0812] text-white font-black text-xs uppercase px-6 py-3.5 rounded-2xl flex items-center justify-center gap-2 transition-all red-glow-sm"
                  id="newsletter-subscribe-btn"
                >
                  <span>JOIN CLUB</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </>
            )}
          </form>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pt-6">
          
          {/* Brand Info */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-[#E50914] rounded-lg flex items-center justify-center font-black text-lg text-white">
                <Zap className="w-5 h-5 fill-white text-white" />
              </div>
              <span className="font-black text-xl tracking-tighter text-white">KINETIX</span>
            </div>
            <p className="text-xs leading-relaxed text-[#A1A1AA]">
              The premier destination for authentic multi-brand streetwear and high-performance sportswear. Featuring curated collections from Nike, Adidas, Puma, and Under Armour.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="w-9 h-9 rounded-xl bg-[#181818] border border-[#27272A] hover:border-[#E50914] text-white flex items-center justify-center transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-xl bg-[#181818] border border-[#27272A] hover:border-[#E50914] text-white flex items-center justify-center transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-xl bg-[#181818] border border-[#27272A] hover:border-[#E50914] text-white flex items-center justify-center transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-black text-xs uppercase tracking-wider text-white">Featured Brands</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#filter-controls-container" className="hover:text-white transition-colors">Nike Tech Fleece</a></li>
              <li><a href="#filter-controls-container" className="hover:text-white transition-colors">Adidas Y-3 & Originals</a></li>
              <li><a href="#filter-controls-container" className="hover:text-white transition-colors">Puma T7 Archives</a></li>
              <li><a href="#filter-controls-container" className="hover:text-white transition-colors">Under Armour Storm Cargo</a></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="space-y-3">
            <h4 className="font-black text-xs uppercase tracking-wider text-white">Customer Support</h4>
            <ul className="space-y-2 text-xs">
              <li><button onClick={onOpenSizeChart} className="hover:text-white transition-colors text-left">Size & Fit Guide</button></li>
              <li><a href="#announcement-bar" className="hover:text-white transition-colors">Shipping & Express Delivery</a></li>
              <li><a href="#announcement-bar" className="hover:text-white transition-colors">30-Day Free Returns</a></li>
              <li><a href="#announcement-bar" className="hover:text-white transition-colors">Authenticity Verification</a></li>
            </ul>
          </div>

          {/* Accepted Payments */}
          <div className="space-y-3">
            <h4 className="font-black text-xs uppercase tracking-wider text-white">Accepted Payments</h4>
            <div className="grid grid-cols-2 gap-2 text-[10px] font-mono font-bold">
              <span className="p-2 rounded-lg bg-[#181818] border border-[#27272A] text-center text-white">VISA</span>
              <span className="p-2 rounded-lg bg-[#181818] border border-[#27272A] text-center text-white">MASTERCARD</span>
              <span className="p-2 rounded-lg bg-[#181818] border border-[#27272A] text-center text-white">APPLE PAY</span>
              <span className="p-2 rounded-lg bg-[#181818] border border-[#27272A] text-center text-white">KLARNA</span>
            </div>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 border-t border-[#27272A] flex flex-col sm:flex-row items-center justify-between text-xs text-[#A1A1AA] gap-4">
          <p>© 2026 KINETIX STREETWEAR. ALL RIGHTS RESERVED. OFFICIAL NIKE, ADIDAS, PUMA & UNDER ARMOUR AUTHORIZED STORE INTERFACE.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white">PRIVACY POLICY</a>
            <a href="#" className="hover:text-white">TERMS OF SERVICE</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
