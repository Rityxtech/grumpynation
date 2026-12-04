import React, { useState, useEffect } from 'react';
import { 
  Heart, ShoppingBag, ArrowLeft, ShieldCheck, Truck, Clock, 
  ChevronDown, ChevronUp, Check, Ruler, Share2, Sparkles, Star, RefreshCw, Award 
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { PRODUCTS, getVariantPrice } from '../data/products';
import { ProductCard } from '../components/ui/ProductCard';
import { AutoScrollMarquee } from '../components/ui/AutoScrollMarquee';
import { ShipbubbleEstimator } from '../components/shipbubble/ShipbubbleEstimator';
import { optimizeImageUrl, buildImageSrcSet } from '../utils/imageOpt';

export const ProductDetailPage = () => {
  const { 
    selectedProduct, 
    addToCart, 
    wishlist, 
    toggleWishlist, 
    navigateTo, 
    setIsCartOpen,
    selectedCourier 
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

  useEffect(() => {
    setActiveImageIndex(0);
    setSelectedColor(product.colors[0]);
    setSelectedSize(product.sizes[0]);
    setQuantity(1);
  }, [product.id]);

  const isWishlisted = wishlist.includes(product.id);
  const unitPrice = getVariantPrice(product, selectedColor, selectedSize);
  const itemsSubtotal = unitPrice * quantity;
  const displayOriginalPrice = product.originalPrice ? product.originalPrice + (unitPrice - product.price) : null;
  const shippingEstimate = itemsSubtotal >= 500 ? 0 : (selectedCourier?.basePrice ?? 18);
  const estimatedTotal = itemsSubtotal + shippingEstimate;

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
    <div className="min-h-screen pt-3 pb-20 sm:py-4 w-full max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
      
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

      {/* Main 2-Column Responsive Layout (Mobile: Gallery -> Variations/Buy Box -> Accordions; Desktop: Gallery + Accordions left, Sticky Buy Box right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-10 2xl:gap-14 items-start">
        
        {/* 1. GALLERY VIEW (7 Cols on Desktop, Top on Mobile) */}
        <div className="lg:col-span-7 lg:col-start-1 flex flex-col gap-2.5 sm:gap-3">
          {/* Main Large Display Image */}
          <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-[#F2F2EF] border border-[#E8E8E4]">
            <img
              src={optimizeImageUrl(product.images[activeImageIndex] || product.images[0], 900, 80)}
              srcSet={buildImageSrcSet(product.images[activeImageIndex] || product.images[0], [600, 1080], 80)}
              sizes="(max-width: 1024px) 95vw, 55vw"
              alt={`${product.name} - ${selectedColor.name}`}
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-cover object-center transition-all duration-500"
            />

            {/* Top Badges */}
            <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
              {product.badge ? (
                <span className="px-3 py-1 bg-black/85 backdrop-blur-md text-white text-[10px] font-mono uppercase tracking-wider rounded-full">
                  {product.badge}
                </span>
              ) : <span />}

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

            {/* Active Colorway Indicator Pill */}
            <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md border border-black/10 shadow-sm">
              <span
                className="h-2.5 w-2.5 rounded-full border border-black/20"
                style={{ backgroundColor: selectedColor.hex }}
              />
              <span className="text-[10px] font-mono font-medium text-neutral-900">
                {selectedColor.name}
              </span>
            </div>
          </div>

          {/* Thumbnail Gallery Strip */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
            {product.images.map((imgUrl, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImageIndex(idx)}
                className={`relative w-14 h-16 sm:w-20 sm:h-24 rounded-xl overflow-hidden bg-neutral-100 shrink-0 border-2 transition-all ${
                  activeImageIndex === idx ? 'border-black scale-95 shadow-sm' : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <img
                  src={optimizeImageUrl(imgUrl, 200, 75)}
                  alt={`Angle ${idx + 1}`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* 2. BUY BOX & VARIATIONS (5 Cols Sticky Right on Desktop, Directly Under Gallery on Mobile) */}
        <div className="lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:sticky lg:top-24 flex flex-col justify-start">
          <div className="space-y-3 sm:space-y-4">
            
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

              {/* Price Row (Updates live with colorway, size, quantity & selected courier) */}
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 mt-1.5 sm:mt-2">
                <span className="text-xl sm:text-2xl font-bold text-[#0B0B0B]">
                  ₦{Number(itemsSubtotal).toLocaleString('en-NG')}
                </span>
                {displayOriginalPrice && (
                  <span className="text-xs text-neutral-500 line-through">
                    ₦{Number(displayOriginalPrice).toLocaleString('en-NG')}
                  </span>
                )}
                <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  {product.shipbubble?.readyInAtelier || 'In Stock'}
                </span>
              </div>
              <p className="hidden sm:block text-[11px] text-neutral-600 mt-1 font-mono">
                Est. Total: <strong className="text-neutral-900">₦{Number(estimatedTotal).toLocaleString('en-NG')}</strong>{' '}
                <span className="text-neutral-500">
                  ({shippingEstimate === 0 ? 'Free Shipping' : `+₦${Number(shippingEstimate).toLocaleString('en-NG')} ${selectedCourier?.name || 'Delivery'}`})
                </span>
              </p>
            </div>

            {/* Colorways Selector (Updates preview image immediately) */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-neutral-800">
                  Colorway: <strong className="font-medium text-black">{selectedColor.name}</strong>
                </span>
              </div>

              <div className="flex flex-nowrap items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
                {product.colors.map((color, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setSelectedColor(color);
                      setActiveImageIndex(idx % product.images.length);
                    }}
                    className={`inline-flex items-center gap-1.5 h-8 pl-1.5 pr-2.5 rounded-full border text-xs whitespace-nowrap shrink-0 transition-all ${
                      selectedColor.name === color.name
                        ? 'border-black bg-white shadow-sm font-semibold text-black'
                        : 'border-[#E5E4DE] bg-[#FAF9F6] text-neutral-700 hover:border-neutral-400'
                    }`}
                    title={color.name}
                  >
                    <span
                      className="h-4 w-4 rounded-full border border-black/20 shrink-0"
                      style={{ backgroundColor: color.hex }}
                    />
                    <span className="text-[11px]">{color.name}</span>
                  </button>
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
                  <span>Size &amp; Fit Guide</span>
                </button>
              </div>

              <div className="flex flex-nowrap gap-2 overflow-x-auto no-scrollbar pb-0.5">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[44px] h-8 px-3 rounded-full border text-[11px] whitespace-nowrap shrink-0 transition-all flex items-center justify-center ${
                      selectedSize === size
                        ? 'border-black bg-white shadow-sm font-semibold text-black'
                        : 'border-[#E5E4DE] bg-[#FAF9F6] text-neutral-700 hover:border-neutral-400'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* DELIVERY OPTIONS ESTIMATOR */}
            <div className="pt-1">
              <ShipbubbleEstimator compact={false} showCourierSelection={true} />
            </div>

            {/* Quantity Stepper, Add to Cart & Buy Now Actions (Single-row dock pinned flush at bottom of right column on desktop) */}
            <div className="hidden lg:block sticky bottom-0 z-20 pt-1">
              <div className="bg-white/95 backdrop-blur-xl border border-b-0 border-[#E8E8E4] rounded-t-2xl p-2.5 shadow-[0_-4px_20px_rgba(0,0,0,0.06)]">
                <div className="flex items-center gap-2">
                  <div className="h-11 flex items-center border border-[#D5D4CE] rounded-xl bg-[#FAF9F7] px-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-1 text-neutral-600 hover:text-black"
                      aria-label="Decrease quantity"
                    >
                      -
                    </button>
                    <span className="w-6 text-center text-xs font-semibold font-mono">
                      {String(quantity).padStart(2, '0')}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-1 text-neutral-600 hover:text-black"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className="flex-1 min-w-0 h-11 px-3 bg-[#0B0B0B] hover:bg-neutral-900 text-white rounded-xl text-xs font-semibold uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-1.5 active:scale-[0.99]"
                  >
                    {addedSuccess ? (
                      <>
                        <Check size={14} className="text-emerald-400 shrink-0" />
                        <span className="truncate">Added to Cart</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag size={14} className="shrink-0" />
                        <span className="truncate">Add to Cart • ₦{Number(itemsSubtotal).toLocaleString('en-NG')}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleBuyNow}
                    className="h-11 px-4 bg-white hover:bg-[#F2F1ED] text-black border border-black rounded-xl text-xs font-semibold uppercase tracking-wider shrink-0 whitespace-nowrap transition-all active:scale-[0.99]"
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* 3. EXPANDABLE LUXURY ACCORDIONS (Under Gallery on Desktop, After Buy Box on Mobile) */}
        <div className="lg:col-span-7 lg:col-start-1">
          <div className="bg-white rounded-2xl border border-[#E8E8E4] px-4 sm:px-5 divide-y divide-[#EAE9E4]">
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

        <AutoScrollMarquee
          fadeColor="#F8F8F6"
          items={[
            {
              quote: 'The cashmere quality is peerless. Delivered to my Tribeca loft in less than 24 hours in stunning packaging.',
              author: 'Julian V. • Verified Collector',
            },
            {
              quote: 'Immaculate cut and drape. The weight of the fabric immediately signals genuine bespoke craftsmanship.',
              author: 'Claire M. • Paris Runway Buyer',
            },
            {
              quote: 'The real-time courier tracking kept me updated right up to the doorstep handover. Exceptional service.',
              author: 'Marcus T. • London',
            },
          ]}
          renderItem={(review, _idx, isClone) => (
            <div
              aria-hidden={isClone}
              className="w-[275px] sm:w-[350px] shrink-0 bg-white p-3.5 sm:p-4.5 rounded-2xl border border-[#E8E8E4] flex flex-col justify-between shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
            >
              <div>
                <div className="flex text-amber-500 text-[11px] sm:text-xs mb-1.5 tracking-wider">★★★★★</div>
                <p className="text-[11px] sm:text-xs text-neutral-700 leading-relaxed italic">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>
              <span className="block mt-2.5 text-[10px] font-mono text-neutral-500 uppercase">
                {review.author}
              </span>
            </div>
          )}
        />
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

        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4 md:gap-5">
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

      {/* MOBILE FIXED ACTION BAR (Rests directly on top of MobileBottomDock) */}
      <div className="lg:hidden fixed bottom-14 inset-x-0 z-30 bg-white/95 backdrop-blur-xl border-t border-[#EAE9E4] px-3 py-2 shadow-[0_-4px_16px_rgba(0,0,0,0.06)]">
        <div className="flex items-center gap-2 max-w-lg mx-auto">
          <div className="h-10 flex items-center border border-[#D5D4CE] rounded-xl bg-[#FAF9F7] px-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="px-1.5 py-1 text-neutral-600 hover:text-black text-sm"
              aria-label="Decrease quantity"
            >
              -
            </button>
            <span className="w-5 text-center text-[11px] font-semibold font-mono">
              {String(quantity).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => setQuantity(quantity + 1)}
              className="px-1.5 py-1 text-neutral-600 hover:text-black text-sm"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            className="flex-1 min-w-0 h-10 px-2.5 bg-[#0B0B0B] hover:bg-neutral-900 text-white rounded-xl text-[11px] font-semibold uppercase tracking-wider transition-all shadow-sm flex items-center justify-center gap-1.5 active:scale-[0.99]"
          >
            {addedSuccess ? (
              <>
                <Check size={14} className="text-emerald-400 shrink-0" />
                <span className="truncate">Added to Cart</span>
              </>
            ) : (
              <>
                <ShoppingBag size={14} className="shrink-0" />
                <span className="whitespace-nowrap">Add to Cart</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleBuyNow}
            className="h-10 px-3 bg-white hover:bg-[#F2F1ED] text-black border border-black rounded-xl text-[11px] font-semibold uppercase tracking-wider shrink-0 whitespace-nowrap transition-all active:scale-[0.99]"
          >
            Buy Now
          </button>
        </div>
      </div>

    </div>
  );
};
