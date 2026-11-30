import React from 'react';
import { useShop } from '../../context/ShopContext';

/**
 * Branded GN Crown page transition preloader shown briefly between route changes.
 */
export const PageLoader = () => {
  const { isPageTransitioning } = useShop();

  return (
    <div
      aria-hidden={!isPageTransitioning}
      className={`fixed inset-0 z-[60] flex items-center justify-center bg-[#F8F8F6]/90 backdrop-blur-md transition-opacity duration-200 ${
        isPageTransitioning ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      <div className="flex flex-col items-center gap-3 select-none">
        <div className="relative h-20 w-20 flex items-center justify-center">
          {/* Outer rotating luxury champagne & obsidian ring */}
          <div className="absolute inset-0 rounded-full border-2 border-[#E5E4DE] border-t-[#C8A45D] border-r-[#0B0B0B] animate-spin" />
          {/* Inner subtle ring */}
          <div className="absolute inset-1.5 rounded-full bg-white shadow-sm border border-[#F0EFEA]" />
          {/* GN Crown Crest */}
          <img
            src="/grumpylogo.png"
            alt="Grumpy Nation"
            className="relative z-10 h-11 w-auto object-contain animate-pulse"
          />
        </div>

        <div className="text-center">
          <span className="font-display text-base tracking-[0.26em] text-[#0B0B0B] block leading-none">
            GROMPY
          </span>
          <span className="text-[8.5px] font-mono uppercase tracking-[0.28em] text-neutral-500 block mt-1">
            Loading Atelier
          </span>
        </div>
      </div>
    </div>
  );
};
