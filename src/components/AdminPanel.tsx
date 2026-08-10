import React, { useState } from 'react';
import {
  X,
  LayoutDashboard,
  ShoppingBag,
  PackageCheck,
  Plus,
  Edit2,
  Trash2,
  TrendingUp,
  AlertTriangle,
  Users,
  DollarSign,
  Search,
  CheckCircle,
  Truck,
  Layers,
  ChevronDown,
} from 'lucide-react';
import { Product, Order, OrderStatus, CategoryId } from '../types';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  orders: Order[];
  onAddProduct: (product: Omit<Product, 'id'>) => void;
  onEditProduct: (product: Product) => void;
  onDeleteProduct: (productId: string) => void;
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
  onUpdateStock: (productId: string, newStock: number) => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  isOpen,
  onClose,
  products,
  orders,
  onAddProduct,
  onEditProduct,
  onDeleteProduct,
  onUpdateOrderStatus,
  onUpdateStock,
}) => {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState<
    'dashboard' | 'products' | 'orders' | 'inventory'
  >('dashboard');

  // Add/Edit Product Modal State
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form Fields
  const [name, setName] = useState('');
  const [brand, setBrand] = useState('');
  const [price, setPrice] = useState<number>(0);
  const [originalPrice, setOriginalPrice] = useState<number>(0);
  const [categoryId, setCategoryId] = useState<CategoryId>('electronics');
  const [stockCount, setStockCount] = useState<number>(10);
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  const totalRevenue = orders.reduce((acc, o) => acc + o.total, 0) + 145000;
  const lowStockProducts = products.filter((p) => p.stockCount <= 10);

  const openAddModal = () => {
    setEditingProduct(null);
    setName('');
    setBrand('');
    setPrice(1000);
    setOriginalPrice(1200);
    setCategoryId('electronics');
    setStockCount(20);
    setDescription('');
    setImageUrl(
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80'
    );
    setShowProductModal(true);
  };

  const openEditModal = (p: Product) => {
    setEditingProduct(p);
    setName(p.name);
    setBrand(p.brand);
    setPrice(p.price);
    setOriginalPrice(p.originalPrice);
    setCategoryId(p.categoryId);
    setStockCount(p.stockCount);
    setDescription(p.description);
    setImageUrl(p.images[0]);
    setShowProductModal(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    if (editingProduct) {
      onEditProduct({
        ...editingProduct,
        name,
        brand,
        price,
        originalPrice,
        categoryId,
        stockCount,
        inStock: stockCount > 0,
        description,
        images: [imageUrl || editingProduct.images[0]],
      });
    } else {
      onAddProduct({
        name,
        brand,
        price,
        originalPrice,
        rating: 5.0,
        reviewCount: 1,
        categoryId,
        subcategoryId: 'general',
        images: [
          imageUrl ||
            'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80',
        ],
        description: description || 'প্রিমিয়াম গুণগতমানের নতুন প্রোডাক্ট।',
        specifications: { ব্রান্ড: brand, গ্যারান্টি: '১ বছর' },
        inStock: stockCount > 0,
        stockCount,
      });
    }
    setShowProductModal(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-5xl w-full max-h-[92vh] overflow-y-auto shadow-2xl relative border border-slate-200 my-auto animate-in fade-in zoom-in-95 duration-200">
        {/* Top Admin Header */}
        <div className="p-4 sm:p-5 bg-slate-900 text-white flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-400 text-slate-900 rounded-xl font-bold">
              <LayoutDashboard className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-bold flex items-center gap-2">
                <span>আমার দোকান - অ্যাডমিন কন্ট্রোল প্যানেল</span>
                <span className="bg-emerald-500/20 text-emerald-400 text-[10px] px-2 py-0.5 rounded border border-emerald-500/30 font-mono">
                  LIVE ADMIN
                </span>
              </h2>
              <p className="text-[11px] text-slate-400">
                বিক্রি, প্রোডাক্ট ইনভেন্টরি ও কাস্টমার অর্ডার ম্যানেজমেন্ট
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-200 bg-slate-100 text-xs font-bold text-slate-700">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`flex-1 py-3 px-2 text-center border-b-2 flex items-center justify-center gap-1.5 transition-colors ${
              activeTab === 'dashboard'
                ? 'border-emerald-600 text-emerald-700 bg-white'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>ড্যাশবোর্ড ওভারভিউ</span>
          </button>
          <button
            onClick={() => setActiveTab('products')}
            className={`flex-1 py-3 px-2 text-center border-b-2 flex items-center justify-center gap-1.5 transition-colors ${
              activeTab === 'products'
                ? 'border-emerald-600 text-emerald-700 bg-white'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>প্রোডাক্ট ম্যানেজমেন্ট ({products.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`flex-1 py-3 px-2 text-center border-b-2 flex items-center justify-center gap-1.5 transition-colors ${
              activeTab === 'orders'
                ? 'border-emerald-600 text-emerald-700 bg-white'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            <PackageCheck className="w-4 h-4" />
            <span>অর্ডার ম্যানেজমেন্ট ({orders.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('inventory')}
            className={`flex-1 py-3 px-2 text-center border-b-2 flex items-center justify-center gap-1.5 transition-colors ${
              activeTab === 'inventory'
                ? 'border-emerald-600 text-emerald-700 bg-white'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            <AlertTriangle className="w-4 h-4" />
            <span>ইনভেন্টরি এলার্ট ({lowStockProducts.length})</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-5">
          {/* Tab 1: Dashboard Overview */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              {/* Stat Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200">
                  <div className="flex items-center justify-between text-emerald-700 mb-1">
                    <span className="text-xs font-bold">মোট বিক্রি (Revenue)</span>
                    <DollarSign className="w-4 h-4" />
                  </div>
                  <div className="text-xl font-black text-slate-900">
                    ৳{totalRevenue.toLocaleString()}
                  </div>
                  <span className="text-[10px] text-emerald-700 font-semibold">
                    ↑ ১৫% বিগত মাসের চেয়ে বেশি
                  </span>
                </div>

                <div className="p-4 bg-blue-50 rounded-2xl border border-blue-200">
                  <div className="flex items-center justify-between text-blue-700 mb-1">
                    <span className="text-xs font-bold">মোট অর্ডার সংখ্যা</span>
                    <PackageCheck className="w-4 h-4" />
                  </div>
                  <div className="text-xl font-black text-slate-900">
                    {orders.length + 84}
                  </div>
                  <span className="text-[10px] text-blue-700 font-semibold">
                    অর্ডার সম্পন্ন হয়েছে
                  </span>
                </div>

                <div className="p-4 bg-purple-50 rounded-2xl border border-purple-200">
                  <div className="flex items-center justify-between text-purple-700 mb-1">
                    <span className="text-xs font-bold">মোট প্রোডাক্ট</span>
                    <ShoppingBag className="w-4 h-4" />
                  </div>
                  <div className="text-xl font-black text-slate-900">
                    {products.length}
                  </div>
                  <span className="text-[10px] text-purple-700 font-semibold">
                    লাইভ ক্যাটালগে আছে
                  </span>
                </div>

                <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200">
                  <div className="flex items-center justify-between text-amber-700 mb-1">
                    <span className="text-xs font-bold">ইনভেন্টরি এলার্ট</span>
                    <AlertTriangle className="w-4 h-4" />
                  </div>
                  <div className="text-xl font-black text-slate-900">
                    {lowStockProducts.length}
                  </div>
                  <span className="text-[10px] text-amber-700 font-semibold">
                    পণ্য স্টকে কম রয়েছে
                  </span>
                </div>
              </div>

              {/* Recent Orders Overview */}
              <div>
                <h3 className="text-xs font-bold uppercase text-slate-800 mb-3">
                  সাম্প্রতিক গ্রাহক অর্ডারসমূহ
                </h3>
                <div className="overflow-x-auto rounded-2xl border border-slate-200">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-slate-100 text-slate-700 font-bold uppercase text-[10px]">
                      <tr>
                        <th className="p-3">অর্ডার আইডি</th>
                        <th className="p-3">তারিখ</th>
                        <th className="p-3">গ্রাহকের ঠিকানা</th>
                        <th className="p-3">পেমেন্ট</th>
                        <th className="p-3">মোট টাকা</th>
                        <th className="p-3">স্ট্যাটাস</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {orders.map((o) => (
                        <tr key={o.id} className="hover:bg-slate-50">
                          <td className="p-3 font-bold font-mono">#{o.id}</td>
                          <td className="p-3 text-slate-500">{o.date}</td>
                          <td className="p-3">
                            <span className="font-semibold text-slate-800">
                              {o.deliveryAddress.recipientName}
                            </span>
                            <div className="text-[11px] text-slate-500">
                              {o.deliveryAddress.phone}
                            </div>
                          </td>
                          <td className="p-3 uppercase font-semibold text-slate-700">
                            {o.paymentMethod}
                          </td>
                          <td className="p-3 font-bold text-emerald-700">
                            ৳{o.total.toLocaleString()}
                          </td>
                          <td className="p-3">
                            <select
                              value={o.status}
                              onChange={(e: any) =>
                                onUpdateOrderStatus(o.id, e.target.value)
                              }
                              className="bg-white border border-slate-300 text-[11px] font-bold rounded-lg p-1"
                            >
                              <option value="pending">অপেক্ষমাণ (Pending)</option>
                              <option value="processing">প্রসেসিং (Processing)</option>
                              <option value="shipped">ট্রানজিটে (Shipped)</option>
                              <option value="delivered">ডেলিভার্ড (Delivered)</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Product Management */}
          {activeTab === 'products' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-xs font-bold uppercase text-slate-800">
                  সকল প্রোডাক্ট ক্যাটালগ
                </h3>
                <button
                  onClick={openAddModal}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-md transition-colors"
                >
                  <Plus className="w-4 h-4" /> নতুন পণ্য যোগ করুন
                </button>
              </div>

              {/* Product Table */}
              <div className="overflow-x-auto rounded-2xl border border-slate-200">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-100 text-slate-700 font-bold uppercase text-[10px]">
                    <tr>
                      <th className="p-3">ছবি ও নাম</th>
                      <th className="p-3">ক্যাটাগরি</th>
                      <th className="p-3">মূল্য</th>
                      <th className="p-3">স্টক সংখ্যা</th>
                      <th className="p-3 text-right">অ্যাকশন</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {products.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50">
                        <td className="p-3 flex items-center gap-3">
                          <img
                            src={p.images[0]}
                            alt={p.name}
                            className="w-10 h-10 object-cover rounded-lg border border-slate-200 shrink-0"
                          />
                          <div>
                            <h4 className="font-bold text-slate-800 line-clamp-1">
                              {p.name}
                            </h4>
                            <span className="text-[10px] text-slate-400">
                              {p.brand}
                            </span>
                          </div>
                        </td>
                        <td className="p-3 uppercase font-semibold text-slate-600">
                          {p.categoryId}
                        </td>
                        <td className="p-3 font-bold text-slate-900">
                          ৳{p.price.toLocaleString()}
                        </td>
                        <td className="p-3">
                          <span
                            className={`font-bold px-2 py-0.5 rounded-full text-[10px] ${
                              p.stockCount > 5
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-rose-100 text-rose-800'
                            }`}
                          >
                            {p.stockCount} টি স্টকে আছে
                          </span>
                        </td>
                        <td className="p-3 text-right space-x-2">
                          <button
                            onClick={() => openEditModal(p)}
                            className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg"
                            title="এডিট"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => onDeleteProduct(p.id)}
                            className="p-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg"
                            title="ডিলেট"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Tab 3: Order Management */}
          {activeTab === 'orders' && (
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase text-slate-800">
                কাস্টমার অর্ডার ম্যানেজমেন্ট
              </h3>
              <div className="space-y-3">
                {orders.map((o) => (
                  <div
                    key={o.id}
                    className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2 text-xs"
                  >
                    <div className="flex flex-wrap justify-between items-center gap-2">
                      <span className="font-bold text-slate-900 font-mono text-sm">
                        অর্ডার #{o.id}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-slate-500">
                          স্ট্যাটাস পরিবর্তন:
                        </span>
                        <select
                          value={o.status}
                          onChange={(e: any) =>
                            onUpdateOrderStatus(o.id, e.target.value)
                          }
                          className="bg-white border border-slate-300 font-bold rounded-lg p-1.5"
                        >
                          <option value="pending">অপেক্ষমাণ (Pending)</option>
                          <option value="processing">প্রসেসিং (Processing)</option>
                          <option value="shipped">ট্রানজিটে (Shipped)</option>
                          <option value="delivered">ডেলিভার্ড (Delivered)</option>
                          <option value="cancelled">বাতিল (Cancelled)</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-600 pt-1">
                      <div>
                        <strong>গ্রহীতা:</strong> {o.deliveryAddress.recipientName} (
                        {o.deliveryAddress.phone})
                      </div>
                      <div>
                        <strong>ঠিকানা:</strong> {o.deliveryAddress.address}
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-200 flex justify-between font-bold text-slate-900">
                      <span>পেমেন্ট: {o.paymentMethod.toUpperCase()}</span>
                      <span className="text-emerald-700 text-sm">
                        ৳{o.total.toLocaleString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 4: Inventory Alerts */}
          {activeTab === 'inventory' && (
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase text-slate-800">
                কম স্টক হওয়া পণ্যের তালিকা
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {lowStockProducts.map((p) => (
                  <div
                    key={p.id}
                    className="p-3.5 bg-rose-50/60 rounded-2xl border border-rose-200 flex items-center justify-between text-xs"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={p.images[0]}
                        alt={p.name}
                        className="w-12 h-12 object-cover rounded-xl border border-rose-200"
                      />
                      <div>
                        <h4 className="font-bold text-slate-900">{p.name}</h4>
                        <span className="text-rose-700 font-bold">
                          স্টকে আছে মাত্র {p.stockCount} টি!
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => onUpdateStock(p.id, p.stockCount + 20)}
                      className="bg-emerald-600 text-white font-bold px-3 py-1.5 rounded-xl hover:bg-emerald-700 text-[11px]"
                    >
                      +২০ স্টক রিলোড
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Add / Edit Product Modal */}
        {showProductModal && (
          <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl relative border border-slate-200 animate-in zoom-in-95">
              <h3 className="text-base font-bold text-slate-900 mb-4">
                {editingProduct ? 'প্রোডাক্ট এডিট করুন' : 'নতুন পণ্য যোগ করুন'}
              </h3>
              <form onSubmit={handleSaveProduct} className="space-y-3 text-xs">
                <div>
                  <label className="font-semibold text-slate-700">পণ্যের নাম *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl mt-1"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="font-semibold text-slate-700">ব্র্যান্ড</label>
                    <input
                      type="text"
                      value={brand}
                      onChange={(e) => setBrand(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl mt-1"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-slate-700">ক্যাটাগরি</label>
                    <select
                      value={categoryId}
                      onChange={(e: any) => setCategoryId(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl mt-1 font-semibold"
                    >
                      <option value="electronics">ইলেকট্রনিক্স</option>
                      <option value="fashion">ফ্যাশন ও পোশাক</option>
                      <option value="gadgets">মোবাইল ও গ্যাজেট</option>
                      <option value="home">হোম ও কিচেন</option>
                      <option value="beauty">বিউটি ও কেয়ার</option>
                      <option value="grocery">গ্রোসারী ও ফুড</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="font-semibold text-slate-700">মূল্য (৳) *</label>
                    <input
                      type="number"
                      required
                      value={price}
                      onChange={(e) => setPrice(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl mt-1 font-bold"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-slate-700">পূর্ব মূল্য (৳)</label>
                    <input
                      type="number"
                      value={originalPrice}
                      onChange={(e) => setOriginalPrice(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl mt-1"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-slate-700">স্টক সংখ্যা</label>
                    <input
                      type="number"
                      value={stockCount}
                      onChange={(e) => setStockCount(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl mt-1"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-semibold text-slate-700">ছবি লিংক (URL)</label>
                  <input
                    type="url"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl mt-1"
                  />
                </div>

                <div>
                  <label className="font-semibold text-slate-700">বিবরণ</label>
                  <textarea
                    rows={2}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl mt-1"
                  />
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowProductModal(false)}
                    className="flex-1 bg-slate-100 text-slate-700 font-bold py-2 rounded-xl"
                  >
                    বাতিল
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-emerald-600 text-white font-bold py-2 rounded-xl"
                  >
                    সেভ করুন
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
