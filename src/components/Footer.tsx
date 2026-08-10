import React from 'react';
import {
  PhoneCall,
  Mail,
  MapPin,
  ShieldCheck,
  Truck,
  RotateCcw,
  Headphones,
  Facebook,
  Instagram,
  Youtube,
  Globe,
} from 'lucide-react';

interface FooterProps {
  onOpenPolicy: () => void;
  onSelectCategory: (catId: any) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenPolicy,
  onSelectCategory,
}) => {
  return (
    <footer className="bg-slate-900 text-slate-300 text-xs border-t border-slate-800 pt-12 pb-6 mt-16">
      <div className="max-w-7xl mx-auto px-4 space-y-10">
        {/* Top Feature Benefits Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pb-8 border-b border-slate-800 text-center">
          <div className="p-4 bg-slate-800/50 rounded-2xl border border-slate-700/50">
            <Truck className="w-6 h-6 text-indigo-400 mx-auto mb-2" />
            <h4 className="font-bold text-white text-sm">দ্রুততম হোম ডেলিভারি</h4>
            <p className="text-[11px] text-slate-400 mt-0.5">
              ঢাকার ভেতরে ২৪ ঘণ্টায়, বাইরে ৪৮ ঘণ্টায়
            </p>
          </div>
          <div className="p-4 bg-slate-800/50 rounded-2xl border border-slate-700/50">
            <RotateCcw className="w-6 h-6 text-indigo-400 mx-auto mb-2" />
            <h4 className="font-bold text-white text-sm">৭ দিনের সহজ রিটার্ন</h4>
            <p className="text-[11px] text-slate-400 mt-0.5">
              পছন্দ না হলে বা ত্রুটি থাকলে রিটার্ন সুযোগ
            </p>
          </div>
          <div className="p-4 bg-slate-800/50 rounded-2xl border border-slate-700/50">
            <ShieldCheck className="w-6 h-6 text-indigo-400 mx-auto mb-2" />
            <h4 className="font-bold text-white text-sm">১০০% অরিজিনাল পণ্য</h4>
            <p className="text-[11px] text-slate-400 mt-0.5">
              অফিসিয়াল ব্র্যান্ড ওয়ারেন্টি সহ
            </p>
          </div>
          <div className="p-4 bg-slate-800/50 rounded-2xl border border-slate-700/50">
            <Headphones className="w-6 h-6 text-indigo-400 mx-auto mb-2" />
            <h4 className="font-bold text-white text-sm">২৪/৭ কাস্টমার সাপোর্ট</h4>
            <p className="text-[11px] text-slate-400 mt-0.5">
              যেকোনো অনুসন্ধানে ১৬২৪৭ হেল্পলাইন
            </p>
          </div>
        </div>

        {/* Main Footer Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Brand Info */}
          <div className="md:col-span-4 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-black text-lg">
                আ
              </div>
              <span className="text-xl font-black text-white">
                আমার<span className="text-indigo-400">দোকান</span>
              </span>
            </div>
            <p className="text-slate-400 leading-relaxed text-xs">
              'আমার দোকান' বাংলাদেশের অন্যতম সেরা ও নির্ভরযোগ্য অনলাইন শপিং প্ল্যাটফর্ম।
              ইলেকট্রনিক্স, ফ্যাশন, প্রিমিয়াম কটন পাঞ্জাবি, শাড়ি, স্মার্ট গ্যাজেট ও খাঁটি অর্গানিক খাবার পান এক ঠিকানায়।
            </p>
            <div className="flex items-center gap-3 pt-2 text-slate-400">
              <a href="#" className="p-2 bg-slate-800 hover:bg-indigo-600 hover:text-white rounded-xl transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-slate-800 hover:bg-indigo-600 hover:text-white rounded-xl transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-slate-800 hover:bg-indigo-600 hover:text-white rounded-xl transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Category Links */}
          <div className="md:col-span-3 space-y-2">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3">
              জনপ্রিয় ক্যাটাগরি
            </h4>
            <ul className="space-y-1.5 text-slate-400">
              <li>
                <button onClick={() => onSelectCategory('electronics')} className="hover:text-indigo-400 transition-colors">
                  স্মার্ট টিভি ও হোম অ্যাপ্লায়েন্স
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('fashion')} className="hover:text-indigo-400 transition-colors">
                  প্রিমিয়াম পাঞ্জাবি ও জামদানি শাড়ি
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('gadgets')} className="hover:text-indigo-400 transition-colors">
                  ওয়্যারলেস ইয়ারবাডস ও স্মার্টওয়াচ
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('grocery')} className="hover:text-indigo-400 transition-colors">
                  সুন্দরবনের মধু ও খাঁটি সরিষার তেল
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div className="md:col-span-2 space-y-2">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3">
              কাস্টমার কেয়ার
            </h4>
            <ul className="space-y-1.5 text-slate-400">
              <li>
                <button onClick={onOpenPolicy} className="hover:text-indigo-400 transition-colors">
                  রিটার্ন ও রিফান্ড পলিসি
                </button>
              </li>
              <li>
                <button onClick={onOpenPolicy} className="hover:text-indigo-400 transition-colors">
                  শিপিং ও ডেলিভারি তথ্য
                </button>
              </li>
              <li>
                <a href="#chat" onClick={onOpenPolicy} className="hover:text-indigo-400 transition-colors">
                  গোপনীয়তা নীতি (Privacy)
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-3 space-y-2">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3">
              যোগাযোগ করুন
            </h4>
            <div className="space-y-2 text-slate-400">
              <div className="flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-indigo-400 shrink-0" />
                <span className="font-bold text-white">১৬২৪৭ / ০১৯০০-০০০০০</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>support@amardokan.com.bd</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>ধানমন্ডি ২৭, ঢাকা-১২০৯, বাংলাদেশ</span>
              </div>
            </div>
          </div>
        </div>

        {/* Accepted Payment Methods Badges */}
        <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-400 font-medium">
            <span>পেমেন্ট মাধ্যমসমূহ:</span>
            <span className="bg-pink-900/60 text-pink-300 px-2 py-0.5 rounded font-bold border border-pink-700/50">
              বিকাশ
            </span>
            <span className="bg-orange-900/60 text-orange-300 px-2 py-0.5 rounded font-bold border border-orange-700/50">
              নগদ
            </span>
            <span className="bg-purple-900/60 text-purple-300 px-2 py-0.5 rounded font-bold border border-purple-700/50">
              রকেট
            </span>
            <span className="bg-blue-900/60 text-blue-300 px-2 py-0.5 rounded font-bold border border-blue-700/50">
              Visa / Mastercard
            </span>
            <span className="bg-emerald-900/60 text-emerald-300 px-2 py-0.5 rounded font-bold border border-emerald-700/50">
              ক্যাশ অন ডেলিভারি
            </span>
          </div>

          <p className="text-[11px] text-slate-500">
            © {new Date().getFullYear()} আমার দোকান (AmarDokan). সর্বস্বত্ব সংরক্ষিত।
          </p>
        </div>
      </div>
    </footer>
  );
};
