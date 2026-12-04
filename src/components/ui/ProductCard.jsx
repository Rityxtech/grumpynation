import React, { useState } from 'react';
import { Heart, ShoppingBag, ArrowUpRight, Check } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { optimizeImageUrl, buildImageSrcSet } from '../../utils/imageOpt';

export const ProductCard = ({ product }) => {
  const { openPdp, addToCart, wishlist, toggleWishlist } = useShop();
  const [activeColor, setActiveColor] = useState(product.colors[0]);
  const [isHovered, setIsHovered] = useState(false);
  const [quickAdded, setQuickAdded] = useState(false);

  const isWishlisted = wishlist.includes(product.id);

  const handleQuickAdd = (e) => {
    e.stopPropagation();
    addToCart(product, activeColor, product.sizes[0], 1);
    setQuickAdded(true);
    setTimeout(() => setQuickAdded(false), 1800);
  };

  return (
    <div 
      onClick={() => openPdp(product)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative flex flex-col bg-white rounded-xl sm:rounded-2xl md:rounded-[24px] p-1.5 sm:p-3 border border-[#EBEBE8] transition-all duration-300 hover:shadow-xl hover:shadow-black/5 hover:-translate-y-1 cursor-pointer"
    >
      {/* Media Container with 4:5 Aspect Ratio */}
      <div className="relative aspect-[3/4] sm:aspect-[4/5] w-full overflow-hidden rounded-lg sm:rounded-xl md:rounded-[18px] bg-[#F2F2EF]">
        {/* Primary Image */}
        <img
          src={optimizeImageUrl(product.images[0], 420, 75)}
          srcSet={buildImageSrcSet(product.images[0], [360, 560], 75)}
          sizes="(max-width: 768px) 46vw, 24vw"
          alt={product.name}
          loading="lazy"
          decoding="async"
          className={`h-full w-full object-cover object-center transition-all duration-700 ease-out ${
            isHovered && product.images[1] ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
          }`}
        />

        {/* Secondary Angle Image (Loads only when hovered on desktop) */}
        {isHovered && product.images[1] && (
          <img
            src={optimizeImageUrl(product.images[1], 520, 75)}
            alt={`${product.name} alternate angle`}
            decoding="async"
            className="hidden md:block absolute inset-0 h-full w-full object-cover object-center transition-all duration-700 ease-out opacity-100 scale-105"
          />
        )}

        {/* Top Badges */}
        <div className="absolute top-2 left-2 right-2 sm:top-2.5 sm:left-2.5 sm:right-2.5 flex items-center justify-between pointer-events-none z-10">
          {product.badge ? (
            <span className="px-2 py-0.5 sm:px-2.5 sm:py-1 text-[8px] sm:text-[10px] md:text-[11px] font-mono uppercase tracking-wider bg-black/80 backdrop-blur-md text-white rounded-full whitespace-nowrap">
              {product.badge}
            </span>
          ) : <span />}

          {/* Wishlist Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            className={`pointer-events-auto h-7 w-7 sm:h-8 sm:w-8 md:h-9 md:w-9 flex items-center justify-center rounded-full backdrop-blur-md transition-all duration-200 ${
              isWishlisted
                ? 'bg-black text-white'
                : 'bg-white/90 text-[#0B0B0B] hover:scale-110 shadow-sm'
            }`}
            aria-label="Save to wishlist"
          >
            <Heart size={13} className="sm:w-[15px] sm:h-[15px]" fill={isWishlisted ? "currentColor" : "none"} strokeWidth={1.8} />
          </button>
        </div>

        {/* Desktop Quick Add Button Overlay */}
        <div className="hidden md:flex absolute bottom-3 inset-x-3 transition-all duration-300 transform translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 z-10">
          <button
            type="button"
            onClick={handleQuickAdd}
            className="w-full h-11 flex items-center justify-center gap-2 bg-black/90 hover:bg-black backdrop-blur-md text-white rounded-xl text-xs font-medium tracking-wide transition-colors shadow-lg shadow-black/20"
          >
            {quickAdded ? (
              <>
                <Check size={14} className="text-emerald-400" />
                <span>Added to Bag</span>
              </>
            ) : (
              <>
                <ShoppingBag size={14} />
                <span>Quick Add ({product.sizes[0]})</span>
              </>
            )}
          </button>
        </div>

        {/* Mobile Quick Add Pill Button (Bottom Right) */}
        <button
          type="button"
          onClick={handleQuickAdd}
          className="md:hidden absolute bottom-2 right-2 h-9 w-9 flex items-center justify-center bg-black/90 text-white rounded-full shadow-md active:scale-95 transition-transform z-10"
          aria-label="Add to bag"
        >
          {quickAdded ? <Check size={14} className="text-emerald-400" /> : <ShoppingBag size={14} />}
        </button>
      </div>

      {/* Product Content Details */}
      <div className="flex flex-col flex-1 pt-2 pb-0.5 px-0.5 sm:pt-3 sm:pb-1 sm:px-1">
        {/* Category & Color Swatches Row */}
        <div className="flex items-center justify-between gap-1 mb-0.5 sm:mb-1">
          <span className="text-[9px] sm:text-[11px] font-mono uppercase tracking-wider text-neutral-500 truncate">
            {product.category}
          </span>
          
          {/* Interactive Color Dots */}
          <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
            {product.colors.map((color, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveColor(color)}
                className={`h-3 w-3 md:h-3.5 md:w-3.5 rounded-full transition-transform border border-black/20 ${
                  activeColor.name === color.name ? 'ring-1.5 ring-black ring-offset-1 scale-110' : 'hover:scale-105'
                }`}
                style={{ backgroundColor: color.hex }}
                title={color.name}
              />
            ))}
          </div>
        </div>

        {/* Product Title */}
        <h3 className="font-sans text-xs sm:text-sm font-medium text-[#0B0B0B] line-clamp-1 group-hover:text-neutral-600 transition-colors">
          {product.name}
        </h3>

        {/* Price & Rating */}
        <div className="flex items-baseline justify-between gap-1.5 mt-1.5 pt-1 border-t border-[#F0F0ED]">
          <div className="flex items-baseline gap-1.5 min-w-0">
            <span className="text-xs sm:text-base font-semibold text-[#0B0B0B]">
              ₦{Number(product.price).toLocaleString('en-NG')}
            </span>
            {product.originalPrice && (
              <span className="text-[10px] sm:text-xs text-neutral-500 line-through">
                ₦{Number(product.originalPrice).toLocaleString('en-NG')}
              </span>
            )}
          </div>

          <div className="flex items-center gap-0.5 text-[10px] sm:text-[11px] text-neutral-600 font-mono shrink-0">
            <span className="text-amber-500">★</span>
            <span>{product.rating}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
