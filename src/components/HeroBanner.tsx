import React, { useState, useEffect } from 'react';
import { ArrowRight, Flame, ShieldCheck, Truck, Zap, Award } from 'lucide-react';

interface HeroBannerProps {
  onShopClick: () => void;
  onBrandSelect: (brand: string) => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ onShopClick, onBrandSelect }) => {
  // Countdown Timer state
  const [timeLeft, setTimeLeft] = useState({ days: 2, hours: 14, minutes: 35, seconds: 48 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const brands = [
    { name: 'NIKE', tag: 'TECH FLEECE & ACG' },
    { name: 'ADIDAS', tag: 'ORIGINALS & Y-3' },
    { name: 'PUMA', tag: 'T7 ICONIC' },
    { name: 'UNDER ARMOUR', tag: 'STORM & UTILITY' },
  ];

  return (
    <section className="relative overflow-hidden bg-[#0A0A0A] border-b border-[#27272A]" id="hero-banner-section">
      {/* Background Image Container with Gradient Overlays */}
      <div className="relative min-h-[580px] lg:min-h-[640px] flex items-center justify-center">
        {/* Background Graphic Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/src/assets/images/streetwear_hero_banner_1784848924394.jpg"
            alt="Elevate Your Streetwear Outfit"
            className="w-full h-full object-cover object-center opacity-40 scale-105 filter brightness-90 saturate-125 transition-transform duration-1000 hover:scale-100"
            referrerPolicy="no-referrer"
          />
          {/* Gradients */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-[#0A0A0A]/60" />
        </div>

        {/* Content Overlay */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
          <div className="max-w-2xl space-y-6">
            
            {/* Live Drop Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#181818]/90 border border-[#E50914] text-xs font-black uppercase text-white tracking-widest red-glow-sm">
              <span className="w-2 h-2 rounded-full bg-[#E50914] animate-ping" />
              <span>LIMITED SEASON DROP 2026</span>
              <span className="text-[#A1A1AA]">•</span>
              <span className="text-[#E50914]">100% AUTHENTIC</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tighter text-white leading-[0.95]" id="hero-headline">
              ELEVATE YOUR <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E50914] via-red-500 to-white">
                STREETWEAR
              </span>
            </h1>

            {/* Sub-headline */}
            <p className="text-base sm:text-lg text-[#A1A1AA] font-medium max-w-xl leading-relaxed">
              Discover official urban athletic clothing from <strong className="text-white">Nike, Adidas, Puma,</strong> and <strong className="text-white">Under Armour</strong>. Premium heavy cottons, tech fleece jackets, and utility joggers engineered for the streets.
            </p>

            {/* CTA Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={onShopClick}
                className="bg-[#E50914] hover:bg-[#CC0812] text-white font-black text-sm uppercase px-8 py-4 rounded-xl flex items-center gap-3 transition-all transform hover:-translate-y-1 red-glow-lg shadow-2xl group"
                id="hero-shop-cta"
              >
                <span>SHOP COLLECTION</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => onBrandSelect('Nike')}
                className="bg-[#181818] hover:bg-[#27272A] border border-[#27272A] text-white font-bold text-sm uppercase px-6 py-4 rounded-xl transition-all hover:border-[#E50914] flex items-center gap-2"
                id="hero-nike-drop-cta"
              >
                <Zap className="w-4 h-4 text-[#E50914]" />
                <span>NIKE HEAT DROP</span>
              </button>
            </div>

            {/* Live Drop Countdown Box */}
            <div className="pt-4 border-t border-[#27272A]/80 max-w-md">
              <div className="flex items-center justify-between text-xs font-bold text-[#A1A1AA] uppercase mb-2">
                <span className="flex items-center gap-1.5 text-white">
                  <Flame className="w-4 h-4 text-[#E50914]" />
                  NEXT EXCLUSIVE DROP LOCKER
                </span>
                <span className="text-[#E50914]">DROPPING SOON</span>
              </div>
              <div className="grid grid-cols-4 gap-2 text-center" id="hero-countdown-timer">
                {[
                  { label: 'DAYS', val: timeLeft.days },
                  { label: 'HOURS', val: timeLeft.hours },
                  { label: 'MINS', val: timeLeft.minutes },
                  { label: 'SECS', val: timeLeft.seconds }
                ].map((item, idx) => (
                  <div key={idx} className="bg-[#181818] border border-[#27272A] rounded-lg p-2">
                    <span className="font-mono text-xl sm:text-2xl font-black text-white block">
                      {String(item.val).padStart(2, '0')}
                    </span>
                    <span className="text-[9px] font-bold text-[#A1A1AA] tracking-widest block">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Brand Logo Ticker Marquee Strip */}
      <div className="bg-[#181818] border-y border-[#27272A] py-3 overflow-hidden" id="brand-ticker-strip">
        <div className="flex items-center justify-around max-w-7xl mx-auto px-4 gap-6 text-xs font-black uppercase text-[#A1A1AA]">
          {brands.map((b) => (
            <button
              key={b.name}
              onClick={() => onBrandSelect(b.name)}
              className="flex items-center gap-2.5 hover:text-white transition-colors group cursor-pointer"
            >
              <Zap className="w-4 h-4 text-[#E50914] group-hover:scale-125 transition-transform" />
              <span className="text-sm font-black tracking-widest text-white group-hover:text-[#E50914] transition-colors">{b.name}</span>
              <span className="text-[10px] text-zinc-500 font-normal hidden sm:inline">[{b.tag}]</span>
            </button>
          ))}
        </div>
      </div>

      {/* Value Proposition Icons Strip */}
      <div className="bg-[#0A0A0A] py-4 border-b border-[#27272A]">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="flex items-center justify-center gap-2 text-xs font-bold text-white">
            <ShieldCheck className="w-4 h-4 text-[#E50914]" />
            <span>100% Authentic Brands</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-xs font-bold text-white">
            <Truck className="w-4 h-4 text-[#E50914]" />
            <span>Express Global Shipping</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-xs font-bold text-white">
            <Award className="w-4 h-4 text-[#E50914]" />
            <span>Hypebeast Verified Quality</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-xs font-bold text-white">
            <Zap className="w-4 h-4 text-[#E50914]" />
            <span>Same Day Dispatch</span>
          </div>
        </div>
      </div>
    </section>
  );
};
