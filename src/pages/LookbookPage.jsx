import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowRight, ShoppingBag, Eye, Check, Play, Pause } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { PRODUCTS } from '../data/products';
import { optimizeImageUrl, buildImageSrcSet } from '../utils/imageOpt';

export const LookbookPage = () => {
  const { openPdp, addToCart } = useShop();
  const [activeLook, setActiveLook] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const looks = [
    {
      id: "look-01",
      number: "LOOK 01",
      title: "THE BIELA OVERSIZED SILHOUETTE",
      season: "Fall / Winter Haute Couture",
      editorialPhoto: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1600&q=80",
      description: "Layered Mongolian cashmere with wide-leg serge trousers and handcrafted luggage-sole calfskin derbies. Anchored with an origami nappa crossbody.",
      items: [PRODUCTS[0], PRODUCTS[2], PRODUCTS[1]]
    },
    {
      id: "look-02",
      number: "LOOK 02",
      title: "MONOCHROME BRUTALIST RUNWAY",
      season: "Spring Preview Edition",
      editorialPhoto: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1600&q=80",
      description: "Architectural 800gsm virgin melton wool coat tailored with horn buttons, paired with hand-beveled Japanese acetate eyewear.",
      items: [PRODUCTS[3], PRODUCTS[4], PRODUCTS[5]]
    }
  ];

  const currentLook = looks[activeLook];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setActiveLook((prev) => (prev + 1) % looks.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPlaying, looks.length]);

  return (
    <div className="min-h-screen py-3 sm:py-6 w-full max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
      
      {/* Editorial Header */}
      <div className="text-center max-w-2xl mx-auto mb-4 sm:mb-6">
        <span className="text-[10px] sm:text-xs font-mono uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#C8A45D] font-bold block mb-1 sm:mb-2">
          Runway Styling &amp; Archive
        </span>
        <h1 className="font-display text-2xl sm:text-4xl font-normal text-neutral-900 leading-tight">
          The Atelier Lookbook
        </h1>
        <p className="text-[11px] sm:text-sm text-neutral-600 mt-1 sm:mt-2 max-w-md mx-auto">
          Complete seasonal styling directly from our private Paris runway salon.
        </p>

        {/* Look Switcher Pills */}
        <div className="flex items-center justify-center gap-2.5 sm:gap-3 mt-3.5 sm:mt-6">
          {looks.map((look, idx) => (
            <button
              key={look.id}
              onClick={() => setActiveLook(idx)}
              className={`px-5 py-2 sm:px-6 sm:py-2.5 rounded-full text-[11px] sm:text-xs font-mono font-semibold transition-all ${
                activeLook === idx
                  ? 'bg-black text-white shadow-md'
                  : 'bg-white text-neutral-700 border border-[#E5E4DE] hover:border-black'
              }`}
            >
              {look.number}
            </button>
          ))}
        </div>
      </div>

      {/* Look Container (Fluid Widescreen Grid) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 xl:gap-14 2xl:gap-16 items-start">
        
        {/* Left: Large Editorial Campaign Portrait (7 Cols) */}
        <div className="lg:col-span-7 rounded-2xl sm:rounded-3xl overflow-hidden bg-neutral-900 h-[360px] sm:h-[620px] 2xl:h-[750px] relative shadow-xl sm:shadow-2xl">
          {looks.map((look, idx) => (
            <img
              key={look.id}
              src={optimizeImageUrl(look.editorialPhoto, 900, 75)}
              srcSet={buildImageSrcSet(look.editorialPhoto, [640, 1200], 75)}
              sizes="(max-width: 1024px) 95vw, 58vw"
              alt={look.title}
              loading={idx === activeLook ? 'eager' : 'lazy'}
              decoding="async"
              className={`absolute inset-0 w-full h-full object-cover object-top filter brightness-95 transition-opacity duration-[1400ms] ease-in-out ${
                idx % 2 === 0 ? 'animate-ken-burns' : 'animate-ken-burns-alt'
              } ${activeLook === idx ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
            />
          ))}

          {/* Studio Light Sweep */}
          <div className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-light-sweep pointer-events-none" />

          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/25 p-4 sm:p-10 2xl:p-14 flex flex-col justify-between text-white">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] sm:text-xs font-mono uppercase tracking-widest text-neutral-200 truncate">
                {currentLook.season}
              </span>

              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur-md border border-white/20 text-white text-[10px] font-mono uppercase tracking-wider shrink-0 transition-colors"
              >
                {isPlaying ? <Pause size={10} /> : <Play size={10} />}
                <span>{isPlaying ? 'Playing' : 'Paused'}</span>
                <span className="text-[#C8A45D]">0{activeLook + 1}/0{looks.length}</span>
              </button>
            </div>

            <div>
              <span className="text-[10px] sm:text-xs font-mono text-[#C8A45D] block mb-0.5 sm:mb-1">
                {currentLook.number}
              </span>
              <h2 className="font-display text-xl sm:text-3xl 2xl:text-4xl font-normal leading-tight">
                {currentLook.title}
              </h2>
              <p className="text-[11px] sm:text-sm text-neutral-200 mt-1 sm:mt-2 max-w-xl leading-relaxed line-clamp-2 sm:line-clamp-none">
                {currentLook.description}
              </p>
            </div>
          </div>
        </div>

        {/* Right: Ensemble Breakdown (5 Cols) */}
        <div className="lg:col-span-5 space-y-3 sm:space-y-4">
          <div className="pb-2.5 sm:pb-3 border-b border-[#EAE9E4] flex items-center justify-between gap-2">
            <h3 className="text-[10px] sm:text-xs font-mono uppercase tracking-[0.15em] sm:tracking-[0.2em] text-neutral-500">
              Outfit Pieces ({currentLook.items.length})
            </h3>
            <span className="text-[10px] sm:text-xs font-mono text-emerald-700 font-semibold whitespace-nowrap">
              In Stock &amp; Ready
            </span>
          </div>

          <div className="space-y-2.5 sm:space-y-3">
            {currentLook.items.map((product) => (
              <div
                key={product.id}
                onClick={() => openPdp(product)}
                className="group p-2.5 sm:p-4 bg-white rounded-2xl border border-[#E8E8E4] hover:shadow-lg hover:border-black transition-all flex items-center justify-between gap-2.5 sm:gap-4 cursor-pointer"
              >
                <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
                  <img
                    src={optimizeImageUrl(product.images[0], 240, 75)}
                    alt={product.name}
                    loading="lazy"
                    decoding="async"
                    className="w-14 h-16 sm:w-18 sm:h-22 object-cover rounded-xl bg-neutral-100 shrink-0 group-hover:scale-105 transition-transform"
                  />
                  <div className="min-w-0 flex-1">
                    <span className="text-[9px] sm:text-[10px] font-mono uppercase text-neutral-400 block">
                      {product.category}
                    </span>
                    <h4 className="text-xs sm:text-sm font-semibold text-neutral-900 group-hover:text-neutral-600 transition-colors truncate sm:whitespace-normal">
                      {product.name}
                    </h4>
                    <p className="text-xs sm:text-sm font-bold text-neutral-900 mt-0.5 sm:mt-1">
                      ₦{Number(product.price).toLocaleString('en-NG')}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    addToCart(product, product.colors[0], product.sizes[0], 1);
                  }}
                  className="h-9 sm:h-10 px-3 sm:px-4 bg-black text-white text-[11px] sm:text-xs font-semibold uppercase rounded-xl hover:bg-neutral-800 transition-colors flex items-center gap-1.5 shrink-0 whitespace-nowrap"
                >
                  <ShoppingBag size={13} />
                  <span className="sm:hidden">Add</span>
                  <span className="hidden sm:inline">Add Piece</span>
                </button>
              </div>
            ))}
          </div>

          {/* Quick Add Complete Look CTA */}
          <div className="pt-2 sm:pt-4">
            <button
              onClick={() => {
                currentLook.items.forEach(p => addToCart(p, p.colors[0], p.sizes[0], 1));
              }}
              className="w-full h-12 sm:h-14 bg-black text-white rounded-2xl text-[11px] sm:text-xs font-semibold uppercase tracking-wider hover:bg-neutral-900 transition-all shadow-xl shadow-black/15 flex items-center justify-center gap-2 px-4"
            >
              <Sparkles size={15} className="text-[#C8A45D] shrink-0" />
              <span className="truncate">
                Add Complete Look to Cart (₦{Number(currentLook.items.reduce((sum, p) => sum + p.price, 0)).toLocaleString('en-NG')})
              </span>
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};
