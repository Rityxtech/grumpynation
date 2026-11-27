import React from 'react';
import { X, Trash2, Plus, Minus, ArrowRight, ShieldCheck, Gift, Truck } from 'lucide-react';
import { useShop } from '../../context/ShopContext';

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
        <div className="px-6 py-5 border-b border-[#EBEBE8] flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl font-normal text-[#0B0B0B]">
              Shopping Bag
            </h2>
            <p className="text-xs text-neutral-500 font-mono mt-0.5">
              {cart.length} {cart.length === 1 ? 'Curated Piece' : 'Curated Pieces'}
            </p>
          </div>

          <button
            onClick={() => setIsCartOpen(false)}
            className="p-2 -mr-2 text-neutral-500 hover:text-black rounded-full hover:bg-neutral-100 transition-colors"
            aria-label="Close bag"
          >
            <X size={20} />
          </button>
        </div>

        {/* Free Shipping Progress Indicator (Shipbubble Tier) */}
        <div className="bg-[#FAF9F6] px-6 py-3.5 border-b border-[#EBEBE8]">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="font-medium text-neutral-800 flex items-center gap-1.5">
              <Truck size={14} className="text-[#0F52FF]" />
              {isFreeShipping ? (
                <span className="text-emerald-700 font-semibold">
                  Unlocked: Complimentary Express Delivery
                </span>
              ) : (
                <span>
                  Add <strong>${amountNeededForFreeShip}.00</strong> for Complimentary Express
                </span>
              )}
            </span>
            <span className="font-mono text-neutral-500 font-medium">
              {Math.round(progressPercent)}%
            </span>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-1.5 bg-[#E6E5DF] rounded-full overflow-hidden">
            <div
              className="h-full bg-black transition-all duration-500 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-[#F0F0ED]">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-400 mb-4">
                <Gift size={28} strokeWidth={1.5} />
              </div>
              <h3 className="font-display text-xl text-neutral-800">Your bag is empty</h3>
              <p className="text-xs text-neutral-500 max-w-xs mt-1.5 mb-6">
                Explore the latest runway arrivals and bespoke footwear curated for you.
              </p>
              <button
                onClick={() => {
                  setIsCartOpen(false);
                  navigateTo('shop');
                }}
                className="px-6 py-3 bg-black text-white text-xs font-medium rounded-full hover:bg-neutral-800 transition-colors"
              >
                Explore Collection
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="py-4 flex gap-4">
                {/* Thumbnail */}
                <img
                  src={item.product.images[0]}
                  alt={item.product.name}
                  className="w-20 h-24 object-cover object-center rounded-xl bg-[#F2F2EF] shrink-0 border border-neutral-200"
                />

                {/* Info & Controls */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-xs font-semibold text-neutral-900 leading-snug">
                        {item.product.name}
                      </h4>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-neutral-600 hover:text-red-500 transition-colors p-1"
                        aria-label="Remove item"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>

                    <div className="flex items-center gap-2 mt-1 text-[11px] text-neutral-500">
                      <span className="flex items-center gap-1">
                        <span 
                          className="h-2.5 w-2.5 rounded-full border border-black/20"
                          style={{ backgroundColor: item.selectedColor.hex }}
                        />
                        {item.selectedColor.name}
                      </span>
                      <span>•</span>
                      <span>Size: {item.selectedSize}</span>
                    </div>
                  </div>

                  {/* Quantity Stepper & Price Row */}
                  <div className="flex items-center justify-between mt-3 pt-2">
                    {/* Stepper (trendora style) */}
                    <div className="flex items-center border border-[#DCDAD4] rounded-lg bg-[#FAF9F7] px-2 py-0.5">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-1 text-neutral-600 hover:text-black transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="w-8 text-center text-xs font-semibold text-neutral-900 font-mono">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-1 text-neutral-600 hover:text-black transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus size={12} />
                      </button>
                    </div>

                    <div className="text-right">
                      <span className="text-sm font-semibold text-neutral-900">
                        ${item.product.price * item.quantity}.00
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Drawer Footer & Actions */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-[#EBEBE8] bg-[#FAF9F6]">
            {/* Gift Wrap Toggle */}
            <div className="flex items-center justify-between pb-3.5 mb-3.5 border-b border-[#E8E7E2]">
              <div className="flex items-center gap-2.5">
                <Gift size={16} className="text-[#C8A45D]" />
                <div>
                  <span className="text-xs font-medium text-neutral-900 block">
                    Bespoke Atelier Gift Packaging
                  </span>
                  <span className="text-[10px] text-neutral-500">
                    Hand-tied ribbon with embossed calligraphy card
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setGiftWrap(!giftWrap)}
                className={`w-10 h-5 flex items-center rounded-full p-0.5 transition-colors duration-200 ease-in-out ${
                  giftWrap ? 'bg-black' : 'bg-neutral-300'
                }`}
              >
                <div
                  className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ease-in-out ${
                    giftWrap ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Price Calculations */}
            <div className="space-y-1.5 text-xs text-neutral-600 mb-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-neutral-900">${cartSubtotal}.00</span>
              </div>
              <div className="flex justify-between">
                <span className="flex items-center gap-1">
                  <span>Express Delivery</span>
                  <span className="text-[10px] text-[#0F52FF] font-mono">({selectedCourier.courierLogoText})</span>
                </span>
                <span className="font-semibold text-neutral-900">
                  {isFreeShipping ? <span className="text-emerald-700">COMPLIMENTARY</span> : `$${deliveryFee.toFixed(2)}`}
                </span>
              </div>
              {giftWrap && (
                <div className="flex justify-between text-neutral-700">
                  <span>Atelier Gift Packaging</span>
                  <span>$15.00</span>
                </div>
              )}
              <div className="flex justify-between text-sm font-bold text-neutral-900 pt-2 border-t border-[#E8E7E2]">
                <span>Total</span>
                <span>${orderTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Primary Checkout CTA */}
            <button
              onClick={handleCheckoutClick}
              className="w-full h-13 flex items-center justify-between px-6 bg-[#0B0B0B] hover:bg-neutral-900 text-white rounded-xl text-xs font-semibold uppercase tracking-wider transition-all shadow-lg shadow-black/15 active:scale-[0.99]"
            >
              <span>Proceed to Checkout</span>
              <div className="flex items-center gap-1.5 font-mono">
                <span>${orderTotal.toFixed(2)}</span>
                <ArrowRight size={14} />
              </div>
            </button>

            <div className="mt-3 flex items-center justify-center gap-1.5 text-[10px] text-neutral-500">
              <ShieldCheck size={13} className="text-emerald-600" />
              <span>Fulfilled securely with Express Courier & Encrypted Checkout</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
