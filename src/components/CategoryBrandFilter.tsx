import React from 'react';
import { Filter, SlidersHorizontal, Sparkles, X, RotateCcw } from 'lucide-react';
import { CATEGORIES, BRANDS } from '../data/products';
import { ApparelSize } from '../types';

interface CategoryBrandFilterProps {
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  selectedBrand: string;
  onSelectBrand: (brand: string) => void;
  selectedSize: string;
  onSelectSize: (size: string) => void;
  sortBy: string;
  onSortChange: (sort: 'featured' | 'newest' | 'price-low' | 'price-high' | 'rating') => void;
  onlyOnSale: boolean;
  onToggleSale: () => void;
  onResetFilters: () => void;
  totalProductsCount: number;
}

export const CategoryBrandFilter: React.FC<CategoryBrandFilterProps> = ({
  selectedCategory,
  onSelectCategory,
  selectedBrand,
  onSelectBrand,
  selectedSize,
  onSelectSize,
  sortBy,
  onSortChange,
  onlyOnSale,
  onToggleSale,
  onResetFilters,
  totalProductsCount
}) => {
  const sizes: ApparelSize[] = ['S', 'M', 'L', 'XL', 'XXL'];

  const hasActiveFilters =
    selectedCategory !== 'All' ||
    selectedBrand !== 'All' ||
    selectedSize !== 'All' ||
    onlyOnSale;

  return (
    <div className="bg-[#0A0A0A] border-b border-[#27272A] pt-8 pb-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" id="filter-controls-container">
      
      {/* Category Chips Horizontal Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none" id="category-chips-strip">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full text-xs font-extrabold uppercase tracking-wider whitespace-nowrap transition-all flex items-center gap-2 border ${
                  isSelected
                    ? 'bg-[#E50914] text-white border-[#E50914] shadow-lg red-glow-sm scale-105'
                    : 'bg-[#181818] text-[#A1A1AA] border-[#27272A] hover:border-zinc-500 hover:text-white'
                }`}
                id={`category-chip-${cat.id.toLowerCase()}`}
              >
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Total match counter */}
        <div className="text-xs font-bold text-[#A1A1AA] uppercase flex items-center gap-2 shrink-0">
          <span className="text-white font-mono text-sm bg-[#181818] px-2.5 py-1 rounded-md border border-[#27272A]" id="products-count-badge">
            {totalProductsCount}
          </span>
          <span>Items Available</span>
        </div>
      </div>

      {/* Secondary Bar: Brand Badges & Size Filters & Sorting */}
      <div className="bg-[#181818] border border-[#27272A] rounded-2xl p-4 space-y-4">
        
        <div className="flex flex-wrap items-center justify-between gap-4">
          
          {/* Brand Badges Filter */}
          <div className="flex items-center gap-2 flex-wrap" id="brand-badges-filter">
            <span className="text-xs font-bold uppercase text-[#A1A1AA] mr-1 flex items-center gap-1">
              <Filter className="w-3.5 h-3.5 text-[#E50914]" /> Brand:
            </span>

            <button
              onClick={() => onSelectBrand('All')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-colors ${
                selectedBrand === 'All'
                  ? 'bg-white text-black'
                  : 'bg-[#27272A] text-[#A1A1AA] hover:text-white'
              }`}
              id="brand-filter-all"
            >
              All Brands
            </button>

            {BRANDS.map((b) => (
              <button
                key={b.name}
                onClick={() => onSelectBrand(b.name)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-black uppercase transition-all flex items-center gap-1.5 border ${
                  selectedBrand === b.name
                    ? 'bg-[#E50914] text-white border-[#E50914] shadow'
                    : 'bg-[#27272A]/70 text-[#A1A1AA] border-transparent hover:border-zinc-500 hover:text-white'
                }`}
                id={`brand-filter-${b.name.toLowerCase()}`}
              >
                <span>{b.name}</span>
              </button>
            ))}
          </div>

          {/* Size Filter Pills */}
          <div className="flex items-center gap-2 flex-wrap" id="size-filters-container">
            <span className="text-xs font-bold uppercase text-[#A1A1AA] mr-1">Size:</span>
            <button
              onClick={() => onSelectSize('All')}
              className={`w-8 h-8 rounded-md text-xs font-bold uppercase flex items-center justify-center transition-colors ${
                selectedSize === 'All' ? 'bg-white text-black' : 'bg-[#27272A] text-[#A1A1AA] hover:text-white'
              }`}
            >
              ALL
            </button>
            {sizes.map((sz) => (
              <button
                key={sz}
                onClick={() => onSelectSize(sz)}
                className={`w-8 h-8 rounded-md text-xs font-black uppercase flex items-center justify-center border transition-all ${
                  selectedSize === sz
                    ? 'bg-[#E50914] border-[#E50914] text-white'
                    : 'bg-[#27272A] border-transparent text-[#A1A1AA] hover:border-zinc-500 hover:text-white'
                }`}
                id={`size-filter-${sz.toLowerCase()}`}
              >
                {sz}
              </button>
            ))}
          </div>

        </div>

        {/* Sort & Sale Toggle & Reset */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#27272A]">
          
          <div className="flex items-center gap-3">
            {/* Sale Only Toggle */}
            <button
              onClick={onToggleSale}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-extrabold uppercase transition-all flex items-center gap-1.5 border ${
                onlyOnSale
                  ? 'bg-[#E50914] text-white border-[#E50914] red-glow-sm'
                  : 'bg-[#27272A] text-[#A1A1AA] border-transparent hover:text-white'
              }`}
              id="sale-only-toggle"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Sale / Discounted Only</span>
            </button>

            {/* Clear Filters Button */}
            {hasActiveFilters && (
              <button
                onClick={onResetFilters}
                className="text-xs font-bold text-[#E50914] hover:text-red-400 flex items-center gap-1 transition-colors px-2 py-1"
                id="reset-filters-btn"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Filters</span>
              </button>
            )}
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-[#A1A1AA]" />
            <span className="text-xs font-bold uppercase text-[#A1A1AA]">Sort By:</span>
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as any)}
              className="bg-[#27272A] border border-[#3F3F46] text-white text-xs font-bold rounded-lg px-3 py-1.5 focus:outline-none focus:border-[#E50914]"
              id="sort-by-select"
            >
              <option value="featured">Featured Drops</option>
              <option value="newest">Newest Arrivals</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>

        </div>

      </div>

    </div>
  );
};
