import React, { useState } from 'react';
import {
  Truck,
  ShieldCheck,
  MapPin,
  Copy,
  Check,
  ArrowRight,
  ArrowLeft,
  Search,
  Receipt
} from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const OrderTrackingPage = () => {
  const { lastOrder, navigateTo } = useShop();
  const [copied, setCopied] = useState(false);
  const [lookupInput, setLookupInput] = useState(lastOrder.trackingCode);

  const order = lastOrder;

  const handleCopy = () => {
    navigator.clipboard?.writeText(order.trackingCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const steps = [
    { title: "Order Confirmed", desc: "Payment authorized & atelier ticket created", time: "3:45 PM", done: true },
    { title: "Atelier Handcraft & Steaming", desc: "Inspected and packed in breathable dust bag", time: "4:15 PM", done: true },
    { title: "Dispatched with Express Courier", desc: "Handed over to verified courier vehicle", time: "4:50 PM", done: true, active: true },
    { title: "Out for Delivery", desc: "Courier on route to your doorstep", time: "Pending", done: false },
    { title: "White-Glove Delivered", desc: "Signature verified handoff completed", time: "Pending", done: false }
  ];

  return (
    <div className="min-h-screen py-4 sm:py-6 w-full max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
      
      {/* Top Bar: Back & Switch to Order Details */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-[#EAE9E4]">
        <button
          onClick={() => navigateTo('shop')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-neutral-600 hover:text-black transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Back to Collection</span>
        </button>

        <button
          type="button"
          onClick={() => navigateTo('order-details')}
          className="h-9 px-4 rounded-xl border border-[#E5E4DE] bg-white text-xs font-semibold text-neutral-800 hover:border-black transition-colors flex items-center gap-1.5"
        >
          <Receipt size={13} />
          <span>View Order Details (#{order.orderId})</span>
          <ArrowRight size={13} />
        </button>
      </div>

      {/* Header & Tracking Lookup Bar */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#0F52FF] font-bold block mb-1">
            Live GPS Courier Radar
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-normal text-[#0B0B0B]">
            Track Your Shipment
          </h1>
        </div>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex items-center gap-2 w-full md:w-auto"
        >
          <div className="relative flex-1 md:w-64">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              value={lookupInput}
              onChange={(e) => setLookupInput(e.target.value)}
              placeholder="Enter tracking reference..."
              className="w-full h-10 pl-9 pr-3 bg-white border border-[#E5E4DE] rounded-xl text-xs font-mono text-neutral-900 focus:outline-none focus:border-black"
            />
          </div>
          <button
            type="submit"
            className="h-10 px-4 bg-black text-white text-xs font-semibold uppercase tracking-wider rounded-xl hover:bg-neutral-800 transition-colors"
          >
            Locate
          </button>
        </form>
      </div>

      {/* 12-Column Split: Live Map & Courier Card (Left 7) + Transit Milestones (Right 5) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 xl:gap-8 items-start">
        
        {/* LEFT COLUMN: Live GPS Map & Courier Info (7 cols) */}
        <div className="lg:col-span-7 space-y-5">
          {/* Reference & ETA Header Card */}
          <div className="bg-white rounded-2xl p-5 border border-[#E8E8E4] flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 block">
                Tracking Reference
              </span>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-base sm:text-lg font-mono font-bold text-neutral-900">
                  {order.trackingCode}
                </span>
                <button
                  onClick={handleCopy}
                  className="p-1.5 text-neutral-500 hover:text-black rounded-lg hover:bg-neutral-100 transition-colors"
                  title="Copy tracking number"
                >
                  {copied ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-right">
                <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 block">
                  Estimated Arrival
                </span>
                <span className="text-sm font-semibold text-neutral-900">
                  {order.estimatedArrival}
                </span>
              </div>
              <div className="h-10 w-10 rounded-full bg-[#0F52FF]/10 text-[#0F52FF] flex items-center justify-center">
                <Truck size={20} />
              </div>
            </div>
          </div>

          {/* Live Status Map Simulation */}
          <div className="relative h-64 sm:h-80 rounded-2xl overflow-hidden bg-[#141B24] border border-neutral-800 flex items-center justify-center p-6 text-white text-center">
            <div className="absolute inset-0 opacity-30 bg-[radial-gradient(#0F52FF_1px,transparent_1px)] [background-size:16px_16px]" />

            <div className="relative z-10 max-w-md">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-[#0F52FF] text-white rounded-full text-xs font-mono font-bold mb-3 shadow-lg">
                <span className="h-2 w-2 rounded-full bg-white animate-ping" />
                <span>COURIER IN TRANSIT (GPS LIVE)</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-normal">
                Courier En Route from Lower Manhattan Atelier
              </h2>
              <p className="text-xs text-neutral-300 mt-1.5 font-mono">
                Vehicle ID: GN-NY-VAN-82 • Courier: Marcus Sterling
              </p>
            </div>
          </div>

          {/* Destination Bar */}
          <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E8E8E4] flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-full bg-[#FAF9F6] border border-[#E8E8E4] flex items-center justify-center shrink-0 text-[#0F52FF]">
                <MapPin size={16} />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase text-neutral-400 block">
                  Delivering To
                </span>
                <p className="text-xs sm:text-sm font-semibold text-neutral-900">
                  {order.destination}
                </p>
              </div>
            </div>

            <span className="text-[11px] font-mono text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 shrink-0">
              SMS Alerts Active
            </span>
          </div>
        </div>

        {/* RIGHT COLUMN: 5-Step Vertical Milestone Stepper (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-2xl p-5 sm:p-6 border border-[#E8E8E4] space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-[#EAE9E4]">
            <h2 className="font-display text-xl font-normal text-neutral-900">
              Transit Milestones
            </h2>
            <span className="text-[11px] font-mono text-neutral-500">
              Step {order.currentStep} of 5
            </span>
          </div>

          <div className="relative pl-7 space-y-7 before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#EAE9E4]">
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

          <div className="pt-4 border-t border-[#EAE9E4] space-y-3">
            <button
              type="button"
              onClick={() => navigateTo('order-details')}
              className="w-full h-11 bg-black text-white text-xs font-semibold uppercase tracking-wider rounded-xl hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2"
            >
              <Receipt size={14} />
              <span>View Full Order Details</span>
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-neutral-500">
              <ShieldCheck size={14} className="text-emerald-600" />
              <span>VIP Concierge: +1 (800) 476-6799</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
