import React, { useState } from 'react';
import { 
  Heart, ShoppingBag, ArrowLeft, ShieldCheck, Truck, Clock, 
  ChevronDown, ChevronUp, Check, Ruler, Share2, Sparkles, Star, RefreshCw, Award 
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ui/ProductCard';
import { ShipbubbleEstimator } from '../components/shipbubble/ShipbubbleEstimator';

export const ProductDetailPage = () => {
  const { 
    selectedProduct, 
    addToCart, 
    wishlist, 
    toggleWishlist, 
    navigateTo, 
    setIsCartOpen 
  } = useShop();

  const product = selectedProduct || PRODUCTS[0];

  // PDP States
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [activeAccordion, setActiveAccordion] = useState('details');
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [addedSuccess, setAddedSuccess] = useState(false);

  const isWishlisted = wishlist.includes(product.id);

  // Recommendations (4 pieces for a complete row on mobile & desktop)
  const relatedProducts = PRODUCTS.filter(p => p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, selectedColor, selectedSize, quantity);
    setAddedSuccess(true);
    setTimeout(() => setAddedSuccess(false), 2000);
  };

  const handleBuyNow = () => {
    addToCart(product, selectedColor, selectedSize, quantity);
    navigateTo('checkout');
  };

  const toggleAccordion = (id) => {
    setActiveAccordion(prev => prev === id ? null : id);
  };

  return (
    <div className="min-h-screen py-3 sm:py-4 w-full max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
      
      {/* Compact Breadcrumb Navigation */}
      <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-[#EAE9E4]">
        <button
          onClick={() => navigateTo('shop')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-neutral-600 hover:text-black transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Back to Collection</span>
        </button>

        <div className="flex items-center gap-2 text-xs font-mono text-neutral-600">
          <span>{product.category}</span>
          <span>/</span>
          <span className="text-black font-semibold">{product.subCategory}</span>
        </div>
      </div>

      {/* Main 2-Column Responsive Layout (Tight, dense spacing) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 2xl:gap-14">
        
        {/* LEFT COLUMN: Gallery View (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col gap-3">
          {/* Main Large Display Image */}
          <div className="relative aspect-[4/5] sm:aspect-[1/1] w-full rounded-2xl overflow-hidden bg-[#F2F2EF] border border-[#E8E8E4]">
            <img
              src={product.images[activeImageIndex] || product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover object-center transition-all duration-500"
            />

            {/* Top Badges */}
            <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
              {product.badge && (
                <span className="px-3 py-1 bg-black/85 backdrop-blur-md text-white text-[10px] font-mono uppercase tracking-wider rounded-full">
                  {product.badge}
                </span>
              )}

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className={`h-9 w-9 flex items-center justify-center rounded-full backdrop-blur-md transition-transform active:scale-95 ${
                  isWishlisted ? 'bg-black text-white' : 'bg-white/90 text-black shadow-md'
                }`}
              >
                <Heart size={16} fill={isWishlisted ? "currentColor" : "none"} />
              </button>
            </div>
          </div>

          {/* Thumbnail Gallery Strip */}
          <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1">
            {product.images.map((imgUrl, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImageIndex(idx)}
                className={`relative w-16 h-20 sm:w-20 sm:h-24 rounded-xl overflow-hidden bg-neutral-100 shrink-0 border-2 transition-all ${
                  activeImageIndex === idx ? 'border-black scale-95 shadow-sm' : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <img
                  src={imgUrl}
                  alt={`Angle ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>

          {/* EXPANDABLE LUXURY ACCORDIONS (Positioned under product images on left) */}
          <div className="bg-white rounded-2xl border border-[#E8E8E4] px-5 divide-y divide-[#EAE9E4] mt-1">
            <div>
              <button
                onClick={() => toggleAccordion('details')}
                className="w-full py-3.5 flex items-center justify-between text-left text-xs font-semibold uppercase tracking-wider text-neutral-900"
              >
                <span>Description &amp; Silhouette</span>
                {activeAccordion === 'details' ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
              </button>

              {activeAccordion === 'details' && (
                <div className="pb-4 text-xs sm:text-sm text-neutral-600 leading-relaxed space-y-2">
                  <p>{product.description}</p>
                  <ul className="list-disc pl-4 space-y-1 text-neutral-700 pt-1 text-xs">
                    {product.details?.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div>
              <button
                onClick={() => toggleAccordion('shipping')}
                className="w-full py-3.5 flex items-center justify-between text-left text-xs font-semibold uppercase tracking-wider text-neutral-900"
              >
                <span>Delivery &amp; Returns</span>
                {activeAccordion === 'shipping' ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
              </button>

              {activeAccordion === 'shipping' && (
                <div className="pb-4 text-xs sm:text-sm text-neutral-600 leading-relaxed space-y-1.5">
                  <p>
                    Dispatched directly via our <strong>verified express courier fleet</strong>. Delivered with signature requirement in protective archival garment boxing.
                  </p>
                  <p>
                    Complimentary 30-day doorstep return pickup arranged seamlessly with a single click.
                  </p>
                </div>
              )}
            </div>

            <div>
              <button
                onClick={() => toggleAccordion('specs')}
                className="w-full py-3.5 flex items-center justify-between text-left text-xs font-semibold uppercase tracking-wider text-neutral-900"
              >
                <span>Specifications &amp; Materials</span>
                {activeAccordion === 'specs' ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
              </button>

              {activeAccordion === 'specs' && (
                <div className="pb-4 text-xs text-neutral-600">
                  <div className="grid grid-cols-2 gap-y-2.5 gap-x-4 bg-[#FAF9F6] p-3.5 rounded-xl border border-[#EAE9E4]">
                    <div>
                      <span className="text-[10px] font-mono uppercase text-neutral-400 block">Reference SKU</span>
                      <span className="font-mono font-semibold text-neutral-900">{product.id.toUpperCase()}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-mono uppercase text-neutral-400 block">Category</span>
                      <span className="font-semibold text-neutral-900">{product.category} / {product.subCategory}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-mono uppercase text-neutral-400 block">Net Weight</span>
                      <span className="font-mono font-semibold text-neutral-900">{product.shipbubble?.weightKg || 0.8} kg</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-mono uppercase text-neutral-400 block">Parcel Dimensions</span>
                      <span className="font-mono font-semibold text-neutral-900">{product.shipbubble?.dimensions || '35 x 25 x 8 cm'}</span>
                    </div>
                    <div className="col-span-2 pt-1 border-t border-[#EAE9E4]">
                      <span className="text-[10px] font-mono uppercase text-neutral-400 block">Available Finishes</span>
                      <span className="font-medium text-neutral-900">{product.colors.map((c) => c.name).join(', ')}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div>
              <button
                onClick={() => toggleAccordion('warranty')}
                className="w-full py-3.5 flex items-center justify-between text-left text-xs font-semibold uppercase tracking-wider text-neutral-900"
              >
                <span>Warranty &amp; Authenticity</span>
                {activeAccordion === 'warranty' ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
              </button>

              {activeAccordion === 'warranty' && (
                <div className="pb-4 text-xs sm:text-sm text-neutral-600 leading-relaxed space-y-2">
                  <p>
                    <strong>2-Year Atelier Craftsmanship Warranty:</strong> Covers all stitching, hardware, zippers, and structural seams under normal wear.
                  </p>
                  <p>
                    <strong>100% Serialized Authenticity:</strong> Every piece includes an embossed atelier registration card and complimentary seasonal leather/cashmere conditioning.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Sticky Buy Box & Shipbubble Engine (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col justify-start">
          <div className="lg:sticky lg:top-24 space-y-4">
            
            {/* Title & Metadata */}
            <div>
              <div className="flex items-center justify-between gap-3 mb-1">
                <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500">
                  Ref: {product.id.toUpperCase()}
                </span>
                <div className="flex items-center gap-1 text-xs font-mono text-neutral-800">
                  <Star size={12} className="text-amber-500 fill-amber-500" />
                  <span className="font-semibold">{product.rating}</span>
                  <span className="text-neutral-500">({product.reviewsCount})</span>
                </div>
              </div>

              <h1 className="font-display text-2xl sm:text-3xl font-normal text-[#0B0B0B] leading-tight">
                {product.name}
              </h1>

              {/* Price Row */}
              <div className="flex items-baseline gap-2.5 mt-2">
                <span className="text-xl sm:text-2xl font-bold text-[#0B0B0B]">
                  ${product.price}.00
                </span>
                {product.originalPrice && (
                  <span className="text-xs text-neutral-500 line-through">
                    ${product.originalPrice}.00
                  </span>
                )}
                <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  {product.shipbubble?.readyInAtelier || 'In Stock'}
                </span>
              </div>
            </div>

            {/* Same-Day Express Dispatch Announcement Banner */}
            <div className="p-3 bg-[#FAF9F6] border border-[#E8E7E2] rounded-xl flex items-center gap-2.5">
              <Clock size={15} className="text-[#0F52FF] shrink-0" />
              <p className="text-xs text-neutral-700">
                Order within <strong>02:44:18</strong> to secure <strong>Next-Day Express Delivery</strong>.
              </p>
            </div>

            {/* Colorways Selector */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-neutral-800">
                  Colorway: <strong className="font-medium text-black">{selectedColor.name}</strong>
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                {product.colors.map((color, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedColor(color)}
                    className={`h-6 w-6 rounded-full border border-black/20 transition-all ${
                      selectedColor.name === color.name ? 'ring-2 ring-black ring-offset-2 scale-110' : 'hover:scale-105'
                    }`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  />
                ))}
              </div>
            </div>

            {/* Size Selector & Size Guide */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-neutral-800">
                  Select Size
                </span>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="text-[11px] text-neutral-700 underline underline-offset-4 hover:text-black flex items-center gap-1"
                >
                  <Ruler size={12} />
                  <span>Size & Fit Guide</span>
                </button>
              </div>

              <div className="grid grid-cols-5 gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`h-10 rounded-xl text-xs font-semibold transition-all flex items-center justify-center ${
                      selectedSize === size
                        ? 'bg-black text-white shadow-sm'
                        : 'bg-white text-neutral-800 border border-[#E5E4DE] hover:border-black'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Stepper & Add to Bag Actions */}
            <div className="space-y-2.5 pt-1">
              <div className="flex gap-2.5">
                <div className="h-12 flex items-center border border-[#D5D4CE] rounded-xl bg-[#FAF9F7] px-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-1 text-neutral-600 hover:text-black"
                  >
                    -
                  </button>
                  <span className="w-7 text-center text-xs font-semibold font-mono">
                    {String(quantity).padStart(2, '0')}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-1 text-neutral-600 hover:text-black"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={handleAddToCart}
                  className="flex-1 h-12 bg-[#0B0B0B] hover:bg-neutral-900 text-white rounded-xl text-xs font-semibold uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-2 active:scale-[0.99]"
                >
                  {addedSuccess ? (
                    <>
                      <Check size={15} className="text-emerald-400" />
                      <span>Added to Shopping Bag</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag size={15} />
                      <span>Add to Bag • ${(product.price * quantity).toFixed(2)}</span>
                    </>
                  )}
                </button>
              </div>

              <button
                onClick={handleBuyNow}
                className="w-full h-10 bg-white hover:bg-[#F2F1ED] text-black border border-black rounded-xl text-xs font-semibold uppercase tracking-wider transition-all"
              >
                Buy Now with 1-Click
              </button>
            </div>

            {/* SHIPBUBBLE REAL-TIME RATE ESTIMATOR WIDGET */}
            <div className="pt-1">
              <ShipbubbleEstimator compact={false} showCourierSelection={true} />
            </div>

          </div>
        </div>

      </div>

      {/* REVIEWS & VERIFIED PURCHASES STRIP (Tightened margin) */}
      <section className="mt-6 sm:mt-8 pt-5 border-t border-[#EAE9E4]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
          <div>
            <h3 className="font-display text-xl sm:text-2xl font-normal text-neutral-900">
              Patron Reviews & Feedback
            </h3>
            <p className="text-xs text-neutral-500 mt-0.5">
              Verified private clientele ratings for this silhouette.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-display text-3xl font-normal text-neutral-900">
              {product.rating}
            </span>
            <div>
              <div className="flex text-amber-500 text-xs">★★★★★</div>
              <span className="text-[11px] text-neutral-500 font-mono">
                Based on {product.reviewsCount} verified orders
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          <div className="bg-white p-4.5 rounded-2xl border border-[#E8E8E4]">
            <div className="flex text-amber-500 text-xs mb-1.5">★★★★★</div>
            <p className="text-xs text-neutral-700 leading-relaxed italic">
              "The cashmere quality is peerless. Delivered to my Tribeca loft in less than 24 hours in stunning packaging."
            </p>
            <span className="block mt-2.5 text-[10px] font-mono text-neutral-500 uppercase">
              Julian V. • Verified Collector
            </span>
          </div>

          <div className="bg-white p-4.5 rounded-2xl border border-[#E8E8E4]">
            <div className="flex text-amber-500 text-xs mb-1.5">★★★★★</div>
            <p className="text-xs text-neutral-700 leading-relaxed italic">
              "Immaculate cut and drape. The weight of the fabric immediately signals genuine bespoke craftsmanship."
            </p>
            <span className="block mt-2.5 text-[10px] font-mono text-neutral-500 uppercase">
              Claire M. • Paris Runway Buyer
            </span>
          </div>

          <div className="bg-white p-4.5 rounded-2xl border border-[#E8E8E4]">
            <div className="flex text-amber-500 text-xs mb-1.5">★★★★★</div>
            <p className="text-xs text-neutral-700 leading-relaxed italic">
              "The real-time courier tracking kept me updated right up to the doorstep handover. Exceptional service."
            </p>
            <span className="block mt-2.5 text-[10px] font-mono text-neutral-500 uppercase">
              Marcus T. • London
            </span>
          </div>
        </div>
      </section>

      {/* YOU MIGHT ALSO LIKE (4 Pieces = complete row, Tightened gap) */}
      <section className="mt-6 sm:mt-8 pt-5 border-t border-[#EAE9E4]">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display text-xl sm:text-2xl font-normal text-neutral-900">
            Complete The Runway Ensemble
          </h3>
          <button
            onClick={() => navigateTo('shop')}
            className="text-xs font-semibold uppercase tracking-wider text-neutral-800 hover:text-black"
          >
            Explore All →
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-5">
          {relatedProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* SIZE GUIDE DRAWER MODAL */}
      {sizeGuideOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setSizeGuideOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
          />

          <div 
            className="relative bg-white max-w-lg w-full rounded-2xl p-6 shadow-2xl z-10 overscroll-contain animate-in zoom-in-95 duration-200"
            style={{ overscrollBehavior: 'contain' }}
          >
            <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
              <h3 className="font-display text-xl font-normal text-neutral-900">
                Atelier Size Guide
              </h3>
              <button
                onClick={() => setSizeGuideOpen(false)}
                className="text-neutral-500 hover:text-black p-1"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-neutral-600 mt-2 mb-4">
              All garments are cut true to European luxury sizing. If you prefer an architectural oversized look, select your standard size.
            </p>

            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-neutral-200 font-mono text-neutral-400 uppercase">
                  <th className="py-2">Size</th>
                  <th className="py-2">Chest (cm)</th>
                  <th className="py-2">Waist (cm)</th>
                  <th className="py-2">Length (cm)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 font-mono">
                <tr><td className="py-2 font-bold">XS</td><td>92 - 96</td><td>76 - 80</td><td>68</td></tr>
                <tr><td className="py-2 font-bold">S</td><td>96 - 100</td><td>80 - 84</td><td>70</td></tr>
                <tr><td className="py-2 font-bold">M</td><td>100 - 106</td><td>84 - 90</td><td>72</td></tr>
                <tr><td className="py-2 font-bold">L</td><td>106 - 112</td><td>90 - 96</td><td>74</td></tr>
                <tr><td className="py-2 font-bold">XL</td><td>112 - 120</td><td>96 - 104</td><td>76</td></tr>
              </tbody>
            </table>

            <div className="mt-4 pt-3 border-t border-neutral-100 flex justify-end">
              <button
                onClick={() => setSizeGuideOpen(false)}
                className="px-5 py-2 bg-black text-white text-xs font-semibold rounded-lg"
              >
                Close Guide
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
