import React, { useState } from 'react';
import {
  Search, ShoppingBag, Heart, Menu, X, ArrowRight, Truck, User, LogOut,
  Home, Compass, Sparkles, Package, Info, Shirt, Footprints, Briefcase, Glasses, ChevronRight
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { PRODUCTS } from '../../data/products';

export const Navbar = () => {
  const {
    activePage,
    navigateTo,
    cartCount,
    wishlist,
    setIsCartOpen,
    isSearchOpen,
    setIsSearchOpen,
    searchQuery,
    setSearchQuery,
    openPdp,
    user,
    logout,
    selectedCategory,
    setSelectedCategory
  } = useShop();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Search filtered results
  const searchResults = searchQuery.trim() === '' ? [] : PRODUCTS.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.subCategory.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      {/* Top Announcement Strip (Full Fluid Widescreen, 1-line compact on mobile) */}
      <aside aria-label="Announcement" className="bg-[#0B0B0B] text-white py-1.5 sm:py-2 px-3 sm:px-6 lg:px-8 xl:px-10 2xl:px-12 text-[10px] sm:text-[11px] font-mono tracking-wide sm:tracking-wider">
        <div className="w-full flex items-center justify-between">
          <div className="hidden sm:flex items-center gap-2 text-neutral-300">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C8A45D]" />
            <span>LUXURY APPAREL • FOOTWEAR • LEATHER GOODS</span>
          </div>

          <div className="w-full sm:w-auto text-center flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap">
            <Truck size={12} className="text-[#C8A45D] shrink-0" />
            <span className="sm:hidden">
              Free Express Delivery Over <strong className="text-white">?500,000</strong>
            </span>
            <span className="hidden sm:inline">
              Complimentary Express Delivery on Orders Over <strong className="text-white">?500,000</strong>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-4 text-neutral-300">
            <button
              onClick={() => navigateTo('orders')}
              className="hover:text-white transition-colors"
            >
              My Orders
            </button>
            <span className="text-neutral-700">|</span>
            <button 
              onClick={() => navigateTo('order-tracking')}
              className="hover:text-white transition-colors flex items-center gap-1"
            >
              <span>Track Order</span>
              <ArrowRight size={11} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Sticky Glass Navigation Bar (Fluid Widescreen) */}
      <header className="sticky top-0 z-40 w-full glass-nav border-b border-[#EAE9E4] transition-all">
        <div className="w-full px-3 sm:px-6 lg:px-8 xl:px-10 2xl:px-12 h-13 sm:h-15 flex items-center justify-between gap-2">
          
          {/* Left: Mobile Menu Trigger & Desktop Nav Links */}
          <div className="flex items-center gap-6 xl:gap-10">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 -ml-2 text-neutral-800 hover:text-black"
              aria-label="Open mobile navigation"
            >
              <Menu size={22} />
            </button>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-8 xl:gap-10 text-xs font-semibold uppercase tracking-wider text-neutral-700">
              <button
                onClick={() => navigateTo('home')}
                className={`py-1 transition-colors hover:text-black relative ${
                  activePage === 'home' ? 'text-black font-bold' : ''
                }`}
              >
                Runway
                {activePage === 'home' && (
                  <span className="absolute bottom-0 inset-x-0 h-0.5 bg-black rounded-full" />
                )}
              </button>

              <button
                onClick={() => navigateTo('shop')}
                className={`py-1 transition-colors hover:text-black relative ${
                  activePage === 'shop' ? 'text-black font-bold' : ''
                }`}
              >
                The Collection
                {activePage === 'shop' && (
                  <span className="absolute bottom-0 inset-x-0 h-0.5 bg-black rounded-full" />
                )}
              </button>

              <button
                onClick={() => navigateTo('lookbook')}
                className={`py-1 transition-colors hover:text-black relative ${
                  activePage === 'lookbook' ? 'text-black font-bold' : ''
                }`}
              >
                Shop The Look
                {activePage === 'lookbook' && (
                  <span className="absolute bottom-0 inset-x-0 h-0.5 bg-black rounded-full" />
                )}
              </button>

              <button
                onClick={() => navigateTo('order-tracking')}
                className={`py-1 transition-colors hover:text-black flex items-center gap-1.5 relative ${
                  activePage === 'order-tracking' ? 'text-black font-bold' : ''
                }`}
              >
                <span>Order Tracking</span>
                <span className="text-[9px] px-1.5 py-0.2 bg-red-600 text-white font-mono rounded">LIVE</span>
                {activePage === 'order-tracking' && (
                  <span className="absolute bottom-0 inset-x-0 h-0.5 bg-black rounded-full" />
                )}
              </button>

              <button
                onClick={() => navigateTo('about')}
                className={`py-1 transition-colors hover:text-black relative ${
                  activePage === 'about' ? 'text-black font-bold' : ''
                }`}
              >
                About Us
                {activePage === 'about' && (
                  <span className="absolute bottom-0 inset-x-0 h-0.5 bg-black rounded-full" />
                )}
              </button>
            </nav>
          </div>

          {/* Center: Luxury Monogram & Brand Name */}
          <div
            className="flex items-center justify-center gap-1 sm:gap-1.5 cursor-pointer select-none shrink-0"
            onClick={() => navigateTo('home')}
          >
            <img
              src="/grumpylogo.png"
              alt="Grumpy Nation Crest"
              className="h-10 sm:h-12 md:h-13 2xl:h-14 w-auto object-contain shrink-0 scale-110 origin-center"
            />
            <div className="text-left">
              <h1 className="font-display text-lg sm:text-3xl md:text-4xl 2xl:text-5xl font-normal tracking-[0.14em] sm:tracking-[0.2em] text-[#0B0B0B] leading-none whitespace-nowrap">
                GROMPY
              </h1>
              <p className="text-[7.5px] sm:text-[10px] 2xl:text-xs font-mono tracking-[0.16em] sm:tracking-[0.3em] uppercase text-neutral-600 mt-0.5 leading-none whitespace-nowrap">
                Atelier Haute Couture
              </p>
            </div>
          </div>

          {/* Right: Actions (Search, Wishlist, Bag) */}
          <div className="flex items-center gap-0.5 sm:gap-4 xl:gap-6 shrink-0">
            {/* Search Page Trigger */}
            <button
              onClick={() => navigateTo('search')}
              className={`p-1.5 sm:p-2.5 rounded-full transition-colors ${
                activePage === 'search'
                  ? 'bg-black text-white'
                  : 'text-neutral-700 hover:text-black hover:bg-neutral-100'
              }`}
              aria-label="Search catalog"
            >
              <Search size={18} strokeWidth={1.8} className="sm:w-5 sm:h-5" />
            </button>

            {/* Wishlist Link */}
            <button
              onClick={() => navigateTo('shop')}
              className="hidden sm:flex relative p-2 sm:p-2.5 text-neutral-700 hover:text-black rounded-full hover:bg-neutral-100 transition-colors"
              aria-label="Wishlist"
            >
              <Heart size={20} strokeWidth={1.8} />
              {wishlist.length > 0 && (
                <span className="absolute top-1.5 right-1.5 h-4 w-4 bg-[#C8A45D] text-white text-[10px] font-mono font-bold rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Account / Sign In */}
            {user ? (
              <div className="hidden sm:flex items-center gap-1.5">
                <button
                  onClick={() => navigateTo('orders')}
                  className="px-3 py-1.5 rounded-full bg-[#FAF9F6] border border-[#E5E4DE] text-xs font-medium text-neutral-800 hover:border-black transition-colors flex items-center gap-1.5"
                  title="My Orders"
                >
                  <User size={14} />
                  <span className="max-w-24 truncate">{user.name}</span>
                </button>
                <button
                  onClick={logout}
                  className="p-2 text-neutral-500 hover:text-black rounded-full hover:bg-neutral-100 transition-colors"
                  aria-label="Sign out"
                  title="Sign out"
                >
                  <LogOut size={16} />
                </button>
              </div>
            ) : (
              <button
                onClick={() => navigateTo('login')}
                className="p-1.5 sm:p-2.5 text-neutral-700 hover:text-black rounded-full hover:bg-neutral-100 transition-colors"
                aria-label="Sign in"
                title="Sign In / Account"
              >
                <User size={18} strokeWidth={1.8} className="sm:w-5 sm:h-5" />
              </button>
            )}

            {/* Shopping Cart Trigger */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-1 sm:gap-2 px-2 py-1 sm:px-4 sm:py-1.5 bg-black text-white rounded-full hover:bg-neutral-800 transition-all shadow-md active:scale-95 shrink-0"
              aria-label="Shopping cart"
            >
              <ShoppingBag size={15} strokeWidth={1.8} className="sm:w-[18px] sm:h-[18px] shrink-0" />
              <span className="hidden sm:inline text-xs font-semibold uppercase tracking-wider">
                Cart
              </span>
              <span className="h-4 min-w-4 px-1 sm:h-5 sm:min-w-5 sm:px-1.5 bg-white text-black text-[9.5px] sm:text-[11px] font-mono font-bold rounded-full flex items-center justify-center leading-none whitespace-nowrap">
                {cartCount > 100 ? '100+' : cartCount}
              </span>
            </button>
          </div>

        </div>
      </header>

      {/* Standard Mobile Slide-In / Slide-Out Sidebar Drawer */}
      <div
        aria-hidden={!mobileMenuOpen}
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 bg-black/45 backdrop-blur-sm"
        />

        {/* Sliding Panel */}
        <aside
          aria-label="Mobile Navigation Sidebar"
          className={`relative w-[80%] max-w-[300px] bg-white h-full shadow-2xl flex flex-col z-10 overscroll-contain transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
          style={{ overscrollBehavior: 'contain' }}
        >
          {/* Drawer Header */}
          <div className="px-4 py-3.5 border-b border-[#EAE9E4] flex items-center justify-between">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                navigateTo('home');
              }}
              className="flex items-center gap-1.5"
            >
              <img
                src="/grumpylogo.png"
                alt="Grumpy Nation Crest"
                className="h-8 w-auto object-contain shrink-0"
              />
              <div className="text-left">
                <span className="font-display text-lg tracking-[0.16em] text-[#0B0B0B] leading-none block">
                  GROMPY
                </span>
                <span className="text-[8px] font-mono tracking-[0.18em] uppercase text-neutral-500 leading-none block mt-0.5">
                  Atelier Haute Couture
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="h-8 w-8 rounded-full flex items-center justify-center text-neutral-500 hover:text-black hover:bg-neutral-100 transition-colors"
              aria-label="Close navigation menu"
            >
              <X size={18} />
            </button>
          </div>

          {/* Scrollable Nav Body */}
          <div className="flex-1 overflow-y-auto px-3 py-3 space-y-4">
            {/* Primary Navigation */}
            <div>
              <span className="px-2.5 text-[10px] font-mono uppercase tracking-[0.2em] text-neutral-400 block mb-1.5">
                Menu
              </span>
              <nav className="space-y-1">
                {[
                  { id: 'home', label: 'Runway Home', icon: Home },
                  { id: 'shop', label: 'Full Collection', icon: Compass },
                  { id: 'lookbook', label: 'Shop The Look', icon: Sparkles },
                  { id: 'orders', label: 'My Orders', icon: Package },
                  { id: 'order-tracking', label: 'Order Tracking', icon: Truck, live: true },
                  { id: 'about', label: 'About Us', icon: Info },
                ].map((item) => {
                  const Icon = item.icon;
                  const isActive =
                    activePage === item.id ||
                    (item.id === 'orders' && activePage === 'order-details');

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        if (item.id === 'shop') setSelectedCategory('all');
                        setMobileMenuOpen(false);
                        navigateTo(item.id);
                      }}
                      className={`w-full h-10 px-3 rounded-xl flex items-center gap-3 text-xs font-medium transition-colors ${
                        isActive
                          ? 'bg-[#0B0B0B] text-white shadow-sm'
                          : 'text-neutral-700 hover:bg-[#FAF9F6] hover:text-black'
                      }`}
                    >
                      <Icon size={17} strokeWidth={isActive ? 2 : 1.75} className="shrink-0" />
                      <span className="flex-1 text-left truncate">{item.label}</span>
                      {item.live ? (
                        <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-[#0F52FF] text-white font-bold">
                          LIVE
                        </span>
                      ) : (
                        <ChevronRight size={14} className={isActive ? 'text-white/70' : 'text-neutral-400'} />
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Collections Quick Links */}
            <div className="pt-3 border-t border-[#F0EFEA]">
              <span className="px-2.5 text-[10px] font-mono uppercase tracking-[0.2em] text-neutral-400 block mb-1.5">
                Collections
              </span>
              <nav className="space-y-1">
                {[
                  { id: 'Apparel', label: 'Ready-To-Wear', icon: Shirt },
                  { id: 'Footwear', label: 'Shoes & Derbies', icon: Footprints },
                  { id: 'Leather Goods', label: 'Leather Bags', icon: Briefcase },
                  { id: 'Accessories', label: 'Accessories', icon: Glasses },
                ].map((cat) => {
                  const Icon = cat.icon;
                  const isActive = activePage === 'shop' && selectedCategory === cat.id;

                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(cat.id);
                        setMobileMenuOpen(false);
                        navigateTo('shop');
                      }}
                      className={`w-full h-9 px-3 rounded-xl flex items-center gap-3 text-xs transition-colors ${
                        isActive
                          ? 'bg-[#FAF9F6] text-black font-semibold border border-[#E5E4DE]'
                          : 'text-neutral-600 hover:bg-[#FAF9F6] hover:text-black'
                      }`}
                    >
                      <Icon size={16} strokeWidth={1.65} className="shrink-0" />
                      <span className="flex-1 text-left truncate">{cat.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* Bottom Account Footer */}
          <div className="p-3.5 border-t border-[#EAE9E4] bg-[#FAF9F6]">
            {user ? (
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="h-9 w-9 rounded-full bg-black text-white flex items-center justify-center shrink-0">
                    <User size={16} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-neutral-900 truncate">{user.name}</p>
                    <p className="text-[10px] text-neutral-500 truncate">{user.email}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    logout();
                  }}
                  className="p-2 rounded-lg text-neutral-500 hover:text-red-600 hover:bg-white transition-colors shrink-0"
                  aria-label="Sign out"
                >
                  <LogOut size={16} />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigateTo('login');
                }}
                className="w-full h-10 bg-black text-white text-xs font-semibold uppercase tracking-wider rounded-xl hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2"
              >
                <User size={14} />
                <span>Sign In / Create Account</span>
              </button>
            )}
          </div>
        </aside>
      </div>
    </>
  );
};
