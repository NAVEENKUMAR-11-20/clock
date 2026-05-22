import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ShoppingBag, Eye, Trash2, Edit2, AlertCircle } from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout';

const sampleOrders = [
  {
    id: 'ORD-1001',
    customerName: 'John Doe',
    phoneNumber: '+15550199',
    productName: 'Obsidian Classic',
    modelNo: '1221',
    size: '300 x 300 MM',
    price: 89,
    quantity: 1,
    note: 'Leave at front door.',
    date: '2026-05-19',
    time: '14:24',
    status: 'Completed',
  },
  {
    id: 'ORD-1002',
    customerName: 'Sarah Jenkins',
    phoneNumber: '+15550188',
    productName: 'Aurora Bronze',
    modelNo: '1211',
    size: '300 x 300 MM',
    price: 125,
    quantity: 2,
    note: 'Please wrap as gift.',
    date: '2026-05-20',
    time: '09:12',
    status: 'Pending',
  },
  {
    id: 'ORD-1003',
    customerName: 'Michael Chang',
    phoneNumber: '+15550199',
    productName: 'Silver Frost Elite',
    modelNo: '1231',
    size: '310 x 310 MM',
    price: 110,
    quantity: 1,
    note: 'Call before delivery.',
    date: '2026-05-20',
    time: '10:45',
    status: 'Pending',
  }
];

