import React, { useState } from 'react';
import {
  Package,
  ArrowRight,
  Truck,
  Search,
  CheckCircle2,
  Clock,
  ChevronRight
} from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const MyOrdersPage = () => {
  const { orders, openOrderDetails, openOrderTracking, navigateTo } = useShop();
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filterTabs = ['All', 'In Transit', 'Order Confirmed', 'Delivered'];

  const filteredOrders = orders.filter((order) => {
    const matchesStatus = statusFilter === 'All' || order.status === statusFilter;
    const matchesSearch =
      searchTerm.trim() === '' ||
      order.orderId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.items.some((i) => i.product.name.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesStatus && matchesSearch;
  });

  const getStatusStyle = (status) => {
    if (status === 'Delivered') {
      return 'text-emerald-700 bg-emerald-50 border-emerald-200';
    }
    if (status === 'In Transit') {
      return 'text-[#0F52FF] bg-blue-50 border-blue-200';
    }
    return 'text-amber-700 bg-amber-50 border-amber-200';
  };

  return (
    <div className="min-h-screen py-4 sm:py-6 w-full max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
      
      {/* Page Header */}
      <div className="pb-4 mb-5 border-b border-[#EAE9E4] flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#C8A45D] font-bold block mb-1">
            Clientele Archive
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-normal text-[#0B0B0B]">
            My Orders
          </h1>
          <p className="text-xs sm:text-sm text-neutral-600 mt-0.5">
            Select any order below to inspect its itemized receipt, packaging status, or live delivery tracking.
          </p>
        </div>

        {/* Search Orders */}
        <div className="relative w-full md:w-72">
          <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search order # or piece name..."
            className="w-full h-10 pl-9 pr-3.5 bg-white border border-[#E5E4DE] rounded-xl text-xs text-neutral-900 focus:outline-none focus:border-black"
          />
        </div>
      </div>

      {/* Status Filter Pills */}
      <div className="flex items-center justify-between gap-3 mb-5 overflow-x-auto no-scrollbar pb-1">
        <div className="flex items-center gap-2">
          {filterTabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusFilter(tab)}
              className={`h-9 px-4 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                statusFilter === tab
                  ? 'bg-black text-white shadow-sm'
                  : 'bg-white text-neutral-700 border border-[#E5E4DE] hover:border-black'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <span className="text-xs font-mono text-neutral-500 shrink-0">
          {filteredOrders.length} {filteredOrders.length === 1 ? 'order' : 'orders'}
        </span>
      </div>

      {/* Orders List */}
      {filteredOrders.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#E8E8E4] py-16 text-center px-4">
          <Package size={32} className="mx-auto text-neutral-400 mb-3" strokeWidth={1.5} />
          <h2 className="font-display text-2xl text-neutral-800">No matching orders found</h2>
          <p className="text-xs text-neutral-500 mt-1 mb-5">
            Try clearing your search filter or explore new arrivals in the collection.
          </p>
          <button
            type="button"
            onClick={() => {
              setStatusFilter('All');
              setSearchTerm('');
              navigateTo('shop');
            }}
            className="px-6 py-2.5 bg-black text-white text-xs font-semibold uppercase tracking-wider rounded-full"
          >
            Explore Collection
          </button>
        </div>
      ) : (
        <div className="space-y-3.5">
          {filteredOrders.map((order) => (
            <div
              key={order.orderId}
              onClick={() => openOrderDetails(order)}
              className="group bg-white rounded-2xl p-4 sm:p-5 border border-[#E8E8E4] hover:border-black hover:shadow-lg hover:shadow-black/5 transition-all cursor-pointer flex flex-col lg:flex-row lg:items-center justify-between gap-4"
            >
              {/* Left: Thumbnails + Order ID & Item Summary */}
              <div className="flex items-center gap-4 min-w-0">
                <div className="flex -space-x-3 shrink-0">
                  {order.items.slice(0, 3).map((item, idx) => (
                    <img
                      key={idx}
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-14 h-18 sm:w-16 sm:h-20 object-cover rounded-xl bg-neutral-100 border-2 border-white shadow-sm"
                    />
                  ))}
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="font-mono text-xs sm:text-sm font-bold text-neutral-900">
                      #{order.orderId}
                    </span>
                    <span className={`text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full border font-semibold ${getStatusStyle(order.status)}`}>
                      {order.status}
                    </span>
                    <span className="text-[11px] text-neutral-400 font-mono">
                      • {order.date}
                    </span>
                  </div>

                  <h3 className="text-xs sm:text-sm font-semibold text-neutral-900 truncate">
                    {order.items[0].product.name}
                    {order.items.length > 1 && ` + ${order.items.length - 1} more ${order.items.length - 1 === 1 ? 'piece' : 'pieces'}`}
                  </h3>

                  <p className="text-[11px] text-neutral-500 mt-0.5 flex flex-wrap items-center gap-2">
                    <span>{order.courier.name}</span>
                    <span>•</span>
                    <span>{order.estimatedArrival}</span>
                  </p>
                </div>
              </div>

              {/* Right: Total Paid + Actions */}
              <div className="flex items-center justify-between lg:justify-end gap-4 pt-3 lg:pt-0 border-t lg:border-t-0 border-[#F0EFEA] shrink-0">
                <div className="lg:text-right">
                  <span className="text-[10px] font-mono uppercase text-neutral-400 block">
                    Total Paid
                  </span>
                  <span className="text-base sm:text-lg font-bold text-neutral-900">
                    ₦{Number(order.total).toLocaleString('en-NG')}
                  </span>
                </div>

                <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                  <button
                    type="button"
                    onClick={() => openOrderTracking(order)}
                    className="h-9 px-3.5 rounded-xl border border-[#E5E4DE] bg-[#FAF9F6] text-xs font-semibold text-neutral-800 hover:border-black transition-colors flex items-center gap-1.5"
                  >
                    <Truck size={13} className="text-[#0F52FF]" />
                    <span>Track</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => openOrderDetails(order)}
                    className="h-9 px-4 rounded-xl bg-black text-white text-xs font-semibold hover:bg-neutral-800 transition-colors flex items-center gap-1"
                  >
                    <span>View Details</span>
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
