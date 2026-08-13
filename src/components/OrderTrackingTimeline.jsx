import React from 'react';
import { Package, CheckCircle2, Truck, ShoppingBag, MapPin, RotateCcw, AlertCircle } from 'lucide-react';

const ORDER_STEPS = [
  { key: 'PLACED', title: 'Placed', icon: ShoppingBag },
  { key: 'CONFIRMED', title: 'Confirmed', icon: CheckCircle2 },
  { key: 'PROCESSING', title: 'Processing', icon: Package },
  { key: 'SHIPPED', title: 'Shipped', icon: Truck },
  { key: 'OUT_FOR_DELIVERY', title: 'Out For Delivery', icon: MapPin },
  { key: 'DELIVERED', title: 'Delivered', icon: CheckCircle2 }
];

const RETURN_STEPS = [
  { key: 'REQUESTED', title: 'Requested' },
  { key: 'APPROVED', title: 'Approved' },
  { key: 'PICKUP', title: 'Pickup' },
  { key: 'RECEIVED', title: 'Received' },
  { key: 'REFUND_INITIATED', title: 'Refund Initiated' },
  { key: 'COMPLETED', title: 'Completed' }
];

export const OrderTrackingTimeline = ({ orderStatus = 'PLACED', returnStatus = 'NOT_REQUESTED', trackingNumber }) => {
  const normStatus = (orderStatus || 'PLACED').toUpperCase();
  const normReturnStatus = (returnStatus || 'NOT_REQUESTED').toUpperCase();

  let activeIndex = 0;
  if (normStatus === 'PLACED' || normStatus === 'PENDING') activeIndex = 0;
  else if (normStatus === 'CONFIRMED') activeIndex = 1;
  else if (normStatus === 'PROCESSING') activeIndex = 2;
  else if (normStatus === 'SHIPPED') activeIndex = 3;
  else if (normStatus === 'OUT_FOR_DELIVERY') activeIndex = 4;
  else if (normStatus === 'DELIVERED') activeIndex = 5;

  let returnActiveIndex = 0;
  if (normReturnStatus === 'REQUESTED' || normReturnStatus === 'RETURN REQUESTED') returnActiveIndex = 0;
  else if (normReturnStatus === 'APPROVED') returnActiveIndex = 1;
  else if (normReturnStatus === 'REJECTED') returnActiveIndex = -1;
  else if (normReturnStatus === 'PICKUP') returnActiveIndex = 2;
  else if (normReturnStatus === 'RECEIVED') returnActiveIndex = 3;
  else if (normReturnStatus === 'REFUND_INITIATED') returnActiveIndex = 4;
  else if (normReturnStatus === 'COMPLETED' || normReturnStatus === 'REFUNDED') returnActiveIndex = 5;

  const isCancelled = normStatus === 'CANCELLED';

  if (isCancelled) {
    return (
      <div className="bg-red-50 p-4 rounded-2xl border border-red-200 flex items-center justify-between text-xs text-red-700 font-medium">
        <span className="font-bold flex items-center gap-1.5"><AlertCircle size={16} /> Order Cancelled</span>
        <span>No active shipment tracking available</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Primary Order Tracking Timeline */}
      <div className="bg-slate-50 p-5 rounded-3xl border border-slate-200 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-slate-200 pb-3 text-xs">
          <span className="font-extrabold text-slate-900 flex items-center gap-2">
            <Truck size={16} className="text-blue-600" /> Order Shipment Progress
          </span>
          <span className="text-blue-700 font-mono font-bold bg-blue-100 px-2.5 py-1 rounded-full border border-blue-200">
            Tracking #: {trackingNumber || 'TRK-PENDING'}
          </span>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 pt-2 relative">
          {ORDER_STEPS.map((s, idx) => {
            const Icon = s.icon;
            const isDone = activeIndex >= idx;

            return (
              <div key={s.key} className="flex flex-col items-center text-center space-y-1.5">
                <div
                  className={`w-9 h-9 rounded-2xl flex items-center justify-center text-xs transition-all ${
                    isDone
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20 ring-2 ring-blue-500/40'
                      : 'bg-white text-slate-400 border border-slate-200'
                  }`}
                >
                  <Icon size={16} />
                </div>
                <span className={`text-[10px] font-semibold tracking-tight ${
                  isDone ? 'text-slate-900 font-bold' : 'text-slate-400'
                }`}>
                  {s.title}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Return Lifecycle Stepper */}
      {normReturnStatus !== 'NOT_REQUESTED' && (
        <div className="bg-amber-50 p-5 rounded-3xl border border-amber-200 space-y-4">
          <div className="flex items-center justify-between text-xs border-b border-amber-200 pb-3">
            <span className="font-extrabold text-amber-900 flex items-center gap-2">
              <RotateCcw size={16} /> Return Lifecycle & Refund Tracking
            </span>
            <span className="text-xs font-bold uppercase text-amber-800 bg-amber-100 px-2.5 py-0.5 rounded-full border border-amber-300">
              {normReturnStatus}
            </span>
          </div>

          {normReturnStatus === 'REJECTED' ? (
            <p className="text-xs text-red-600 font-medium">
              Return Request Rejected by Admin. Contact customer support if you have questions.
            </p>
          ) : (
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 pt-2">
              {RETURN_STEPS.map((s, idx) => {
                const isDone = returnActiveIndex >= idx;

                return (
                  <div key={s.key} className="flex flex-col items-center text-center space-y-1.5">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs transition-all ${
                        isDone
                          ? 'bg-amber-500 text-white font-bold shadow-sm'
                          : 'bg-white text-slate-400 border border-slate-200'
                      }`}
                    >
                      {isDone ? '✓' : idx + 1}
                    </div>
                    <span className={`text-[10px] font-semibold ${isDone ? 'text-amber-900 font-bold' : 'text-slate-400'}`}>
                      {s.title}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
