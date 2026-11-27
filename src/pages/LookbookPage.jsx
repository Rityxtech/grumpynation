import React, { useState } from 'react';
import { Sparkles, ArrowRight, ShoppingBag, Eye, Check } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { PRODUCTS } from '../data/products';

export const LookbookPage = () => {
  const { openPdp, addToCart } = useShop();
  const [activeLook, setActiveLook] = useState(0);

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

  return (
    <div className="min-h-screen py-4 sm:py-6 w-full max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
      
      {/* Editorial Header */}
      <div className="text-center max-w-2xl mx-auto mb-6">
        <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#C8A45D] font-bold block mb-2">
          Runway Styling & Archive
        </span>
        <h1 className="font-display text-fluid-title font-normal text-neutral-900">
          The Atelier Lookbook
        </h1>
        <p className="text-xs sm:text-sm text-neutral-600 mt-2">
          Complete seasonal styling directly from our private Paris runway salon.
        </p>

        {/* Look Switcher Pills */}
        <div className="flex items-center justify-center gap-3 mt-6">
          {looks.map((look, idx) => (
            <button
              key={look.id}
              onClick={() => setActiveLook(idx)}
              className={`px-6 py-2.5 rounded-full text-xs font-mono font-semibold transition-all ${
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
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-14 2xl:gap-16 items-start">
        
        {/* Left: Large Editorial Campaign Portrait (7 Cols) */}
        <div className="lg:col-span-7 rounded-3xl overflow-hidden bg-neutral-900 h-[500px] sm:h-[650px] 2xl:h-[750px] relative shadow-2xl">
          <img
            src={currentLook.editorialPhoto}
            alt={currentLook.title}
            className="w-full h-full object-cover object-top filter brightness-95"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 p-6 sm:p-10 2xl:p-14 flex flex-col justify-between text-white">
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-300">
              {currentLook.season}
            </span>

            <div>
              <span className="text-xs font-mono text-[#C8A45D] block mb-1">
                {currentLook.number}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl 2xl:text-4xl font-normal leading-tight">
                {currentLook.title}
              </h2>
              <p className="text-xs sm:text-sm text-neutral-300 mt-2 max-w-xl leading-relaxed">
                {currentLook.description}
              </p>
            </div>
          </div>
        </div>

        {/* Right: Ensemble Breakdown (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="pb-3 border-b border-[#EAE9E4] flex items-center justify-between">
            <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-neutral-500">
              Ensemble Breakdown ({currentLook.items.length} Pieces)
            </h3>
            <span className="text-xs font-mono text-emerald-700 font-semibold">
              All Available in Atelier
            </span>
          </div>

          <div className="space-y-3">
            {currentLook.items.map((product) => (
              <div
                key={product.id}
                onClick={() => openPdp(product)}
                className="group p-4 bg-white rounded-2xl border border-[#E8E8E4] hover:shadow-lg hover:border-black transition-all flex items-center justify-between gap-4 cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-18 h-22 object-cover rounded-xl bg-neutral-100 group-hover:scale-105 transition-transform"
                  />
                  <div>
                    <span className="text-[10px] font-mono uppercase text-neutral-400">
                      {product.category}
                    </span>
                    <h4 className="text-xs sm:text-sm font-semibold text-neutral-900 group-hover:text-neutral-600 transition-colors">
                      {product.name}
                    </h4>
                    <p className="text-xs sm:text-sm font-bold text-neutral-900 mt-1">
                      ${product.price}.00
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    addToCart(product, product.colors[0], product.sizes[0], 1);
                  }}
                  className="h-10 px-4 bg-black text-white text-xs font-semibold uppercase rounded-xl hover:bg-neutral-800 transition-colors flex items-center gap-1.5 shrink-0"
                >
                  <ShoppingBag size={13} />
                  <span>Add Piece</span>
                </button>
              </div>
            ))}
          </div>

          {/* Quick Add Complete Look CTA */}
          <div className="pt-4">
            <button
              onClick={() => {
                currentLook.items.forEach(p => addToCart(p, p.colors[0], p.sizes[0], 1));
              }}
              className="w-full h-14 bg-black text-white rounded-2xl text-xs font-semibold uppercase tracking-wider hover:bg-neutral-900 transition-all shadow-xl shadow-black/15 flex items-center justify-center gap-2"
            >
              <Sparkles size={16} className="text-[#C8A45D]" />
              <span>
                Add Complete Ensemble to Bag ($
                {currentLook.items.reduce((sum, p) => sum + p.price, 0)}.00)
              </span>
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};
