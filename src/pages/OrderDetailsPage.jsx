import React, { useState } from 'react';
import {
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  Truck,
  CreditCard,
  MapPin,
  Gift,
  Download,
  Check,
  ShieldCheck,
  Receipt
} from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const OrderDetailsPage = () => {
  const { lastOrder, navigateTo, openPdp, openOrderTracking } = useShop();
  const [downloaded, setDownloaded] = useState(false);

  const order = lastOrder;

  const handleDownload = () => {
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2500);
  };

  return (
    <div className="min-h-screen py-4 sm:py-6 w-full max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
      
      {/* Top Action & Breadcrumb Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-[#EAE9E4]">
        <button
          onClick={() => navigateTo('orders')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-neutral-600 hover:text-black transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Back to My Orders</span>
        </button>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleDownload}
            className="h-9 px-3.5 rounded-xl border border-[#E5E4DE] bg-white text-xs font-semibold text-neutral-800 hover:border-black transition-colors flex items-center gap-1.5"
          >
            {downloaded ? <Check size={13} className="text-emerald-600" /> : <Download size={13} />}
            <span>{downloaded ? 'Invoice Saved' : 'Download Invoice'}</span>
          </button>

          <button
            type="button"
            onClick={() => openOrderTracking(order)}
            className="h-9 px-4 rounded-xl bg-black text-white text-xs font-semibold uppercase tracking-wider hover:bg-neutral-800 transition-colors flex items-center gap-1.5"
          >
            <Truck size={13} />
            <span>Track Shipment</span>
            <ArrowRight size={13} />
          </button>
        </div>
      </div>

      {/* Order Confirmation Summary Banner */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[#E8E8E4] mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-4">
          <div className="h-12 w-12 rounded-full bg-black text-[#C8A45D] flex items-center justify-center shrink-0">
            <CheckCircle2 size={24} />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-semibold">
                {order.status}
              </span>
              <span className="text-xs font-mono text-neutral-500">Placed {order.date}</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-normal text-[#0B0B0B] mt-1">
              Order #{order.orderId}
            </h1>
          </div>
        </div>

        <div className="sm:text-right border-t sm:border-t-0 pt-3 sm:pt-0 border-[#F0EFEA]">
          <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 block">
            Total Paid
          </span>
          <span className="text-xl sm:text-2xl font-bold text-[#0B0B0B]">
            ₦{Number(order.total).toLocaleString('en-NG')}
          </span>
        </div>
      </div>

      {/* 12-Column Split: Itemized Pieces (Left) & Billing/Shipping Details (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 xl:gap-8 items-start">
        
        {/* LEFT COLUMN: Purchased Items & Packaging (7 cols) */}
        <div className="lg:col-span-7 space-y-5">
          <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[#E8E8E4]">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#EAE9E4]">
              <h2 className="font-display text-xl font-normal text-neutral-900">
                Purchased Pieces ({order.items.length})
              </h2>
              <span className="text-[11px] font-mono uppercase text-neutral-500">
                Atelier Verified
              </span>
            </div>

            <div className="divide-y divide-[#F0F0ED]">
              {order.items.map((item, idx) => (
                <div
                  key={idx}
                  onClick={() => openPdp(item.product)}
                  className="py-4 flex items-center justify-between gap-4 cursor-pointer group"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-16 h-20 sm:w-20 sm:h-24 object-cover rounded-xl bg-neutral-100 border border-[#EAE9E4] shrink-0 group-hover:scale-105 transition-transform"
                    />
                    <div className="min-w-0">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400">
                        {item.product.category}
                      </span>
                      <h3 className="text-sm font-semibold text-neutral-900 group-hover:underline truncate">
                        {item.product.name}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2 mt-1 text-xs text-neutral-600">
                        <span className="inline-flex items-center gap-1">
                          <span
                            className="h-2.5 w-2.5 rounded-full border border-black/20"
                            style={{ backgroundColor: item.selectedColor.hex }}
                          />
                          {item.selectedColor.name}
                        </span>
                        <span>•</span>
                        <span>Size {item.selectedSize}</span>
                        <span>•</span>
                        <span className="font-mono">Qty {item.quantity}</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-sm sm:text-base font-bold text-neutral-900 block">
                      ₦{Number(item.product.price * item.quantity).toLocaleString('en-NG')}
                    </span>
                    <span className="text-[11px] text-neutral-400 font-mono">
                      ₦{Number(item.product.price).toLocaleString('en-NG')} each
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Atelier Packaging & Care Notes */}
          <div className="bg-[#FAF9F6] rounded-2xl p-5 border border-[#E8E8E4] flex items-start gap-3.5">
            <div className="h-9 w-9 rounded-full bg-white border border-[#E8E8E4] flex items-center justify-center shrink-0 text-[#C8A45D]">
              <Gift size={17} />
            </div>
            <div>
              <h3 className="text-xs sm:text-sm font-semibold text-neutral-900">
                {order.giftWrapIncluded ? 'Bespoke Atelier Gift Packaging Included' : 'Archival Atelier Packaging'}
              </h3>
              <p className="text-xs text-neutral-600 mt-1 leading-relaxed">
                Every garment is hand-steamed, sealed in a breathable linen dust bag, and packed in our signature rigid archival box for transit protection.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Shipping Destination & Payment Summary (5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          {/* Delivery & Recipient Card */}
          <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[#E8E8E4] space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#EAE9E4]">
              <h2 className="font-display text-xl font-normal text-neutral-900 flex items-center gap-2">
                <MapPin size={17} className="text-neutral-700" />
                <span>Delivery Information</span>
              </h2>
              <span className="text-[10px] font-mono px-2 py-0.5 bg-neutral-100 rounded text-neutral-700 font-semibold">
                {order.courier.courierLogoText}
              </span>
            </div>

            <div className="space-y-2 text-xs text-neutral-600">
              <div>
                <span className="text-[10px] font-mono uppercase text-neutral-400 block">Recipient</span>
                <p className="text-sm font-semibold text-neutral-900">{order.customerName}</p>
                <p>{order.email} • {order.phone}</p>
              </div>

              <div className="pt-1">
                <span className="text-[10px] font-mono uppercase text-neutral-400 block">Shipping Address</span>
                <p className="text-neutral-900 font-medium">{order.destination}</p>
              </div>

              <div className="pt-1 flex items-center justify-between bg-[#FAF9F6] p-3 rounded-xl border border-[#EAE9E4]">
                <div>
                  <span className="text-[10px] font-mono uppercase text-neutral-400 block">Tracking Reference</span>
                  <span className="text-xs font-mono font-bold text-neutral-900">{order.trackingCode}</span>
                </div>
                <button
                  type="button"
                  onClick={() => openOrderTracking(order)}
                  className="text-xs font-semibold text-[#0F52FF] hover:underline flex items-center gap-1"
                >
                  <span>Live Map</span>
                  <ArrowRight size={12} />
                </button>
              </div>
            </div>
          </div>

          {/* Payment Breakdown Card */}
          <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[#E8E8E4] space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#EAE9E4]">
              <h2 className="font-display text-xl font-normal text-neutral-900 flex items-center gap-2">
                <Receipt size={17} className="text-neutral-700" />
                <span>Payment Summary</span>
              </h2>
              <span className="text-xs font-mono text-neutral-600 flex items-center gap-1">
                <CreditCard size={13} />
                <span>{order.paymentMethod}</span>
              </span>
            </div>

            <div className="space-y-2 text-xs text-neutral-600">
              <div className="flex justify-between">
                <span>Items Subtotal</span>
                <span className="font-semibold text-neutral-900">₦{Number(order.subtotal).toLocaleString('en-NG')}</span>
              </div>
              <div className="flex justify-between">
                <span>{order.courier.name}</span>
                <span className="font-semibold text-neutral-900">
                  {order.shippingFee === 0 ? 'COMPLIMENTARY' : `₦${Number(order.shippingFee).toLocaleString('en-NG')}`}
                </span>
              </div>
              {order.giftWrapIncluded && (
                <div className="flex justify-between">
                  <span>Bespoke Gift Packaging</span>
                  <span className="font-semibold text-neutral-900">₦15,000</span>
                </div>
              )}
              <div className="flex justify-between text-sm font-bold text-neutral-900 pt-3 border-t border-[#EAE9E4]">
                <span>Total Paid</span>
                <span>₦{Number(order.total).toLocaleString('en-NG')}</span>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-2 text-[11px] text-neutral-500">
              <ShieldCheck size={14} className="text-emerald-600 shrink-0" />
              <span>Protected by 30-day complimentary doorstep return pickup.</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
