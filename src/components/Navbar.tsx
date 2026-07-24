import React, { useState } from 'react';
import { ShoppingBag, Search, Heart, User, Menu, X, Zap, ChevronDown, Sparkles, Tag, ShieldCheck, Flame } from 'lucide-react';
import { BrandName } from '../types';

interface NavbarProps {
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenAccount: () => void;
  selectedBrand: string;
  onSelectBrand: (brand: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSelectCategory: (category: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onOpenAccount,
  selectedBrand,
  onSelectBrand,
  searchQuery,
  onSearchChange,
  onSelectCategory
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [brandsDropdownOpen, setBrandsDropdownOpen] = useState(false);

  const navLinks = [
    { label: 'New Drops', action: () => { onSelectCategory('All'); onSearchChange(''); } },
    { label: "Men's Clothing", action: () => { onSelectCategory('All'); } },
    { label: "Women's Clothing", action: () => { onSelectCategory('All'); } },
    { label: 'Sale / Offers', action: () => { onSelectCategory('All'); onSearchChange('SALE'); } },
  ];

  const brandList: BrandName[] = ['Nike', 'Adidas', 'Puma', 'Under Armour'];

  return (
    <header className="sticky top-0 z-40 bg-[#0A0A0A]/95 backdrop-blur-md border-b border-[#27272A]" id="main-header">
      {/* Top Announcement Bar */}
      <div className="bg-[#E50914] text-white text-xs font-bold py-1.5 px-4 text-center tracking-wider uppercase flex items-center justify-center gap-2" id="announcement-bar">
        <Flame className="w-3.5 h-3.5 animate-bounce" />
        <span>LIMITED STREETWEAR DROP • FREE EXPRESS SHIPPING OVER $150 • USE CODE <strong className="bg-black/30 px-1.5 py-0.5 rounded text-white">STREET20</strong> FOR $20 OFF</span>
        <Flame className="w-3.5 h-3.5 animate-bounce" />
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => { onSelectCategory('All'); onSelectBrand('All'); onSearchChange(''); }}
              className="flex items-center gap-2.5 group text-left focus:outline-none"
              id="brand-logo-btn"
            >
              <div className="w-10 h-10 bg-[#E50914] rounded-lg flex items-center justify-center font-black text-xl text-white transform -rotate-3 group-hover:rotate-0 transition-transform red-glow-sm">
                <Zap className="w-6 h-6 fill-white text-white" />
              </div>
              <div>
                <span className="font-black text-2xl tracking-tighter text-white block leading-none">
                  KINETIX
                </span>
                <span className="text-[10px] tracking-[0.25em] font-semibold text-[#A1A1AA] uppercase block">
                  STREETWEAR
                </span>
              </div>
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8" id="desktop-nav">
            {navLinks.map((link, idx) => (
              <button
                key={idx}
                onClick={link.action}
                className="text-sm font-bold uppercase tracking-wider text-[#A1A1AA] hover:text-white hover:text-[#E50914] transition-colors py-2 relative group"
                id={`nav-link-${idx}`}
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#E50914] group-hover:w-full transition-all duration-300"></span>
              </button>
            ))}

            {/* Brands Dropdown */}
            <div className="relative">
              <button
                onClick={() => setBrandsDropdownOpen(!brandsDropdownOpen)}
                onMouseEnter={() => setBrandsDropdownOpen(true)}
                className={`flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider py-2 transition-colors ${
                  selectedBrand !== 'All' ? 'text-[#E50914]' : 'text-[#A1A1AA] hover:text-white'
                }`}
                id="brands-dropdown-btn"
              >
                <span>Brands</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${brandsDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {brandsDropdownOpen && (
                <div
                  onMouseLeave={() => setBrandsDropdownOpen(false)}
                  className="absolute top-full left-0 w-52 bg-[#181818] border border-[#27272A] rounded-xl shadow-2xl p-2 z-50 mt-1"
                  id="brands-dropdown-menu"
                >
                  <button
                    onClick={() => { onSelectBrand('All'); setBrandsDropdownOpen(false); }}
                    className={`w-full text-left px-3 py-2 text-xs font-bold uppercase rounded-lg transition-colors flex items-center justify-between ${
                      selectedBrand === 'All' ? 'bg-[#E50914] text-white' : 'text-[#A1A1AA] hover:bg-[#27272A] hover:text-white'
                    }`}
                  >
                    <span>All Brands</span>
                    <Sparkles className="w-3.5 h-3.5" />
                  </button>
                  <div className="my-1 border-t border-[#27272A]" />
                  {brandList.map((brand) => (
                    <button
                      key={brand}
                      onClick={() => { onSelectBrand(brand); setBrandsDropdownOpen(false); }}
                      className={`w-full text-left px-3 py-2 text-xs font-bold uppercase rounded-lg transition-colors flex items-center justify-between ${
                        selectedBrand === brand ? 'bg-[#E50914] text-white' : 'text-[#A1A1AA] hover:bg-[#27272A] hover:text-white'
                      }`}
                      id={`brand-select-${brand.toLowerCase().replace(' ', '-')}`}
                    >
                      <span>{brand}</span>
                      <span className="text-[10px] text-zinc-400 font-mono">OFFICIAL</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Utilities & Search */}
          <div className="flex items-center gap-3" id="nav-utilities">
            {/* Inline Search Bar */}
            <div className="relative hidden md:block w-48 lg:w-64">
              <input
                type="text"
                placeholder="Search streetwear, Nike..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full bg-[#181818] border border-[#27272A] focus:border-[#E50914] text-white text-xs rounded-full py-2 pl-9 pr-8 focus:outline-none transition-all placeholder-[#A1A1AA]"
                id="search-input-desktop"
              />
              <Search className="w-4 h-4 text-[#A1A1AA] absolute left-3 top-1/2 -translate-y-1/2" />
              {searchQuery && (
                <button
                  onClick={() => onSearchChange('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#A1A1AA] hover:text-white text-xs"
                  id="clear-search-btn"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Search Icon Mobile */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="md:hidden p-2 text-[#A1A1AA] hover:text-white rounded-lg hover:bg-[#181818]"
              id="mobile-search-toggle"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Favorites / Wishlist */}
            <button
              onClick={onOpenWishlist}
              className="p-2 text-[#A1A1AA] hover:text-white hover:text-[#E50914] transition-colors relative rounded-lg hover:bg-[#181818]"
              title="Wishlist"
              id="wishlist-toggle-btn"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#E50914] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-pulse" id="wishlist-badge">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Account Profile */}
            <button
              onClick={onOpenAccount}
              className="p-2 text-[#A1A1AA] hover:text-white hover:text-[#E50914] transition-colors rounded-lg hover:bg-[#181818]"
              title="Account"
              id="account-modal-btn"
            >
              <User className="w-5 h-5" />
            </button>

            {/* Shopping Cart Button */}
            <button
              onClick={onOpenCart}
              className="bg-[#E50914] hover:bg-[#CC0812] text-white font-bold text-xs uppercase px-4 py-2.5 rounded-full flex items-center gap-2 transition-all transform hover:scale-105 red-glow-sm"
              id="shopping-cart-btn"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Cart</span>
              <span className="bg-black text-white font-black text-[11px] w-5 h-5 rounded-full flex items-center justify-center border border-white/20" id="cart-count-badge">
                {cartCount}
              </span>
            </button>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-[#A1A1AA] hover:text-white rounded-lg hover:bg-[#181818]"
              id="mobile-menu-toggle-btn"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Search Expandable */}
        {searchOpen && (
          <div className="md:hidden py-3 border-t border-[#27272A]" id="mobile-search-bar-container">
            <div className="relative">
              <input
                type="text"
                placeholder="Search Nike, Hoodies, Cargo..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full bg-[#181818] border border-[#E50914] text-white text-sm rounded-lg py-2.5 pl-10 pr-10 focus:outline-none"
                id="search-input-mobile"
              />
              <Search className="w-4 h-4 text-[#A1A1AA] absolute left-3.5 top-1/2 -translate-y-1/2" />
              {searchQuery && (
                <button
                  onClick={() => onSearchChange('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A1A1AA] hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-[#27272A] space-y-4" id="mobile-menu-drawer">
            <div className="flex flex-col space-y-2">
              <span className="text-xs font-bold text-[#A1A1AA] uppercase px-2">Navigation</span>
              {navLinks.map((link, idx) => (
                <button
                  key={idx}
                  onClick={() => { link.action(); setMobileMenuOpen(false); }}
                  className="text-left font-bold text-sm uppercase py-2 px-3 text-white hover:bg-[#181818] hover:text-[#E50914] rounded-lg transition-colors"
                >
                  {link.label}
                </button>
              ))}
            </div>

            <div className="border-t border-[#27272A] pt-3">
              <span className="text-xs font-bold text-[#A1A1AA] uppercase px-2 block mb-2">Featured Brands</span>
              <div className="grid grid-cols-2 gap-2">
                {brandList.map((brand) => (
                  <button
                    key={brand}
                    onClick={() => { onSelectBrand(brand); setMobileMenuOpen(false); }}
                    className={`py-2 px-3 text-xs font-bold uppercase rounded-lg border text-center transition-colors ${
                      selectedBrand === brand
                        ? 'border-[#E50914] bg-[#E50914] text-white'
                        : 'border-[#27272A] bg-[#181818] text-[#A1A1AA] hover:text-white'
                    }`}
                  >
                    {brand}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
