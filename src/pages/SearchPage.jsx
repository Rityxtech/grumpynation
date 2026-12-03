import React, { useState } from 'react';
import { Search, X, ArrowLeft, Clock, Sparkles, SlidersHorizontal } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { PRODUCTS, CATEGORIES } from '../data/products';
import { ProductCard } from '../components/ui/ProductCard';

export const SearchPage = () => {
  const {
    searchQuery,
    setSearchQuery,
    navigateTo,
    openPdp
  } = useShop();

  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState('relevance');
  const [recentSearches, setRecentSearches] = useState([
    'Cashmere',
    'Derby Shoes',
    'Crossbody Bag',
    'Wool Coat',
    'Sunglasses',
    'Chelsea Boots'
  ]);

  const removeRecent = (term) => {
    setRecentSearches((prev) => prev.filter((t) => t !== term));
  };

  const handleSelectTerm = (term) => {
    setSearchQuery(term);
    if (!recentSearches.includes(term)) {
      setRecentSearches((prev) => [term, ...prev].slice(0, 8));
    }
  };

  const query = searchQuery.trim().toLowerCase();

  const matchingProducts = PRODUCTS.filter((p) => {
    const matchesCat = categoryFilter === 'all' || p.category === categoryFilter;
    if (!matchesCat) return false;
    if (!query) return true;
    return (
      p.name.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query) ||
      p.subCategory.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query) ||
      p.colors.some((c) => c.name.toLowerCase().includes(query))
    );
  }).sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0;
  });

  const recentlyViewed = [PRODUCTS[0], PRODUCTS[1], PRODUCTS[2], PRODUCTS[4]];

  return (
    <div className="min-h-screen py-4 sm:py-6 w-full max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12 space-y-6">
      
      {/* Top Bar */}
      <div className="flex items-center justify-between pb-3 border-b border-[#EAE9E4]">
        <button
          type="button"
          onClick={() => navigateTo('shop')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-neutral-600 hover:text-black transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Browse All Pieces</span>
        </button>

        <span className="text-xs font-mono text-neutral-500">
          {query
            ? `${matchingProducts.length} ${matchingProducts.length === 1 ? 'result' : 'results'} for "${searchQuery}"`
            : `${PRODUCTS.length} curated pieces indexed`}
        </span>
      </div>

      {/* Search Input Card */}
      <div className="bg-white rounded-2xl p-4 sm:p-6 border border-[#E8E8E4] shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#C8A45D] font-bold block">
              Atelier Catalog Search
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-normal text-[#0B0B0B]">
              Find Your Silhouette
            </h1>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search cashmere pullovers, lug-sole derbies, leather bags, colors..."
            autoFocus
            className="w-full h-12 sm:h-13 pl-11 pr-11 bg-[#FAF9F6] border border-[#E5E4DE] rounded-xl text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-black transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 h-7 w-7 rounded-full bg-neutral-200/70 hover:bg-neutral-300 text-neutral-700 flex items-center justify-center transition-colors"
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Category Filter Pills + Sort */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategoryFilter(cat.id)}
                className={`h-8 px-3.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                  categoryFilter === cat.id
                    ? 'bg-black text-white shadow-sm'
                    : 'bg-[#FAF9F6] text-neutral-700 border border-[#E5E4DE] hover:border-black'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-neutral-500 hidden sm:inline">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="h-8 px-3 bg-[#FAF9F6] border border-[#E5E4DE] rounded-lg text-xs font-semibold text-neutral-900 focus:outline-none focus:border-black cursor-pointer"
            >
              <option value="relevance">Relevance</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>
      </div>

      {/* Discovery Section (Visible when search input is empty) */}
      {!query && (
        <div className="space-y-6">
          {/* Recent Searches (Inspired by Image 3 Insightlancer) */}
          {recentSearches.length > 0 && (
            <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E8E8E4]">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-neutral-800 flex items-center gap-1.5">
                  <Clock size={14} className="text-neutral-500" />
                  <span>Recent Searches</span>
                </h2>
                <button
                  type="button"
                  onClick={() => setRecentSearches([])}
                  className="text-xs font-medium text-neutral-500 hover:text-black underline underline-offset-4"
                >
                  Clear All
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {recentSearches.map((term) => (
                  <div
                    key={term}
                    className="inline-flex items-center gap-1.5 pl-3.5 pr-2 py-1.5 rounded-full bg-[#FAF9F6] border border-[#E5E4DE] hover:border-black transition-colors text-xs text-neutral-800"
                  >
                    <button
                      type="button"
                      onClick={() => handleSelectTerm(term)}
                      className="font-medium hover:text-black"
                    >
                      {term}
                    </button>
                    <button
                      type="button"
                      onClick={() => removeRecent(term)}
                      className="p-0.5 text-neutral-400 hover:text-black rounded-full"
                      aria-label={`Remove ${term}`}
                    >
                      <X size={12} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Recently Viewed Horizontal Strip */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display text-xl sm:text-2xl font-normal text-[#0B0B0B]">
                Recently Viewed
              </h2>
              <button
                type="button"
                onClick={() => navigateTo('shop')}
                className="text-xs font-semibold uppercase tracking-wider text-neutral-700 hover:text-black"
              >
                View All →
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {recentlyViewed.map((item) => (
                <div
                  key={item.id}
                  onClick={() => openPdp(item)}
                  className="bg-white p-3 rounded-2xl border border-[#E8E8E4] hover:border-black hover:shadow-md transition-all cursor-pointer flex items-center gap-3.5"
                >
                  <img
                    src={item.images[0]}
                    alt={item.name}
                    className="w-16 h-20 object-cover rounded-xl bg-neutral-100 shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <span className="text-[10px] font-mono uppercase text-neutral-400 block">
                      {item.category}
                    </span>
                    <h3 className="text-xs sm:text-sm font-semibold text-neutral-900 truncate">
                      {item.name}
                    </h3>
                    <div className="flex items-center justify-between mt-1.5">
                      <span className="text-xs sm:text-sm font-bold text-neutral-900">
                        ?{Number(item.price).toLocaleString('en-NG')}
                      </span>
                      <span className="text-[11px] font-mono text-neutral-500">
                        <span className="text-amber-500">★</span> {item.rating}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Matching Results / Popular Grid */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display text-xl sm:text-2xl font-normal text-[#0B0B0B] flex items-center gap-2">
            {query ? `Search Results (${matchingProducts.length})` : 'Popular in the Atelier'}
          </h2>
        </div>

        {matchingProducts.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#E8E8E4] py-14 px-4 text-center">
            <Sparkles size={28} className="mx-auto text-neutral-400 mb-3" />
            <h3 className="font-display text-2xl text-neutral-900">
              No pieces matched &ldquo;{searchQuery}&rdquo;
            </h3>
            <p className="text-xs text-neutral-500 mt-1 mb-5">
              Try searching for &ldquo;Cashmere&rdquo;, &ldquo;Leather&rdquo;, &ldquo;Derby&rdquo;, or clear your category filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setCategoryFilter('all');
              }}
              className="px-6 py-2.5 bg-black text-white text-xs font-semibold uppercase tracking-wider rounded-full"
            >
              Reset Search
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-4 md:gap-5">
            {matchingProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>

    </div>
  );
};
