import React, { useState, useEffect } from 'react';
import { SlidersHorizontal, X, RotateCcw, ChevronLeft, ChevronRight, ArrowUp } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { PRODUCTS, CATEGORIES } from '../data/products';
import { ProductCard } from '../components/ui/ProductCard';

export const ShopPage = () => {
  const {
    selectedCategory,
    setSelectedCategory,
    priceRange,
    setPriceRange,
    sortBy,
    setSortBy
  } = useShop();

  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [selectedColorFilter, setSelectedColorFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, priceRange, selectedColorFilter, sortBy]);

  // Filter Logic
  const filteredProducts = PRODUCTS.filter((product) => {
    // Category match
    const categoryMatch = selectedCategory === 'all' || product.category === selectedCategory;
    // Price match
    const priceMatch = product.price >= priceRange[0] && product.price <= priceRange[1];
    // Color match
    const colorMatch = selectedColorFilter === 'all' || product.colors.some(c => c.name.toLowerCase().includes(selectedColorFilter.toLowerCase()));

    return categoryMatch && priceMatch && colorMatch;
  }).sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0; // featured default
  });

  const availableColors = [
    { label: 'All', value: 'all', hex: '#E0E0E0' },
    { label: 'Black', value: 'black', hex: '#111111' },
    { label: 'Olive', value: 'olive', hex: '#6B7A60' },
    { label: 'Alabaster', value: 'alabaster', hex: '#ECEBE4' },
    { label: 'Biscuit', value: 'biscuit', hex: '#C7AB8D' },
    { label: 'Brass', value: 'brass', hex: '#C5A059' },
  ];

  const resetFilters = () => {
    setSelectedCategory('all');
    setPriceRange([100, 1200]);
    setSelectedColorFilter('all');
    setSortBy('featured');
  };

  return (
    <div className="min-h-screen py-4 sm:py-5 w-full max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
      
      {/* 1. COMPACT EDITORIAL HEADER */}
      <div className="pb-3 border-b border-[#EAE9E4]">
        <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-neutral-500 mb-1">
          <span>Atelier Archive</span>
          <span>/</span>
          <span className="text-black font-semibold">Capsule 01</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl 2xl:text-4xl font-normal text-[#0B0B0B]">
              The Haute Collection
            </h1>
            <p className="text-xs sm:text-sm text-neutral-600 mt-1 leading-relaxed">
              Tailored outerwear, French calfskin footwear, and leather goods ready for dispatch.
            </p>
          </div>

          <span className="text-xs font-mono text-neutral-500">
            Showing {filteredProducts.length} of {PRODUCTS.length} curated pieces
          </span>
        </div>
      </div>

      {/* 2. COMPACT CATEGORY PILLS BAR */}
      <div className="py-3.5 flex items-center gap-2 overflow-x-auto no-scrollbar border-b border-[#EAE9E4]">
        {CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`h-9 px-4.5 rounded-full text-xs font-medium tracking-wide whitespace-nowrap transition-all flex items-center gap-2 shrink-0 ${
                isActive
                  ? 'bg-black text-white shadow-sm'
                  : 'bg-white text-neutral-700 hover:bg-[#F0EFEA] border border-[#E5E4DE]'
              }`}
            >
              <span>{cat.label}</span>
              <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                isActive ? 'bg-neutral-800 text-neutral-300' : 'bg-neutral-100 text-neutral-500'
              }`}>
                {cat.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* 3. TIGHT FLOATING FILTER & SORT BAR */}
      <div className="py-3 flex flex-wrap items-center justify-between gap-3">
        {/* Desktop Filter Pills */}
        <div className="hidden md:flex items-center gap-2.5">
          {/* Color Filter */}
          <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-xl border border-[#E5E4DE] text-xs">
            <span className="text-neutral-500 font-medium text-[11px]">Palette:</span>
            <div className="flex items-center gap-1.5">
              {availableColors.map((color) => (
                <button
                  key={color.value}
                  onClick={() => setSelectedColorFilter(color.value)}
                  className={`h-3.5 w-3.5 rounded-full border border-black/20 transition-transform ${
                    selectedColorFilter === color.value ? 'ring-2 ring-black scale-110' : 'hover:scale-105'
                  }`}
                  style={{ backgroundColor: color.hex }}
                  title={color.label}
                />
              ))}
            </div>
          </div>

          {/* Price Selector */}
          <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-xl border border-[#E5E4DE] text-xs">
            <span className="text-neutral-500 font-medium text-[11px]">Max:</span>
            <span className="font-semibold text-neutral-900 text-xs">${priceRange[1]}</span>
            <input
              type="range"
              min="200"
              max="1200"
              step="50"
              value={priceRange[1]}
              onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
              className="w-24 accent-black cursor-pointer"
            />
          </div>

          {/* Reset Action */}
          {(selectedCategory !== 'all' || selectedColorFilter !== 'all' || priceRange[1] < 1200) && (
            <button
              onClick={resetFilters}
              className="flex items-center gap-1 text-xs text-neutral-500 hover:text-black py-1.5 px-3 rounded-lg hover:bg-neutral-100 transition-colors"
            >
              <RotateCcw size={12} />
              <span>Reset</span>
            </button>
          )}
        </div>

        {/* Mobile Filter Sheet Trigger Button */}
        <button
          onClick={() => setMobileFilterOpen(true)}
          className="md:hidden flex items-center gap-2 px-3.5 py-2 bg-white border border-[#E5E4DE] rounded-xl text-xs font-semibold text-neutral-800 shadow-sm"
        >
          <SlidersHorizontal size={14} />
          <span>Filters & Tiers</span>
        </button>

        {/* Sort Dropdown */}
        <div className="flex items-center gap-2">
          <span className="hidden sm:inline text-xs text-neutral-500 font-medium">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-white border border-[#E5E4DE] rounded-xl px-3 py-1.5 text-xs font-semibold text-neutral-900 focus:outline-none focus:border-black cursor-pointer"
          >
            <option value="featured">Featured Runway</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      {/* 4. DENSE WIDESCREEN PRODUCT GRID */}
      {filteredProducts.length === 0 ? (
        <div className="py-16 text-center">
          <h3 className="font-display text-2xl text-neutral-800">No matching creations found</h3>
          <p className="text-xs text-neutral-500 mt-1 mb-4">
            Try adjusting your color palette or price range criteria.
          </p>
          <button
            onClick={resetFilters}
            className="px-5 py-2.5 bg-black text-white text-xs font-semibold rounded-full hover:bg-neutral-800"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <>
          {(() => {
            const totalPages = Math.max(1, Math.ceil(filteredProducts.length / itemsPerPage));
            const safePage = Math.min(currentPage, totalPages);
            const startIdx = (safePage - 1) * itemsPerPage;
            const paginatedProducts = filteredProducts.slice(startIdx, startIdx + itemsPerPage);
            const showingEnd = Math.min(startIdx + itemsPerPage, filteredProducts.length);

            const goToPage = (page) => {
              setCurrentPage(page);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            };

            return (
              <>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5 mt-2">
                  {paginatedProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                {/* 5. CATALOG PAGINATION & PAGE NAVIGATION BAR */}
                <div className="mt-6 pt-5 border-t border-[#EAE9E4] flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-xs font-mono text-neutral-500">
                    Showing <strong className="text-neutral-900">{startIdx + 1}–{showingEnd}</strong> of{' '}
                    <strong className="text-neutral-900">{filteredProducts.length}</strong> pieces
                  </div>

                  <nav aria-label="Catalog pagination" className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={safePage === 1}
                      onClick={() => goToPage(safePage - 1)}
                      className="h-9 px-3 rounded-xl border border-[#E5E4DE] bg-white text-xs font-medium text-neutral-700 hover:border-black hover:text-black disabled:opacity-40 disabled:pointer-events-none transition-colors flex items-center gap-1"
                    >
                      <ChevronLeft size={14} />
                      <span>Prev</span>
                    </button>

                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                      <button
                        key={pageNum}
                        type="button"
                        onClick={() => goToPage(pageNum)}
                        className={`h-9 w-9 rounded-xl text-xs font-mono font-semibold transition-all ${
                          safePage === pageNum
                            ? 'bg-black text-white shadow-sm'
                            : 'bg-white text-neutral-700 border border-[#E5E4DE] hover:border-black'
                        }`}
                      >
                        {pageNum}
                      </button>
                    ))}

                    <button
                      type="button"
                      disabled={safePage === totalPages}
                      onClick={() => goToPage(safePage + 1)}
                      className="h-9 px-3 rounded-xl border border-[#E5E4DE] bg-white text-xs font-medium text-neutral-700 hover:border-black hover:text-black disabled:opacity-40 disabled:pointer-events-none transition-colors flex items-center gap-1"
                    >
                      <span>Next</span>
                      <ChevronRight size={14} />
                    </button>
                  </nav>

                  <button
                    type="button"
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="h-9 px-3.5 rounded-xl border border-[#E5E4DE] bg-white text-xs font-semibold text-neutral-800 hover:border-black transition-colors flex items-center gap-1.5"
                  >
                    <span>Top</span>
                    <ArrowUp size={13} />
                  </button>
                </div>
              </>
            );
          })()}
        </>
      )}

      {/* 6. MOBILE FILTER BOTTOM SHEET */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex flex-col justify-end">
          <div
            onClick={() => setMobileFilterOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
          />

          <div 
            className="relative bg-white w-full max-h-[85vh] rounded-t-[32px] p-6 shadow-2xl overflow-y-auto overscroll-contain animate-in slide-in-from-bottom duration-300 z-10"
            style={{ overscrollBehavior: 'contain' }}
          >
            <div className="w-12 h-1 bg-neutral-300 rounded-full mx-auto mb-6" />

            <div className="flex items-center justify-between pb-4 border-b border-neutral-100">
              <h3 className="font-display text-xl font-normal text-neutral-900">
                Filters & Attributes
              </h3>
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="p-1 text-neutral-500 hover:text-black"
              >
                <X size={20} />
              </button>
            </div>

            <div className="py-5 border-b border-neutral-100">
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-neutral-800">
                  Price Limit
                </span>
                <span className="text-sm font-bold text-neutral-900">
                  Up to ${priceRange[1]}
                </span>
              </div>
              <input
                type="range"
                min="200"
                max="1200"
                step="50"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                className="w-full accent-black cursor-pointer"
              />
            </div>

            <div className="py-5 border-b border-neutral-100">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-800 block mb-3">
                Palette & Material Color
              </span>
              <div className="flex flex-wrap gap-2.5">
                {availableColors.map((color) => (
                  <button
                    key={color.value}
                    onClick={() => setSelectedColorFilter(color.value)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium border flex items-center gap-2 transition-all ${
                      selectedColorFilter === color.value
                        ? 'bg-black text-white border-black'
                        : 'bg-white text-neutral-800 border-neutral-200'
                    }`}
                  >
                    <span 
                      className="h-3 w-3 rounded-full border border-black/20"
                      style={{ backgroundColor: color.hex }}
                    />
                    <span>{color.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-6 flex gap-3">
              <button
                onClick={() => {
                  resetFilters();
                  setMobileFilterOpen(false);
                }}
                className="flex-1 h-11 rounded-xl border border-neutral-300 text-xs font-semibold uppercase tracking-wider text-neutral-800"
              >
                Reset
              </button>
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="flex-1 h-11 rounded-xl bg-black text-white text-xs font-semibold uppercase tracking-wider shadow-lg"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
