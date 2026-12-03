import React, { useState, useEffect } from 'react';
import { Truck, Clock, ShieldCheck, MapPin, ChevronRight, CheckCircle2 } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { SHIPBUBBLE_COURIERS } from '../../data/products';

export const ShipbubbleEstimator = ({ compact = false, showCourierSelection = true }) => {
  const { 
    deliveryLocation, 
    updateShipbubbleRates, 
    selectedCourier, 
    setSelectedCourier, 
    isCalculatingShipbubble,
    isFreeShipping 
  } = useShop();

  const [inputZip, setInputZip] = useState(deliveryLocation.postcode);
  const [inputCity, setInputCity] = useState(deliveryLocation.city);
  const [isEditingLocation, setIsEditingLocation] = useState(false);

  // Countdown timer for same-day dispatch cutoff
  const [timeLeft, setTimeLeft] = useState({ hours: 2, minutes: 45, seconds: 18 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 4, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleUpdate = (e) => {
    e.preventDefault();
    updateShipbubbleRates(inputZip, inputCity);
    setIsEditingLocation(false);
  };

  return (
    <div className="bg-[#FAF9F6] border border-[#E8E7E2] rounded-2xl p-3 sm:p-4 transition-all">
      {/* Top Banner: Courier Verification & Live Dispatch Countdown */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 sm:pb-3 border-b border-[#EBEAE5]">
        <div className="flex items-center gap-1.5 sm:gap-2">
          <div className="h-5 sm:h-6 px-1.5 sm:px-2 flex items-center justify-center bg-[#0B0B0B] text-white text-[9px] sm:text-[10px] font-mono tracking-widest uppercase rounded font-bold">
            EXPRESS
          </div>
          <span className="text-[11px] sm:text-xs font-medium text-neutral-800 flex items-center gap-1">
            <ShieldCheck size={13} className="text-emerald-600 shrink-0" />
            <span>Verified Courier</span>
          </span>
        </div>

        {/* Live Countdown */}
        <div className="flex items-center gap-1 text-[11px] sm:text-xs text-neutral-600 font-mono">
          <Clock size={12} className="text-amber-700 shrink-0" />
          <span className="hidden sm:inline">Dispatch Cutoff:</span>
          <span className="sm:hidden">Cutoff:</span>
          <span className="font-semibold text-neutral-900 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200">
            {String(timeLeft.hours).padStart(2, '0')}:
            {String(timeLeft.minutes).padStart(2, '0')}:
            {String(timeLeft.seconds).padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* Destination Location Info / Switcher */}
      <div className="py-2 sm:py-2.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 sm:gap-2 text-xs text-neutral-700 min-w-0">
          <MapPin size={14} className="text-[#0F52FF] shrink-0" />
          <span className="truncate">
            To <strong className="text-neutral-900">{deliveryLocation.city}, {deliveryLocation.postcode}</strong>
          </span>
        </div>

        <button
          type="button"
          onClick={() => setIsEditingLocation(!isEditingLocation)}
          className="text-[11px] sm:text-xs font-medium text-neutral-800 underline underline-offset-4 hover:text-black shrink-0 whitespace-nowrap"
        >
          {isEditingLocation ? 'Cancel' : 'Change City'}
        </button>
      </div>

      {/* Location Input Drawer (if toggled) */}
      {isEditingLocation && (
        <form onSubmit={handleUpdate} className="flex gap-2 pb-3 pt-1">
          <input
            type="text"
            value={inputCity}
            onChange={(e) => setInputCity(e.target.value)}
            placeholder="City"
            className="flex-1 px-3 py-2 text-xs bg-white border border-[#D5D4CE] rounded-lg focus:outline-none focus:border-black"
          />
          <input
            type="text"
            value={inputZip}
            onChange={(e) => setInputZip(e.target.value)}
            placeholder="Postal Code"
            className="w-28 px-3 py-2 text-xs bg-white border border-[#D5D4CE] rounded-lg focus:outline-none focus:border-black"
          />
          <button
            type="submit"
            className="px-3.5 py-2 text-xs font-medium bg-black text-white rounded-lg hover:bg-neutral-800 transition-colors"
          >
            Calculate
          </button>
        </form>
      )}

      {/* Real-time Loader State */}
      {isCalculatingShipbubble && (
        <div className="py-4 flex items-center justify-center gap-2 text-xs text-neutral-500 animate-pulse">
          <div className="h-4 w-4 border-2 border-[#0F52FF] border-t-transparent rounded-full animate-spin" />
          <span>Calculating live delivery rates for {inputZip}...</span>
        </div>
      )}

      {/* Courier Options List (Compact Luxury Radio Rows) */}
      {!isCalculatingShipbubble && showCourierSelection && (
        <div className="space-y-1.5 mt-0.5">
          {SHIPBUBBLE_COURIERS.map((courier) => {
            const isSelected = selectedCourier.id === courier.id;
            const price = isFreeShipping ? 0 : courier.basePrice;

            return (
              <div
                key={courier.id}
                onClick={() => setSelectedCourier(courier)}
                className={`py-2 px-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-2.5 ${
                  isSelected
                    ? 'bg-white border-black shadow-sm'
                    : 'bg-white/70 border-[#E5E4DE] hover:bg-white hover:border-neutral-400'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className={`h-4 w-4 rounded-full border flex items-center justify-center shrink-0 ${
                    isSelected ? 'border-black bg-black' : 'border-neutral-400'
                  }`}>
                    {isSelected && <div className="h-1.5 w-1.5 rounded-full bg-white" />}
                  </div>

                  <div className="min-w-0">
                    <span className="text-xs sm:text-sm font-semibold text-neutral-900 block leading-tight truncate">
                      {courier.name}
                    </span>
                    <span className="text-[11px] text-neutral-500 block leading-tight mt-0.5">
                      {courier.eta}
                    </span>
                  </div>
                </div>

                <span className="text-xs sm:text-sm font-bold text-neutral-900 shrink-0 font-mono">
                  {isFreeShipping ? (
                    <span className="text-emerald-600 font-semibold">FREE</span>
                  ) : (
                    `₦${Number(price).toLocaleString('en-NG')}`
                  )}
                </span>
              </div>
            );
          })}
        </div>
      )}

      {/* Compact Reassurance Text */}
      {compact && !showCourierSelection && (
        <div className="mt-2 text-[11px] text-neutral-500 flex items-center justify-between">
          <span>Est. Delivery: <strong>{selectedCourier.eta}</strong></span>
          <span className="font-semibold text-neutral-800">
            {isFreeShipping ? 'Complimentary' : `₦${Number(selectedCourier.basePrice).toLocaleString('en-NG')}`}
          </span>
        </div>
      )}
    </div>
  );
};
