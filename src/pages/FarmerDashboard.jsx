import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import {
  Package,
  Plus,
  ShoppingBag,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Trash2,
  Edit,
  ExternalLink,
  Download,
  Truck,
  ShieldCheck,
  RefreshCw,
  Search
} from 'lucide-react';

const FarmerDashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('produce'); // 'produce' | 'orders'
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Add Product Modal
  const [showAddModal, setShowAddModal] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '',
    category: 'Vegetables',
    pricePerUnit: '',
    unit: 'KG',
    availableStock: '',
    description: '',
    farmingPractice: 'ORGANIC',
    imageUrl: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=600&q=80'
  });

  const fetchData = async () => {
    try {
      const [prodRes, ordRes] = await Promise.allSettled([
        api.get('/products?farmerId=' + (user?._id || user?.id || 'farmer_001')),
        api.get('/orders/farmer-orders')
      ]);

      if (prodRes.status === 'fulfilled') {
        setProducts(prodRes.value.data || []);
      }
      if (ordRes.status === 'fulfilled') {
        setOrders(ordRes.value.data || []);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [user]);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchData();
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        name: newProduct.name,
        category: newProduct.category,
        pricePerUnit: Number(newProduct.pricePerUnit),
        unit: newProduct.unit,
        availableStock: Number(newProduct.availableStock),
        description: newProduct.description,
        farmingPractice: newProduct.farmingPractice,
        images: [newProduct.imageUrl],
        isAvailable: true
      };

      const res = await api.post('/products', payload);
      setProducts([res.data, ...products]);
      setShowAddModal(false);
      setNewProduct({
        name: '',
        category: 'Vegetables',
        pricePerUnit: '',
        unit: 'KG',
        availableStock: '',
        description: '',
        farmingPractice: 'ORGANIC',
        imageUrl: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=600&q=80'
      });
    } catch (err) {
      alert(err.message || 'Failed to add produce');
    }
  };

  const handleUpdateStock = async (id, currentStock) => {
    const input = prompt('Enter updated available stock quantity:', currentStock);
    if (input === null || isNaN(Number(input))) return;

    try {
      const updatedStock = Number(input);
      await api.put(`/products/${id}`, { availableStock: updatedStock });
      setProducts(products.map((p) => (p._id === id || p.id === id ? { ...p, availableStock: updatedStock } : p)));
    } catch (err) {
      alert(err.message || 'Stock update failed');
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!confirm('Are you sure you want to remove this produce listing?')) return;
    try {
      await api.delete(`/products/${id}`);
      setProducts(products.filter((p) => p._id !== id && p.id !== id));
    } catch (err) {
      alert(err.message || 'Failed to delete produce');
    }
  };

  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      await api.patch(`/orders/${orderId}/status`, { status: newStatus });
      setOrders(orders.map((o) => (o._id === orderId || o.id === orderId ? { ...o, orderStatus: newStatus } : o)));
    } catch (err) {
      alert(err.message || 'Failed to update order status');
    }
  };

  const totalEarnings = orders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);
  const pendingOrders = orders.filter((o) => o.orderStatus !== 'DELIVERED' && o.orderStatus !== 'CANCELLED');
  const lowStockProducts = products.filter((p) => (p.availableStock || 0) < 20);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
              Farmer Command Console
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> Pattadar Verified
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Welcome back, <strong>{user?.name || 'Kisan Naidu'}</strong> • Manage produce inventory, orders & pricing
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="p-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 shadow-sm transition-all"
            title="Refresh Data"
          >
            <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin text-agro-600' : ''}`} />
          </button>

          <a
            href="http://localhost:5000/api/v1/streams/sales-csv"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 shadow-sm transition-all"
          >
            <Download className="w-4 h-4 text-amber-600" />
            <span>Export CSV (Node Stream)</span>
          </a>

          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-agro-700 hover:bg-agro-800 text-xs font-bold text-white shadow-md transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Add Fresh Produce</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Sales (GMV)</p>
            <h3 className="text-2xl font-black text-slate-900 mt-1">₹{totalEarnings.toLocaleString()}</h3>
            <p className="text-[11px] text-emerald-600 font-semibold mt-0.5">100% Direct to Bank</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active Produce</p>
            <h3 className="text-2xl font-black text-slate-900 mt-1">{products.length} Items</h3>
            <p className="text-[11px] text-slate-500 mt-0.5">Live on Customer Portal</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-agro-50 text-agro-700 flex items-center justify-center">
            <Package className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Pending Orders</p>
            <h3 className="text-2xl font-black text-slate-900 mt-1">{pendingOrders.length} Orders</h3>
            <p className="text-[11px] text-amber-600 font-semibold mt-0.5">Requires packing/dispatch</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
            <ShoppingBag className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Low Stock Alert</p>
            <h3 className="text-2xl font-black text-slate-900 mt-1">{lowStockProducts.length} Items</h3>
            <p className="text-[11px] text-red-600 font-semibold mt-0.5">Stock &lt; 20 units</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-red-50 text-red-700 flex items-center justify-center">
            <AlertTriangle className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-3 border-b border-slate-200">
        <button
          onClick={() => setActiveTab('produce')}
          className={`pb-3 px-2 text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
            activeTab === 'produce'
              ? 'border-agro-700 text-agro-700'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Package className="w-4 h-4" />
          <span>My Produce Catalog ({products.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('orders')}
          className={`pb-3 px-2 text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
            activeTab === 'orders'
              ? 'border-agro-700 text-agro-700'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Incoming Customer Orders ({orders.length})</span>
        </button>
      </div>

      {/* Produce Catalog Content */}
      {activeTab === 'produce' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <h2 className="text-sm font-bold text-slate-900">Current Produce Inventory</h2>
              <span className="text-xs text-slate-500">Live synchronization with customer marketplace</span>
            </div>

            {loading ? (
              <div className="p-12 text-center text-slate-400">Loading produce catalog...</div>
            ) : products.length === 0 ? (
              <div className="p-12 text-center space-y-3">
                <Package className="w-10 h-10 text-slate-300 mx-auto" />
                <p className="text-sm text-slate-500">No produce listings found.</p>
                <button
                  onClick={() => setShowAddModal(true)}
                  className="px-4 py-2 bg-agro-700 text-white rounded-xl text-xs font-bold"
                >
                  Add Your First Harvest
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200">
                    <tr>
                      <th className="py-3 px-4">Produce Details</th>
                      <th className="py-3 px-4">Category</th>
                      <th className="py-3 px-4">Direct Farmer Price</th>
                      <th className="py-3 px-4">Available Stock</th>
                      <th className="py-3 px-4">Approval Status</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {products.map((p) => {
                      const id = p._id || p.id;
                      const status = p.approvalStatus || 'APPROVED';
                      return (
                        <tr key={id} className="hover:bg-slate-50/80 transition-colors">
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-3">
                              <img
                                src={p.images?.[0] || 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=100&q=80'}
                                alt={p.name}
                                className="w-10 h-10 rounded-lg object-cover border border-slate-200 shrink-0"
                              />
                              <div>
                                <p className="font-bold text-slate-900">{p.name}</p>
                                <p className="text-[11px] text-slate-400">{p.farmingPractice || 'ORGANIC'}</p>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-slate-700 font-medium">{p.category}</td>
                          <td className="py-3 px-4 font-bold text-slate-900">
                            ₹{p.pricePerUnit} <span className="text-slate-400 font-normal">/ {p.unit}</span>
                          </td>
                          <td className="py-3 px-4">
                            <span
                              className={`font-bold ${
                                (p.availableStock || 0) < 20 ? 'text-red-600' : 'text-slate-900'
                              }`}
                            >
                              {p.availableStock} {p.unit}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                                status === 'APPROVED'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : status === 'PENDING_APPROVAL'
                                  ? 'bg-amber-100 text-amber-800'
                                  : 'bg-red-100 text-red-800'
                              }`}
                            >
                              {status === 'APPROVED' ? 'Live on Store' : status}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-right space-x-2">
                            <button
                              onClick={() => handleUpdateStock(id, p.availableStock)}
                              className="px-2.5 py-1 text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg font-bold transition-colors"
                              title="Update Stock"
                            >
                              Stock ±
                            </button>
                            <button
                              onClick={() => handleDeleteProduct(id)}
                              className="p-1 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                              title="Delete Produce"
                            >
                              <Trash2 className="w-4 h-4 inline" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Orders Content */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <h2 className="text-sm font-bold text-slate-900">Active Harvest Deliveries</h2>
              <span className="text-xs text-slate-500">Real-time orders placed on customer website</span>
            </div>

            {loading ? (
              <div className="p-12 text-center text-slate-400">Loading orders...</div>
            ) : orders.length === 0 ? (
              <div className="p-12 text-center space-y-2">
                <ShoppingBag className="w-10 h-10 text-slate-300 mx-auto" />
                <p className="text-sm text-slate-500">No incoming customer orders yet.</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {orders.map((order) => {
                  const id = order._id || order.id;
                  return (
                    <div key={id} className="p-6 space-y-4 hover:bg-slate-50/50 transition-colors">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100 text-xs">
                        <div className="flex items-center gap-3">
                          <span className="font-mono font-bold text-slate-900 text-sm">
                            {order.orderNumber || id}
                          </span>
                          <span className="text-slate-400">
                            {order.placedAt ? new Date(order.placedAt).toLocaleDateString() : 'Today'}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-slate-500 font-semibold">Status:</span>
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase bg-amber-100 text-amber-800">
                            {order.orderStatus}
                          </span>
                        </div>
                      </div>

                      {/* Customer & Address Details */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                        <div>
                          <p className="font-bold text-slate-700 uppercase tracking-wider text-[11px] mb-1">
                            Customer Details
                          </p>
                          <p className="font-semibold text-slate-900">{order.customerName || order.deliveryAddress?.recipientName}</p>
                          <p className="text-slate-500">Phone: {order.customerPhone || order.deliveryAddress?.phone}</p>
                          <p className="text-slate-500">
                            Address: {order.deliveryAddress?.street}, {order.deliveryAddress?.city} - {order.deliveryAddress?.pincode}
                          </p>
                        </div>

                        <div>
                          <p className="font-bold text-slate-700 uppercase tracking-wider text-[11px] mb-1">
                            Order Summary
                          </p>
                          <ul className="space-y-1">
                            {order.items?.map((item, idx) => (
                              <li key={idx} className="flex justify-between text-slate-700">
                                <span>{item.productName} × {item.quantity} {item.unit}</span>
                                <span className="font-bold">₹{item.subtotal || item.pricePerUnit * item.quantity}</span>
                              </li>
                            ))}
                          </ul>
                          <div className="pt-2 border-t border-slate-100 flex justify-between font-bold text-slate-900">
                            <span>Total Payable:</span>
                            <span>₹{order.totalAmount} ({order.paymentMethod || 'COD'})</span>
                          </div>
                        </div>
                      </div>

                      {/* Action Bar */}
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                        <div className="flex items-center gap-2 text-xs">
                          {order.deliveryOtp && (
                            <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 font-mono font-bold">
                              Customer Handover OTP: {order.deliveryOtp}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-2">
                          {order.orderStatus === 'CONFIRMED' && (
                            <button
                              onClick={() => handleUpdateOrderStatus(id, 'PACKED')}
                              className="px-3.5 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-sm transition-colors"
                            >
                              Mark as Packed
                            </button>
                          )}
                          {order.orderStatus === 'PACKED' && (
                            <button
                              onClick={() => handleUpdateOrderStatus(id, 'OUT_FOR_DELIVERY')}
                              className="px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm transition-colors"
                            >
                              Dispatch for Delivery
                            </button>
                          )}
                          {order.orderStatus === 'OUT_FOR_DELIVERY' && (
                            <span className="text-xs text-blue-700 font-bold flex items-center gap-1">
                              <Truck className="w-4 h-4" /> En route to customer
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Add Produce Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <h3 className="text-lg font-black text-slate-900">List New Farm Harvest</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-slate-700 font-bold text-xl"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleAddProduct} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Produce Name (పంట పేరు)</label>
                <input
                  type="text"
                  required
                  value={newProduct.name}
                  onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                  placeholder="e.g. Fresh Country Tomatoes (నాటు టమాటాలు)"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-agro-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
                  <select
                    value={newProduct.category}
                    onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-agro-500"
                  >
                    <option value="Vegetables">Vegetables</option>
                    <option value="Fruits">Fruits</option>
                    <option value="Grains">Grains & Millets</option>
                    <option value="Spices">Spices</option>
                    <option value="Dairy">Dairy</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Farming Practice</label>
                  <select
                    value={newProduct.farmingPractice}
                    onChange={(e) => setNewProduct({ ...newProduct, farmingPractice: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-agro-500"
                  >
                    <option value="ORGANIC">Certified Organic</option>
                    <option value="NATURAL">Natural / ZBNF</option>
                    <option value="TRADITIONAL">Traditional</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Price (₹)</label>
                  <input
                    type="number"
                    required
                    min="1"
                    value={newProduct.pricePerUnit}
                    onChange={(e) => setNewProduct({ ...newProduct, pricePerUnit: e.target.value })}
                    placeholder="35"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-agro-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Unit</label>
                  <select
                    value={newProduct.unit}
                    onChange={(e) => setNewProduct({ ...newProduct, unit: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-agro-500"
                  >
                    <option value="KG">KG</option>
                    <option value="BUNCH">BUNCH</option>
                    <option value="DOZEN">DOZEN</option>
                    <option value="LITRE">LITRE</option>
                    <option value="BAG_25KG">25KG Bag</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Available Stock</label>
                  <input
                    type="number"
                    required
                    min="1"
                    value={newProduct.availableStock}
                    onChange={(e) => setNewProduct({ ...newProduct, availableStock: e.target.value })}
                    placeholder="100"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-agro-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Harvest Description</label>
                <textarea
                  rows="2"
                  value={newProduct.description}
                  onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                  placeholder="Fresh organic farm harvest directly from our fields..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-agro-500"
                ></textarea>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Product Image URL</label>
                <input
                  type="url"
                  value={newProduct.imageUrl}
                  onChange={(e) => setNewProduct({ ...newProduct, imageUrl: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-agro-500"
                />
              </div>

              <div className="pt-4 flex items-center justify-end gap-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-agro-700 hover:bg-agro-800 text-white rounded-xl text-xs font-bold shadow-md transition-all"
                >
                  Publish Produce Listing
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default FarmerDashboard;
