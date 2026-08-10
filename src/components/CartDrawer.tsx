import React, { useState } from 'react';
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  Tag,
  ArrowRight,
  CheckCircle,
  MapPin,
  AlertCircle,
} from 'lucide-react';
import { CartItem, Coupon } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  cartItems: CartItem[];
  coupons: Coupon[];
  appliedCoupon: Coupon | null;
  onApplyCoupon: (code: string) => void;
  onRemoveCoupon: () => void;
  onUpdateQuantity: (productId: string, quantity: number, color?: string, size?: string) => void;
  onRemoveItem: (productId: string, color?: string, size?: string) => void;
  onClose: () => void;
  onProceedToCheckout: () => void;
  selectedLocation: string;
  setSelectedLocation: (loc: string) => void;
  deliveryFee: number;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  cartItems,
  coupons,
  appliedCoupon,
  onApplyCoupon,
  onRemoveCoupon,
  onUpdateQuantity,
  onRemoveItem,
  onClose,
  onProceedToCheckout,
  selectedLocation,
  setSelectedLocation,
  deliveryFee,
}) => {
  if (!isOpen) return null;

  const [couponCodeInput, setCouponCodeInput] = useState('');
  const [couponError, setCouponError] = useState('');

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

  let discountAmount = 0;
  if (appliedCoupon && subtotal >= appliedCoupon.minOrderAmount) {
    if (appliedCoupon.discountType === 'percentage') {
      discountAmount = Math.round((subtotal * appliedCoupon.discountValue) / 100);
    } else {
      discountAmount = appliedCoupon.discountValue;
    }
  }

  const grandTotal = Math.max(0, subtotal + deliveryFee - discountAmount);

  const handleCouponApply = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    if (!couponCodeInput.trim()) return;
    const found = coupons.find(
      (c) => c.code.toLowerCase() === couponCodeInput.trim().toLowerCase()
    );
    if (!found) {
      setCouponError('অবৈধ কুপন কোড! দয়া করে সঠিক কোড দিন (যেমন: EID500 বা OFFER10)।');
      return;
    }
    if (subtotal < found.minOrderAmount) {
      setCouponError(
        `কুপনটি পেতে সর্বনিম্ন ৳${found.minOrderAmount} টাকার অর্ডার করতে হবে।`
      );
      return;
    }
    onApplyCoupon(found.code);
    setCouponCodeInput('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex justify-end">
      <div className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-300">
        {/* Drawer Header */}
        <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-emerald-600" />
            <h2 className="text-sm font-bold text-slate-900">
              শপিং কার্ট ({cartItems.reduce((acc, i) => acc + i.quantity, 0)})
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Item List */}
        <div className="flex-1 overflow-y-auto p-4 divide-y divide-slate-100">
          {cartItems.length > 0 ? (
            cartItems.map((item, idx) => (
              <div key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}-${idx}`} className="py-3 flex gap-3">
                <img
                  src={item.product.images[0]}
                  alt={item.product.name}
                  className="w-16 h-16 object-cover rounded-xl border border-slate-200 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold text-slate-800 line-clamp-1">
                    {item.product.name}
                  </h4>
                  <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-0.5">
                    {item.selectedColor && <span>রং: {item.selectedColor}</span>}
                    {item.selectedSize && <span>সাইজ: {item.selectedSize}</span>}
                  </div>
                  <div className="text-xs font-black text-emerald-700 mt-1">
                    ৳{item.product.price.toLocaleString()} × {item.quantity} = ৳
                    {(item.product.price * item.quantity).toLocaleString()}
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center border border-slate-200 rounded-lg bg-slate-50 overflow-hidden">
                      <button
                        onClick={() =>
                          onUpdateQuantity(
                            item.product.id,
                            item.quantity - 1,
                            item.selectedColor,
                            item.selectedSize
                          )
                        }
                        className="p-1 hover:bg-slate-200 text-slate-600"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2.5 text-xs font-bold text-slate-800">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          onUpdateQuantity(
                            item.product.id,
                            item.quantity + 1,
                            item.selectedColor,
                            item.selectedSize
                          )
                        }
                        className="p-1 hover:bg-slate-200 text-slate-600"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <button
                      onClick={() =>
                        onRemoveItem(
                          item.product.id,
                          item.selectedColor,
                          item.selectedSize
                        )
                      }
                      className="text-slate-400 hover:text-rose-600 p-1 transition-colors"
                      title="মুছে ফেলুন"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-400 space-y-3">
              <ShoppingBag className="w-12 h-12 stroke-1" />
              <p className="text-xs font-semibold text-slate-600">
                আপনার কার্ট খালি রয়েছে!
              </p>
              <button
                onClick={onClose}
                className="bg-emerald-600 text-white font-bold text-xs px-4 py-2 rounded-xl"
              >
                পণ্য কেনাকাটা শুরু করুন
              </button>
            </div>
          )}
        </div>

        {/* Footer & Calculations */}
        {cartItems.length > 0 && (
          <div className="p-4 bg-slate-50 border-t border-slate-200 space-y-3">
            {/* Delivery Location Selector */}
            <div className="bg-white p-2.5 rounded-xl border border-slate-200 text-xs">
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-slate-700 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-emerald-600" /> ডেলিভারি এলাকা
                </span>
                <span className="font-bold text-emerald-700">৳{deliveryFee}</span>
              </div>
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 text-xs font-semibold rounded-lg p-1.5 focus:outline-none"
              >
                <option value="inside_dhaka">ঢাকার ভেতরে (৳৬০)</option>
                <option value="outside_dhaka">ঢাকার বাইরে (৳১২০)</option>
                <option value="express">এক্সপ্রেস ডেলিভারি (৳১৫০)</option>
              </select>
            </div>

            {/* Coupon Box */}
            <div>
              {appliedCoupon ? (
                <div className="flex items-center justify-between bg-emerald-100 text-emerald-800 p-2.5 rounded-xl text-xs font-semibold border border-emerald-300">
                  <span className="flex items-center gap-1">
                    <Tag className="w-3.5 h-3.5" /> কুপন প্রয়োগ হয়েছে: {appliedCoupon.code} (-৳{discountAmount})
                  </span>
                  <button
                    onClick={onRemoveCoupon}
                    className="text-rose-600 hover:underline font-bold text-[11px]"
                  >
                    বাতিল
                  </button>
                </div>
              ) : (
                <form onSubmit={handleCouponApply} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="কুপন কোড (যেমন: EID500 / OFFER10)"
                    value={couponCodeInput}
                    onChange={(e) => setCouponCodeInput(e.target.value)}
                    className="flex-1 px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-xl focus:outline-none uppercase"
                  />
                  <button
                    type="submit"
                    className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-3 py-1.5 rounded-xl transition-colors"
                  >
                    প্রয়োগ
                  </button>
                </form>
              )}
              {couponError && (
                <p className="text-[11px] text-rose-600 font-medium mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {couponError}
                </p>
              )}
            </div>

            {/* Summary */}
            <div className="space-y-1.5 text-xs text-slate-600 pt-1 border-t border-slate-200">
              <div className="flex justify-between">
                <span>পণ্য মূল্য (Subtotal):</span>
                <span className="font-semibold text-slate-900">
                  ৳{subtotal.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span>ডেলিভারি চার্জ:</span>
                <span className="font-semibold text-slate-900">
                  ৳{deliveryFee.toLocaleString()}
                </span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-700 font-semibold">
                  <span>ডিসকাউন্ট:</span>
                  <span>-৳{discountAmount.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between text-sm font-black text-slate-900 pt-2 border-t border-slate-300">
                <span>সর্বমোট:</span>
                <span className="text-emerald-700">
                  ৳{grandTotal.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Checkout CTA */}
            <button
              onClick={onProceedToCheckout}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-emerald-600/20 text-xs sm:text-sm flex items-center justify-center gap-2 transition-all"
            >
              <span>অর্ডার সম্পন্ন করুন (চেকআউট)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
