import React, { useState, useMemo } from 'react';
import {
  Header,
} from './components/Header';
import { Navbar } from './components/Navbar';
import { HeroSlider } from './components/HeroSlider';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderSuccessModal } from './components/OrderSuccessModal';
import { UserAccountModal } from './components/UserAccountModal';
import { LiveChatWidget } from './components/LiveChatWidget';
import { AdminPanel } from './components/AdminPanel';
import { PolicyModal } from './components/PolicyModal';
import { Footer } from './components/Footer';

import {
  CATEGORIES,
  INITIAL_PRODUCTS,
  INITIAL_COUPONS,
  INITIAL_REVIEWS,
  INITIAL_USER,
} from './data/mockData';
import {
  Product,
  CartItem,
  Coupon,
  Review,
  UserProfile,
  Order,
  CategoryId,
  OrderStatus,
  DeliveryAddress,
} from './types';
import {
  Filter,
  SlidersHorizontal,
  Flame,
  Star,
  Sparkles,
  ShoppingBag,
  RotateCcw,
  CheckCircle2,
  X,
  ChevronRight,
} from 'lucide-react';

export default function App() {
  // State Management
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [coupons] = useState<Coupon[]>(INITIAL_COUPONS);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>(['prod-1', 'prod-4']);
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);

  // User & Address State
  const [user, setUser] = useState<UserProfile>(INITIAL_USER);
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  // Filter & Search States
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [priceMax, setPriceMax] = useState<number>(40000);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState<
    'featured' | 'price_low' | 'price_high' | 'rating' | 'newest'
  >('featured');
  const [tabFilter, setTabFilter] = useState<
    'all' | 'featured' | 'bestseller' | 'new'
  >('all');

  // Delivery Location State
  const [selectedLocation, setSelectedLocation] =
    useState<string>('inside_dhaka');

  // Modals & Drawers States
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isPolicyOpen, setIsPolicyOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(
    null
  );
  const [latestOrder, setLatestOrder] = useState<Order | null>(null);

  // Delivery Fee Calculation
  const deliveryFee =
    selectedLocation === 'inside_dhaka'
      ? 60
      : selectedLocation === 'outside_dhaka'
      ? 120
      : 150;

  // Handlers for Cart
  const handleAddToCart = (
    product: Product,
    quantity: number = 1,
    color?: string,
    size?: string
  ) => {
    setCartItems((prev) => {
      const existingIdx = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedColor === color &&
          item.selectedSize === size
      );
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += quantity;
        return updated;
      }
      return [
        ...prev,
        {
          product,
          quantity,
          selectedColor: color || (product.colorVariants ? product.colorVariants[0] : undefined),
          selectedSize: size || (product.sizeVariants ? product.sizeVariants[0] : undefined),
        },
      ];
    });
    setIsCartOpen(true);
  };

  const handleUpdateCartQuantity = (
    productId: string,
    quantity: number,
    color?: string,
    size?: string
  ) => {
    if (quantity <= 0) {
      handleRemoveCartItem(productId, color, size);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId &&
        item.selectedColor === color &&
        item.selectedSize === size
          ? { ...item, quantity }
          : item
      )
    );
  };

  const handleRemoveCartItem = (
    productId: string,
    color?: string,
    size?: string
  ) => {
    setCartItems((prev) =>
      prev.filter(
        (item) =>
          !(
            item.product.id === productId &&
            item.selectedColor === color &&
            item.selectedSize === size
          )
      )
    );
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  // Coupon Handlers
  const handleApplyCoupon = (code: string) => {
    const found = coupons.find(
      (c) => c.code.toLowerCase() === code.toLowerCase()
    );
    if (found) setAppliedCoupon(found);
  };

  // Place Order Handler
  const handlePlaceOrder = ({
    address,
    paymentMethod,
    paymentDetails,
  }: {
    address: DeliveryAddress;
    paymentMethod: any;
    paymentDetails?: any;
  }) => {
    const subtotal = cartItems.reduce(
      (acc, item) => acc + item.product.price * item.quantity,
      0
    );

    let discount = 0;
    if (appliedCoupon && subtotal >= appliedCoupon.minOrderAmount) {
      discount =
        appliedCoupon.discountType === 'percentage'
          ? Math.round((subtotal * appliedCoupon.discountValue) / 100)
          : appliedCoupon.discountValue;
    }

    const grandTotal = Math.max(0, subtotal + deliveryFee - discount);

    const newOrder: Order = {
      id: `AMD-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toLocaleDateString('bn-BD', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
      items: [...cartItems],
      subtotal,
      deliveryFee,
      discount,
      total: grandTotal,
      deliveryAddress: address,
      paymentMethod,
      paymentDetails,
      status: 'pending',
      trackingCode: `TRK-BD-${Math.floor(100000 + Math.random() * 900000)}`,
      estimatedDelivery: '২-৩ দিনের মধ্যে',
      couponCode: appliedCoupon?.code,
    };

    setLatestOrder(newOrder);
    setUser((prev) => ({
      ...prev,
      orders: [newOrder, ...prev.orders],
    }));

    // Clear Cart
    setCartItems([]);
    setAppliedCoupon(null);
    setIsCheckoutOpen(false);
    setIsSuccessOpen(true);
  };

  // Admin Handlers
  const handleAddProduct = (newPData: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      ...newPData,
      id: `prod-${Date.now()}`,
    };
    setProducts((prev) => [newProduct, ...prev]);
  };

  const handleEditProduct = (updatedP: Product) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === updatedP.id ? updatedP : p))
    );
  };

  const handleDeleteProduct = (productId: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
  };

  const handleUpdateOrderStatus = (orderId: string, status: OrderStatus) => {
    setUser((prev) => ({
      ...prev,
      orders: prev.orders.map((o) =>
        o.id === orderId ? { ...o, status } : o
      ),
    }));
  };

  const handleUpdateStock = (productId: string, newStock: number) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === productId
          ? { ...p, stockCount: newStock, inStock: newStock > 0 }
          : p
      )
    );
  };

  const handleAddReview = (
    productId: string,
    name: string,
    rating: number,
    comment: string
  ) => {
    const newRev: Review = {
      id: `rev-${Date.now()}`,
      productId,
      userName: name,
      rating,
      comment,
      date: new Date().toLocaleDateString('bn-BD', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
      verified: true,
    };
    setReviews((prev) => [newRev, ...prev]);
  };

  // Filter & Search Logic
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Category filter
      if (selectedCategory !== 'all' && p.categoryId !== selectedCategory) {
        return false;
      }
      // Subcategory filter
      if (selectedSubcategory && p.subcategoryId !== selectedSubcategory) {
        return false;
      }
      // Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matches =
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags?.some((t) => t.toLowerCase().includes(q));
        if (!matches) return false;
      }
      // Brand filter
      if (selectedBrand !== 'all' && p.brand !== selectedBrand) {
        return false;
      }
      // Price filter
      if (p.price > priceMax) {
        return false;
      }
      // In Stock Only
      if (inStockOnly && !p.inStock) {
        return false;
      }
      // Tab filter
      if (tabFilter === 'featured' && !p.isFeatured) return false;
      if (tabFilter === 'bestseller' && !p.isBestseller) return false;
      if (tabFilter === 'new' && !p.isNewArrival) return false;

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price_low') return a.price - b.price;
      if (sortBy === 'price_high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });
  }, [
    products,
    selectedCategory,
    selectedSubcategory,
    searchQuery,
    selectedBrand,
    priceMax,
    inStockOnly,
    sortBy,
    tabFilter,
  ]);

  const uniqueBrands = Array.from(new Set(products.map((p) => p.brand)));

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans antialiased selection:bg-emerald-500 selection:text-white">
      {/* Header */}
      <Header
        cartItems={cartItems}
        wishlistIds={wishlistIds}
        products={products}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => {
          setSelectedCategory('all');
          setTabFilter('all');
          window.scrollTo({ top: 600, behavior: 'smooth' });
        }}
        onOpenAccount={() => setIsAccountOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
        onSelectProduct={(p) => setQuickViewProduct(p)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedLocation={selectedLocation}
        setSelectedLocation={setSelectedLocation}
        isLoggedIn={isLoggedIn}
        userName={user.name}
      />

      {/* Navbar */}
      <Navbar
        categories={CATEGORIES}
        selectedCategory={selectedCategory}
        selectedSubcategory={selectedSubcategory}
        onSelectCategory={(catId, subId) => {
          setSelectedCategory(catId);
          setSelectedSubcategory(subId || '');
          const catalogEl = document.getElementById('product-catalog');
          if (catalogEl) {
            catalogEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }}
        onOpenPolicy={() => setIsPolicyOpen(true)}
        onOpenLiveChat={() => {}}
      />

      {/* Main Page Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-4 space-y-8">
        {/* Banner Hero Slider */}
        <HeroSlider
          onExploreOffers={() => {
            setSelectedCategory('all');
            setSelectedSubcategory('');
            setTabFilter('featured');
            const catalogEl = document.getElementById('product-catalog');
            if (catalogEl) {
              catalogEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          }}
        />

        {/* Categories Bar Pills */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm md:text-base font-black text-slate-900 tracking-tight flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-600" />
              <span>পছন্দের ক্যাটাগরি বেছে নিন</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat.id);
                  setSelectedSubcategory('');
                  const catalogEl = document.getElementById('product-catalog');
                  if (catalogEl) {
                    catalogEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
                className={`p-3.5 rounded-2xl border text-center transition-all flex flex-col items-center justify-center gap-1.5 ${
                  selectedCategory === cat.id
                    ? 'border-indigo-600 bg-indigo-600 text-white shadow-md shadow-indigo-600/20 font-bold scale-102'
                    : 'border-slate-200/90 bg-white hover:border-indigo-300 text-slate-800 shadow-xs'
                }`}
              >
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm ${
                  selectedCategory === cat.id
                    ? 'bg-white/20 text-white'
                    : 'bg-indigo-50 text-indigo-700'
                }`}>
                  {cat.name.charAt(0)}
                </div>
                <span className="text-xs font-bold leading-tight">
                  {cat.name}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Main Product Showcase Section */}
        <section id="product-catalog" className="pt-2 space-y-6 scroll-mt-24">
          {/* Active Category / Filter Indicator Banner */}
          {(selectedCategory !== 'all' || selectedSubcategory || searchQuery) && (
            <div className="bg-indigo-50/80 border border-indigo-200/90 rounded-2xl p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs shadow-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-bold text-indigo-950 flex items-center gap-1">
                  <Filter className="w-3.5 h-3.5 text-indigo-600" />
                  <span>বর্তমান ফিল্টার:</span>
                </span>
                
                {selectedCategory !== 'all' && (
                  <span className="bg-indigo-600 text-white font-bold px-3 py-1 rounded-lg flex items-center gap-1 shadow-xs">
                    {CATEGORIES.find((c) => c.id === selectedCategory)?.name || selectedCategory}
                  </span>
                )}

                {selectedSubcategory && (
                  <>
                    <ChevronRight className="w-4 h-4 text-indigo-400" />
                    <span className="bg-white text-indigo-900 border border-indigo-300 font-bold px-3 py-1 rounded-lg">
                      {CATEGORIES.find((c) => c.id === selectedCategory)?.subcategories.find((s) => s.id === selectedSubcategory)?.name || selectedSubcategory}
                    </span>
                  </>
                )}

                {searchQuery && (
                  <span className="bg-amber-100 text-amber-900 border border-amber-300 font-bold px-2.5 py-1 rounded-lg">
                    খোঁজা হচ্ছে: "{searchQuery}"
                  </span>
                )}

                <span className="text-slate-500 font-medium ml-1">
                  ({filteredProducts.length}টি পণ্য পাওয়া গেছে)
                </span>
              </div>

              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setSelectedSubcategory('');
                  setSearchQuery('');
                }}
                className="bg-white hover:bg-rose-50 text-rose-600 hover:text-rose-700 border border-rose-200 px-3 py-1 rounded-lg font-bold flex items-center gap-1 transition-colors"
              >
                <X className="w-3.5 h-3.5" />
                <span>ফিল্টার মুছুন</span>
              </button>
            </div>
          )}
          {/* Tabs Filter Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-slate-200/80">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              <button
                onClick={() => setTabFilter('all')}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  tabFilter === 'all'
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                সব পণ্য ({products.length})
              </button>
              <button
                onClick={() => setTabFilter('featured')}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  tabFilter === 'featured'
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                🔥 ফিচার্ড প্রোডাক্টস
              </button>
              <button
                onClick={() => setTabFilter('bestseller')}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  tabFilter === 'bestseller'
                    ? 'bg-amber-500 text-white shadow-xs'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                ⭐ বেস্ট সেলার
              </button>
              <button
                onClick={() => setTabFilter('new')}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  tabFilter === 'new'
                    ? 'bg-slate-800 text-white shadow-xs'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                ✨ নতুন কালেকশন
              </button>
            </div>

            {/* Sort Selector */}
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-xs font-semibold text-slate-500">
                সাজান:
              </span>
              <select
                value={sortBy}
                onChange={(e: any) => setSortBy(e.target.value)}
                className="bg-white border border-slate-300/80 rounded-xl px-3 py-1.5 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              >
                <option value="featured">পছন্দসই (Default)</option>
                <option value="price_low">দাম: কম থেকে বেশি</option>
                <option value="price_high">দাম: বেশি থেকে কম</option>
                <option value="rating">সেরা রেটিং</option>
              </select>
            </div>
          </div>

          {/* Catalog Layout Grid (Sidebar Filters + Products Grid) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Sidebar Filters */}
            <div className="md:col-span-3 space-y-5 bg-white p-4 rounded-2xl border border-slate-200/90 shadow-xs h-fit">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h3 className="text-xs font-bold uppercase text-slate-800 flex items-center gap-1.5">
                  <Filter className="w-4 h-4 text-indigo-600" />
                  <span>ফিল্টার করুন</span>
                </h3>
                <button
                  onClick={() => {
                    setSelectedCategory('all');
                    setSelectedSubcategory('');
                    setSelectedBrand('all');
                    setPriceMax(40000);
                    setInStockOnly(false);
                    setSearchQuery('');
                  }}
                  className="text-[11px] text-indigo-700 font-bold hover:underline"
                >
                  ক্লিয়ার
                </button>
              </div>

              {/* Price Filter */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">
                  সর্বোচ্চ মূল্য: <span className="text-indigo-700 font-black">৳{priceMax.toLocaleString()}</span>
                </label>
                <input
                  type="range"
                  min={300}
                  max={40000}
                  step={500}
                  value={priceMax}
                  onChange={(e) => setPriceMax(Number(e.target.value))}
                  className="w-full accent-indigo-600 cursor-pointer"
                />
              </div>

              {/* Brand Filter */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  ব্র্যান্ড নির্বাচন করুন
                </label>
                <select
                  value={selectedBrand}
                  onChange={(e) => setSelectedBrand(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold"
                >
                  <option value="all">সকল ব্র্যান্ড</option>
                  {uniqueBrands.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              {/* In Stock Only Checkbox */}
              <div className="pt-2 border-t border-slate-100">
                <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => setInStockOnly(e.target.checked)}
                    className="w-4 h-4 rounded text-emerald-600 accent-emerald-600"
                  />
                  <span>শুধুমাত্র স্টকে থাকা পণ্য</span>
                </label>
              </div>
            </div>

            {/* Products Grid */}
            <div className="md:col-span-9">
              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      isWishlisted={wishlistIds.includes(product.id)}
                      onAddToCart={(p) => handleAddToCart(p, 1)}
                      onToggleWishlist={handleToggleWishlist}
                      onQuickView={(p) => setQuickViewProduct(p)}
                    />
                  ))}
                </div>
              ) : (
                <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 space-y-3">
                  <ShoppingBag className="w-12 h-12 text-slate-300 mx-auto" />
                  <h3 className="text-sm font-bold text-slate-800">
                    কোনো পণ্য পাওয়া যায়নি!
                  </h3>
                  <p className="text-xs text-slate-500">
                    ফিল্টার পরিবর্তন করে বা অন্য ক্যাটাগরি চেষ্টা করে দেখুন।
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer
        onOpenPolicy={() => setIsPolicyOpen(true)}
        onSelectCategory={(catId) => {
          setSelectedCategory(catId);
          window.scrollTo({ top: 600, behavior: 'smooth' });
        }}
      />

      {/* Modals and Drawers */}
      <ProductDetailModal
        product={quickViewProduct}
        reviews={reviews}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={(p, q, c, s) => {
          handleAddToCart(p, q, c, s);
          setQuickViewProduct(null);
        }}
        onBuyNow={(p, q, c, s) => {
          handleAddToCart(p, q, c, s);
          setQuickViewProduct(null);
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
        onAddReview={handleAddReview}
      />

      <CartDrawer
        isOpen={isCartOpen}
        cartItems={cartItems}
        coupons={coupons}
        appliedCoupon={appliedCoupon}
        onApplyCoupon={handleApplyCoupon}
        onRemoveCoupon={() => setAppliedCoupon(null)}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClose={() => setIsCartOpen(false)}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
        selectedLocation={selectedLocation}
        setSelectedLocation={setSelectedLocation}
        deliveryFee={deliveryFee}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        cartItems={cartItems}
        appliedCoupon={appliedCoupon}
        deliveryFee={deliveryFee}
        onClose={() => setIsCheckoutOpen(false)}
        onPlaceOrder={handlePlaceOrder}
        savedAddresses={user.addresses}
        isLoggedIn={isLoggedIn}
      />

      <OrderSuccessModal
        order={latestOrder}
        onClose={() => setIsSuccessOpen(false)}
        onViewOrderHistory={() => {
          setIsSuccessOpen(false);
          setIsAccountOpen(true);
        }}
      />

      <UserAccountModal
        isOpen={isAccountOpen}
        onClose={() => setIsAccountOpen(false)}
        user={user}
        isLoggedIn={isLoggedIn}
        onLogin={(email) => {
          setIsLoggedIn(true);
          setUser((prev) => ({ ...prev, email }));
        }}
        onLogout={() => setIsLoggedIn(false)}
        onAddAddress={(newAddr) => {
          setUser((prev) => ({
            ...prev,
            addresses: [...prev.addresses, newAddr],
          }));
        }}
        onRemoveAddress={(id) => {
          setUser((prev) => ({
            ...prev,
            addresses: prev.addresses.filter((a) => a.id !== id),
          }));
        }}
      />

      <AdminPanel
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        products={products}
        orders={user.orders}
        onAddProduct={handleAddProduct}
        onEditProduct={handleEditProduct}
        onDeleteProduct={handleDeleteProduct}
        onUpdateOrderStatus={handleUpdateOrderStatus}
        onUpdateStock={handleUpdateStock}
      />

      <PolicyModal
        isOpen={isPolicyOpen}
        onClose={() => setIsPolicyOpen(false)}
      />

      {/* Floating Bengali AI Live Chatbot */}
      <LiveChatWidget />
    </div>
  );
}
