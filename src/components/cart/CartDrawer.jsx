import React from 'react';
import { X, Trash2, Plus, Minus, ArrowRight, ShieldCheck, Gift, Truck } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { getVariantPrice } from '../../data/products';

export const CartDrawer = () => {
  const {
    isCartOpen,
    setIsCartOpen,
    cart,
    updateQuantity,
    removeFromCart,
    cartSubtotal,
    deliveryFee,
    orderTotal,
    freeShippingThreshold,
    isFreeShipping,
    giftWrap,
    setGiftWrap,
    selectedCourier,
    navigateTo
  } = useShop();

  if (!isCartOpen) return null;

  const amountNeededForFreeShip = Math.max(0, freeShippingThreshold - cartSubtotal);
  const progressPercent = Math.min(100, (cartSubtotal / freeShippingThreshold) * 100);

  const handleCheckoutClick = () => {
    setIsCartOpen(false);
    navigateTo('checkout');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop with blur & light-dismiss */}
      <div
        onClick={() => setIsCartOpen(false)}
        className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300"
      />

      {/* Drawer Panel */}
      <div 
        className="relative w-full max-w-md bg-white h-full flex flex-col shadow-2xl z-10 overscroll-contain animate-in slide-in-from-right duration-300"
        style={{ overscrollBehavior: 'contain' }}
      >
        {/* Drawer Header */}
        <div className="px-4 sm:px-6 py-3 sm:py-5 border-b border-[#EBEBE8] flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <h2 className="font-display text-xl sm:text-2xl font-normal text-[#0B0B0B]">
              Shopping Cart
            </h2>
            <span className="text-[11px] sm:text-xs text-neutral-500 font-mono">
              ({cart.length} {cart.length === 1 ? 'item' : 'items'})
            </span>
          </div>

          <button
            onClick={() => setIsCartOpen(false)}
            className="p-1.5 sm:p-2 -mr-1.5 sm:-mr-2 text-neutral-500 hover:text-black rounded-full hover:bg-neutral-100 transition-colors"
            aria-label="Close cart"
          >
            <X size={20} />
          </button>
        </div>

        {/* Free Shipping Progress Indicator */}
        <div className="bg-[#FAF9F6] px-4 sm:px-6 py-2 sm:py-3 border-b border-[#EBEBE8]">
          <div className="flex items-center justify-between text-[11px] sm:text-xs mb-1">
            <span className="font-medium text-neutral-800 flex items-center gap-1.5 min-w-0 truncate">
              <Truck size={13} className="text-[#0F52FF] shrink-0" />
              {isFreeShipping ? (
                <span className="text-emerald-700 font-semibold truncate">
                  Free Express Delivery Unlocked
                </span>
              ) : (
                <span className="truncate">
                  Add <strong>?{Number(amountNeededForFreeShip).toLocaleString('en-NG')}</strong> for Free Express
                </span>
              )}
            </span>
            <span className="font-mono text-neutral-500 font-medium shrink-0 ml-2">
              {Math.round(progressPercent)}%
            </span>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-1 sm:h-1.5 bg-[#E6E5DF] rounded-full overflow-hidden">
            <div
              className="h-full bg-black transition-all duration-500 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-1 sm:py-3 divide-y divide-[#F0F0ED]">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-400 mb-3 sm:mb-4">
                <Gift size={26} strokeWidth={1.5} />
              </div>
              <h3 className="font-display text-xl text-neutral-800">Your cart is empty</h3>
              <p className="text-xs text-neutral-500 max-w-xs mt-1.5 mb-5">
                Explore the latest runway arrivals and bespoke footwear curated for you.
              </p>
              <button
                onClick={() => {
                  setIsCartOpen(false);
                  navigateTo('shop');
                }}
                className="px-6 py-2.5 bg-black text-white text-xs font-medium rounded-full hover:bg-neutral-800 transition-colors"
              >
                Explore Collection
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="py-3 sm:py-4 flex gap-3 sm:gap-4">
                {/* Thumbnail */}
                <img
                  src={item.product.images[0]}
                  alt={item.product.name}
                  className="w-16 h-20 sm:w-20 sm:h-24 object-cover object-center rounded-xl bg-[#F2F2EF] shrink-0 border border-neutral-200"
                />

                {/* Info & Controls */}
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-xs font-semibold text-neutral-900 leading-snug truncate sm:whitespace-normal">
                        {item.product.name}
                      </h4>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-neutral-400 hover:text-red-500 transition-colors p-0.5 shrink-0"
                        aria-label="Remove item"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>

                    <div className="flex items-center gap-1.5 mt-0.5 text-[10.5px] sm:text-[11px] text-neutral-500 truncate">
                      <span className="flex items-center gap-1 shrink-0">
                        <span 
                          className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full border border-black/20"
                          style={{ backgroundColor: item.selectedColor.hex }}
                        />
                        {item.selectedColor.name}
                      </span>
                      <span>•</span>
                      <span className="truncate">{item.selectedSize}</span>
                    </div>
                  </div>

                  {/* Quantity Stepper & Price Row */}
                  <div className="flex items-center justify-between mt-2 sm:mt-3">
                    <div className="flex items-center border border-[#DCDAD4] rounded-lg bg-[#FAF9F7] px-1.5 py-0.5">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-1 text-neutral-600 hover:text-black transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={11} />
                      </button>
                      <span className="w-6 sm:w-8 text-center text-[11px] sm:text-xs font-semibold text-neutral-900 font-mono">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-1 text-neutral-600 hover:text-black transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus size={11} />
                      </button>
                    </div>

                    <span className="text-xs sm:text-sm font-semibold text-neutral-900">
                      ?{Number(getVariantPrice(item.product, item.selectedColor, item.selectedSize) * item.quantity).toLocaleString('en-NG')}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Drawer Footer & Actions */}
        {cart.length > 0 && (
          <div className="px-4 py-3 sm:p-6 border-t border-[#EBEBE8] bg-[#FAF9F6]">
            {/* Gift Wrap Toggle */}
            <div className="flex items-center justify-between pb-2.5 mb-2.5 sm:pb-3.5 sm:mb-3.5 border-b border-[#E8E7E2]">
              <div className="flex items-center gap-2 min-w-0">
                <Gift size={15} className="text-[#C8A45D] shrink-0" />
                <div className="min-w-0">
                  <span className="text-xs font-medium text-neutral-900 block truncate">
                    <span className="sm:hidden">Gift Packaging (+?15,000)</span>
                    <span className="hidden sm:inline">Bespoke Atelier Gift Packaging</span>
                  </span>
                  <span className="hidden sm:block text-[10px] text-neutral-500">
                    Hand-tied ribbon with embossed calligraphy card
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setGiftWrap(!giftWrap)}
                className={`w-9 h-5 flex items-center rounded-full p-0.5 transition-colors duration-200 ease-in-out shrink-0 ${
                  giftWrap ? 'bg-black' : 'bg-neutral-300'
                }`}
              >
                <div
                  className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ease-in-out ${
                    giftWrap ? 'translate-x-4' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Price Calculations */}
            <div className="space-y-1 text-[11px] sm:text-xs text-neutral-600 mb-3 sm:mb-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-neutral-900">?{Number(cartSubtotal).toLocaleString('en-NG')}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery</span>
                <span className="font-semibold text-neutral-900">
                  {isFreeShipping ? <span className="text-emerald-700">Free</span> : `?${Number(deliveryFee).toLocaleString('en-NG')}`}
                </span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm font-bold text-neutral-900 pt-1.5 border-t border-[#E8E7E2]">
                <span>Total</span>
                <span>?{Number(orderTotal).toLocaleString('en-NG')}</span>
              </div>
            </div>

            {/* Primary Checkout CTA */}
            <button
              onClick={handleCheckoutClick}
              className="w-full h-11 sm:h-12 flex items-center justify-between px-4 sm:px-6 bg-[#0B0B0B] hover:bg-neutral-900 text-white rounded-xl text-xs font-semibold uppercase tracking-wider transition-all shadow-lg shadow-black/15 active:scale-[0.99]"
            >
              <span>Checkout</span>
              <div className="flex items-center gap-1.5 font-mono">
                <span>?{Number(orderTotal).toLocaleString('en-NG')}</span>
                <ArrowRight size={14} />
              </div>
            </button>

            <div className="hidden sm:flex mt-3 items-center justify-center gap-1.5 text-[10px] text-neutral-500">
              <ShieldCheck size={13} className="text-emerald-600" />
              <span>Fulfilled securely with Express Courier &amp; Encrypted Checkout</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
