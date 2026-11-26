import React, { useState, useEffect } from 'react';
import api from '../services/api';
import {
  Truck,
  KeyRound,
  CheckCircle2,
  AlertCircle,
  MapPin,
  Phone,
  Package,
  ShoppingBag,
  RefreshCw,
  Search
} from 'lucide-react';

const DeliveryDispatchPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // OTP Verification Form
  const [selectedOrderId, setSelectedOrderId] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [verifying, setVerifying] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const fetchOrders = async () => {
    try {
      const res = await api.get('/orders/all').catch(() => api.get('/orders/farmer-orders'));
      const all = res.data || [];
      setOrders(all);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchOrders();
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setSuccessMessage('');
    setErrorMessage('');

    if (!selectedOrderId) {
      setErrorMessage('Please select or enter a valid Order ID');
      return;
    }

    if (!otpInput || otpInput.trim().length !== 6) {
      setErrorMessage('Please enter the complete 6-digit OTP provided by customer');
      return;
    }

    setVerifying(true);
    try {
      const res = await api.post(`/orders/${selectedOrderId}/verify-otp`, {
        otp: otpInput.trim()
      });

      setSuccessMessage(res.message || 'OTP successfully verified! Delivery confirmed.');
      setOtpInput('');
      setSelectedOrderId('');

      setOrders(
        orders.map((o) =>
          o._id === selectedOrderId || o.id === selectedOrderId
            ? { ...o, orderStatus: 'DELIVERED', paymentStatus: 'PAID' }
            : o
        )
      );
    } catch (err) {
      setErrorMessage(err.message || 'Incorrect OTP or verification failed.');
    } finally {
      setVerifying(false);
    }
  };

  const activeDeliveries = orders.filter(
    (o) => o.orderStatus === 'OUT_FOR_DELIVERY' || o.orderStatus === 'PACKED' || o.orderStatus === 'CONFIRMED'
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
              Delivery Dispatch & OTP Verification
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800 flex items-center gap-1">
              <Truck className="w-3.5 h-3.5" /> Doorstep Handover
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Secure delivery completion using the customer's secret 6-digit handover OTP
          </p>
        </div>

        <button
          onClick={handleRefresh}
          disabled={refreshing}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 shadow-sm transition-all"
        >
          <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin text-amber-600' : ''}`} />
          <span>Refresh Dispatches</span>
        </button>
      </div>

      {/* OTP Verification Interactive Console */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-800 space-y-6">
        <div>
          <h2 className="text-lg font-black flex items-center gap-2">
            <KeyRound className="w-5 h-5 text-amber-400" />
            <span>Verify Customer OTP for Final Handover</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Customer sees their 6-digit OTP on their Order Tracking page. Ask for this OTP before releasing produce.
          </p>
        </div>

        {successMessage && (
          <div className="p-4 bg-emerald-950/80 border border-emerald-600/80 rounded-2xl text-xs text-emerald-200 flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-400 mt-0.5" />
            <div>
              <p className="font-bold text-sm">Delivery Completed Successfully!</p>
              <p>{successMessage}</p>
            </div>
          </div>
        )}

        {errorMessage && (
          <div className="p-4 bg-red-950/80 border border-red-600/80 rounded-2xl text-xs text-red-200 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 shrink-0 text-red-400 mt-0.5" />
            <div>
              <p className="font-bold text-sm">Verification Failed</p>
              <p>{errorMessage}</p>
            </div>
          </div>
        )}

        <form onSubmit={handleVerifyOtp} className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
          <div className="sm:col-span-6">
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
              Select or Enter Order ID
            </label>
            <input
              type="text"
              required
              value={selectedOrderId}
              onChange={(e) => setSelectedOrderId(e.target.value)}
              placeholder="e.g. ord_101 or select from list below"
              className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm font-mono placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>

          <div className="sm:col-span-3">
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
              6-Digit Customer OTP
            </label>
            <input
              type="text"
              maxLength="6"
              required
              value={otpInput}
              onChange={(e) => setOtpInput(e.target.value)}
              placeholder="• • • • • •"
              className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-amber-400 text-lg font-mono font-bold tracking-widest text-center placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>

          <div className="sm:col-span-3">
            <button
              type="submit"
              disabled={verifying}
              className="w-full py-3 px-4 bg-amber-500 hover:bg-amber-400 text-slate-900 font-black text-xs uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {verifying ? (
                <span>Validating...</span>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Verify & Deliver</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Active Orders List for Verification */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden space-y-4">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Active Deliveries in Transit</h2>
            <p className="text-xs text-slate-500">Click on any order to instantly populate the OTP verification console</p>
          </div>
          <span className="text-xs font-bold text-slate-700 px-3 py-1 rounded-full bg-slate-100">
            {activeDeliveries.length} Pending Handover
          </span>
        </div>

        {loading ? (
          <div className="p-12 text-center text-slate-400">Loading active deliveries...</div>
        ) : activeDeliveries.length === 0 ? (
          <div className="p-12 text-center space-y-2">
            <Truck className="w-10 h-10 text-slate-300 mx-auto" />
            <p className="text-sm font-bold text-slate-700">All current harvest orders have been delivered!</p>
            <p className="text-xs text-slate-400">New orders placed by customers will automatically appear here.</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {activeDeliveries.map((ord) => {
              const id = ord._id || ord.id;
              const isSelected = selectedOrderId === id;
              return (
                <div
                  key={id}
                  onClick={() => setSelectedOrderId(id)}
                  className={`p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer transition-colors ${
                    isSelected ? 'bg-amber-50/70 border-l-4 border-amber-500' : 'hover:bg-slate-50/80'
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-3">
                      <span className="font-mono font-bold text-sm text-slate-900">{ord.orderNumber || id}</span>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-blue-100 text-blue-800">
                        {ord.orderStatus}
                      </span>
                      {ord.deliveryOtp && (
                        <span className="text-[11px] font-mono font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded">
                          (Demo OTP: {ord.deliveryOtp})
                        </span>
                      )}
                    </div>

                    <div className="text-xs text-slate-600 flex flex-wrap items-center gap-4">
                      <span className="font-semibold text-slate-900">
                        {ord.customerName || ord.deliveryAddress?.recipientName}
                      </span>
                      <span className="flex items-center gap-1">
                        <Phone className="w-3.5 h-3.5 text-slate-400" />
                        {ord.customerPhone || ord.deliveryAddress?.phone || '9123456780'}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        {ord.deliveryAddress?.street}, {ord.deliveryAddress?.city}
                      </span>
                    </div>

                    <p className="text-[11px] text-slate-500">
                      Produce: {ord.items?.map((it) => `${it.productName} (${it.quantity} ${it.unit})`).join(', ')}
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-lg font-black text-slate-900 block">₹{ord.totalAmount}</span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedOrderId(id);
                        if (ord.deliveryOtp) setOtpInput(ord.deliveryOtp);
                      }}
                      className="mt-1 px-3 py-1 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs rounded-lg transition-colors shadow-sm"
                    >
                      Verify This Order
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default DeliveryDispatchPage;
