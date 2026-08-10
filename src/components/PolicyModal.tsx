import React from 'react';
import { X, ShieldCheck, RotateCcw, Truck, PhoneCall, Mail, MapPin, CheckCircle } from 'lucide-react';

interface PolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PolicyModal: React.FC<PolicyModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl relative border border-slate-200 my-auto animate-in fade-in zoom-in-95 duration-200 space-y-5">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 text-emerald-700 font-bold text-base">
          <RotateCcw className="w-5 h-5" />
          <span>রিটার্ন, রিফান্ড ও ডেলিভারি পলিসি</span>
        </div>

        <div className="space-y-4 text-xs text-slate-700 leading-relaxed">
          <div className="bg-emerald-50 p-3.5 rounded-xl border border-emerald-200 space-y-1">
            <h4 className="font-bold text-emerald-900 flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-emerald-600" /> ৭ দিনের রিটার্ন গ্যারান্টি
            </h4>
            <p className="text-slate-600">
              পণ্য গ্রহনের ৭ দিনের মধ্যে কোনো ত্রুটি, ভুল পণ্য বা ক্ষতিগ্রস্ত অবস্থা পাওয়া গেলে আপনি সম্পূর্ণ বিনামূল্যে রিটার্ন করতে পারবেন।
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-slate-900 uppercase">রিফান্ড প্রক্রিয়া:</h4>
            <ul className="list-disc list-inside space-y-1 text-slate-600">
              <li>রিটার্ন পণ্য আমাদের ওয়্যারহাউসে পৌঁছানোর ২৪ থেকে ৪৮ ঘণ্টার মধ্যে রিফান্ড প্রসেস করা হয়।</li>
              <li>বিকাশ, নগদ বা ব্যাংক অ্যাকাউন্টে সরাসরি টাকা ফেরত পাবেন।</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-slate-900 uppercase">শিপিং ও ডেলিভারি তথ্য:</h4>
            <p className="text-slate-600">
              • ঢাকা সিটিতে ২৪ থেকে ৪৮ ঘণ্টার মধ্যে হোম ডেলিভারি।<br />
              • ঢাকার বাইরে ২ থেকে ৪ কার্যদিবসের মধ্যে কুরিয়ারের মাধ্যমে ক্যাশ অন ডেলিভারি।
            </p>
          </div>

          <div className="pt-3 border-t border-slate-200 bg-slate-50 p-3.5 rounded-xl space-y-1.5">
            <h4 className="font-bold text-slate-900">যোগাযোগের ঠিকানা:</h4>
            <div className="flex items-center gap-2 text-slate-600">
              <PhoneCall className="w-3.5 h-3.5 text-emerald-600" /> হেল্পলাইন: ১৬২৪৭ / ০১৯০০-০০০০০
            </div>
            <div className="flex items-center gap-2 text-slate-600">
              <Mail className="w-3.5 h-3.5 text-emerald-600" /> ইমেইল: support@amardokan.com.bd
            </div>
            <div className="flex items-center gap-2 text-slate-600">
              <MapPin className="w-3.5 h-3.5 text-emerald-600" /> অফিস: ধানমন্ডি ২৭, ঢাকা-১২০৯
            </div>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 rounded-xl text-xs transition-colors"
        >
          বন্ধ করুন
        </button>
      </div>
    </div>
  );
};
