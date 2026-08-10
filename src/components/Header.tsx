import React, { useState } from 'react';
import {
  Search,
  ShoppingCart,
  Heart,
  User,
  MapPin,
  PhoneCall,
  LayoutDashboard,
  X,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { Product, CartItem } from '../types';

interface HeaderProps {
  cartItems: CartItem[];
  wishlistIds: string[];
  products: Product[];
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenAccount: () => void;
  onOpenAdmin: () => void;
  onSelectProduct: (product: Product) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedLocation: string;
  setSelectedLocation: (loc: string) => void;
  isLoggedIn: boolean;
  userName?: string;
}

export const Header: React.FC<HeaderProps> = ({
  cartItems,
  wishlistIds,
  products,
  onOpenCart,
  onOpenWishlist,
  onOpenAccount,
  onOpenAdmin,
  onSelectProduct,
  searchQuery,
  setSearchQuery,
  selectedLocation,
  setSelectedLocation,
  isLoggedIn,
  userName,
}) => {
  const [showSearchResults, setShowSearchResults] = useState(false);

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cartItems.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

  const searchResults = searchQuery.trim()
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.tags?.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : [];

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
      {/* Top Announcement Bar */}
      <div className="bg-slate-900 text-slate-300 text-xs py-1.5 px-4 font-medium border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-1">
          <div className="flex items-center gap-2">
            <span className="bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-[10px] uppercase font-bold px-2 py-0.5 rounded-md">
              ঈদ অফার
            </span>
            <span className="text-slate-200">🎉 ৳১০০০+ টাকার কেনাকাটায় ঢাকায় হোম ডেলিভারি একদম ফ্রি!</span>
          </div>
          <div className="flex items-center gap-4 text-[11px] text-slate-400">
            <span className="flex items-center gap-1.5 text-slate-300">
              <PhoneCall className="w-3.5 h-3.5 text-indigo-400" /> হেল্পলাইন: ১৬২৪৭
            </span>
            <span className="hidden md:inline text-slate-700">|</span>
            <span className="hidden md:inline text-slate-300 font-medium">
              সারাদেশে ক্যাশ অন ডেলিভারি ব্যবস্থা
            </span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 py-3.5">
        <div className="flex items-center justify-between gap-4 md:gap-6">
          {/* Brand Logo & Slogan */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-3 group shrink-0"
          >
            <div className="w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center shadow-sm group-hover:bg-indigo-600 transition-colors">
              <span className="font-black text-xl tracking-wider">আ</span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl md:text-2xl font-black tracking-tight text-slate-900">
                  আমার<span className="text-indigo-600">দোকান</span>
                </span>
                <span className="bg-indigo-50 text-indigo-700 text-[10px] font-bold px-1.5 py-0.5 rounded-md border border-indigo-200">
                  BD
                </span>
              </div>
              <p className="text-[10px] text-slate-500 font-medium hidden sm:block">
                বাংলাদেশের বিশ্বস্ত অনলাইন শপিং
              </p>
            </div>
          </a>

          {/* Location Delivery Selector & Search Bar */}
          <div className="flex-1 max-w-2xl relative">
            <div className="flex items-center border border-slate-300 rounded-xl overflow-hidden focus-within:border-indigo-600 focus-within:ring-2 focus-within:ring-indigo-500/20 transition-all bg-slate-50/60 shadow-xs">
              {/* Location Select */}
              <div className="hidden lg:flex items-center gap-1.5 px-3 py-2 border-r border-slate-200 bg-white text-xs font-semibold text-slate-700 shrink-0 cursor-pointer">
                <MapPin className="w-3.5 h-3.5 text-indigo-600" />
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="bg-transparent border-none text-xs font-semibold focus:outline-none cursor-pointer text-slate-800 pr-1"
                >
                  <option value="inside_dhaka">ঢাকা সিটি (৳৬০)</option>
                  <option value="outside_dhaka">ঢাকার বাইরে (৳১২০)</option>
                  <option value="express">এক্সপ্রেস ডেলিভারি (৳১৫০)</option>
                </select>
              </div>

              {/* Search Input */}
              <div className="flex-1 relative flex items-center">
                <input
                  type="text"
                  placeholder="পণ্য, ক্যাটাগরি বা ব্র্যান্ড খুঁজুন... (যেমন: ইয়ারবাডস, পাঞ্জাবি, শাড়ি)"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setShowSearchResults(true);
                  }}
                  onFocus={() => setShowSearchResults(true)}
                  className="w-full px-3.5 py-2.5 text-xs md:text-sm bg-transparent text-slate-900 placeholder:text-slate-400 focus:outline-none font-medium"
                />
                {searchQuery && (
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setShowSearchResults(false);
                    }}
                    className="p-1 mr-1 text-slate-400 hover:text-slate-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Search Button */}
              <button className="bg-slate-900 hover:bg-slate-800 text-white px-4 py-2.5 font-semibold text-xs md:text-sm flex items-center gap-1.5 transition-colors shrink-0">
                <Search className="w-4 h-4" />
                <span className="hidden sm:inline">খুঁজুন</span>
              </button>
            </div>

            {/* Search Autocomplete Dropdown */}
            {showSearchResults && searchQuery.trim() !== '' && (
              <div className="absolute top-full left-0 right-0 mt-1.5 bg-white border border-slate-200 rounded-xl shadow-xl z-50 max-h-96 overflow-y-auto divide-y divide-slate-100">
                {searchResults.length > 0 ? (
                  searchResults.map((product) => (
                    <div
                      key={product.id}
                      onClick={() => {
                        onSelectProduct(product);
                        setShowSearchResults(false);
                      }}
                      className="p-3 hover:bg-slate-50 flex items-center gap-3 cursor-pointer transition-colors"
                    >
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-10 h-10 object-cover rounded-lg border border-slate-200"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-semibold text-slate-800 truncate">
                          {product.name}
                        </h4>
                        <div className="flex items-center gap-2 mt-0.5 text-[11px]">
                          <span className="font-bold text-indigo-700">
                            ৳{product.price.toLocaleString()}
                          </span>
                          {product.originalPrice > product.price && (
                            <span className="line-through text-slate-400">
                              ৳{product.originalPrice.toLocaleString()}
                            </span>
                          )}
                          <span className="text-slate-400">• {product.brand}</span>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    </div>
                  ))
                ) : (
                  <div className="p-4 text-center text-xs text-slate-500">
                    "{searchQuery}" দিয়ে কোনো পণ্য পাওয়া যায়নি।
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Header Action Controls */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Wishlist Icon */}
            <button
              onClick={onOpenWishlist}
              className="relative p-2 text-slate-700 hover:text-indigo-600 hover:bg-slate-100 rounded-xl transition-colors"
              title="উইশলিস্ট"
            >
              <Heart className="w-5 h-5 md:w-6 md:h-6" />
              {wishlistIds.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border-2 border-white">
                  {wishlistIds.length}
                </span>
              )}
            </button>

            {/* Shopping Cart Icon with Amount */}
            <button
              onClick={onOpenCart}
              className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200/80 text-slate-900 px-3.5 py-2 rounded-xl border border-slate-200 transition-all group"
            >
              <div className="relative">
                <ShoppingCart className="w-5 h-5 text-slate-800 group-hover:scale-105 transition-transform" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-indigo-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </div>
              <div className="text-left hidden sm:block">
                <p className="text-[10px] text-slate-500 font-medium leading-none">
                  আমার কার্ট
                </p>
                <p className="text-xs font-extrabold text-slate-900 leading-tight">
                  ৳{cartTotal.toLocaleString()}
                </p>
              </div>
            </button>

            {/* Account / Login */}
            <button
              onClick={onOpenAccount}
              className="flex items-center gap-1.5 p-2 text-slate-700 hover:text-indigo-600 hover:bg-slate-100 rounded-xl transition-colors text-xs font-semibold"
            >
              <User className="w-5 h-5 md:w-6 md:h-6 text-slate-700" />
              <span className="hidden lg:inline text-slate-800 font-bold">
                {isLoggedIn ? userName || 'অ্যাকাউন্ট' : 'লগইন'}
              </span>
            </button>

            {/* Admin Panel Button */}
            <button
              onClick={onOpenAdmin}
              className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-2 rounded-xl text-xs font-bold transition-all shadow-sm"
              title="অ্যাডমিন প্যানেল"
            >
              <LayoutDashboard className="w-4 h-4" />
              <span className="hidden md:inline">অ্যাডমিন</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
