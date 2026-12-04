import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, Sparkles, ShieldCheck, Truck, Clock, Eye, 
  ChevronRight, Check, Flame, Star, Award, Layers, Compass, Play, Pause 
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { PRODUCTS, CATEGORIES } from '../data/products';
import { ProductCard } from '../components/ui/ProductCard';
import { AutoScrollMarquee } from '../components/ui/AutoScrollMarquee';
import { optimizeImageUrl, buildImageSrcSet } from '../utils/imageOpt';

export const HomePage = () => {
  const { navigateTo, openPdp, addToCart, setSelectedCategory } = useShop();

  // Hero Carousel State + Auto-play Slideshow
  const [heroSlide, setHeroSlide] = useState(0);

  const heroSlides = [
    {
      title: "SILK & WOOL COUTURE",
      subtitle: "Winter / Spring Runway Collection '26",
      tagline: "Italian cashmere, tailored coats, and luxury apparel delivered to your door.",
      image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=2200&q=85",
      cta: "Shop Capsule"
    },
    {
      title: "SCULPTED CALFSKIN",
      subtitle: "Hand-Crafted French Box Calfskin",
      tagline: "Handcrafted derbies, Chelsea boots, and leather bags dispatched same-day.",
      image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=2200&q=85",
      cta: "Shop Footwear"
    },
    {
      title: "ATELIER LEATHER & OPTICS",
      subtitle: "Limited-Edition Parisian Capsule",
      tagline: "Origami nappa leather bags and hand-beveled Japanese acetate eyewear.",
      image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=2200&q=85",
      cta: "Shop Accessories"
    }
  ];

  useEffect(() => {
    const slideTimer = setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(slideTimer);
  }, [heroSlides.length]);

  // Hotspot & Video-Like Lookbook Reel State
  const [activeHotspot, setActiveHotspot] = useState(PRODUCTS[0]);
  const [lookbookIndex, setLookbookIndex] = useState(0);
  const [isLookbookPlaying, setIsLookbookPlaying] = useState(true);

  const lookbookFrames = [
    {
      label: "Scene 01 • Yellow Cashmere Edit",
      image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=2200&q=85",
      featured: PRODUCTS[0]
    },
    {
      label: "Scene 02 • Atelier Tailoring",
      image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=2200&q=85",
      featured: PRODUCTS[3]
    },
    {
      label: "Scene 03 • Runway Outerwear",
      image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=2200&q=85",
      featured: PRODUCTS[5]
    }
  ];

  useEffect(() => {
    if (!isLookbookPlaying) return;
    const timer = setInterval(() => {
      setLookbookIndex((prev) => {
        const next = (prev + 1) % lookbookFrames.length;
        setActiveHotspot(lookbookFrames[next].featured);
        return next;
      });
    }, 6000);
    return () => clearInterval(timer);
  }, [isLookbookPlaying, lookbookFrames.length]);

  // Recommended Section Tab State
  const [recommendedTab, setRecommendedTab] = useState('curated');

  const recommendedSets = {
    curated: [PRODUCTS[2], PRODUCTS[4], PRODUCTS[6], PRODUCTS[10]],
    apparel: [PRODUCTS[0], PRODUCTS[3], PRODUCTS[5], PRODUCTS[8]],
    accessories: [PRODUCTS[1], PRODUCTS[7], PRODUCTS[9], PRODUCTS[11]]
  };

  // Flash drop countdown
  const [flashTime, setFlashTime] = useState({ hours: 5, minutes: 24, seconds: 40 });
  useEffect(() => {
    const t = setInterval(() => {
      setFlashTime(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 6, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="min-h-screen w-full">
      
      {/* 1. COMPACT CINEMATIC HERO SECTION (Continuous Video-Like Motion Reel) */}
      <section className="relative min-h-[440px] h-[56vh] sm:h-[60vh] md:h-[62vh] w-full overflow-hidden bg-black text-white flex flex-col">
        <div className="absolute inset-0 z-0 overflow-hidden">
          {heroSlides.map((slide, idx) => (
            <img
              key={slide.title}
              src={optimizeImageUrl(slide.image, 900, 75)}
              srcSet={buildImageSrcSet(slide.image, [640, 1080, 1600], 75)}
              sizes="100vw"
              alt={slide.title}
              loading={idx === 0 ? 'eager' : 'lazy'}
              fetchPriority={idx === 0 ? 'high' : 'low'}
              decoding="async"
              className={`absolute inset-0 w-full h-full object-cover object-center filter brightness-75 transition-opacity duration-[1400ms] ease-in-out ${
                idx % 2 === 0 ? 'animate-ken-burns' : 'animate-ken-burns-alt'
              } ${heroSlide === idx ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
            />
          ))}
          {/* Atmospheric Studio Light Sweep */}
          <div className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent animate-light-sweep pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25" />
        </div>

        <div className="relative z-10 flex-1 w-full max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12 flex flex-col justify-between py-4 sm:py-8">
          <div key={`content-${heroSlide}`} className="mt-auto sm:my-auto pb-4 sm:pb-0 max-w-5xl animate-fade-up">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-[9px] sm:text-[11px] font-mono uppercase tracking-wider mb-2 sm:mb-3 text-white">
              <Sparkles size={10} className="text-[#C8A45D] sm:w-3 sm:h-3" />
              <span>{heroSlides[heroSlide].subtitle}</span>
            </div>

            <h1 className="font-display text-[26px] sm:text-5xl xl:text-6xl font-light tracking-tight text-white mb-1.5 sm:mb-2.5 leading-[1.06]">
              {heroSlides[heroSlide].title}
            </h1>

            <p className="text-[11px] sm:text-sm md:text-base text-white/85 font-normal mb-4 sm:mb-5 leading-snug sm:leading-relaxed drop-shadow-sm">
              {heroSlides[heroSlide].tagline}
            </p>

            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 sm:gap-3">
              <button
                onClick={() => navigateTo('shop')}
                className="h-9 sm:h-11 px-3 sm:px-7 bg-white text-black hover:bg-neutral-100 text-[10px] sm:text-xs font-semibold uppercase tracking-wider rounded-full transition-all shadow-xl sm:hover:scale-105 active:scale-95 flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap"
              >
                <span className="truncate">{heroSlides[heroSlide].cta}</span>
                <ArrowRight size={12} className="shrink-0 sm:w-[13px] sm:h-[13px]" />
              </button>

              <button
                onClick={() => navigateTo('lookbook')}
                className="h-9 sm:h-11 px-3 sm:px-6 bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/30 text-white text-[10px] sm:text-xs font-semibold uppercase tracking-wider rounded-full transition-all flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap"
              >
                <Eye size={13} className="shrink-0 sm:w-[14px] sm:h-[14px]" />
                <span>View Lookbook</span>
              </button>
            </div>
          </div>

          <div className="pt-3 border-t border-white/20 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              {heroSlides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setHeroSlide(i)}
                  className={`relative h-1.5 rounded-full overflow-hidden transition-all ${
                    heroSlide === i ? 'w-12 bg-white/30' : 'w-2.5 bg-white/30 hover:bg-white/50'
                  }`}
                  aria-label={`Slide ${i + 1}`}
                >
                  {heroSlide === i && (
                    <span key={`prog-${heroSlide}`} className="block h-full bg-white rounded-full animate-slide-progress" />
                  )}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 font-mono text-neutral-300 text-[11px]">
              <span className="text-[#C8A45D] font-bold">
                0{heroSlide + 1} / 0{heroSlides.length}
              </span>
              <span className="hidden sm:inline text-neutral-300">
                Grumpy Nation • Season &apos;26
              </span>
              <button
                type="button"
                onClick={() => setHeroSlide((heroSlide + 1) % heroSlides.length)}
                className="h-6 w-6 rounded-full border border-white/25 hover:bg-white/15 flex items-center justify-center transition-colors"
                aria-label="Next hero slide"
              >
                <ChevronRight size={12} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ANIMATED RUNWAY TICKER + CLEAR TRUST RIBBON */}
      <div className="bg-[#0B0B0B] text-white py-2 overflow-hidden border-y border-neutral-800">
        <div className="animate-marquee text-[11px] font-mono uppercase tracking-[0.22em] text-neutral-300 flex items-center gap-8">
          {[1, 2].map((dup) => (
            <div key={dup} className="flex items-center gap-8 shrink-0">
              <span className="flex items-center gap-2"><Sparkles size={12} className="text-[#C8A45D]" /> NEW SEASON &apos;26 RUNWAY ARRIVALS</span>
              <span>•</span>
              <span className="flex items-center gap-2"><Truck size={12} className="text-[#0F52FF]" /> COMPLIMENTARY EXPRESS DELIVERY OVER ₦500,000</span>
              <span>•</span>
              <span>SAME-DAY ATELIER DISPATCH BEFORE 4 PM</span>
              <span>•</span>
              <span>30-DAY FREE DOORSTEP RETURNS</span>
              <span>•</span>
            </div>
          ))}
        </div>
      </div>

      <section className="bg-white border-b border-[#EAE9E4] py-1.5 sm:py-2 w-full">
        <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-3 gap-y-1.5 sm:gap-4">
            <div className="group flex items-center gap-2 sm:gap-2.5 py-1 px-0 sm:px-2 rounded-xl hover:bg-[#FAF9F6] hover:-translate-y-0.5 transition-all duration-300 min-w-0">
              <div className="h-7 w-7 sm:h-8 sm:w-8 rounded-full bg-blue-50 text-[#0F52FF] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                <Truck size={14} className="sm:w-4 sm:h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] sm:text-sm font-semibold text-neutral-900 leading-tight truncate">Same-Day Dispatch</p>
                <p className="text-[10px] sm:text-xs text-neutral-600 leading-tight truncate">Before 4 PM pickup</p>
              </div>
            </div>

            <div className="group flex flex-row-reverse md:flex-row items-center gap-2 sm:gap-2.5 py-1 px-0 sm:px-2 rounded-xl hover:bg-[#FAF9F6] hover:-translate-y-0.5 transition-all duration-300 min-w-0 text-right md:text-left">
              <div className="relative h-7 w-7 sm:h-8 sm:w-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                <ShieldCheck size={14} className="sm:w-4 sm:h-4" />
                <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-emerald-500 animate-ping opacity-75" />
                <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-emerald-500" />
              </div>
              <div className="min-w-0 flex-1 md:flex-initial">
                <p className="text-[11px] sm:text-sm font-semibold text-neutral-900 leading-tight truncate">Live GPS Tracking</p>
                <p className="text-[10px] sm:text-xs text-neutral-600 leading-tight truncate">Courier SMS alerts</p>
              </div>
            </div>

            <div className="group flex items-center gap-2 sm:gap-2.5 py-1 px-0 sm:px-2 rounded-xl hover:bg-[#FAF9F6] hover:-translate-y-0.5 transition-all duration-300 min-w-0">
              <div className="h-7 w-7 sm:h-8 sm:w-8 rounded-full bg-amber-50 text-[#C8A45D] flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                <Award size={14} className="sm:w-4 sm:h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] sm:text-sm font-semibold text-neutral-900 leading-tight truncate">100% Authentic</p>
                <p className="text-[10px] sm:text-xs text-neutral-600 leading-tight truncate">Cashmere &amp; calfskin</p>
              </div>
            </div>

            <div className="group flex flex-row-reverse md:flex-row items-center gap-2 sm:gap-2.5 py-1 px-0 sm:px-2 rounded-xl hover:bg-[#FAF9F6] hover:-translate-y-0.5 transition-all duration-300 min-w-0 text-right md:text-left">
              <div className="h-7 w-7 sm:h-8 sm:w-8 rounded-full bg-neutral-100 text-neutral-900 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:-rotate-12 transition-transform duration-300">
                <Compass size={14} className="sm:w-4 sm:h-4" />
              </div>
              <div className="min-w-0 flex-1 md:flex-initial">
                <p className="text-[11px] sm:text-sm font-semibold text-neutral-900 leading-tight truncate">30-Day Returns</p>
                <p className="text-[10px] sm:text-xs text-neutral-600 leading-tight truncate">Free doorstep pickup</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CURATED CATEGORY PORTALS (Tight, dense layout) */}
      <section className="py-4 sm:py-5 w-full max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
        <div className="flex items-end justify-between gap-2 mb-3">
          <div className="min-w-0">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-neutral-500 block">
              Atelier Portals
            </span>
            <h2 className="font-display text-lg sm:text-2xl 2xl:text-3xl font-normal text-[#0B0B0B] truncate">
              Curated Collections
            </h2>
          </div>

          <button
            onClick={() => navigateTo('shop')}
            className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-neutral-800 hover:text-black group shrink-0 whitespace-nowrap"
          >
            <span className="sm:hidden">Explore All</span>
            <span className="hidden sm:inline">Explore All 12 Pieces</span>
            <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Compact Grid with mobile-first badges & clean bottom typography */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4 2xl:gap-5">
          {/* Tile 1: Ready-To-Wear */}
          <div
            onClick={() => {
              setSelectedCategory('Apparel');
              navigateTo('shop');
            }}
            className="group relative h-48 sm:h-64 2xl:h-72 rounded-2xl overflow-hidden cursor-pointer"
          >
            <img
              src="https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&fm=webp&w=480&q=75"
              alt="Ready-To-Wear"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/15 p-3 sm:p-4 flex flex-col justify-between text-white">
              <span className="text-[8px] sm:text-[9px] font-mono tracking-wider sm:tracking-widest uppercase bg-black/55 backdrop-blur-md border border-white/15 px-2 py-0.5 rounded-full self-start">
                4 Silhouettes
              </span>
              <div>
                <h3 className="font-display text-base sm:text-lg 2xl:text-xl font-normal leading-tight">Ready-To-Wear</h3>
                <p className="text-[10px] sm:text-[11px] text-neutral-200 mt-0.5 leading-tight">Cashmere &amp; wool coats</p>
              </div>
            </div>
          </div>

          {/* Tile 2: Footwear */}
          <div
            onClick={() => {
              setSelectedCategory('Footwear');
              navigateTo('shop');
            }}
            className="group relative h-48 sm:h-64 2xl:h-72 rounded-2xl overflow-hidden cursor-pointer"
          >
            <img
              src="https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&fm=webp&w=480&q=75"
              alt="Footwear"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/15 p-3 sm:p-4 flex flex-col justify-between text-white">
              <span className="text-[8px] sm:text-[9px] font-mono tracking-wider sm:tracking-widest uppercase bg-black/55 backdrop-blur-md border border-white/15 px-2 py-0.5 rounded-full self-start">
                Vibram Soles
              </span>
              <div>
                <h3 className="font-display text-base sm:text-lg 2xl:text-xl font-normal leading-tight">Shoes &amp; Derbies</h3>
                <p className="text-[10px] sm:text-[11px] text-neutral-200 mt-0.5 leading-tight">Italian box calfskin</p>
              </div>
            </div>
          </div>

          {/* Tile 3: Leather Goods */}
          <div
            onClick={() => {
              setSelectedCategory('Leather Goods');
              navigateTo('shop');
            }}
            className="group relative h-48 sm:h-64 2xl:h-72 rounded-2xl overflow-hidden cursor-pointer"
          >
            <img
              src="https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&fm=webp&w=480&q=75"
              alt="Leather Goods"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/15 p-3 sm:p-4 flex flex-col justify-between text-white">
              <span className="text-[8px] sm:text-[9px] font-mono tracking-wider sm:tracking-widest uppercase bg-black/55 backdrop-blur-md border border-white/15 px-2 py-0.5 rounded-full self-start">
                Origami Nappa
              </span>
              <div>
                <h3 className="font-display text-base sm:text-lg 2xl:text-xl font-normal leading-tight">Leather Bags</h3>
                <p className="text-[10px] sm:text-[11px] text-neutral-200 mt-0.5 leading-tight">Hand-folded bags</p>
              </div>
            </div>
          </div>

          {/* Tile 4: Accessories */}
          <div
            onClick={() => {
              setSelectedCategory('Accessories');
              navigateTo('shop');
            }}
            className="group relative h-48 sm:h-64 2xl:h-72 rounded-2xl overflow-hidden cursor-pointer"
          >
            <img
              src="https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&fm=webp&w=480&q=75"
              alt="Haute Accessories"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/15 p-3 sm:p-4 flex flex-col justify-between text-white">
              <span className="text-[8px] sm:text-[9px] font-mono tracking-wider sm:tracking-widest uppercase bg-black/55 backdrop-blur-md border border-white/15 px-2 py-0.5 rounded-full self-start">
                Japanese Acetate
              </span>
              <div>
                <h3 className="font-display text-base sm:text-lg 2xl:text-xl font-normal leading-tight">Haute Accessories</h3>
                <p className="text-[10px] sm:text-[11px] text-neutral-200 mt-0.5 leading-tight">Optics &amp; brass cuffs</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEATURED RUNWAY ARRIVALS (5-Column dense grid, compact gaps) */}
      <section className="py-4 sm:py-5 bg-white border-y border-[#EAE9E4] w-full">
        <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
          <div className="flex items-end justify-between gap-2 mb-3">
            <div className="flex items-center gap-2 min-w-0">
              <span className="h-2 w-2 rounded-full bg-[#C8A45D] shrink-0" />
              <h2 className="font-display text-lg sm:text-2xl 2xl:text-3xl font-normal text-[#0B0B0B] truncate">
                New Runway Arrivals
              </h2>
            </div>

            <button
              onClick={() => navigateTo('shop')}
              className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-neutral-700 hover:text-black shrink-0 whitespace-nowrap"
            >
              <span className="sm:hidden">View All →</span>
              <span className="hidden sm:inline">View All Arrivals →</span>
            </button>
          </div>

          {/* 4-column responsive grid (8 items = 2 complete rows on desktop, 4 complete rows on mobile) */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4 md:gap-5">
            {PRODUCTS.slice(0, 8).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. 24-HOUR LIMITED ATELIER DROP / SPOTLIGHT (Inspired by DealKart & TopDeal from User's References) */}
      <section className="py-4 sm:py-5 w-full max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
        <div className="bg-[#121212] text-white rounded-2xl p-3.5 sm:p-5 2xl:p-6 border border-neutral-800 shadow-xl overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-3.5 sm:gap-6">
          
          {/* Left: Product Media Preview */}
          <div className="w-full lg:w-2/5 flex gap-3 sm:gap-4 items-center min-w-0">
            <img
              src={optimizeImageUrl(PRODUCTS[8].images[0], 360, 75)}
              alt={PRODUCTS[8].name}
              loading="lazy"
              decoding="async"
              className="w-24 h-32 sm:w-44 sm:h-52 object-cover rounded-xl sm:rounded-2xl bg-neutral-800 shrink-0 border border-neutral-700"
            />
            <div className="min-w-0 flex-1">
              <div className="inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-0.5 bg-amber-500/20 text-amber-400 rounded-full text-[9px] sm:text-[10px] font-mono font-bold mb-1.5 sm:mb-2 max-w-full">
                <Flame size={11} className="shrink-0" />
                <span className="truncate">LIMITED RUNWAY DROP</span>
              </div>
              <h3 className="font-display text-base sm:text-2xl font-normal leading-snug sm:leading-tight">
                {PRODUCTS[8].name}
              </h3>
              <p className="text-[11px] sm:text-xs text-neutral-400 mt-1 line-clamp-2">
                {PRODUCTS[8].description}
              </p>
              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 mt-2">
                <span className="text-lg sm:text-xl font-bold text-white">₦{Number(PRODUCTS[8].price).toLocaleString('en-NG')}</span>
                <span className="text-[11px] sm:text-xs text-neutral-500 line-through">₦{Number(PRODUCTS[8].originalPrice).toLocaleString('en-NG')}</span>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950 px-1.5 sm:px-2 py-0.5 rounded border border-emerald-800 whitespace-nowrap">
                  Save ₦70,000
                </span>
              </div>
            </div>
          </div>

          {/* Center: Live Cutoff Countdown & Stock Bar */}
          <div className="w-full lg:w-2/5 border-y lg:border-y-0 lg:border-x border-neutral-800 py-3 lg:py-0 lg:px-8 text-center lg:text-left">
            <span className="text-[11px] sm:text-xs font-mono uppercase text-neutral-400 block mb-2">
              Atelier Allocation Cutoff
            </span>
            <div className="flex items-center justify-center lg:justify-start gap-2 mb-2.5 sm:mb-3">
              <div className="bg-neutral-900 border border-neutral-700 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg text-xs sm:text-sm font-mono font-bold text-white">
                {String(flashTime.hours).padStart(2, '0')}h
              </div>
              <span>:</span>
              <div className="bg-neutral-900 border border-neutral-700 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg text-xs sm:text-sm font-mono font-bold text-white">
                {String(flashTime.minutes).padStart(2, '0')}m
              </div>
              <span>:</span>
              <div className="bg-neutral-900 border border-neutral-700 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg text-xs sm:text-sm font-mono font-bold text-white">
                {String(flashTime.seconds).padStart(2, '0')}s
              </div>
            </div>
            
            <div className="space-y-1 max-w-xs mx-auto lg:mx-0">
              <div className="flex justify-between text-[11px] font-mono text-neutral-400">
                <span>Atelier Stock: 8 of 12 claimed</span>
                <span className="text-amber-400">4 Left</span>
              </div>
              <div className="w-full h-1.5 bg-neutral-800 rounded-full overflow-hidden">
                <div className="w-3/4 h-full bg-gradient-to-r from-amber-500 to-[#C8A45D]" />
              </div>
            </div>
          </div>

          {/* Right: Instant 1-Click Action */}
          <div className="w-full lg:w-1/5 flex flex-col gap-2 shrink-0">
            <button
              onClick={() => {
                addToCart(PRODUCTS[8], PRODUCTS[8].colors[0], PRODUCTS[8].sizes[0], 1);
              }}
              className="w-full h-11 sm:h-12 bg-white text-black hover:bg-neutral-200 text-xs font-semibold uppercase tracking-wider rounded-xl transition-all shadow-lg flex items-center justify-center gap-2"
            >
              <span>Claim Piece</span>
              <ArrowRight size={13} />
            </button>
            <span className="text-[10px] text-neutral-400 font-mono text-center flex items-center justify-center gap-1">
              <Truck size={12} className="text-[#0F52FF]" />
              <span>24h Express Dispatch Ready</span>
            </span>
          </div>

        </div>
      </section>

      {/* 6. INTERACTIVE LOOKBOOK (Compact height, fluid widescreen) */}
      <section className="py-4 sm:py-5 w-full max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
        <div className="flex items-end justify-between gap-2 mb-3">
          <div className="min-w-0">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-neutral-500 block">
              Editorial Styling
            </span>
            <h2 className="font-display text-lg sm:text-2xl 2xl:text-3xl font-normal text-[#0B0B0B] truncate">
              Shop The Runway Look
            </h2>
          </div>

          <button
            onClick={() => navigateTo('lookbook')}
            className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-neutral-700 hover:text-black shrink-0 whitespace-nowrap"
          >
            <span className="sm:hidden">Lookbook →</span>
            <span className="hidden sm:inline">Full Lookbook Archive →</span>
          </button>
        </div>

        <div className="relative rounded-3xl overflow-hidden bg-neutral-900 border border-[#E8E8E4] h-[400px] sm:h-[480px] 2xl:h-[540px] w-full">
          {lookbookFrames.map((frame, idx) => (
            <img
              key={frame.label}
              src={optimizeImageUrl(frame.image, 800, 75)}
              srcSet={buildImageSrcSet(frame.image, [600, 1080], 75)}
              sizes="(max-width: 768px) 95vw, 90vw"
              alt={frame.label}
              loading="lazy"
              decoding="async"
              className={`absolute inset-0 w-full h-full object-cover object-top filter brightness-90 transition-opacity duration-[1400ms] ease-in-out ${
                idx % 2 === 0 ? 'animate-ken-burns' : 'animate-ken-burns-alt'
              } ${lookbookIndex === idx ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
            />
          ))}

          {/* Studio Light Sweep & Subtle Film Vignette */}
          <div className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-light-sweep pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25 pointer-events-none" />

          {/* Top-Left Video Reel Controls */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10 pointer-events-none">
            <button
              type="button"
              onClick={() => setIsLookbookPlaying(!isLookbookPlaying)}
              className="pointer-events-auto inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur-md border border-white/20 text-white text-[10px] font-mono uppercase tracking-wider transition-colors"
            >
              {isLookbookPlaying ? <Pause size={11} /> : <Play size={11} />}
              <span>{isLookbookPlaying ? 'Runway Reel Playing' : 'Paused'}</span>
              <span className="text-[#C8A45D]">0{lookbookIndex + 1}/0{lookbookFrames.length}</span>
            </button>

            <div className="hidden sm:flex items-center gap-1.5 pointer-events-auto">
              {lookbookFrames.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setLookbookIndex(idx);
                    setActiveHotspot(lookbookFrames[idx].featured);
                  }}
                  className={`h-1.5 rounded-full overflow-hidden transition-all ${
                    lookbookIndex === idx ? 'w-10 bg-white/30' : 'w-2.5 bg-white/30 hover:bg-white/60'
                  }`}
                  aria-label={`Lookbook scene ${idx + 1}`}
                >
                  {lookbookIndex === idx && isLookbookPlaying && (
                    <span key={`lb-prog-${lookbookIndex}`} className="block h-full bg-white rounded-full animate-slide-progress" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Hotspot 1: Pullover */}
          <div className="absolute top-[38%] left-[48%] -translate-x-1/2 -translate-y-1/2">
            <button
              onClick={() => setActiveHotspot(PRODUCTS[0])}
              className="relative flex items-center justify-center h-9 w-9 rounded-full group cursor-pointer"
              aria-label="Pin: Cashmere Pullover"
            >
              <span className="absolute h-7 w-7 rounded-full bg-[#C8A45D]/40 animate-ping" />
              <span className="relative h-6 w-6 rounded-full bg-white text-black text-xs font-bold flex items-center justify-center shadow-lg group-hover:scale-125 transition-transform">
                +
              </span>
            </button>
          </div>

          {/* Hotspot 2: Leather Bag */}
          <div className="absolute top-[55%] sm:top-[58%] left-[55%] -translate-x-1/2 -translate-y-1/2">
            <button
              onClick={() => setActiveHotspot(PRODUCTS[2])}
              className="relative flex items-center justify-center h-9 w-9 rounded-full group cursor-pointer"
              aria-label="Pin: Crossbody Bag"
            >
              <span className="absolute h-7 w-7 rounded-full bg-[#C8A45D]/40 animate-ping" />
              <span className="relative h-6 w-6 rounded-full bg-white text-black text-xs font-bold flex items-center justify-center shadow-lg group-hover:scale-125 transition-transform">
                +
              </span>
            </button>
          </div>

          {/* Active Hotspot Pop-over Card */}
          {activeHotspot && (
            <div className="absolute bottom-3 left-3 right-3 sm:bottom-5 sm:left-5 sm:right-auto sm:w-88 bg-white/95 backdrop-blur-xl p-2.5 sm:p-4 rounded-xl sm:rounded-2xl shadow-2xl border border-white/60 animate-in fade-in duration-200">
              <div className="flex items-center sm:items-stretch gap-2.5 sm:gap-3">
                <img
                  src={activeHotspot.images[0]}
                  alt={activeHotspot.name}
                  className="w-11 h-14 sm:w-16 sm:h-20 object-cover rounded-lg sm:rounded-xl bg-neutral-100 shrink-0"
                />
                <div className="min-w-0 flex-1 flex flex-row sm:flex-col items-center sm:items-stretch justify-between gap-2 sm:gap-0">
                  <div className="min-w-0 flex-1">
                    <span className="hidden sm:block text-[9px] font-mono uppercase tracking-wider text-neutral-500">
                      {activeHotspot.badge || 'Runway Piece'}
                    </span>
                    <h4 className="text-xs sm:text-sm font-semibold text-neutral-900 leading-tight truncate sm:whitespace-normal sm:mt-0.5">
                      {activeHotspot.name}
                    </h4>
                    <p className="text-[11px] sm:text-sm font-bold text-neutral-900 mt-0.5">
                      ₦{Number(activeHotspot.price).toLocaleString('en-NG')}
                    </p>
                  </div>

                  <button
                    onClick={() => openPdp(activeHotspot)}
                    className="h-8 sm:h-7 px-2.5 sm:px-3 bg-black text-white text-[10px] font-medium rounded-lg hover:bg-neutral-800 transition-colors flex items-center justify-center gap-1 shrink-0 sm:self-start sm:mt-1.5 whitespace-nowrap"
                  >
                    <span className="sm:hidden">Inspect</span>
                    <span className="hidden sm:inline">Inspect Silhouette</span>
                    <ArrowRight size={11} />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 7. BEST SELLERS & FOOTWEAR HIGHLIGHTS (Another 5-column dense row) */}
      <section className="py-4 sm:py-5 bg-white border-y border-[#EAE9E4] w-full">
        <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
          <div className="flex items-end justify-between gap-2 mb-3">
            <div className="min-w-0">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-neutral-500 block">
                Patron Favorites
              </span>
              <h2 className="font-display text-lg sm:text-2xl 2xl:text-3xl font-normal text-[#0B0B0B] truncate">
                Most-Coveted Silhouettes
              </h2>
            </div>

            <button
              onClick={() => navigateTo('shop')}
              className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-neutral-700 hover:text-black shrink-0 whitespace-nowrap"
            >
              <span className="sm:hidden">Bestsellers →</span>
              <span className="hidden sm:inline">Shop All Bestsellers →</span>
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4 md:gap-5">
            {PRODUCTS.slice(8, 12).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. DUAL EDITORIAL CAPSULE SPOTLIGHT & CLIENT ACCLAIM */}
      <section className="py-4 sm:py-5 bg-[#FAF9F6] border-b border-[#EAE9E4] w-full">
        <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
            {/* Editorial Card 1: Tailored Outerwear */}
            <div
              onClick={() => {
                setSelectedCategory('Apparel');
                navigateTo('shop');
              }}
              className="group relative h-60 sm:h-72 rounded-2xl overflow-hidden bg-black cursor-pointer"
            >
              <img
                src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&fm=webp&w=720&q=75"
                alt="The Tailored Outerwear Edit"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-center filter brightness-75 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent p-5 sm:p-7 flex flex-col justify-end text-white">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#C8A45D] mb-1">
                  Atelier Tailoring
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-normal">
                  The Cashmere &amp; Wool Edit
                </h3>
                <p className="text-xs sm:text-sm text-neutral-200 mt-1 max-w-md">
                  800gsm melton wool coats and two-ply Biella knitwear built for sharp silhouettes.
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider mt-3 group-hover:translate-x-1 transition-transform">
                  <span>Shop Ready-To-Wear</span>
                  <ArrowRight size={13} />
                </span>
              </div>
            </div>

            {/* Editorial Card 2: Footwear & Leather */}
            <div
              onClick={() => {
                setSelectedCategory('Footwear');
                navigateTo('shop');
              }}
              className="group relative h-60 sm:h-72 rounded-2xl overflow-hidden bg-black cursor-pointer"
            >
              <img
                src="https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&fm=webp&w=720&q=75"
                alt="Sculpted Footwear & Leather"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-center filter brightness-75 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent p-5 sm:p-7 flex flex-col justify-end text-white">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#C8A45D] mb-1">
                  Goodyear Welted
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-normal">
                  Architectural Footwear
                </h3>
                <p className="text-xs sm:text-sm text-neutral-200 mt-1 max-w-md">
                  Polished French box calfskin derbies, Chelsea boots, and lightweight runners.
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider mt-3 group-hover:translate-x-1 transition-transform">
                  <span>Shop Footwear</span>
                  <ArrowRight size={13} />
                </span>
              </div>
            </div>
          </div>

          {/* Interactive Horizontal Auto-Scroll Verified Patron Acclaim Marquee */}
          <AutoScrollMarquee
            fadeColor="#FAF9F6"
            items={[
              {
                city: 'New York',
                quote: 'The wool atelier coat drapes like bespoke Savile Row tailoring. Arrived next morning in archival boxing.',
                author: 'Julian V., Private Client',
              },
              {
                city: 'London',
                quote: 'Milano lug-sole derbies are surprisingly featherlight and look razor sharp with wide-leg trousers.',
                author: 'Marcus T., Collector',
              },
              {
                city: 'Paris',
                quote: 'Supple Italian nappa leather and effortless live courier tracking from dispatch to doorstep.',
                author: 'Claire M., Runway Patron',
              },
            ]}
            renderItem={(item, _idx, isClone) => (
              <div
                aria-hidden={isClone}
                className="w-[275px] sm:w-[350px] shrink-0 bg-white p-3.5 sm:p-4 rounded-2xl border border-[#E8E8E4] flex flex-col justify-between shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-amber-500 text-[11px] sm:text-xs tracking-wider">★★★★★</span>
                  <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-wider text-neutral-400">
                    {item.city}
                  </span>
                </div>
                <p className="text-[11px] sm:text-xs text-neutral-700 italic leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <span className="text-[10px] sm:text-[11px] font-semibold text-neutral-900 mt-2">
                  — {item.author}
                </span>
              </div>
            )}
          />
        </div>
      </section>

      {/* 9. ARTISANAL MATERIALS & CRAFTSMANSHIP (4-card compact education strip) */}
      <section className="py-4 sm:py-5 w-full max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
        <div className="text-center max-w-xl mx-auto mb-3.5">
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-neutral-500 block">
            Why Grumpy Nation
          </span>
          <h2 className="font-display text-xl sm:text-2xl font-normal text-[#0B0B0B]">
            Crafted For Everyday Luxury
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          <div className="bg-white p-3.5 sm:p-5 rounded-2xl border border-[#E8E8E4]">
            <span className="text-[10px] sm:text-xs font-mono font-bold text-[#C8A45D] block mb-1">01 / FABRICS</span>
            <h4 className="text-xs sm:text-sm font-semibold text-neutral-900">Soft, Breathable Fabrics</h4>
            <p className="text-[11px] sm:text-xs text-neutral-500 mt-1 leading-relaxed">
              Ultra-soft cashmere, pure cotton, and fine wool that feel great on your skin all day.
            </p>
          </div>

          <div className="bg-white p-3.5 sm:p-5 rounded-2xl border border-[#E8E8E4]">
            <span className="text-[10px] sm:text-xs font-mono font-bold text-[#C8A45D] block mb-1">02 / LEATHER</span>
            <h4 className="text-xs sm:text-sm font-semibold text-neutral-900">Genuine Full-Grain Leather</h4>
            <p className="text-[11px] sm:text-xs text-neutral-500 mt-1 leading-relaxed">
              Supple, durable leather bags and shoes crafted to age beautifully with every wear.
            </p>
          </div>

          <div className="bg-white p-3.5 sm:p-5 rounded-2xl border border-[#E8E8E4]">
            <span className="text-[10px] sm:text-xs font-mono font-bold text-[#C8A45D] block mb-1">03 / COMFORT</span>
            <h4 className="text-xs sm:text-sm font-semibold text-neutral-900">All-Day Cushioned Soles</h4>
            <p className="text-[11px] sm:text-xs text-neutral-500 mt-1 leading-relaxed">
              Lightweight, supportive footwear built for long city walks without sacrificing style.
            </p>
          </div>

          <div className="bg-white p-3.5 sm:p-5 rounded-2xl border border-[#E8E8E4]">
            <span className="text-[10px] sm:text-xs font-mono font-bold text-[#C8A45D] block mb-1">04 / FIT &amp; FINISH</span>
            <h4 className="text-xs sm:text-sm font-semibold text-neutral-900">Tailored To Last</h4>
            <p className="text-[11px] sm:text-xs text-neutral-500 mt-1 leading-relaxed">
              Clean stitching, structured cuts, and timeless silhouettes made to stay in your wardrobe.
            </p>
          </div>
        </div>
      </section>

      {/* 10. RECOMMENDED FOR YOU (Interactive Shopping Section) */}
      <section className="py-5 sm:py-6 bg-white border-t border-[#EAE9E4] w-full">
        <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-3.5 sm:mb-4 gap-2.5 sm:gap-3">
            <div className="flex items-end justify-between gap-2">
              <div className="min-w-0">
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#C8A45D] font-bold block">
                  Curated For You
                </span>
                <h2 className="font-display text-lg sm:text-2xl font-normal text-[#0B0B0B] truncate">
                  Recommended Pieces
                </h2>
              </div>

              <button
                onClick={() => navigateTo('shop')}
                className="sm:hidden text-[11px] font-semibold uppercase tracking-wider text-neutral-800 hover:text-black flex items-center gap-1 shrink-0 whitespace-nowrap"
              >
                <span>Shop All</span>
                <ArrowRight size={12} />
              </button>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar pb-0.5 sm:pb-0">
              {[
                { id: 'curated', label: 'Stylist Picks' },
                { id: 'apparel', label: 'Ready-To-Wear' },
                { id: 'accessories', label: 'Footwear & Accents' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setRecommendedTab(tab.id)}
                  className={`h-7 sm:h-8 px-3 sm:px-3.5 rounded-full text-[11px] sm:text-xs font-medium whitespace-nowrap shrink-0 transition-all ${
                    recommendedTab === tab.id
                      ? 'bg-black text-white shadow-sm'
                      : 'bg-[#FAF9F6] text-neutral-700 border border-[#E5E4DE] hover:border-black'
                  }`}
                >
                  {tab.label}
                </button>
              ))}

              <button
                onClick={() => navigateTo('shop')}
                className="hidden sm:flex ml-1 text-xs font-semibold uppercase tracking-wider text-neutral-800 hover:text-black items-center gap-1 group whitespace-nowrap shrink-0"
              >
                <span>Shop All</span>
                <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          <div key={recommendedTab} className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4 md:gap-5 animate-fade-up">
            {recommendedSets[recommendedTab].map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};
