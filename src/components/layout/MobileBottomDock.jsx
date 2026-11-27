import React from 'react';
import { Home, Compass, Sparkles, ShoppingBag, Truck } from 'lucide-react';
import { useShop } from '../../context/ShopContext';

export const MobileBottomDock = () => {
  const { activePage, navigateTo, cartCount, setIsCartOpen } = useShop();

  return (
    <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/90 backdrop-blur-xl border-t border-[#EAE9E4] px-4 py-2 pb-safe shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
      <div className="flex items-center justify-around max-w-md mx-auto">
        {/* Home */}
        <button
          onClick={() => navigateTo('home')}
          className={`flex flex-col items-center py-1 px-2.5 rounded-xl transition-all ${
            activePage === 'home' ? 'text-black' : 'text-neutral-600 hover:text-black'
          }`}
        >
          <Home size={20} strokeWidth={activePage === 'home' ? 2.2 : 1.8} />
          <span className="text-[10px] font-medium tracking-tight mt-1">Runway</span>
        </button>

        {/* Shop */}
        <button
          onClick={() => navigateTo('shop')}
          className={`flex flex-col items-center py-1 px-2.5 rounded-xl transition-all ${
            activePage === 'shop' ? 'text-black' : 'text-neutral-600 hover:text-black'
          }`}
        >
          <Compass size={20} strokeWidth={activePage === 'shop' ? 2.2 : 1.8} />
          <span className="text-[10px] font-medium tracking-tight mt-1">Catalog</span>
        </button>

        {/* Lookbook */}
        <button
          onClick={() => navigateTo('lookbook')}
          className={`flex flex-col items-center py-1 px-2.5 rounded-xl transition-all ${
            activePage === 'lookbook' ? 'text-black' : 'text-neutral-600 hover:text-black'
          }`}
        >
          <Sparkles size={20} strokeWidth={activePage === 'lookbook' ? 2.2 : 1.8} />
          <span className="text-[10px] font-medium tracking-tight mt-1">Lookbook</span>
        </button>

        {/* Bag */}
        <button
          onClick={() => setIsCartOpen(true)}
          className="relative flex flex-col items-center py-1 px-2.5 rounded-xl text-neutral-600 hover:text-black transition-all"
        >
          <div className="relative">
            <ShoppingBag size={20} strokeWidth={1.8} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-2 h-4 min-w-4 px-1 bg-black text-white text-[9px] font-mono font-bold rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </div>
          <span className="text-[10px] font-medium tracking-tight mt-1">Bag</span>
        </button>

        {/* Shipbubble Tracking */}
        <button
          onClick={() => navigateTo('order-tracking')}
          className={`flex flex-col items-center py-1 px-2.5 rounded-xl transition-all ${
            activePage === 'order-tracking' ? 'text-[#0F52FF]' : 'text-neutral-600 hover:text-[#0F52FF]'
          }`}
        >
          <Truck size={20} strokeWidth={activePage === 'order-tracking' ? 2.2 : 1.8} />
          <span className="text-[10px] font-medium tracking-tight mt-1">Track</span>
        </button>
      </div>
    </div>
  );
};
