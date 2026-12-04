import React, { useState } from 'react';
import { 
  ShieldCheck, Truck, ArrowLeft, Check, Lock, 
  CreditCard, Sparkles, MapPin, Phone, Mail, User 
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { SHIPBUBBLE_COURIERS, getVariantPrice } from '../data/products';

export const CheckoutPage = () => {
  const { 
    cart, 
    cartSubtotal, 
    deliveryFee, 
    orderTotal, 
    isFreeShipping,
    selectedCourier, 
    setSelectedCourier,
    deliveryLocation,
    placeOrder,
    navigateTo 
  } = useShop();

  const [formData, setFormData] = useState({
    firstName: 'Alexander',
    lastName: 'Vane',
    email: 'alexander.vane@couture.com',
    phone: '+1 (212) 555-0199',
    address: '742 Broadway, Apt 4B',
    city: deliveryLocation.city || 'New York',
    state: 'NY',
    zipcode: deliveryLocation.postcode || '10003',
    country: 'United States',
    paymentMethod: 'card'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      placeOrder(formData);
    }, 900);
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
        <h2 className="font-display text-3xl text-neutral-800">Your bag is empty</h2>
        <p className="text-xs text-neutral-500 mt-2 mb-6">
          Please select pieces from the collection before proceeding to checkout.
        </p>
        <button
          onClick={() => navigateTo('shop')}
          className="px-6 py-3 bg-black text-white text-xs font-semibold rounded-full"
        >
          Return to Collection
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-4 sm:py-6 w-full max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
      
      {/* Checkout Header */}
      <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#EAE9E4]">
        <button
          onClick={() => navigateTo('shop')}
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-600 hover:text-black transition-colors"
        >
          <ArrowLeft size={15} />
          <span>Continue Shopping</span>
        </button>

        <div className="flex items-center gap-2 text-xs font-mono text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
          <Lock size={12} />
          <span>256-Bit Encrypted Luxury Checkout</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14">
        
        {/* LEFT COLUMN: Steps Form (7 cols) */}
        <div className="lg:col-span-7 space-y-10">
          
          {/* STEP 1: Contact & Delivery Address */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="h-6 w-6 rounded-full bg-black text-white text-xs font-mono font-bold flex items-center justify-center">
                1
              </span>
              <h2 className="font-display text-xl sm:text-2xl font-normal text-neutral-900">
                Destination & Contact Details
              </h2>
            </div>

            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E8E8E4] shadow-sm space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-1.5">
                    First Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    className="w-full px-4 py-3 bg-[#FAF9F6] border border-[#E5E4DE] rounded-xl text-xs sm:text-sm text-neutral-900 focus:outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-1.5">
                    Last Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    className="w-full px-4 py-3 bg-[#FAF9F6] border border-[#E5E4DE] rounded-xl text-xs sm:text-sm text-neutral-900 focus:outline-none focus:border-black"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-1.5">
                    Email Address (For Invoicing)
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-[#FAF9F6] border border-[#E5E4DE] rounded-xl text-xs sm:text-sm text-neutral-900 focus:outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-1.5">
                    Phone (For Courier SMS Alerts)
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 bg-[#FAF9F6] border border-[#E5E4DE] rounded-xl text-xs sm:text-sm text-neutral-900 focus:outline-none focus:border-black"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-1.5">
                  Street Address
                </label>
                <input
                  type="text"
                  required
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full px-4 py-3 bg-[#FAF9F6] border border-[#E5E4DE] rounded-xl text-xs sm:text-sm text-neutral-900 focus:outline-none focus:border-black"
                />
              </div>

              <div className="grid grid-cols-3 gap-3 sm:gap-4">
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-1.5">
                    City
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full px-4 py-3 bg-[#FAF9F6] border border-[#E5E4DE] rounded-xl text-xs sm:text-sm text-neutral-900 focus:outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-1.5">
                    State / Region
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    className="w-full px-4 py-3 bg-[#FAF9F6] border border-[#E5E4DE] rounded-xl text-xs sm:text-sm text-neutral-900 focus:outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-1.5">
                    Postal Code
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.zipcode}
                    onChange={(e) => setFormData({ ...formData, zipcode: e.target.value })}
                    className="w-full px-4 py-3 bg-[#FAF9F6] border border-[#E5E4DE] rounded-xl text-xs sm:text-sm text-neutral-900 focus:outline-none focus:border-black"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* STEP 2: Shipbubble Courier & Delivery Tier */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="h-6 w-6 rounded-full bg-[#0F52FF] text-white text-xs font-mono font-bold flex items-center justify-center">
                2
              </span>
              <div className="flex items-center gap-2">
                <h2 className="font-display text-xl sm:text-2xl font-normal text-neutral-900">
                  Select Delivery Method
                </h2>
              </div>
            </div>

            <div className="space-y-2.5">
              {SHIPBUBBLE_COURIERS.map((courier) => {
                const isSelected = selectedCourier.id === courier.id;
                const price = isFreeShipping ? 0 : courier.basePrice;

                return (
                  <div
                    key={courier.id}
                    onClick={() => setSelectedCourier(courier)}
                    className={`py-3.5 px-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                      isSelected
                        ? 'bg-white border-black shadow-sm'
                        : 'bg-white/70 border-[#E8E7E2] hover:bg-white hover:border-neutral-400'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className={`h-4 w-4 rounded-full border flex items-center justify-center shrink-0 ${
                        isSelected ? 'border-black bg-black' : 'border-neutral-400'
                      }`}>
                        {isSelected && <div className="h-1.5 w-1.5 rounded-full bg-white" />}
                      </div>

                      <div className="min-w-0">
                        <span className="text-sm font-semibold text-neutral-900 block leading-tight">
                          {courier.name}
                        </span>
                        <span className="text-xs text-neutral-500 block mt-0.5">
                          {courier.eta}
                        </span>
                      </div>
                    </div>

                    <span className="text-sm font-bold text-neutral-900 shrink-0 font-mono">
                      {isFreeShipping ? (
                        <span className="text-emerald-600">FREE</span>
                      ) : (
                        `₦${Number(price).toLocaleString('en-NG')}`
                      )}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* STEP 3: Secure Payment Gateways */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="h-6 w-6 rounded-full bg-black text-white text-xs font-mono font-bold flex items-center justify-center">
                3
              </span>
              <h2 className="font-display text-xl sm:text-2xl font-normal text-neutral-900">
                Payment Method
              </h2>
            </div>

            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#E8E8E4] shadow-sm space-y-4">
              <div className="grid grid-cols-3 gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, paymentMethod: 'card' })}
                  className={`p-3.5 rounded-xl border text-center transition-all ${
                    formData.paymentMethod === 'card'
                      ? 'border-black bg-[#FAF9F6] font-semibold text-black'
                      : 'border-neutral-200 text-neutral-600 hover:border-neutral-400'
                  }`}
                >
                  <CreditCard size={20} className="mx-auto mb-1.5" />
                  <span className="text-xs sm:text-sm">Credit Card</span>
                </button>

                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, paymentMethod: 'apple' })}
                  className={`p-3.5 rounded-xl border text-center transition-all ${
                    formData.paymentMethod === 'apple'
                      ? 'border-black bg-[#FAF9F6] font-semibold text-black'
                      : 'border-neutral-200 text-neutral-600 hover:border-neutral-400'
                  }`}
                >
                  <span className="text-base sm:text-lg font-bold block mb-0.5"> Pay</span>
                  <span className="text-xs sm:text-sm">Apple Pay</span>
                </button>

                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, paymentMethod: 'klarna' })}
                  className={`p-3.5 rounded-xl border text-center transition-all ${
                    formData.paymentMethod === 'klarna'
                      ? 'border-black bg-[#FAF9F6] font-semibold text-black'
                      : 'border-neutral-200 text-neutral-600 hover:border-neutral-400'
                  }`}
                >
                  <span className="text-xs sm:text-sm font-bold block mb-0.5">Klarna.</span>
                  <span className="text-xs sm:text-sm">Pay in 4</span>
                </button>
              </div>

              {formData.paymentMethod === 'card' && (
                <div className="space-y-3.5 pt-2">
                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-1">
                      Card Number
                    </label>
                    <input
                      type="text"
                      placeholder="•••• •••• •••• 4242"
                      defaultValue="4242 •••• •••• 9012"
                      className="w-full px-4 py-3 bg-[#FAF9F6] border border-[#E5E4DE] rounded-xl text-xs sm:text-sm font-mono"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3 sm:gap-4">
                    <div>
                      <label className="block text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-1">
                        Expiry Date
                      </label>
                      <input
                        type="text"
                        placeholder="MM / YY"
                        defaultValue="08/28"
                        className="w-full px-4 py-3 bg-[#FAF9F6] border border-[#E5E4DE] rounded-xl text-xs sm:text-sm font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-1">
                        CVC Code
                      </label>
                      <input
                        type="password"
                        placeholder="CVC"
                        defaultValue="842"
                        className="w-full px-4 py-3 bg-[#FAF9F6] border border-[#E5E4DE] rounded-xl text-xs sm:text-sm font-mono"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Sticky Order Summary (5 cols) */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28 bg-white p-6 sm:p-8 rounded-3xl border border-[#E8E8E4] shadow-xl shadow-black/5 space-y-6">
            <h3 className="font-display text-2xl font-normal text-neutral-900">
              Order Summary
            </h3>

            {/* Items list */}
            <div className="divide-y divide-[#F0F0ED] max-h-72 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={item.id} className="py-3 flex items-center gap-3.5">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-16 h-20 object-cover rounded-xl bg-neutral-100 border border-neutral-200"
                  />
                  <div className="flex-1">
                    <h4 className="text-xs sm:text-sm font-semibold text-neutral-900 line-clamp-1">
                      {item.product.name}
                    </h4>
                    <p className="text-[11px] text-neutral-500 font-mono mt-0.5">
                      {item.selectedColor.name} • Size {item.selectedSize} • Qty {item.quantity}
                    </p>
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-neutral-900">
                    ₦{Number(getVariantPrice(item.product, item.selectedColor, item.selectedSize) * item.quantity).toLocaleString('en-NG')}
                  </span>
                </div>
              ))}
            </div>

            {/* Calculations Breakdown */}
            <div className="space-y-2.5 text-xs sm:text-sm border-t border-[#EAE9E4] pt-4 text-neutral-600">
              <div className="flex justify-between">
                <span>Items Subtotal</span>
                <span className="font-semibold text-neutral-900">₦{Number(cartSubtotal).toLocaleString('en-NG')}</span>
              </div>

              <div className="flex justify-between">
                <span className="flex items-center gap-1">
                  <span>Express Delivery</span>
                  <span className="text-[10px] text-[#0F52FF] font-mono">({selectedCourier.courierLogoText})</span>
                </span>
                <span className="font-semibold text-neutral-900">
                  {isFreeShipping ? (
                    <span className="text-emerald-700 font-bold">COMPLIMENTARY</span>
                  ) : (
                    `₦${Number(deliveryFee).toLocaleString('en-NG')}`
                  )}
                </span>
              </div>

              <div className="flex justify-between">
                <span>Bespoke Atelier Gift Packaging</span>
                <span className="text-neutral-700 font-medium">₦15,000</span>
              </div>

              <div className="flex justify-between text-base sm:text-lg font-bold text-neutral-900 pt-3 border-t border-[#EAE9E4]">
                <span>Total Due</span>
                <span>₦{Number(orderTotal).toLocaleString('en-NG')}</span>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-14 bg-[#0B0B0B] hover:bg-neutral-900 text-white rounded-xl text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all shadow-xl shadow-black/20 flex items-center justify-center gap-2 active:scale-[0.99]"
            >
              {isSubmitting ? (
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Confirming Express Dispatch...</span>
                </div>
              ) : (
                <span>Place Order • ₦{Number(orderTotal).toLocaleString('en-NG')}</span>
              )}
            </button>

            <div className="text-center text-[11px] text-neutral-600 font-mono space-y-1">
              <p>✓ Instant Courier Dispatch Notification via SMS</p>
              <p>✓ 30-Day White-Glove Complimentary Doorstep Returns</p>
            </div>
          </div>
        </div>

      </form>

    </div>
  );
};
