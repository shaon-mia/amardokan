import React from 'react';
import { Star, Heart, Eye, ShoppingBag, CheckCircle2, AlertTriangle } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
  onQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isWishlisted,
  onAddToCart,
  onToggleWishlist,
  onQuickView,
}) => {
  const discountPercent =
    product.originalPrice > product.price
      ? Math.round(
          ((product.originalPrice - product.price) / product.originalPrice) * 100
        )
      : 0;

  return (
    <div className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col relative">
      {/* Product Image & Badges */}
      <div className="relative aspect-square overflow-hidden bg-slate-100 cursor-pointer" onClick={() => onQuickView(product)}>
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Top Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 z-10">
          {discountPercent > 0 && (
            <span className="bg-rose-600 text-white text-[10px] font-black px-2 py-0.5 rounded-md shadow-xs">
              -{discountPercent}% ছাড়
            </span>
          )}
          {product.isBestseller && (
            <span className="bg-amber-500 text-white text-[10px] font-black px-2 py-0.5 rounded-md shadow-xs">
              বেস্টসেলার
            </span>
          )}
          {product.isNewArrival && (
            <span className="bg-indigo-600 text-white text-[10px] font-black px-2 py-0.5 rounded-md shadow-xs">
              নতুন
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product.id);
          }}
          className={`absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-all shadow-xs ${
            isWishlisted
              ? 'bg-rose-600 text-white'
              : 'bg-white/90 text-slate-600 hover:bg-white hover:text-rose-600 border border-slate-200/60'
          }`}
          title={isWishlisted ? 'উইশলিস্ট থেকে সরান' : 'উইশলিস্টে রাখুন'}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Hover Quick View Overlay Button */}
        <div className="absolute inset-0 bg-slate-900/15 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="pointer-events-auto bg-slate-900/90 hover:bg-slate-900 text-white text-xs font-bold px-3.5 py-2 rounded-lg shadow-md flex items-center gap-1.5 transition-transform group-hover:scale-100 scale-95"
          >
            <Eye className="w-3.5 h-3.5" /> বিস্তারিত দেখুন
          </button>
        </div>
      </div>

      {/* Product Information */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px] text-slate-500 font-medium">
            <span>{product.brand}</span>
            {product.inStock ? (
              <span className="text-indigo-700 font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-indigo-600" /> স্টকে আছে
              </span>
            ) : (
              <span className="text-rose-600 font-semibold flex items-center gap-1">
                <AlertTriangle className="w-3 h-3 text-rose-500" /> স্টক আউট
              </span>
            )}
          </div>

          <h3
            onClick={() => onQuickView(product)}
            className="text-xs md:text-sm font-bold text-slate-900 line-clamp-2 hover:text-indigo-600 cursor-pointer transition-colors leading-snug"
          >
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1.5 text-xs">
            <div className="flex items-center text-amber-400">
              <Star className="w-3.5 h-3.5 fill-current" />
            </div>
            <span className="font-bold text-slate-800 text-xs">
              {product.rating}
            </span>
            <span className="text-slate-400 text-[11px]">
              ({product.reviewCount})
            </span>
          </div>
        </div>

        {/* Price & Action Button */}
        <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          <div>
            <div className="text-sm md:text-base font-black text-slate-900">
              ৳{product.price.toLocaleString()}
            </div>
            {product.originalPrice > product.price && (
              <div className="text-[11px] font-semibold text-slate-400 line-through">
                ৳{product.originalPrice.toLocaleString()}
              </div>
            )}
          </div>

          <button
            onClick={() => onAddToCart(product)}
            disabled={!product.inStock}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
              product.inStock
                ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs hover:shadow-sm'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>{product.inStock ? 'কার্টে দিন' : 'স্টক আউট'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