const AdminOrders = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [searchPhone, setSearchPhone] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    if (sessionStorage.getItem('adminAuth') !== 'true') {
      navigate('/admin-login');
    }

    // Initialize with sample orders if none exist in localStorage
    const saved = localStorage.getItem('lumiere_orders');
    if (!saved) {
      localStorage.setItem('lumiere_orders', JSON.stringify(sampleOrders));
      setOrders(sampleOrders);
    } else {
      setOrders(JSON.parse(saved));
    }
  }, [navigate]);

  const updateOrderStatus = (orderId, newStatus) => {
    const updated = orders.map(o => {
      if (o.id === orderId) {
        return { ...o, status: newStatus };
      }
      return o;
    });
    setOrders(updated);
    localStorage.setItem('lumiere_orders', JSON.stringify(updated));
    if (selectedOrder && selectedOrder.id === orderId) {
      setSelectedOrder({ ...selectedOrder, status: newStatus });
    }
  };

  const deleteOrder = (orderId) => {
    if (window.confirm('Are you sure you want to delete this order?')) {
      const updated = orders.filter(o => o.id !== orderId);
      setOrders(updated);
      localStorage.setItem('lumiere_orders', JSON.stringify(updated));
      setSelectedOrder(null);
    }
  };

  const filteredOrders = orders.filter(o => 
    o.phoneNumber.toLowerCase().includes(searchPhone.toLowerCase())
  );

  return (
    <AdminLayout>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-serif text-luxury-white mb-1">Customer Orders</h1>
          <p className="text-luxury-white/40 text-sm uppercase tracking-[0.2em] font-semibold">Track and manage your showroom orders</p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-luxury-green/50" />
        <input
          type="text"
          placeholder="Search orders by customer phone number..."
          value={searchPhone}
          onChange={(e) => setSearchPhone(e.target.value)}
          className="w-full bg-luxury-black border border-white/10 rounded-lg pl-11 pr-4 py-3 text-luxury-white placeholder:text-luxury-white/30 focus:outline-none focus:border-luxury-green focus:ring-1 focus:ring-luxury-green transition-all text-sm"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Orders Table/List */}
        <div className="lg:col-span-2">
          <div className="glass-card border border-luxury-green/10 overflow-hidden shadow-xl shadow-black/45">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-white/10 bg-luxury-black/60 text-luxury-white/60">
                    <th className="px-5 py-4 font-semibold uppercase tracking-widest text-xs">Customer</th>
                    <th className="px-4 py-4 font-semibold uppercase tracking-widest text-xs">Product</th>
                    <th className="px-4 py-4 font-semibold uppercase tracking-widest text-xs">Qty</th>
                    <th className="px-4 py-4 font-semibold uppercase tracking-widest text-xs">Date</th>
                    <th className="px-4 py-4 font-semibold uppercase tracking-widest text-xs">Status</th>
                    <th className="px-5 py-4 font-semibold uppercase tracking-widest text-xs text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-luxury-white/80">
                  {filteredOrders.map((o) => (
                    <tr key={o.id} className="hover:bg-luxury-green/5 transition-colors cursor-pointer" onClick={() => setSelectedOrder(o)}>
                      <td className="px-5 py-4">
                        <p className="font-semibold text-luxury-white">{o.customerName}</p>
                        <p className="text-xs text-luxury-white/40">{o.phoneNumber}</p>
                      </td>
                      <td className="px-4 py-4">
                        <p className="font-medium text-luxury-white">{o.productName}</p>
                        <p className="text-xs text-luxury-green font-mono">Mod: {o.modelNo}</p>
                      </td>
                      <td className="px-4 py-4 font-bold text-luxury-white">
                        {o.quantity}
                      </td>
                      <td className="px-4 py-4 text-xs text-luxury-white/60">
                        {o.date}
                      </td>
                      <td className="px-4 py-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider ${
                          o.status === 'Pending' ? 'bg-amber-500/15 text-amber-400' :
                          o.status === 'Completed' ? 'bg-luxury-green/15 text-luxury-green' :
                          'bg-red-500/15 text-red-400'
                        }`}>
                          {o.status}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-right" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-end space-x-2">
                          <button
                            onClick={() => setSelectedOrder(o)}
                            className="p-1.5 rounded bg-luxury-white/5 text-luxury-white/60 hover:text-luxury-green transition-colors"
                            title="View Details"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => deleteOrder(o.id)}
                            className="p-1.5 rounded bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredOrders.length === 0 && (
                    <tr>
                      <td colSpan={6} className="text-center py-16 text-luxury-white/30">
                        No orders found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Order Details Panel */}
        <div className="lg:col-span-1">
          {selectedOrder ? (
            <div className="glass-card border border-luxury-green/15 p-6 sticky top-24 shadow-2xl">
              <div className="flex items-center justify-between mb-5 pb-3 border-b border-white/5">
                <h2 className="text-lg font-serif text-luxury-white">Order Details</h2>
                <span className="text-xs text-luxury-green font-mono font-semibold">{selectedOrder.id}</span>
              </div>

              <div className="space-y-4 text-sm">
                <div>
                  <p className="text-luxury-white/40 text-[10px] uppercase tracking-wider font-semibold">Customer Info</p>
                  <p className="text-luxury-white font-semibold text-base mt-0.5">{selectedOrder.customerName}</p>
                  <p className="text-luxury-green font-mono">{selectedOrder.phoneNumber}</p>
                </div>

                <div>
                  <p className="text-luxury-white/40 text-[10px] uppercase tracking-wider font-semibold">Delivery Address</p>
                  <p className="text-luxury-white/80 mt-0.5 leading-relaxed">{selectedOrder.address}</p>
                </div>

                <div>
                  <p className="text-luxury-white/40 text-[10px] uppercase tracking-wider font-semibold">Product Details</p>
                  <p className="text-luxury-white font-semibold mt-0.5">{selectedOrder.productName}</p>
                  <p className="text-xs text-luxury-white/60">Size: {selectedOrder.size} &bull; Model No: {selectedOrder.modelNo}</p>
                  <p className="text-xs text-luxury-green font-semibold mt-1">Price: ${selectedOrder.price} &bull; Qty: {selectedOrder.quantity}</p>
                  <p className="text-sm font-bold text-luxury-white mt-1.5">Total Value: ${selectedOrder.price * selectedOrder.quantity}</p>
                </div>

                {selectedOrder.note && selectedOrder.note !== 'None' && (
                  <div>
                    <p className="text-luxury-white/40 text-[10px] uppercase tracking-wider font-semibold">Note from Customer</p>
                    <p className="text-luxury-white/70 italic mt-0.5">"{selectedOrder.note}"</p>
                  </div>
                )}

                <div>
                  <p className="text-luxury-white/40 text-[10px] uppercase tracking-wider font-semibold">Order Date/Time</p>
                  <p className="text-luxury-white/75 mt-0.5">{selectedOrder.date} &bull; {selectedOrder.time}</p>
                </div>

                <div className="pt-4 border-t border-white/5">
                  <p className="text-luxury-white/40 text-[10px] uppercase tracking-wider font-semibold mb-2">Update Status</p>
                  <div className="grid grid-cols-3 gap-2">
                    {['Pending', 'Completed', 'Cancelled'].map((status) => (
                      <button
                        key={status}
                        onClick={() => updateOrderStatus(selectedOrder.id, status)}
                        className={`py-1.5 px-2 rounded text-xs font-semibold uppercase tracking-wider transition-all ${
                          selectedOrder.status === status
                            ? status === 'Pending' ? 'bg-amber-500 text-black' :
                              status === 'Completed' ? 'bg-luxury-green text-black' :
                              'bg-red-500 text-white'
                            : 'bg-luxury-white/5 text-luxury-white/60 hover:bg-white/10'
                        }`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="glass-card border border-luxury-green/10 p-8 text-center text-luxury-white/30 sticky top-24">
              <ShoppingBag className="w-12 h-12 mx-auto mb-3 opacity-30 text-luxury-green/40" />
              <p className="text-sm">Select an order from the list to view its complete details and manage delivery status.</p>
            </div>
          )}
        </div>

      </div>
    </AdminLayout>
  );
};

export default AdminOrders;
