import React, { useState } from 'react';
import {
  X,
  User,
  Package,
  MapPin,
  Clock,
  Truck,
  CheckCircle2,
  Plus,
  Trash2,
  LogOut,
  LogIn,
  Key,
  Phone,
  Mail,
  Shield,
  ChevronRight,
} from 'lucide-react';
import { UserProfile, DeliveryAddress, Order } from '../types';

interface UserAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
  isLoggedIn: boolean;
  onLogin: (email: string) => void;
  onLogout: () => void;
  onAddAddress: (address: DeliveryAddress) => void;
  onRemoveAddress: (id: string) => void;
}

export const UserAccountModal: React.FC<UserAccountModalProps> = ({
  isOpen,
  onClose,
  user,
  isLoggedIn,
  onLogin,
  onLogout,
  onAddAddress,
  onRemoveAddress,
}) => {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'addresses'>(
    isLoggedIn ? 'orders' : 'profile'
  );

  // Login/Register Form State
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Add Address Form State
  const [showAddAddress, setShowAddAddress] = useState(false);
  const [newLabel, setNewLabel] = useState('হোম');
  const [newName, setNewName] = useState(user.name);
  const [newPhone, setNewPhone] = useState(user.phone);
  const [newAddress, setNewAddress] = useState('');
  const [newLocation, setNewLocation] = useState<
    'inside_dhaka' | 'outside_dhaka' | 'express'
  >('inside_dhaka');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(loginEmail || 'user@amardokan.com');
  };

  const handleCreateAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddress.trim()) return;
    onAddAddress({
      id: `addr-${Date.now()}`,
      label: newLabel,
      recipientName: newName,
      phone: newPhone,
      address: newAddress,
      locationArea: newLocation,
      city: 'ঢাকা',
      district: 'ঢাকা',
    });
    setNewAddress('');
    setShowAddAddress(false);
  };

  const getStatusBadge = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return (
          <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
            অপেক্ষমাণ (Pending)
          </span>
        );
      case 'processing':
        return (
          <span className="bg-blue-100 text-blue-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
            প্রসেসিং (Processing)
          </span>
        );
      case 'shipped':
        return (
          <span className="bg-purple-100 text-purple-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
            ট্রানজিটে (Shipped)
          </span>
        );
      case 'delivered':
        return (
          <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
            ডেলিভার্ড (Delivered)
          </span>
        );
      default:
        return (
          <span className="bg-slate-100 text-slate-700 text-[10px] font-bold px-2 py-0.5 rounded-full">
            বাতিল
          </span>
        );
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative border border-slate-200 my-auto animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-600 text-white rounded-xl font-black text-lg flex items-center justify-center">
              {user.name ? user.name.charAt(0) : 'U'}
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-bold text-slate-900">
                {isLoggedIn ? user.name : 'গ্রাহক অ্যাকাউন্ট অ্যাকাউন্ট'}
              </h2>
              <p className="text-xs text-slate-500">
                {isLoggedIn ? user.email : 'লগইন করুন বা নতুন অ্যাকাউন্ট খুলুন'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Login Screen if Not Logged In */}
        {!isLoggedIn ? (
          <div className="p-6 space-y-5">
            <div className="text-center space-y-1">
              <h3 className="text-lg font-black text-slate-900">
                'আমার দোকান'-এ স্বাগতম
              </h3>
              <p className="text-xs text-slate-500">
                আপনার ইমেইল ও পাসওয়ার্ড দিয়ে খুব সহজেই সাইন-ইন করুন।
              </p>
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-3 max-w-sm mx-auto text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  ইমেইল বা ফোন নম্বর
                </label>
                <input
                  type="text"
                  required
                  placeholder="rafiq@gmail.com / 017XXXXXXXX"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:bg-white"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  পাসওয়ার্ড
                </label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:bg-white"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl shadow-md text-xs transition-colors flex items-center justify-center gap-2"
              >
                <LogIn className="w-4 h-4" />
                <span>লগইন করুন</span>
              </button>
            </form>
          </div>
        ) : (
          <div>
            {/* Tabs Bar */}
            <div className="flex border-b border-slate-200 bg-slate-100 text-xs font-bold text-slate-600">
              <button
                onClick={() => setActiveTab('orders')}
                className={`flex-1 py-3 px-2 text-center border-b-2 flex items-center justify-center gap-1.5 transition-colors ${
                  activeTab === 'orders'
                    ? 'border-emerald-600 text-emerald-700 bg-white'
                    : 'border-transparent hover:text-slate-900'
                }`}
              >
                <Package className="w-4 h-4" />
                <span>অর্ডার হিস্ট্রি ({user.orders.length})</span>
              </button>
              <button
                onClick={() => setActiveTab('addresses')}
                className={`flex-1 py-3 px-2 text-center border-b-2 flex items-center justify-center gap-1.5 transition-colors ${
                  activeTab === 'addresses'
                    ? 'border-emerald-600 text-emerald-700 bg-white'
                    : 'border-transparent hover:text-slate-900'
                }`}
              >
                <MapPin className="w-4 h-4" />
                <span>ঠিকানা বুক ({user.addresses.length})</span>
              </button>
              <button
                onClick={() => setActiveTab('profile')}
                className={`flex-1 py-3 px-2 text-center border-b-2 flex items-center justify-center gap-1.5 transition-colors ${
                  activeTab === 'profile'
                    ? 'border-emerald-600 text-emerald-700 bg-white'
                    : 'border-transparent hover:text-slate-900'
                }`}
              >
                <User className="w-4 h-4" />
                <span>প্রোফাইল তথ্য</span>
              </button>
            </div>

            <div className="p-5">
              {/* Tab 1: Orders History & Live Tracking */}
              {activeTab === 'orders' && (
                <div className="space-y-4">
                  {user.orders.length > 0 ? (
                    user.orders.map((order) => (
                      <div
                        key={order.id}
                        className="bg-slate-50 rounded-2xl p-4 border border-slate-200 space-y-3"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <div>
                            <span className="font-bold text-slate-900 text-sm">
                              #{order.id}
                            </span>
                            <span className="text-slate-400 ml-2">
                              ({order.date})
                            </span>
                          </div>
                          {getStatusBadge(order.status)}
                        </div>

                        {/* Order Status Timeline */}
                        <div className="p-3 bg-white rounded-xl border border-slate-200">
                          <div className="text-[11px] font-bold text-slate-700 mb-2 flex justify-between">
                            <span>লাইভ ট্র্যাকিং: {order.trackingCode}</span>
                            <span className="text-emerald-700">
                              সম্ভাব্য ডেলিভারি: {order.estimatedDelivery}
                            </span>
                          </div>
                          <div className="grid grid-cols-4 gap-1 text-[10px] text-center font-semibold">
                            <div className="p-1 rounded bg-emerald-100 text-emerald-800">
                              ১. গৃহীত
                            </div>
                            <div
                              className={`p-1 rounded ${
                                order.status === 'processing' ||
                                order.status === 'shipped' ||
                                order.status === 'delivered'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-slate-100 text-slate-400'
                              }`}
                            >
                              ২. প্রসেসিং
                            </div>
                            <div
                              className={`p-1 rounded ${
                                order.status === 'shipped' ||
                                order.status === 'delivered'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-slate-100 text-slate-400'
                              }`}
                            >
                              ৩. ট্রানজিটে
                            </div>
                            <div
                              className={`p-1 rounded ${
                                order.status === 'delivered'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-slate-100 text-slate-400'
                              }`}
                            >
                              ৪. ডেলিভার্ড
                            </div>
                          </div>
                        </div>

                        {/* Item List */}
                        <div className="space-y-1 text-xs">
                          {order.items.map((item, i) => (
                            <div key={i} className="flex justify-between text-slate-700">
                              <span className="truncate pr-2">
                                • {item.product.name} (x{item.quantity})
                              </span>
                              <span className="font-bold">
                                ৳{(item.product.price * item.quantity).toLocaleString()}
                              </span>
                            </div>
                          ))}
                        </div>

                        <div className="pt-2 border-t border-slate-200 flex justify-between items-center text-xs">
                          <span className="text-slate-500">
                            পেমেন্ট: <span className="uppercase font-bold text-slate-800">{order.paymentMethod}</span>
                          </span>
                          <span className="font-black text-slate-900 text-sm">
                            মোট: ৳{order.total.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="p-8 text-center text-xs text-slate-400">
                      আপনার পূর্বে কোনো অর্ডার করার হিস্ট্রি নেই।
                    </div>
                  )}
                </div>
              )}

              {/* Tab 2: Saved Address Book */}
              {activeTab === 'addresses' && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <h3 className="text-xs font-bold text-slate-800">
                      সংরক্ষিত ডেলিভারি ঠিকানাসমূহ
                    </h3>
                    <button
                      onClick={() => setShowAddAddress(!showAddAddress)}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-3 py-1.5 rounded-xl flex items-center gap-1 transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" /> নতুন ঠিকানা যোগ করুন
                    </button>
                  </div>

                  {showAddAddress && (
                    <form
                      onSubmit={handleCreateAddress}
                      className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3 text-xs"
                    >
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="font-semibold text-slate-700">
                            লেবেল (যেমন: হোম / অফিস)
                          </label>
                          <input
                            type="text"
                            required
                            value={newLabel}
                            onChange={(e) => setNewLabel(e.target.value)}
                            className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg mt-1"
                          />
                        </div>
                        <div>
                          <label className="font-semibold text-slate-700">
                            গ্রহীতার নাম
                          </label>
                          <input
                            type="text"
                            required
                            value={newName}
                            onChange={(e) => setNewName(e.target.value)}
                            className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg mt-1"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="font-semibold text-slate-700">
                            ফোন নম্বর
                          </label>
                          <input
                            type="tel"
                            required
                            value={newPhone}
                            onChange={(e) => setNewPhone(e.target.value)}
                            className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg mt-1"
                          />
                        </div>
                        <div>
                          <label className="font-semibold text-slate-700">
                            এলাকা
                          </label>
                          <select
                            value={newLocation}
                            onChange={(e: any) => setNewLocation(e.target.value)}
                            className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg mt-1 font-semibold"
                          >
                            <option value="inside_dhaka">ঢাকার ভেতরে</option>
                            <option value="outside_dhaka">ঢাকার বাইরে</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="font-semibold text-slate-700">
                          সম্পূর্ণ ঠিকানা
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="বাসা/হোল্ডিং, রোড, এলাকা, থানা"
                          value={newAddress}
                          onChange={(e) => setNewAddress(e.target.value)}
                          className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg mt-1"
                        />
                      </div>

                      <button
                        type="submit"
                        className="bg-emerald-600 text-white font-bold px-4 py-2 rounded-xl"
                      >
                        ঠিকানা সেভ করুন
                      </button>
                    </form>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {user.addresses.map((addr) => (
                      <div
                        key={addr.id}
                        className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 text-xs space-y-1 relative"
                      >
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-slate-900 bg-white px-2 py-0.5 rounded border border-slate-200">
                            {addr.label}
                          </span>
                          <button
                            onClick={() => onRemoveAddress(addr.id)}
                            className="text-slate-400 hover:text-rose-600"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <p className="font-semibold text-slate-800 pt-1">
                          {addr.recipientName} ({addr.phone})
                        </p>
                        <p className="text-slate-600">{addr.address}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 3: Profile Info */}
              {activeTab === 'profile' && (
                <div className="space-y-4 text-xs">
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">নাম:</span>
                      <span className="font-bold text-slate-900">{user.name}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">ইমেইল:</span>
                      <span className="font-bold text-slate-900">{user.email}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">মোবাইল:</span>
                      <span className="font-bold text-slate-900">{user.phone}</span>
                    </div>
                  </div>

                  <button
                    onClick={onLogout}
                    className="w-full bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold py-2.5 rounded-xl border border-rose-200 flex items-center justify-center gap-2 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>লগআউট করুন</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
