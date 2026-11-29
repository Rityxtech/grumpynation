import React from 'react';
import { useShop } from '../../context/ShopContext';

const Icon3DRunway = ({ active }) => (
  <svg viewBox="0 0 24 24" className={`w-[22px] h-[22px] transition-transform duration-200 ${active ? 'scale-105 drop-shadow-[0_2px_3px_rgba(0,0,0,0.22)]' : 'opacity-80'}`}>
    <defs>
      <linearGradient id="gn-roof" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor={active ? '#2C2C2E' : '#737373'} />
        <stop offset="100%" stopColor={active ? '#0B0B0B' : '#404040'} />
      </linearGradient>
      <linearGradient id="gn-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={active ? '#F5F4F0' : '#E5E5E5'} />
        <stop offset="100%" stopColor={active ? '#D4D2CA' : '#C4C4C4'} />
      </linearGradient>
    </defs>
    <path d="M5 11.5V19.5C5 20.3 5.7 21 6.5 21H17.5C18.3 21 19 20.3 19 19.5V11.5L12 5.5L5 11.5Z" fill="url(#gn-wall)" stroke={active ? '#171717' : '#525252'} strokeWidth="0.8" />
    <path d="M10 21V14.5C10 13.9 10.4 13.5 11 13.5H13C13.6 13.5 14 13.9 14 14.5V21H10Z" fill={active ? '#C8A45D' : '#737373'} />
    <path d="M2.5 11.2L11.4 3.5C11.75 3.2 12.25 3.2 12.6 3.5L21.5 11.2C21.9 11.55 21.65 12.2 21.1 12.2H19.5L12 5.7L4.5 12.2H2.9C2.35 12.2 2.1 11.55 2.5 11.2Z" fill="url(#gn-roof)" />
  </svg>
);

const Icon3DCatalog = ({ active }) => (
  <svg viewBox="0 0 24 24" className={`w-[22px] h-[22px] transition-transform duration-200 ${active ? 'scale-105 drop-shadow-[0_2px_3px_rgba(0,0,0,0.22)]' : 'opacity-80'}`}>
    <defs>
      <radialGradient id="gn-dial" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor={active ? '#3A3A3C' : '#737373'} />
        <stop offset="100%" stopColor={active ? '#0B0B0B' : '#404040'} />
      </radialGradient>
    </defs>
    <circle cx="12" cy="12" r="9.5" fill="url(#gn-dial)" stroke={active ? '#C8A45D' : '#A3A3A3'} strokeWidth="1.1" />
    <circle cx="12" cy="12" r="7.5" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="0.7" />
    <polygon points="15.8,8.2 13.4,13.4 8.2,15.8 10.6,10.6" fill="#FFFFFF" />
    <polygon points="15.8,8.2 13.4,13.4 10.6,10.6" fill={active ? '#C8A45D' : '#D4D4D4'} />
    <circle cx="12" cy="12" r="1.2" fill="#0B0B0B" />
  </svg>
);

const Icon3DLookbook = ({ active }) => (
  <svg viewBox="0 0 24 24" className={`w-[22px] h-[22px] transition-transform duration-200 ${active ? 'scale-105 drop-shadow-[0_2px_3px_rgba(200,164,93,0.38)]' : 'opacity-85'}`}>
    <defs>
      <linearGradient id="gn-star-l" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor={active ? '#F3DFAA' : '#D4D4D4'} />
        <stop offset="100%" stopColor={active ? '#C8A45D' : '#737373'} />
      </linearGradient>
      <linearGradient id="gn-star-r" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor={active ? '#A6833B' : '#737373'} />
        <stop offset="100%" stopColor={active ? '#6E531E' : '#404040'} />
      </linearGradient>
    </defs>
    <path d="M12 2.5L14.3 9.7L21.5 12L14.3 14.3L12 21.5V2.5Z" fill="url(#gn-star-r)" />
    <path d="M12 2.5L9.7 9.7L2.5 12L9.7 14.3L12 21.5V2.5Z" fill="url(#gn-star-l)" />
    <circle cx="18.5" cy="5.5" r="1.4" fill={active ? '#C8A45D' : '#A3A3A3'} />
  </svg>
);

