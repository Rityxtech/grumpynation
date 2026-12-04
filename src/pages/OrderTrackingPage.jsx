import React, { useState } from 'react';
import { LottieSvg as Lottie } from 'lottie-react';
import {
  Truck,
  MapPin,
  Copy,
  Check,
  ArrowRight,
  ArrowLeft,
  Search,
  Receipt
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import deliveryTransitAnim from '../assets/lottie/delivery-transit.json';
import deliveredAnim from '../assets/lottie/delivered.json';

const STATUS_VISUALS = {
  1: {
    anim: deliveryTransitAnim,
    badge: 'ORDER CONFIRMED',
    badgeClass: 'bg-blue-50 text-[#0F52FF] border-blue-200',
    dotClass: 'bg-[#0F52FF]',
    title: 'Your Order is Confirmed',
    subtitle: 'Atelier ticket generated & payment verified',
  },
  2: {
    anim: deliveryTransitAnim,
    badge: 'ATELIER PREPARATION',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
    dotClass: 'bg-[#C8A45D]',
    title: 'Prepared in Our Atelier',
    subtitle: 'Steamed, inspected & sealed in archival boxing',
  },
  3: {
    anim: deliveryTransitAnim,
    badge: 'IN TRANSIT',
    badgeClass: 'bg-blue-50 text-[#0F52FF] border-blue-200',
    dotClass: 'bg-[#0F52FF]',
    title: 'Courier En Route to You',
    subtitle: 'Express dispatch • Vehicle GN-NY-VAN-82',
  },
  4: {
    anim: deliveryTransitAnim,
    badge: 'OUT FOR DELIVERY',
    badgeClass: 'bg-blue-50 text-[#0F52FF] border-blue-200',
    dotClass: 'bg-[#0F52FF]',
    title: 'Arriving Today',
    subtitle: 'Courier is nearby • Ready for doorstep handoff',
  },
  5: {
    anim: deliveredAnim,
    badge: 'DELIVERED',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    dotClass: 'bg-emerald-500',
    title: 'Delivered to Destination',
    subtitle: 'Signature verified handoff completed',
  },
};

export const OrderTrackingPage = () => {
  const { orders, trackedOrder, setTrackedOrder, openOrderDetails, navigateTo } = useShop();
  const [copied, setCopied] = useState(false);
  const [lookupInput, setLookupInput] = useState('');
  const [lookupError, setLookupError] = useState('');

  const order = trackedOrder;
  const activeStep = order
    ? order.status?.toLowerCase().includes('deliver')
      ? 5
      : order.status?.toLowerCase().includes('confirm')
      ? 1
      : order.currentStep || 3
    : 3;
  const statusVisual = STATUS_VISUALS[activeStep] || STATUS_VISUALS[3];

  const handleLookup = (e) => {
    e.preventDefault();
    const q = lookupInput.trim().replace(/^#/, '').toLowerCase();
    if (!q) {
      setLookupError('Please enter an order number or tracking reference.');
      return;
    }
    const found = orders.find(
      (o) =>
        o.orderId.toLowerCase() === q ||
        o.trackingCode.toLowerCase() === q
    );
    if (found) {
      setLookupError('');
      setTrackedOrder(found);
    } else {
      setLookupError(`No shipment found for "${lookupInput.trim()}". Try selecting a recent order below.`);
    }
  };

  const handleCopy = () => {
    if (!order) return;
    navigator.clipboard?.writeText(order.trackingCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const steps = [
    { title: "Order Confirmed", desc: "Payment authorized & atelier ticket created", time: "3:45 PM" },
    { title: "Atelier Handcraft & Steaming", desc: "Inspected and packed in breathable dust bag", time: "4:15 PM" },
    { title: "Dispatched with Express Courier", desc: "Handed over to verified courier vehicle", time: "4:50 PM" },
    { title: "Out for Delivery", desc: "Courier on route to your doorstep", time: activeStep >= 4 ? "Today" : "Pending" },
    { title: "White-Glove Delivered", desc: "Signature verified handoff completed", time: activeStep >= 5 ? "Completed" : "Pending" }
  ].map((step, idx) => ({
    ...step,
    done: idx + 1 <= activeStep,
    active: idx + 1 === activeStep,
  }));

  return (
    <div className="py-3 pb-6 sm:py-6 w-full max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
      
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-2 pb-3 mb-3.5 sm:pb-4 sm:mb-5 border-b border-[#EAE9E4]">
        <button
          onClick={() => (order ? setTrackedOrder(null) : navigateTo('shop'))}
          className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-neutral-600 hover:text-black transition-colors shrink-0"
        >
          <ArrowLeft size={14} />
          <span>{order ? 'All Shipments' : 'Shop'}</span>
        </button>

        {order ? (
          <button
            type="button"
            onClick={() => openOrderDetails(order)}
            className="h-8 sm:h-9 px-3 sm:px-4 rounded-xl border border-[#E5E4DE] bg-white text-[11px] sm:text-xs font-semibold text-neutral-800 hover:border-black transition-colors flex items-center gap-1.5 min-w-0"
          >
            <Receipt size={12} className="shrink-0" />
            <span className="truncate sm:hidden">Order #{order.orderId}</span>
            <span className="hidden sm:inline">View Order Details (#{order.orderId})</span>
            <ArrowRight size={12} className="shrink-0" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => navigateTo('orders')}
            className="h-8 sm:h-9 px-3 sm:px-4 rounded-xl border border-[#E5E4DE] bg-white text-[11px] sm:text-xs font-semibold text-neutral-800 hover:border-black transition-colors flex items-center gap-1.5 shrink-0"
          >
            <Receipt size={12} />
            <span>My Orders</span>
          </button>
        )}
      </div>

      {/* EMPTY / LOOKUP STATE (No order selected yet) */}
      {!order ? (
        <div className="space-y-4 sm:space-y-6">
          {/* Header & Tracking Lookup Bar */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-2.5 sm:gap-4">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#0F52FF] font-bold block mb-0.5 sm:mb-1">
                Shipment Tracker
              </span>
              <h1 className="font-display text-xl sm:text-3xl font-normal text-[#0B0B0B]">
                Track Your Order
              </h1>
            </div>

            <form
              onSubmit={handleLookup}
              className="flex items-center gap-2 w-full md:w-auto"
            >
              <div className="relative flex-1 md:w-72">
                <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                <input
                  type="text"
                  value={lookupInput}
                  onChange={(e) => {
                    setLookupInput(e.target.value);
                    if (lookupError) setLookupError('');
                  }}
                  placeholder="Order # or tracking code..."
                  className="w-full h-9 sm:h-10 pl-8 sm:pl-9 pr-3 bg-white border border-[#E5E4DE] rounded-xl text-xs font-mono text-neutral-900 focus:outline-none focus:border-black"
                />
              </div>
              <button
                type="submit"
                className="h-9 sm:h-10 px-3.5 sm:px-4 bg-black text-white text-[11px] sm:text-xs font-semibold uppercase tracking-wider rounded-xl hover:bg-neutral-800 transition-colors shrink-0"
              >
                Track
              </button>
            </form>
          </div>

          {lookupError && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
              {lookupError}
            </div>
          )}

          <div className="bg-white rounded-2xl p-4 sm:p-6 border border-[#E8E8E4] text-center">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-[#FAF9F6] border border-[#EAE9E4] flex items-center justify-center text-[#0F52FF] mx-auto mb-2 sm:mb-3">
              <Truck size={20} />
            </div>
            <h2 className="font-display text-base sm:text-xl font-normal text-neutral-900">
              Track Any Order
            </h2>
            <p className="text-[11px] sm:text-xs text-neutral-500 mt-0.5">
              Search above or tap a recent order below.
            </p>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2.5">
              <h3 className="text-[11px] font-mono uppercase tracking-[0.18em] text-neutral-500">
                Most Recent Orders ({orders.length})
              </h3>
              <button
                type="button"
                onClick={() => navigateTo('orders')}
                className="text-[11px] font-semibold text-neutral-800 hover:text-black"
              >
                View All →
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {orders.map((recent) => {
                const isDelivered = recent.status?.toLowerCase().includes('deliver');
                return (
                  <button
                    key={recent.orderId}
                    type="button"
                    onClick={() => {
                      setLookupError('');
                      setLookupInput(recent.trackingCode);
                      setTrackedOrder(recent);
                    }}
                    className="text-left bg-white rounded-2xl p-3.5 sm:p-4 border border-[#E8E8E4] hover:border-black transition-all flex flex-col justify-between gap-3 group"
                  >
                    <div className="flex items-center justify-between gap-2 w-full">
                      <span className="text-xs sm:text-sm font-mono font-bold text-neutral-900 whitespace-nowrap">
                        #{recent.orderId}
                      </span>
                      <span className={`text-[10px] font-mono font-semibold px-2.5 py-0.5 rounded-full border whitespace-nowrap shrink-0 ${
                        isDelivered
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : 'bg-blue-50 text-[#0F52FF] border-blue-200'
                      }`}>
                        {recent.status}
                      </span>
                    </div>

                    <div className="flex items-end justify-between gap-2 w-full pt-2 border-t border-[#F2F1EC]">
                      <div className="min-w-0">
                        <p className="text-[11px] text-neutral-500 truncate">
                          {recent.date} • {recent.items.length} {recent.items.length === 1 ? 'piece' : 'pieces'}
                        </p>
                        <p className="text-[11px] font-mono font-medium text-neutral-800 mt-0.5 truncate">
                          {recent.trackingCode}
                        </p>
                      </div>

                      <span className="h-8 px-3 rounded-xl bg-[#FAF9F6] border border-[#E5E4DE] group-hover:bg-black group-hover:text-white group-hover:border-black text-[11px] font-semibold text-neutral-800 flex items-center gap-1 shrink-0 whitespace-nowrap transition-colors">
                        <span>Track</span>
                        <ArrowRight size={12} />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        /* 12-Column Split: Order Status & Info (Left 7) + Transit Milestones (Right 5) */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-5 xl:gap-8 items-start">
        
        {/* LEFT COLUMN: Live GPS Map & Courier Info (7 cols) */}
        <div className="lg:col-span-7 space-y-3.5 sm:space-y-5">
          {/* Reference & ETA Header Card */}
          <div className="bg-white rounded-2xl p-3.5 sm:p-5 border border-[#E8E8E4] flex items-center justify-between gap-3">
            <div className="min-w-0">
              <span className="text-[9.5px] sm:text-[10px] font-mono uppercase tracking-wider text-neutral-400 block">
                Tracking Reference
              </span>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="text-sm sm:text-lg font-mono font-bold text-neutral-900 truncate">
                  {order.trackingCode}
                </span>
                <button
                  onClick={handleCopy}
                  className="p-1 text-neutral-500 hover:text-black rounded-lg hover:bg-neutral-100 transition-colors shrink-0"
                  title="Copy tracking number"
                >
                  {copied ? <Check size={13} className="text-emerald-600" /> : <Copy size={13} />}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <div className="text-right">
                <span className="text-[9.5px] sm:text-[10px] font-mono uppercase tracking-wider text-neutral-400 block">
                  Est. Arrival
                </span>
                <span className="text-xs sm:text-sm font-semibold text-neutral-900 whitespace-nowrap">
                  {order.estimatedArrival}
                </span>
              </div>
              <div className="hidden sm:flex h-10 w-10 rounded-full bg-[#0F52FF]/10 text-[#0F52FF] items-center justify-center">
                <Truck size={20} />
              </div>
            </div>
          </div>

          {/* Order Status Lottie Card */}
          <div className="bg-white rounded-2xl p-4 sm:p-6 border border-[#E8E8E4] flex flex-col sm:flex-row items-center gap-2 sm:gap-6 text-center sm:text-left">
            <div className="w-52 h-40 sm:w-60 sm:h-44 flex items-center justify-center shrink-0 overflow-hidden">
              <Lottie
                src={statusVisual.anim}
                autoplay
                loop
                className="w-full h-full scale-110"
              />
            </div>

            <div className="min-w-0 flex-1">
              <div className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[10px] font-mono font-bold mb-1.5 sm:mb-2 ${statusVisual.badgeClass}`}>
                <span className={`h-1.5 w-1.5 rounded-full animate-pulse ${statusVisual.dotClass}`} />
                <span>{statusVisual.badge}</span>
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-normal text-[#0B0B0B] leading-snug">
                {statusVisual.title}
              </h2>
            </div>
          </div>

          {/* Destination Bar */}
          <div className="bg-white rounded-2xl p-3.5 sm:p-5 border border-[#E8E8E4] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4">
            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
              <div className="h-8 w-8 sm:h-9 sm:w-9 rounded-full bg-[#FAF9F6] border border-[#E8E8E4] flex items-center justify-center shrink-0 text-[#0F52FF]">
                <MapPin size={15} />
              </div>
              <div className="min-w-0">
                <span className="text-[9.5px] sm:text-[10px] font-mono uppercase text-neutral-400 block">
                  Delivering To
                </span>
                <p className="text-xs sm:text-sm font-semibold text-neutral-900 truncate sm:whitespace-normal">
                  {order.destination}
                </p>
              </div>
            </div>

            <span className="self-start sm:self-auto text-[10px] sm:text-[11px] font-mono text-emerald-700 bg-emerald-50 px-2.5 py-0.5 sm:py-1 rounded-full border border-emerald-200 shrink-0">
              SMS Alerts Active
            </span>
          </div>
        </div>

        {/* RIGHT COLUMN: 5-Step Vertical Milestone Stepper (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-2xl p-4 sm:p-6 border border-[#E8E8E4] space-y-4 sm:space-y-6">
          <div className="flex items-center justify-between pb-2.5 sm:pb-3 border-b border-[#EAE9E4]">
            <h2 className="font-display text-lg sm:text-xl font-normal text-neutral-900">
              Transit Milestones
            </h2>
            <span className="text-[10.5px] sm:text-[11px] font-mono text-neutral-500">
              Step {order.currentStep} of 5
            </span>
          </div>

          <div className="relative pl-7 space-y-4 sm:space-y-7 before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#EAE9E4]">
            {steps.map((step, idx) => (
              <div key={idx} className="relative flex items-start justify-between gap-3">
                <div className={`absolute -left-7 mt-0.5 h-6 w-6 rounded-full flex items-center justify-center text-xs ${
                  step.done
                    ? step.active
                      ? 'bg-[#0F52FF] text-white ring-4 ring-[#0F52FF]/20 animate-pulse'
                      : 'bg-black text-white'
                    : 'bg-neutral-200 text-neutral-500'
                }`}>
                  {step.done ? <Check size={12} strokeWidth={2.5} /> : idx + 1}
                </div>

                <div>
                  <h3 className={`text-xs sm:text-sm font-semibold ${
                    step.active ? 'text-[#0F52FF]' : 'text-neutral-900'
                  }`}>
                    {step.title}
                  </h3>
                  <p className="text-xs text-neutral-500 mt-0.5 leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <span className="text-[11px] font-mono text-neutral-400 shrink-0">
                  {step.time}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-[#EAE9E4]">
            <button
              type="button"
              onClick={() => openOrderDetails(order)}
              className="w-full h-11 bg-black text-white text-xs font-semibold uppercase tracking-wider rounded-xl hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2"
            >
              <Receipt size={14} />
              <span>View Full Order Details</span>
            </button>
          </div>
        </div>

      </div>
      )}
    </div>
  );
};
