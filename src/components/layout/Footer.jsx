import React, { useState } from 'react';
import { ArrowRight, ShieldCheck, Truck, RefreshCw, Sparkles, Check } from 'lucide-react';
import { useShop } from '../../context/ShopContext';

export const Footer = () => {
  const { navigateTo } = useShop();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail('');
      }, 3000);
    }
  };

  return (
    <footer className="bg-[#0B0B0B] text-white pt-6 sm:pt-8 pb-16 lg:pb-5 border-t border-neutral-900 w-full">
      <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
        
        {/* Top 4-Column Luxury Reassurance Strip (Compact) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pb-5 border-b border-neutral-800">
          <div className="flex items-start gap-3">
            <div className="h-9 w-9 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center shrink-0 text-[#C8A45D]">
              <Truck size={17} />
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
                Express Dispatch
              </h4>
              <p className="text-[11px] text-neutral-400 mt-0.5 leading-snug">
                Same-day atelier dispatch with real-time live map tracking.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="h-9 w-9 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center shrink-0 text-[#C8A45D]">
              <Sparkles size={17} />
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
                Bespoke Craftsmanship
              </h4>
              <p className="text-[11px] text-neutral-400 mt-0.5 leading-snug">
                Hand-cut virgin wools and French box calfskin leathers.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="h-9 w-9 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center shrink-0 text-[#C8A45D]">
              <RefreshCw size={17} />
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
                Complimentary Returns
              </h4>
              <p className="text-[11px] text-neutral-400 mt-0.5 leading-snug">
                30-day complimentary doorstep courier pickup.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="h-9 w-9 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center shrink-0 text-[#C8A45D]">
              <ShieldCheck size={17} />
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
                100% Authenticity
              </h4>
              <p className="text-[11px] text-neutral-400 mt-0.5 leading-snug">
                Individualized serial numbers and verified ateliers.
              </p>
            </div>
          </div>
        </div>

        {/* Middle Main Footer Links & Newsletter (Compact) */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-x-4 gap-y-6 md:gap-6 xl:gap-10 py-6 border-b border-neutral-800">
          
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-4">
            <div className="inline-flex items-center gap-2">
              <img
                src="/grumpylogo.png"
                alt="Grumpy Nation Crest"
                className="h-11 sm:h-12 w-auto object-contain shrink-0 brightness-110 contrast-110"
              />
              <span className="font-display text-2xl sm:text-3xl tracking-[0.2em] font-normal text-white leading-none">
                GROMPY
              </span>
            </div>
            <p className="text-xs text-neutral-400 mt-2 max-w-sm leading-relaxed">
              An independent luxury fashion house dedicated to architectural silhouettes, timeless tailoring, and uncompromising materiality.
            </p>

            <div className="mt-3 flex items-center gap-2 text-xs font-mono text-[#0F52FF]">
              <span className="h-2 w-2 rounded-full bg-[#0F52FF] animate-ping" />
              <span>Worldwide Express Concierge Online</span>
            </div>
          </div>

          {/* Catalog Links */}
          <div className="col-span-1 md:col-span-2">
            <h5 className="text-[11px] font-mono uppercase tracking-widest text-neutral-400 mb-3">
              Collections
            </h5>
            <ul className="space-y-1.5 text-xs text-neutral-300">
              <li><button onClick={() => navigateTo('shop')} className="hover:text-white transition-colors">Ready-To-Wear</button></li>
              <li><button onClick={() => navigateTo('shop')} className="hover:text-white transition-colors">Lug-Sole Footwear</button></li>
              <li><button onClick={() => navigateTo('shop')} className="hover:text-white transition-colors">Fine Leather Bags</button></li>
              <li><button onClick={() => navigateTo('shop')} className="hover:text-white transition-colors">Haute Accessories</button></li>
              <li><button onClick={() => navigateTo('lookbook')} className="hover:text-white transition-colors">Runway Lookbook</button></li>
            </ul>
          </div>

          {/* Delivery & Client Services */}
          <div className="col-span-1 md:col-span-2 text-right md:text-left">
            <h5 className="text-[11px] font-mono uppercase tracking-widest text-neutral-400 mb-3">
              Fulfillment
            </h5>
            <ul className="space-y-1.5 text-xs text-neutral-300">
              <li><button onClick={() => navigateTo('order-tracking')} className="hover:text-white transition-colors text-[#0F52FF] font-medium">Live Order Tracker</button></li>
              <li><button onClick={() => navigateTo('orders')} className="hover:text-white transition-colors">My Orders</button></li>
              <li><button onClick={() => navigateTo('about')} className="hover:text-white transition-colors">About Us</button></li>
              <li><button onClick={() => navigateTo('login')} className="hover:text-white transition-colors">Client Sign In</button></li>
              <li><button onClick={() => navigateTo('signup')} className="hover:text-white transition-colors">Create Account</button></li>
            </ul>
          </div>

          {/* VIP Newsletter */}
          <div className="col-span-2 md:col-span-4">
            <h5 className="text-[11px] font-mono uppercase tracking-widest text-neutral-400 mb-1.5">
              The Atelier Gazette
            </h5>
            <p className="text-xs text-neutral-400 mb-3">
              Receive private invitations to private capsule drops, salon previews, and runway broadcasts.
            </p>

            <form onSubmit={handleSubscribe} className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your VIP email address"
                required
                className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-white transition-colors"
              />
              <button
                type="submit"
                className="absolute right-1 top-1 bottom-1 px-4 bg-white text-black text-xs font-semibold rounded-lg hover:bg-neutral-200 transition-colors flex items-center gap-1"
              >
                {subscribed ? (
                  <>
                    <Check size={13} className="text-emerald-600" />
                    <span>Invited</span>
                  </>
                ) : (
                  <>
                    <span>Join</span>
                    <ArrowRight size={12} />
                  </>
                )}
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Legal & Payment Icons */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-neutral-500 font-mono">
          <p>© {new Date().getFullYear()} GROMPY NATION ATELIER LTD. ALL RIGHTS RESERVED.</p>
          <div className="flex items-center gap-4 text-neutral-400">
            <button
              type="button"
              onClick={() => navigateTo('terms')}
              className="hover:text-white transition-colors"
            >
              TERMS &amp; CONDITIONS
            </button>
            <button
              type="button"
              onClick={() => navigateTo('privacy')}
              className="hover:text-white transition-colors"
            >
              PRIVACY POLICY
            </button>
            <span>EXPRESS DELIVERY SLA</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