const Icon3DCart = ({ active }) => (
  <svg viewBox="0 0 24 24" className={`w-[22px] h-[22px] transition-transform duration-200 ${active ? 'scale-105 drop-shadow-[0_2px_3px_rgba(0,0,0,0.22)]' : 'opacity-80'}`}>
    <defs>
      <linearGradient id="gn-bag" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor={active ? '#2C2C2E' : '#737373'} />
        <stop offset="100%" stopColor={active ? '#0B0B0B' : '#404040'} />
      </linearGradient>
    </defs>
    <path d="M8.5 8V6.2C8.5 4.25 10.05 2.7 12 2.7C13.95 2.7 15.5 4.25 15.5 6.2V8" fill="none" stroke={active ? '#171717' : '#525252'} strokeWidth="1.7" strokeLinecap="round" />
    <path d="M4.8 8.2C4.8 7.55 5.35 7 6 7H18C18.65 7 19.2 7.55 19.2 8.2L20.2 19.2C20.3 20.15 19.55 21 18.6 21H5.4C4.45 21 3.7 20.15 3.8 19.2L4.8 8.2Z" fill="url(#gn-bag)" />
    <path d="M4.8 8.2C4.8 7.55 5.35 7 6 7H18C18.65 7 19.2 7.55 19.2 8.2L19.45 10.5H4.55L4.8 8.2Z" fill="rgba(255,255,255,0.14)" />
    <path d="M9.5 11.2C9.5 12.6 10.6 13.7 12 13.7C13.4 13.7 14.5 12.6 14.5 11.2" fill="none" stroke={active ? '#C8A45D' : '#D4D4D4'} strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

const Icon3DTrack = ({ active }) => (
  <svg viewBox="0 0 24 24" className={`w-[22px] h-[22px] transition-transform duration-200 ${active ? 'scale-105 drop-shadow-[0_2px_3px_rgba(15,82,255,0.3)]' : 'opacity-80'}`}>
    <defs>
      <linearGradient id="gn-cargo" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor={active ? '#2B6BFF' : '#737373'} />
        <stop offset="100%" stopColor={active ? '#0B3FCC' : '#404040'} />
      </linearGradient>
    </defs>
    <rect x="2.2" y="6" width="12.5" height="10.2" rx="2" fill="url(#gn-cargo)" />
    <path d="M14.7 9H18.4C19.1 9 19.7 9.4 20 10L21.6 13.2C21.75 13.5 21.8 13.8 21.8 14.1V15.4C21.8 15.95 21.35 16.4 20.8 16.4H14.7V9Z" fill={active ? '#0F52FF' : '#525252'} />
    <path d="M15.8 10.2H18.4L19.8 12.8H15.8V10.2Z" fill="#E6F0FF" />
    <circle cx="6.8" cy="17.3" r="2.2" fill="#171717" stroke="#FFFFFF" strokeWidth="0.9" />
    <circle cx="17.5" cy="17.3" r="2.2" fill="#171717" stroke="#FFFFFF" strokeWidth="0.9" />
  </svg>
);

export const MobileBottomDock = () => {
  const { activePage, navigateTo, cartCount, setIsCartOpen } = useShop();

  return (
    <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 h-14 bg-white/95 backdrop-blur-xl px-3 flex items-center shadow-[0_-4px_16px_rgba(0,0,0,0.05)]">
      <div className="pointer-events-none absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-[#0B0B0B]/25 via-[#C8A45D] to-[#0F52FF]/75" />
      <div className="flex items-center justify-around w-full max-w-md mx-auto">
        {/* Home */}
        <button
          onClick={() => navigateTo('home')}
          className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-lg transition-all ${
            activePage === 'home' ? 'text-black font-semibold' : 'text-neutral-500 hover:text-black'
          }`}
        >
          <Icon3DRunway active={activePage === 'home'} />
          <span className="text-[10px] font-medium leading-none tracking-tight mt-1">Runway</span>
        </button>

        {/* Shop */}
        <button
          onClick={() => navigateTo('shop')}
          className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-lg transition-all ${
            activePage === 'shop' ? 'text-black font-semibold' : 'text-neutral-500 hover:text-black'
          }`}
        >
          <Icon3DCatalog active={activePage === 'shop'} />
          <span className="text-[10px] font-medium leading-none tracking-tight mt-1">Catalog</span>
        </button>

        {/* Lookbook */}
        <button
          onClick={() => navigateTo('lookbook')}
          className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-lg transition-all ${
            activePage === 'lookbook' ? 'text-black font-semibold' : 'text-neutral-500 hover:text-black'
          }`}
        >
          <Icon3DLookbook active={activePage === 'lookbook'} />
          <span className="text-[10px] font-medium leading-none tracking-tight mt-1">Lookbook</span>
        </button>

        {/* Cart */}
        <button
          onClick={() => setIsCartOpen(true)}
          className="relative flex flex-col items-center justify-center py-1 px-2.5 rounded-lg text-neutral-500 hover:text-black transition-all"
        >
          <div className="relative">
            <Icon3DCart active={false} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-2.5 h-4 min-w-4 px-1 bg-black text-white text-[8.5px] font-mono font-bold rounded-full flex items-center justify-center leading-none whitespace-nowrap shadow-sm">
                {cartCount > 100 ? '100+' : cartCount}
              </span>
            )}
          </div>
          <span className="text-[10px] font-medium leading-none tracking-tight mt-1">Cart</span>
        </button>

        {/* Track */}
        <button
          onClick={() => navigateTo('order-tracking')}
          className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-lg transition-all ${
            activePage === 'order-tracking' ? 'text-[#0F52FF] font-semibold' : 'text-neutral-500 hover:text-[#0F52FF]'
          }`}
        >
          <Icon3DTrack active={activePage === 'order-tracking'} />
          <span className="text-[10px] font-medium leading-none tracking-tight mt-1">Track</span>
        </button>
      </div>
    </div>
  );
};
