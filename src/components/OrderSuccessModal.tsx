import React from 'react';
import { CheckCircle2, Package, MapPin, Printer, ArrowRight, Truck } from 'lucide-react';
import { Order } from '../types';

interface OrderSuccessModalProps {
  order: Order | null;
  onClose: () => void;
  onViewOrderHistory: () => void;
}

export const OrderSuccessModal: React.FC<OrderSuccessModalProps> = ({
  order,
  onClose,
  onViewOrderHistory,
}) => {
  if (!order) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl relative border border-slate-200 text-center space-y-5 animate-in fade-in zoom-in-95 duration-300">
        {/* Animated Success Badge */}
        <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
          <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
        </div>

        <div>
          <span className="bg-emerald-50 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full border border-emerald-200">
            অর্ডার সফল হয়েছে!
          </span>
          <h2 className="text-xl font-black text-slate-900 mt-2">
            ধন্যবাদ! আপনার অর্ডারটি গৃহীত হয়েছে।
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            আমরা আপনার নম্বরে নিশ্চিতকরণ এসএমএস পাঠিয়েছি।
          </p>
        </div>

        {/* Invoice Card */}
        <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 text-left space-y-3 text-xs">
          <div className="flex justify-between items-center pb-2 border-b border-slate-200 font-semibold">
            <span className="text-slate-500">অর্ডার নম্বর:</span>
            <span className="text-slate-900 font-mono font-bold text-sm">
              #{order.id}
            </span>
          </div>

          <div className="flex justify-between items-center text-slate-600">
            <span>ট্র্যাকিং কোড:</span>
            <span className="text-emerald-700 font-mono font-bold">
              {order.trackingCode}
            </span>
          </div>

          <div className="flex justify-between items-center text-slate-600">
            <span>সম্ভাব্য ডেলিভারি তারিখ:</span>
            <span className="font-bold text-slate-800">
              {order.estimatedDelivery}
            </span>
          </div>

          <div className="flex justify-between items-center text-slate-600">
            <span>পেমেন্ট মাধ্যম:</span>
            <span className="font-bold text-slate-800 uppercase">
              {order.paymentMethod === 'cod' ? 'ক্যাশ অন ডেলিভারি (COD)' : order.paymentMethod}
            </span>
          </div>

          {/* Items Summary */}
          <div className="pt-2 border-t border-slate-200 space-y-1.5">
            <div className="font-bold text-slate-700 mb-1">অর্ডারকৃত পণ্যসমূহ:</div>
            {order.items.map((item, idx) => (
              <div key={idx} className="flex justify-between text-slate-600">
                <span className="truncate pr-2 max-w-[220px]">
                  • {item.product.name} (x{item.quantity})
                </span>
                <span className="font-semibold text-slate-900 shrink-0">
                  ৳{(item.product.price * item.quantity).toLocaleString()}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-300 flex justify-between font-black text-slate-900 text-sm">
            <span>সর্বমোট পরিশোধযোগ্য:</span>
            <span className="text-emerald-700">
              ৳{order.total.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-2 pt-2">
          <button
            onClick={onViewOrderHistory}
            className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors"
          >
            <Truck className="w-4 h-4" />
            <span>অর্ডার ট্র্যাকিং দেখুন</span>
          </button>
          <button
            onClick={onClose}
            className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors"
          >
            <span>কেনাকাটা চালিয়ে যান</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
