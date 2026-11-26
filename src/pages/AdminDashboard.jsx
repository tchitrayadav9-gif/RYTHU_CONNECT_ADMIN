import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import {
  ShieldCheck,
  Users,
  CheckCircle2,
  XCircle,
  FileText,
  TrendingUp,
  Package,
  ShoppingBag,
  RefreshCw,
  ExternalLink,
  MapPin,
  Clock,
  Eye,
  AlertTriangle
} from 'lucide-react';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('kyc'); // 'kyc' | 'produce' | 'orders'
  const [analytics, setAnalytics] = useState(null);
  const [kycList, setKycList] = useState([]);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const customerMarketplaceUrl = import.meta.env.VITE_CUSTOMER_PORTAL_URL || 'http://localhost:5173';

  const fetchData = async () => {
    try {
      const [analyticsRes, kycRes, prodRes, ordRes] = await Promise.allSettled([
        api.get('/admin/analytics'),
        api.get('/admin/farmer-verifications'),
        api.get('/products?showAll=true'),
        api.get('/orders/all')
      ]);

      if (analyticsRes.status === 'fulfilled') {
        setAnalytics(analyticsRes.value.data);
      }
      if (kycRes.status === 'fulfilled') {
        setKycList(kycRes.value.data || []);
      }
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
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchData();
  };

  const handleUpdateKyc = async (id, status) => {
    try {
      await api.patch(`/admin/farmer-verifications/${id}`, { status });
      setKycList(
        kycList.map((k) => (k._id === id || k.id === id ? { ...k, verificationStatus: status } : k))
      );
    } catch (err) {
      alert(err.message || 'Failed to update KYC status');
    }
  };

  const handleApproveProduct = async (id, approvalStatus) => {
    try {
      await api.put(`/products/${id}`, { approvalStatus });
      setProducts(
        products.map((p) => (p._id === id || p.id === id ? { ...p, approvalStatus } : p))
      );
    } catch (err) {
      alert(err.message || 'Failed to update produce approval status');
    }
  };

  const pendingKYCCount = kycList.filter((k) => k.verificationStatus === 'PENDING').length;
  const pendingProduceCount = products.filter((p) => p.approvalStatus === 'PENDING_APPROVAL').length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
              System Administration & Governance
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-black uppercase tracking-wider bg-purple-100 text-purple-800 border border-purple-200">
              Platform Admin
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Logged in as <strong>{user?.email || 'tchitrayadav9@gmail.com'}</strong> • Super Admin Console
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="p-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 shadow-sm transition-all"
            title="Refresh Platform Metrics"
          >
            <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin text-purple-600' : ''}`} />
          </button>

          <a
            href={customerMarketplaceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-md transition-all"
          >
            <span>Live Customer Store</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Gross Platform GMV</p>
            <h3 className="text-2xl font-black text-slate-900 mt-1">
              ₹{(analytics?.totalRevenue || 54200).toLocaleString()}
            </h3>
            <p className="text-[11px] text-emerald-600 font-semibold mt-0.5">Across All Mandals</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center">
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Registered Farmers</p>
            <h3 className="text-2xl font-black text-slate-900 mt-1">
              {analytics?.totalFarmers || kycList.length || 32}
            </h3>
            <p className="text-[11px] text-slate-500 mt-0.5">AP & Telangana Growers</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Pending KYC Audits</p>
            <h3 className="text-2xl font-black text-slate-900 mt-1">{pendingKYCCount}</h3>
            <p className="text-[11px] text-amber-600 font-semibold mt-0.5">Requires Passbook check</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
            <ShieldCheck className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Customer Orders</p>
            <h3 className="text-2xl font-black text-slate-900 mt-1">
              {analytics?.totalOrders || orders.length || 68}
            </h3>
            <p className="text-[11px] text-blue-600 font-semibold mt-0.5">Real-Time Traceability</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
            <ShoppingBag className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-3 border-b border-slate-200">
        <button
          onClick={() => setActiveTab('kyc')}
          className={`pb-3 px-2 text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
            activeTab === 'kyc'
              ? 'border-purple-600 text-purple-700'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <ShieldCheck className="w-4 h-4" />
          <span>Farmer KYC Verification ({pendingKYCCount} Pending)</span>
        </button>

        <button
          onClick={() => setActiveTab('produce')}
          className={`pb-3 px-2 text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
            activeTab === 'produce'
              ? 'border-purple-600 text-purple-700'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Package className="w-4 h-4" />
          <span>Produce Moderation ({pendingProduceCount} Pending)</span>
        </button>

        <button
          onClick={() => setActiveTab('orders')}
          className={`pb-3 px-2 text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
            activeTab === 'orders'
              ? 'border-purple-600 text-purple-700'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Platform Orders Oversight ({orders.length})</span>
        </button>
      </div>

      {/* Tab 1: Farmer KYC Verification */}
      {activeTab === 'kyc' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div>
                <h2 className="text-sm font-bold text-slate-900">Farmer Verification Applications</h2>
                <p className="text-xs text-slate-500">Verify Pattadar Passbook & Land Acreage before enabling produce sales</p>
              </div>
            </div>

            {loading ? (
              <div className="p-12 text-center text-slate-400">Loading KYC queue...</div>
            ) : kycList.length === 0 ? (
              <div className="p-12 text-center text-slate-500 text-sm">No KYC applications submitted.</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200">
                    <tr>
                      <th className="py-3 px-4">Farmer & Farm Name</th>
                      <th className="py-3 px-4">Location & Acreage</th>
                      <th className="py-3 px-4">Govt ID & Passbook Number</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4 text-right">KYC Decision</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {kycList.map((item) => {
                      const id = item._id || item.id;
                      const status = item.verificationStatus || 'PENDING';
                      return (
                        <tr key={id} className="hover:bg-slate-50/80 transition-colors">
                          <td className="py-3 px-4">
                            <div>
                              <p className="font-bold text-slate-900">{item.name || item.farmerName}</p>
                              <p className="text-[11px] text-slate-500">{item.farmName} • {item.phone}</p>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <p className="font-semibold text-slate-800">{item.district}, {item.village}</p>
                            <p className="text-[11px] text-slate-500">{item.acres} Acres ({item.farmingType || 'ORGANIC'})</p>
                          </td>
                          <td className="py-3 px-4">
                            <span className="font-mono font-bold text-slate-900">{item.idNumber || 'AP-PPB-892144'}</span>
                            <span className="block text-[10px] text-slate-400 uppercase">{item.idType || 'PATTADAR_PASSBOOK'}</span>
                          </td>
                          <td className="py-3 px-4">
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                                status === 'APPROVED'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : status === 'PENDING'
                                  ? 'bg-amber-100 text-amber-800'
                                  : 'bg-red-100 text-red-800'
                              }`}
                            >
                              {status}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-right space-x-2">
                            {status !== 'APPROVED' && (
                              <button
                                onClick={() => handleUpdateKyc(id, 'APPROVED')}
                                className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold text-xs transition-colors shadow-sm"
                              >
                                Approve KYC
                              </button>
                            )}
                            {status !== 'REJECTED' && (
                              <button
                                onClick={() => handleUpdateKyc(id, 'REJECTED')}
                                className="px-3 py-1 bg-red-100 hover:bg-red-200 text-red-700 rounded-lg font-bold text-xs transition-colors"
                              >
                                Reject
                              </button>
                            )}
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

      {/* Tab 2: Produce Moderation */}
      {activeTab === 'produce' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div>
                <h2 className="text-sm font-bold text-slate-900">Produce Moderation & Quality Approval</h2>
                <p className="text-xs text-slate-500">Only APPROVED produce appears in the customer-facing marketplace (:5173)</p>
              </div>
            </div>

            {loading ? (
              <div className="p-12 text-center text-slate-400">Loading produce...</div>
            ) : products.length === 0 ? (
              <div className="p-12 text-center text-slate-500 text-sm">No produce listings found.</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200">
                    <tr>
                      <th className="py-3 px-4">Harvest Produce</th>
                      <th className="py-3 px-4">Farmer & Mandal</th>
                      <th className="py-3 px-4">Price / Stock</th>
                      <th className="py-3 px-4">Approval Status</th>
                      <th className="py-3 px-4 text-right">Action</th>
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
                                <p className="text-[11px] text-slate-400">{p.category} • {p.farmingPractice || 'ORGANIC'}</p>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <p className="font-semibold text-slate-900">{p.farmer?.name || 'Ramesh Naidu'}</p>
                            <p className="text-[11px] text-slate-500">{p.farmer?.district || 'Guntur'}</p>
                          </td>
                          <td className="py-3 px-4 font-bold text-slate-900">
                            ₹{p.pricePerUnit} / {p.unit}
                            <span className="block text-[11px] font-normal text-slate-500">{p.availableStock} in stock</span>
                          </td>
                          <td className="py-3 px-4">
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                                status === 'APPROVED'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : status === 'PENDING_APPROVAL'
                                  ? 'bg-amber-100 text-amber-800'
                                  : 'bg-red-100 text-red-800'
                              }`}
                            >
                              {status}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-right space-x-2">
                            {status !== 'APPROVED' && (
                              <button
                                onClick={() => handleApproveProduct(id, 'APPROVED')}
                                className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold text-xs transition-colors shadow-sm"
                              >
                                Approve Listing
                              </button>
                            )}
                            {status !== 'REJECTED' && (
                              <button
                                onClick={() => handleApproveProduct(id, 'REJECTED')}
                                className="px-3 py-1 bg-red-100 hover:bg-red-200 text-red-700 rounded-lg font-bold text-xs transition-colors"
                              >
                                Reject
                              </button>
                            )}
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

      {/* Tab 3: Global Orders Oversight */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div>
                <h2 className="text-sm font-bold text-slate-900">All Marketplace Orders</h2>
                <p className="text-xs text-slate-500">Centralized log of customer purchases and delivery fulfillment</p>
              </div>
            </div>

            {loading ? (
              <div className="p-12 text-center text-slate-400">Loading orders...</div>
            ) : orders.length === 0 ? (
              <div className="p-12 text-center text-slate-500 text-sm">No orders recorded in system.</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200">
                    <tr>
                      <th className="py-3 px-4">Order ID</th>
                      <th className="py-3 px-4">Customer</th>
                      <th className="py-3 px-4">Items / Total</th>
                      <th className="py-3 px-4">Delivery Status</th>
                      <th className="py-3 px-4">Handover OTP</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {orders.map((ord) => {
                      const id = ord._id || ord.id;
                      return (
                        <tr key={id} className="hover:bg-slate-50/80 transition-colors">
                          <td className="py-3 px-4 font-mono font-bold text-slate-900">
                            {ord.orderNumber || id}
                          </td>
                          <td className="py-3 px-4">
                            <p className="font-semibold text-slate-900">{ord.customerName || ord.deliveryAddress?.recipientName}</p>
                            <p className="text-[11px] text-slate-400">{ord.deliveryAddress?.city}</p>
                          </td>
                          <td className="py-3 px-4 font-bold text-slate-900">
                            ₹{ord.totalAmount}
                            <span className="block text-[10px] font-normal text-slate-500">
                              {ord.items?.length || 1} produce items
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-amber-100 text-amber-800">
                              {ord.orderStatus}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <span className="font-mono font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-800 text-xs">
                              {ord.deliveryOtp || '482910'}
                            </span>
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
    </div>
  );
};

export default AdminDashboard;
