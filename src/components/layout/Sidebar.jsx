import React, { useState } from 'react';
import {
  PanelLeftOpen,
  PanelLeftClose,
  Home,
  Compass,
  Sparkles,
  Truck,
  Shirt,
  Footprints,
  Briefcase,
  Glasses,
  Package,
  Info
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';

export const Sidebar = () => {
  const {
    activePage,
    navigateTo,
    selectedCategory,
    setSelectedCategory
  } = useShop();

  const [isExpanded, setIsExpanded] = useState(false);

  const primaryNav = [
    { id: 'home', label: 'Runway Home', icon: Home },
    { id: 'shop', label: 'The Collection', icon: Compass },
    { id: 'lookbook', label: 'Shop The Look', icon: Sparkles },
    { id: 'orders', label: 'My Orders', icon: Package },
    { id: 'order-tracking', label: 'Order Tracking', icon: Truck, live: true },
    { id: 'about', label: 'About Us', icon: Info }
  ];

  const categoryNav = [
    { id: 'Apparel', label: 'Ready-To-Wear', icon: Shirt },
    { id: 'Footwear', label: 'Shoes & Derbies', icon: Footprints },
    { id: 'Leather Goods', label: 'Leather Bags', icon: Briefcase },
    { id: 'Accessories', label: 'Accessories', icon: Glasses }
  ];

  const handleCategoryClick = (catId) => {
    setSelectedCategory(catId);
    navigateTo('shop');
  };

  return (
    <aside
      aria-label="Primary Sidebar Navigation"
      className={`hidden lg:flex flex-col justify-between sticky top-14 sm:top-15 h-[calc(100vh-3.75rem)] bg-white border-r border-[#EAE9E4] shrink-0 z-30 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] select-none ${
        isExpanded ? 'w-60' : 'w-[68px]'
      }`}
    >
      {/* Top Section: Toggle + Primary Nav + Categories */}
      <div className="flex flex-col flex-1 min-h-0 overflow-y-auto overscroll-contain py-1.5">
        
        {/* Expand / Collapse Toggle Button */}
        <div className={`px-3 pb-1.5 mb-1.5 border-b border-[#F0EFEA] flex items-center ${isExpanded ? 'justify-between' : 'justify-center'}`}>
          {isExpanded && (
            <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-neutral-500 font-semibold pl-1">
              Navigation
            </span>
          )}
          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            className="h-8 w-8 rounded-lg flex items-center justify-center text-neutral-600 hover:text-black hover:bg-[#FAF9F6] transition-colors"
            aria-label={isExpanded ? 'Collapse sidebar' : 'Expand sidebar'}
            title={isExpanded ? 'Collapse sidebar' : 'Expand sidebar'}
          >
            {isExpanded ? <PanelLeftClose size={19} strokeWidth={1.7} /> : <PanelLeftOpen size={19} strokeWidth={1.7} />}
          </button>
        </div>

        {/* Primary Pages */}
        <nav className="px-2.5 space-y-1">
          {primaryNav.map((item) => {
            const Icon = item.icon;
            const isActive =
              activePage === item.id ||
              (item.id === 'orders' && activePage === 'order-details');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (item.id === 'shop') setSelectedCategory('all');
                  navigateTo(item.id);
                }}
                title={!isExpanded ? item.label : undefined}
                className={`group relative w-full h-11 rounded-xl flex items-center transition-all duration-200 ${
                  isExpanded ? 'px-3 gap-3.5 justify-start' : 'justify-center'
                } ${
                  isActive
                    ? 'bg-[#0B0B0B] text-white shadow-sm'
                    : 'text-neutral-600 hover:text-black hover:bg-[#FAF9F6]'
                }`}
              >
                <div className="relative flex items-center justify-center shrink-0">
                  <Icon size={19} strokeWidth={isActive ? 2 : 1.7} />
                  {item.live && (
                    <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-[#C8A45D] ring-2 ring-white" />
                  )}
                </div>

                {isExpanded && (
                  <span className="text-xs font-medium tracking-wide truncate flex-1 text-left">
                    {item.label}
                  </span>
                )}

                {isExpanded && item.live && (
                  <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-red-600 text-white font-bold">
                    LIVE
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Divider */}
        <div className="my-3 mx-3 border-t border-[#F0EFEA]" />

        {/* Category Quick Filters */}
        {isExpanded && (
          <span className="px-5 pb-1.5 text-[10px] font-mono uppercase tracking-[0.2em] text-neutral-400">
            Collections
          </span>
        )}

        <nav className="px-2.5 space-y-1">
          {categoryNav.map((cat) => {
            const Icon = cat.icon;
            const isActive = activePage === 'shop' && selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryClick(cat.id)}
                title={!isExpanded ? cat.label : undefined}
                className={`w-full h-10 rounded-xl flex items-center transition-all duration-200 ${
                  isExpanded ? 'px-3 gap-3.5 justify-start' : 'justify-center'
                } ${
                  isActive
                    ? 'bg-[#FAF9F6] text-black font-semibold border border-[#E5E4DE]'
                    : 'text-neutral-500 hover:text-black hover:bg-[#FAF9F6]'
                }`}
              >
                <Icon size={18} strokeWidth={1.6} className="shrink-0" />
                {isExpanded && (
                  <span className="text-xs tracking-wide truncate text-left">
                    {cat.label}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </aside>
  );
};
