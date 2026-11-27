import React, { useState } from 'react';
import { Search, ShoppingBag, Heart, Menu, X, ArrowRight, Truck, User, LogOut } from 'lucide-react';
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
    logout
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
              Free Express Delivery Over <strong className="text-white">$500</strong>
            </span>
            <span className="hidden sm:inline">
              Complimentary Express Delivery on Orders Over <strong className="text-white">$500</strong>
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
          <div className="text-center cursor-pointer select-none shrink-0" onClick={() => navigateTo('home')}>
            <h1 className="font-display text-xl sm:text-3xl md:text-4xl 2xl:text-5xl font-normal tracking-[0.14em] sm:tracking-[0.2em] text-[#0B0B0B] leading-none whitespace-nowrap">
              GROMPY
            </h1>
            <p className="text-[8px] sm:text-[10px] 2xl:text-xs font-mono tracking-[0.18em] sm:tracking-[0.3em] uppercase text-neutral-600 mt-0.5 leading-none whitespace-nowrap">
              Atelier Haute Couture
            </p>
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

            {/* Shopping Bag Trigger */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-1.5 sm:gap-2.5 px-2.5 py-1 sm:px-4 sm:py-1.5 bg-black text-white rounded-full hover:bg-neutral-800 transition-all shadow-md active:scale-95"
              aria-label="Shopping bag"
            >
              <ShoppingBag size={16} strokeWidth={1.8} className="sm:w-[18px] sm:h-[18px]" />
              <span className="hidden sm:inline text-xs font-semibold uppercase tracking-wider">
                Bag
              </span>
              <span className="h-4 w-4 sm:h-5 sm:w-5 bg-white text-black text-[10px] sm:text-[11px] font-mono font-bold rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm"
          />

          <div 
            className="relative w-4/5 max-w-xs bg-white h-full shadow-2xl flex flex-col p-6 z-10 overscroll-contain animate-in slide-in-from-left duration-300"
            style={{ overscrollBehavior: 'contain' }}
          >
            <div className="flex items-center justify-between pb-6 border-b border-neutral-100">
              <span className="font-display text-2xl font-normal tracking-widest">
                GROMPY
              </span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-neutral-500 hover:text-black"
              >
                <X size={20} />
              </button>
            </div>

            <nav className="flex-1 py-8 flex flex-col gap-6 text-sm font-medium uppercase tracking-wider text-neutral-800">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigateTo('home');
                }}
                className="text-left py-2 hover:text-black transition-colors"
              >
                Runway Home
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigateTo('shop');
                }}
                className="text-left py-2 hover:text-black transition-colors"
              >
                Full Collection
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigateTo('lookbook');
                }}
                className="text-left py-2 hover:text-black transition-colors"
              >
                Shop The Look
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigateTo('about');
                }}
                className="text-left py-2 hover:text-black transition-colors"
              >
                About Us
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigateTo('orders');
                }}
                className="text-left py-2 hover:text-black transition-colors"
              >
                My Orders
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigateTo('login');
                }}
                className="text-left py-2 hover:text-black transition-colors"
              >
                {user ? `Account (${user.name})` : 'Sign In / Create Account'}
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigateTo('order-tracking');
                }}
                className="text-left py-2 text-[#0F52FF] flex items-center justify-between"
              >
                <span>Live Order Tracking</span>
                <span className="text-[10px] px-2 py-0.5 bg-[#0F52FF] text-white rounded-full">ACTIVE</span>
              </button>
            </nav>

            <div className="pt-6 border-t border-neutral-100 text-xs text-neutral-500 font-mono">
              <p className="text-neutral-800 font-semibold mb-1">Express Atelier Fulfillment</p>
              <p>Same-day dispatch for orders confirmed before 4:00 PM.</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
