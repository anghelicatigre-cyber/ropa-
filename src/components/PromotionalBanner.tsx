import React, { useState } from 'react';
import { Tag, Sparkles, Copy, Check, Flame, ArrowRight } from 'lucide-react';

interface PromotionalBannerProps {
  onExploreDrop: () => void;
}

export const PromotionalBanner: React.FC<PromotionalBannerProps> = ({ onExploreDrop }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyCode = () => {
    navigator.clipboard.writeText('STREET20');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative my-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="promotional-banner-section">
      <div className="relative rounded-3xl overflow-hidden border border-[#E50914] bg-[#0A0A0A] shadow-2xl red-glow-lg">
        
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="/src/assets/images/streetwear_promo_banner_1784848935927.jpg"
            alt="Exclusive Seasonal Drop Promo"
            className="w-full h-full object-cover object-center opacity-30"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-[#0A0A0A]/90 to-transparent" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 p-8 sm:p-12 lg:p-16 max-w-2xl space-y-6">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E50914] text-white text-xs font-black uppercase tracking-widest">
            <Flame className="w-4 h-4 animate-bounce" />
            <span>MID-SEASON HEAT DROP</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tighter text-white leading-tight">
            TAKE <span className="text-[#E50914]">$20 OFF</span> YOUR FIRST STREETWEAR ORDER
          </h2>

          <p className="text-sm sm:text-base text-[#A1A1AA] font-medium leading-relaxed">
            Upgrade your urban rotation with official drops from Nike Tech Fleece, Adidas Y-3, Puma T7, and Under Armour Cargo. Valid on all orders over $100.
          </p>

          {/* Promo Code Box */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <div className="bg-[#181818] border-2 border-dashed border-[#E50914] rounded-xl px-5 py-3 flex items-center gap-4">
              <Tag className="w-5 h-5 text-[#E50914]" />
              <div>
                <span className="text-[10px] text-[#A1A1AA] font-bold uppercase block">Use Promo Code</span>
                <span className="font-mono text-xl font-black text-white tracking-widest">STREET20</span>
              </div>
              <button
                onClick={handleCopyCode}
                className="ml-2 bg-[#27272A] hover:bg-white hover:text-black text-white p-2 rounded-lg transition-colors text-xs font-bold flex items-center gap-1"
                title="Copy Promo Code"
                id="copy-promo-code-btn"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'COPIED!' : 'COPY'}</span>
              </button>
            </div>

            <button
              onClick={onExploreDrop}
              className="bg-[#E50914] hover:bg-[#CC0812] text-white font-black text-xs uppercase tracking-wider px-8 py-4 rounded-xl flex items-center gap-2 transition-all transform hover:scale-105 shadow-xl red-glow-sm"
              id="promo-explore-btn"
            >
              <span>EXPLORE DROPS</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
