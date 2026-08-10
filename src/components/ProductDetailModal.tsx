import React, { useState } from 'react';
import {
  X,
  Star,
  CheckCircle2,
  Truck,
  ShieldCheck,
  RotateCcw,
  ShoppingBag,
  Zap,
  Plus,
  Minus,
  MessageSquare,
  ThumbsUp,
  Share2,
} from 'lucide-react';
import { Product, Review } from '../types';

interface ProductDetailModalProps {
  product: Product | null;
  reviews: Review[];
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number, color?: string, size?: string) => void;
  onBuyNow: (product: Product, quantity: number, color?: string, size?: string) => void;
  onAddReview: (productId: string, name: string, rating: number, comment: string) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  reviews,
  onClose,
  onAddToCart,
  onBuyNow,
  onAddReview,
}) => {
  if (!product) return null;

  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(
    product.colorVariants ? product.colorVariants[0] : undefined
  );
  const [selectedSize, setSelectedSize] = useState(
    product.sizeVariants ? product.sizeVariants[0] : undefined
  );

  // New review form states
  const [reviewerName, setReviewerName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState(false);

  const productReviews = reviews.filter((r) => r.productId === product.id);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewerName.trim() || !reviewComment.trim()) return;
    onAddReview(product.id, reviewerName.trim(), reviewRating, reviewComment.trim());
    setReviewerName('');
    setReviewComment('');
    setReviewSuccess(true);
    setTimeout(() => setReviewSuccess(false), 4000);
  };

  const discountPercent =
    product.originalPrice > product.price
      ? Math.round(
          ((product.originalPrice - product.price) / product.originalPrice) * 100
        )
      : 0;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative border border-slate-200 my-auto animate-in fade-in zoom-in-95 duration-200">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-5 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Left Image Gallery */}
            <div className="md:col-span-6 space-y-4">
              <div className="aspect-square bg-slate-100 rounded-2xl overflow-hidden border border-slate-200 relative">
                <img
                  src={product.images[selectedImageIdx]}
                  alt={product.name}
                  className="w-full h-full object-cover object-center"
                />
                {discountPercent > 0 && (
                  <span className="absolute top-3 left-3 bg-rose-600 text-white text-xs font-black px-2.5 py-1 rounded-full shadow-md">
                    -{discountPercent}% ছাড়
                  </span>
                )}
              </div>

              {/* Thumbnails */}
              {product.images.length > 1 && (
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImageIdx(idx)}
                      className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                        selectedImageIdx === idx
                          ? 'border-emerald-600 ring-2 ring-emerald-500/20'
                          : 'border-slate-200 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={img}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-2 pt-2 text-[11px] text-slate-600">
                <div className="p-2 bg-slate-50 rounded-xl text-center border border-slate-100">
                  <Truck className="w-4 h-4 mx-auto text-emerald-600 mb-1" />
                  <span className="font-semibold">দ্রুত ডেলিভারি</span>
                </div>
                <div className="p-2 bg-slate-50 rounded-xl text-center border border-slate-100">
                  <RotateCcw className="w-4 h-4 mx-auto text-emerald-600 mb-1" />
                  <span className="font-semibold">৭ দিনে রিটার্ন</span>
                </div>
                <div className="p-2 bg-slate-50 rounded-xl text-center border border-slate-100">
                  <ShieldCheck className="w-4 h-4 mx-auto text-emerald-600 mb-1" />
                  <span className="font-semibold">১০০% অরিজিনাল</span>
                </div>
              </div>
            </div>

            {/* Right Product Details */}
            <div className="md:col-span-6 space-y-5">
              <div>
                <span className="text-xs font-bold uppercase text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                  {product.brand}
                </span>
                <h2 className="text-lg md:text-xl font-bold text-slate-900 mt-2 leading-snug">
                  {product.name}
                </h2>

                <div className="flex items-center gap-3 mt-2 text-xs">
                  <div className="flex items-center text-amber-400">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="font-bold text-slate-800 ml-1">
                      {product.rating}
                    </span>
                  </div>
                  <span className="text-slate-400">•</span>
                  <span className="text-slate-600 font-medium">
                    {productReviews.length} টি রিভিউ
                  </span>
                  <span className="text-slate-400">•</span>
                  {product.inStock ? (
                    <span className="text-emerald-700 font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> স্টকে আছে ({product.stockCount} টি)
                    </span>
                  ) : (
                    <span className="text-rose-600 font-bold">স্টক আউট</span>
                  )}
                </div>
              </div>

              {/* Price Box */}
              <div className="p-4 bg-emerald-50/60 rounded-2xl border border-emerald-100 flex items-baseline gap-3">
                <span className="text-2xl font-black text-emerald-900">
                  ৳{product.price.toLocaleString()}
                </span>
                {product.originalPrice > product.price && (
                  <span className="text-sm font-semibold text-slate-400 line-through">
                    ৳{product.originalPrice.toLocaleString()}
                  </span>
                )}
                {discountPercent > 0 && (
                  <span className="text-xs font-bold text-rose-600 bg-rose-100 px-2 py-0.5 rounded-full">
                    ৳{(product.originalPrice - product.price).toLocaleString()} বাঁচবে!
                  </span>
                )}
              </div>

              {/* Color Variants */}
              {product.colorVariants && product.colorVariants.length > 0 && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    রং নির্বাচন করুন: <span className="text-emerald-700">{selectedColor}</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.colorVariants.map((color) => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                          selectedColor === color
                            ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Size Variants */}
              {product.sizeVariants && product.sizeVariants.length > 0 && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    সাইজ নির্বাচন করুন: <span className="text-emerald-700">{selectedSize}</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.sizeVariants.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                          selectedSize === size
                            ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity Selector */}
              <div className="flex items-center gap-4 pt-1">
                <span className="text-xs font-bold text-slate-700">পরিমাণ:</span>
                <div className="flex items-center border border-slate-300 rounded-xl overflow-hidden bg-white">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="p-2 hover:bg-slate-100 text-slate-600 transition-colors"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-4 text-xs font-bold text-slate-800">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="p-2 hover:bg-slate-100 text-slate-600 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  onClick={() =>
                    onAddToCart(product, quantity, selectedColor, selectedSize)
                  }
                  disabled={!product.inStock}
                  className="w-full bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 font-bold py-3 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 transition-all"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>কার্টে যোগ করুন</span>
                </button>

                <button
                  onClick={() =>
                    onBuyNow(product, quantity, selectedColor, selectedSize)
                  }
                  disabled={!product.inStock}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/30 transition-all"
                >
                  <Zap className="w-4 h-4 fill-current" />
                  <span>এখনই কিনুন</span>
                </button>
              </div>

              {/* Description */}
              <div className="pt-4 border-t border-slate-200">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
                  পণ্যের বিবরণ
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Specifications Table */}
              {product.specifications && (
                <div className="pt-2">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
                    স্পেসিফিকেশন
                  </h4>
                  <div className="bg-slate-50 rounded-xl p-3 border border-slate-200 space-y-1.5 text-xs">
                    {Object.entries(product.specifications).map(
                      ([key, value]) => (
                        <div
                          key={key}
                          className="flex justify-between py-1 border-b border-slate-200/60 last:border-none"
                        >
                          <span className="font-semibold text-slate-600">
                            {key}:
                          </span>
                          <span className="text-slate-800 font-bold">{value}</span>
                        </div>
                      )
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Customer Reviews & Submit Review Form Section */}
          <div className="mt-10 pt-8 border-t border-slate-200">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 mb-6">
              <MessageSquare className="w-5 h-5 text-emerald-600" />
              <span>গ্রাহক রিভিউ ও রেটিং ({productReviews.length})</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              {/* Review Form */}
              <div className="md:col-span-5 bg-slate-50 p-5 rounded-2xl border border-slate-200">
                <h4 className="text-xs font-bold uppercase text-slate-800 mb-3">
                  আপনার রিভিউ দিন
                </h4>
                {reviewSuccess && (
                  <div className="p-3 bg-emerald-100 text-emerald-800 text-xs font-semibold rounded-xl mb-3">
                    ধন্যবাদ! আপনার রিভিউটি সফলভাবে প্রকাশিত হয়েছে।
                  </div>
                )}
                <form onSubmit={handleReviewSubmit} className="space-y-3 text-xs">
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">
                      আপনার নাম *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="যেমন: সাকিব হাসান"
                      value={reviewerName}
                      onChange={(e) => setReviewerName(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">
                      রেটিং নির্বাচন করুন
                    </label>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setReviewRating(star)}
                          className={`p-1 transition-colors ${
                            star <= reviewRating
                              ? 'text-amber-400'
                              : 'text-slate-300'
                          }`}
                        >
                          <Star className="w-5 h-5 fill-current" />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">
                      মন্তব্য বা অভিজ্ঞতা *
                    </label>
                    <textarea
                      required
                      rows={3}
                      placeholder="পণ্যটির গুণগত মান এবং অভিজ্ঞতা কেমন ছিল জানাতেন পারেন..."
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 rounded-xl transition-colors"
                  >
                    রিভিউ জমা দিন
                  </button>
                </form>
              </div>

              {/* Reviews List */}
              <div className="md:col-span-7 space-y-3">
                {productReviews.length > 0 ? (
                  productReviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="p-4 bg-white rounded-2xl border border-slate-200 space-y-2 shadow-sm"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 bg-emerald-100 text-emerald-800 rounded-full font-bold text-xs flex items-center justify-center">
                            {rev.userName.charAt(0)}
                          </div>
                          <div>
                            <span className="text-xs font-bold text-slate-800">
                              {rev.userName}
                            </span>
                            {rev.verified && (
                              <span className="ml-2 text-[10px] bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded font-semibold border border-emerald-200">
                                ভেরিফায়েড ক্রেতা
                              </span>
                            )}
                          </div>
                        </div>
                        <span className="text-[11px] text-slate-400">
                          {rev.date}
                        </span>
                      </div>

                      <div className="flex items-center text-amber-400">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3.5 h-3.5 ${
                              i < rev.rating ? 'fill-current' : 'text-slate-200'
                            }`}
                          />
                        ))}
                      </div>

                      <p className="text-xs text-slate-700 leading-relaxed">
                        {rev.comment}
                      </p>
                    </div>
                  ))
                ) : (
                  <div className="p-6 text-center text-xs text-slate-500 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                    এখনো কোনো গ্রাহক রিভিউ দেননি। আপনিই প্রথম রিভিউ দিন!
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
