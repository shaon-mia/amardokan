import React, { useState } from 'react';
import {
  X,
  UserCheck,
  UserX,
  MapPin,
  CreditCard,
  ShieldCheck,
  CheckCircle2,
  Lock,
  ArrowRight,
  Phone,
  Building,
} from 'lucide-react';
import { CartItem, Coupon, DeliveryAddress, PaymentMethod } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  cartItems: CartItem[];
  appliedCoupon: Coupon | null;
  deliveryFee: number;
  onClose: () => void;
  onPlaceOrder: (orderData: {
    address: DeliveryAddress;
    paymentMethod: PaymentMethod;
    paymentDetails?: any;
    isGuest: boolean;
  }) => void;
  savedAddresses: DeliveryAddress[];
  isLoggedIn: boolean;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  cartItems,
  appliedCoupon,
  deliveryFee,
  onClose,
  onPlaceOrder,
  savedAddresses,
  isLoggedIn,
}) => {
  if (!isOpen) return null;

  const [isGuest, setIsGuest] = useState(!isLoggedIn);

  // Address Form State
  const [selectedAddressId, setSelectedAddressId] = useState<string>(
    savedAddresses.length > 0 ? savedAddresses[0].id : 'new'
  );

  const [recipientName, setRecipientName] = useState(
    savedAddresses.length > 0 ? savedAddresses[0].recipientName : ''
  );
  const [phone, setPhone] = useState(
    savedAddresses.length > 0 ? savedAddresses[0].phone : ''
  );
  const [addressText, setAddressText] = useState(
    savedAddresses.length > 0 ? savedAddresses[0].address : ''
  );
  const [locationArea, setLocationArea] = useState<
    'inside_dhaka' | 'outside_dhaka' | 'express'
  >(savedAddresses.length > 0 ? savedAddresses[0].locationArea : 'inside_dhaka');
  const [city, setCity] = useState(
    savedAddresses.length > 0 ? savedAddresses[0].city : 'ঢাকা'
  );

  // Payment Method State
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');

  // Mobile Banking details
  const [mobileNumber, setMobileNumber] = useState('');
  const [trxId, setTrxId] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');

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

  const currentDeliveryFee =
    locationArea === 'inside_dhaka'
      ? 60
      : locationArea === 'outside_dhaka'
      ? 120
      : 150;

  const totalAmount = Math.max(0, subtotal + currentDeliveryFee - discountAmount);

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recipientName.trim() || !phone.trim() || !addressText.trim()) {
      alert('দয়া করে আপনার নাম, ফোন নম্বর ও পূর্ণাঙ্গ ডেলিভারি ঠিকানা দিন।');
      return;
    }

    const deliveryAddress: DeliveryAddress = {
      id: selectedAddressId === 'new' ? `addr-${Date.now()}` : selectedAddressId,
      label: 'অর্ডার ডেলিভারি ঠিকানা',
      recipientName,
      phone,
      address: addressText,
      locationArea,
      city,
      district: city,
    };

    onPlaceOrder({
      address: deliveryAddress,
      paymentMethod,
      paymentDetails: {
        method: paymentMethod,
        accountNumber: mobileNumber,
        transactionId: trxId || `TRX-${Math.floor(100000 + Math.random() * 900000)}`,
        cardNumberMasked: cardNumber ? `**** **** **** ${cardNumber.slice(-4)}` : undefined,
      },
      isGuest,
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative border border-slate-200 my-auto animate-in fade-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="p-4 sm:p-6 border-b border-slate-200 flex items-center justify-between bg-slate-50 sticky top-0 z-20">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <span>নিরাপদ চেকআউট ও পেমেন্ট</span>
            </h2>
            <p className="text-xs text-slate-500">
              আপনার সঠিক ঠিকানা এবং পছন্দের পেমেন্ট মাধ্যম নির্বাচন করুন।
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmitOrder} className="p-4 sm:p-6 space-y-6">
          {/* Guest or User Toggle */}
          <div className="bg-emerald-50 p-3 rounded-xl border border-emerald-200 flex items-center justify-between text-xs">
            <span className="font-semibold text-emerald-900">
              অর্ডার মোড:
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setIsGuest(true)}
                className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                  isGuest
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-white text-slate-700 hover:bg-slate-100'
                }`}
              >
                গেস্ট চেকআউট
              </button>
              <button
                type="button"
                onClick={() => setIsGuest(false)}
                className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                  !isGuest
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-white text-slate-700 hover:bg-slate-100'
                }`}
              >
                লগইন করা অ্যাকাউন্ট
              </button>
            </div>
          </div>

          {/* Section 1: Shipping Address */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-emerald-600" />
              <span>১. ডেলিভারি ঠিকানা</span>
            </h3>

            {/* Saved Addresses selector if available */}
            {savedAddresses.length > 0 && !isGuest && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3">
                {savedAddresses.map((addr) => (
                  <div
                    key={addr.id}
                    onClick={() => {
                      setSelectedAddressId(addr.id);
                      setRecipientName(addr.recipientName);
                      setPhone(addr.phone);
                      setAddressText(addr.address);
                      setLocationArea(addr.locationArea);
                    }}
                    className={`p-3 rounded-xl border text-xs cursor-pointer transition-all ${
                      selectedAddressId === addr.id
                        ? 'border-emerald-600 bg-emerald-50/80 ring-2 ring-emerald-500/20 font-semibold'
                        : 'border-slate-200 bg-slate-50 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-bold text-slate-900">
                        {addr.label}
                      </span>
                      {selectedAddressId === addr.id && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      )}
                    </div>
                    <p className="text-slate-700">{addr.recipientName}</p>
                    <p className="text-slate-500">{addr.address}</p>
                    <p className="text-emerald-700 font-bold">{addr.phone}</p>
                  </div>
                ))}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  গ্রহীতার নাম *
                </label>
                <input
                  type="text"
                  required
                  placeholder="যেমন: মোঃ রফিকুল ইসলাম"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  মোবাইল নম্বর (১১ ডিজিট) *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="017XXXXXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block font-semibold text-slate-700 mb-1">
                  পূর্ণাঙ্গ ডেলিভারি ঠিকানা *
                </label>
                <textarea
                  required
                  rows={2}
                  placeholder="বাসা/হোল্ডিং নম্বর, রোড নম্বর, এলাকা, থানা ও জেলা"
                  value={addressText}
                  onChange={(e) => setAddressText(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  ডেলিভারি এলাকা *
                </label>
                <select
                  value={locationArea}
                  onChange={(e: any) => setLocationArea(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:bg-white font-semibold"
                >
                  <option value="inside_dhaka">ঢাকার ভেতরে (চার্জ ৳৬০)</option>
                  <option value="outside_dhaka">ঢাকার বাইরে (চার্জ ৳১২০)</option>
                  <option value="express">এক্সপ্রেস ফাস্ট ডেলিভারি (চার্জ ৳১৫০)</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  জেলা / শহর
                </label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:bg-white"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Payment Method */}
          <div className="space-y-3 pt-2 border-t border-slate-200">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-emerald-600" />
              <span>২. পেমেন্ট মাধ্যম নির্বাচন করুন</span>
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {/* COD */}
              <button
                type="button"
                onClick={() => setPaymentMethod('cod')}
                className={`p-3 rounded-xl border text-center transition-all ${
                  paymentMethod === 'cod'
                    ? 'border-emerald-600 bg-emerald-50 text-emerald-900 font-bold ring-2 ring-emerald-500/20'
                    : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                }`}
              >
                <div className="text-xs font-black">ক্যাশ অন ডেলিভারি</div>
                <div className="text-[10px] text-slate-500 font-medium mt-0.5">
                  পণ্য পেয়ে মূল্য দিন
                </div>
              </button>

              {/* bKash */}
              <button
                type="button"
                onClick={() => setPaymentMethod('bkash')}
                className={`p-3 rounded-xl border text-center transition-all ${
                  paymentMethod === 'bkash'
                    ? 'border-pink-600 bg-pink-50 text-pink-900 font-bold ring-2 ring-pink-500/20'
                    : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                }`}
              >
                <div className="text-xs font-black text-pink-700">বিকাশ (bKash)</div>
                <div className="text-[10px] text-slate-500 font-medium mt-0.5">
                  ইন্সট্যান্ট পে
                </div>
              </button>

              {/* Nagad */}
              <button
                type="button"
                onClick={() => setPaymentMethod('nagad')}
                className={`p-3 rounded-xl border text-center transition-all ${
                  paymentMethod === 'nagad'
                    ? 'border-orange-600 bg-orange-50 text-orange-900 font-bold ring-2 ring-orange-500/20'
                    : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                }`}
              >
                <div className="text-xs font-black text-orange-700">নগদ (Nagad)</div>
                <div className="text-[10px] text-slate-500 font-medium mt-0.5">
                  মোবাইল ব্যাংকিং
                </div>
              </button>

              {/* Rocket */}
              <button
                type="button"
                onClick={() => setPaymentMethod('rocket')}
                className={`p-3 rounded-xl border text-center transition-all ${
                  paymentMethod === 'rocket'
                    ? 'border-purple-600 bg-purple-50 text-purple-900 font-bold ring-2 ring-purple-500/20'
                    : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                }`}
              >
                <div className="text-xs font-black text-purple-700">রকেট (Rocket)</div>
                <div className="text-[10px] text-slate-500 font-medium mt-0.5">
                  ডিবিবিএল রকেট
                </div>
              </button>

              {/* Card */}
              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`p-3 rounded-xl border text-center transition-all ${
                  paymentMethod === 'card'
                    ? 'border-blue-600 bg-blue-50 text-blue-900 font-bold ring-2 ring-blue-500/20'
                    : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                }`}
              >
                <div className="text-xs font-black text-blue-700">কার্ড / কার্ডস</div>
                <div className="text-[10px] text-slate-500 font-medium mt-0.5">
                  Visa / Mastercard
                </div>
              </button>
            </div>

            {/* Payment Method Details Simulation */}
            {paymentMethod === 'cod' && (
              <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 font-medium">
                💡 পণ্য ডেলিভারিম্যান আপনার বাসায় ডেলিভারি করার পর চেক করে টাকা পরিশোধ করতে পারবেন। কোনো অগ্রিম পেমেন্টের প্রয়োজন নেই।
              </div>
            )}

            {(paymentMethod === 'bkash' || paymentMethod === 'nagad' || paymentMethod === 'rocket') && (
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3 text-xs">
                <p className="font-bold text-slate-800">
                  {paymentMethod === 'bkash' && 'বিকাশ মার্চেন্ট নম্বর: 01700-112233'}
                  {paymentMethod === 'nagad' && 'নগদ মার্চেন্ট নম্বর: 01800-445566'}
                  {paymentMethod === 'rocket' && 'রকেট মার্চেন্ট নম্বর: 01900-778899'}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      আপনার বিকাশ/নগদ/রকেট নম্বর
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="017XXXXXXXX"
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      ট্রানজেকশন আইডি (TrxID)
                    </label>
                    <input
                      type="text"
                      placeholder="যেমন: TRX9812A"
                      value={trxId}
                      onChange={(e) => setTrxId(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl focus:outline-none uppercase"
                    />
                  </div>
                </div>
              </div>
            )}

            {paymentMethod === 'card' && (
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      কার্ডধারীর নাম
                    </label>
                    <input
                      type="text"
                      placeholder="Name on Card"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      কার্ড নম্বর (১৬ ডিজিট)
                    </label>
                    <input
                      type="text"
                      placeholder="xxxx xxxx xxxx xxxx"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Section 3: Order Summary & Complete Order */}
          <div className="p-4 bg-slate-900 text-white rounded-2xl space-y-3">
            <div className="flex justify-between text-xs text-slate-300">
              <span>পণ্য মূল্য: ৳{subtotal.toLocaleString()}</span>
              <span>ডেলিভারি চার্জ: ৳{currentDeliveryFee}</span>
              {discountAmount > 0 && (
                <span className="text-emerald-400 font-bold">
                  ডিসকাউন্ট: -৳{discountAmount}
                </span>
              )}
            </div>

            <div className="flex justify-between items-center text-base sm:text-lg font-black text-amber-400 pt-2 border-t border-slate-800">
              <span>মোট প্রদেয় মূল্য:</span>
              <span className="text-2xl text-emerald-400">
                ৳{totalAmount.toLocaleString()}
              </span>
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-emerald-500/30 text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <Lock className="w-4 h-4" />
              <span>কনফার্ম করুন ও অর্ডার প্লেস করুন (৳{totalAmount.toLocaleString()})</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
