import { useState } from 'react';
import { Phone, Search, Clock, Package, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const FALLBACK_IMG = "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=200&auto=format&fit=crop";

// Sample orders to seed localStorage if empty
const sampleOrders = [
  {
    id: 'ORD-1001',
    customerName: 'Rahul Sharma',
    phoneNumber: '9876543210',
    address: '42 MG Road, Mumbai',
    productName: 'Obsidian Classic',
    modelNo: '1221',
    size: '300 x 300 MM',
    price: 89,
    image: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=800&auto=format&fit=crop',
    quantity: 1,
    note: 'Gift wrap please.',
    date: '5/19/2026',
    time: '02:24 PM',
    status: 'Completed',
  },
  {
    id: 'ORD-1002',
    customerName: 'Rahul Sharma',
    phoneNumber: '9876543210',
    address: '42 MG Road, Mumbai',
    productName: 'Aurora Bronze',
    modelNo: '1211',
    size: '300 x 300 MM',
    price: 125,
    image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=800&auto=format&fit=crop',
    quantity: 2,
    note: 'Call before delivery.',
    date: '5/20/2026',
    time: '09:12 AM',
    status: 'Pending',
  },
  {
    id: 'ORD-1003',
    customerName: 'Priya Patel',
    phoneNumber: '9988776655',
    address: '15 Lajpat Nagar, Delhi',
    productName: 'Silver Frost Elite',
    modelNo: '1231',
    size: '310 x 310 MM',
    price: 110,
    image: 'https://images.unsplash.com/photo-1616117959757-b98f4ae5e994?w=800&auto=format&fit=crop',
    quantity: 1,
    note: 'None',
    date: '5/20/2026',
    time: '10:45 AM',
    status: 'Pending',
  }
];

const OrderHistory = () => {
  const [phoneInput, setPhoneInput] = useState('');
  const [searched, setSearched] = useState(false);
  const [orders, setOrders] = useState([]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!phoneInput.trim()) return;

    // Seed sample data if localStorage is empty
    const existing = localStorage.getItem('lumiere_orders');
    if (!existing) {
      localStorage.setItem('lumiere_orders', JSON.stringify(sampleOrders));
    }

    const allOrders = JSON.parse(localStorage.getItem('lumiere_orders') || '[]');
    const matched = allOrders.filter(o => o.phoneNumber === phoneInput.trim());
    setOrders(matched);
    setSearched(true);
  };

  return (
    <div className="min-h-screen bg-luxury-black pt-10 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-serif text-luxury-white mb-4">Order History</h1>
          <div className="w-24 h-1 bg-luxury-green mx-auto mb-6"></div>
          <p className="text-luxury-white/60 max-w-xl mx-auto">
            Enter your mobile number to view your previous orders and track their status.
          </p>
        </div>

        {/* Phone Search Form */}
        <motion.form
          onSubmit={handleSearch}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card border border-luxury-green/20 p-6 mb-10"
        >
          <label className="block text-luxury-white/60 text-xs uppercase tracking-widest mb-3 font-semibold">
            Mobile Number
          </label>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-luxury-green/50" />
              <input
                type="tel"
                value={phoneInput}
                onChange={(e) => setPhoneInput(e.target.value)}
                placeholder="Enter your mobile number..."
                required
                className="w-full bg-luxury-black border border-white/10 rounded-lg pl-11 pr-4 py-3 text-luxury-white placeholder:text-luxury-white/20 focus:outline-none focus:border-luxury-green focus:ring-1 focus:ring-luxury-green transition-all text-sm"
              />
            </div>
            <button type="submit" className="btn-primary flex items-center justify-center space-x-2 px-8 py-3">
              <Search className="w-4 h-4" />
              <span>Search Orders</span>
            </button>
          </div>
        </motion.form>

        {/* Results */}
        {searched && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            {orders.length > 0 ? (
              <>
                {/* Summary header */}
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/5">
                  <div>
                    <p className="text-luxury-white text-sm font-semibold">
                      Showing {orders.length} order{orders.length > 1 ? 's' : ''} for
                    </p>
                    <p className="text-luxury-green font-mono text-lg">{phoneInput}</p>
                  </div>
                  <button
                    onClick={() => { setSearched(false); setPhoneInput(''); setOrders([]); }}
                    className="text-luxury-white/40 text-xs uppercase tracking-wider hover:text-luxury-green transition-colors"
                  >
                    Clear
                  </button>
                </div>

                {/* Order Cards */}
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div key={order.id} className="glass-card border border-luxury-green/10 hover:border-luxury-green/25 transition-all duration-300 overflow-hidden">
                      <div className="flex flex-col sm:flex-row">
                        
                        {/* Product Image */}
                        <div className="sm:w-32 h-32 sm:h-auto flex-shrink-0 bg-[#0a2018]">
                          <img
                            src={order.image || FALLBACK_IMG}
                            alt={order.productName}
                            className="w-full h-full object-cover"
                            onError={(e) => { e.target.src = FALLBACK_IMG; }}
                          />
                        </div>

                        {/* Order Details */}
                        <div className="flex-1 p-5">
                          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                            <div>
                              <h3 className="text-lg font-serif text-luxury-white">{order.productName}</h3>
                              <p className="text-luxury-green font-mono text-xs mt-0.5">Model: {order.modelNo}</p>
                            </div>
                            <span className={`self-start px-3 py-1 rounded text-[10px] font-bold uppercase tracking-widest ${
                              order.status === 'Pending' ? 'bg-amber-500/15 text-amber-400' :
                              order.status === 'Completed' ? 'bg-luxury-green/15 text-luxury-green' :
                              'bg-red-500/15 text-red-400'
                            }`}>
                              {order.status}
                            </span>
                          </div>

                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                            <div>
                              <p className="text-luxury-white/40 uppercase tracking-wider mb-0.5">Size</p>
                              <p className="text-luxury-white/80">{order.size}</p>
                            </div>
                            <div>
                              <p className="text-luxury-white/40 uppercase tracking-wider mb-0.5">Price</p>
                              <p className="text-luxury-green font-semibold">${order.price}</p>
                            </div>
                            <div>
                              <p className="text-luxury-white/40 uppercase tracking-wider mb-0.5">Quantity</p>
                              <p className="text-luxury-white/80">{order.quantity}</p>
                            </div>
                            <div>
                              <p className="text-luxury-white/40 uppercase tracking-wider mb-0.5">Order Date</p>
                              <p className="text-luxury-white/80">{order.date}</p>
                            </div>
                          </div>

                          <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/5">
                            <p className="text-luxury-white/30 text-[10px] font-mono uppercase tracking-wider">{order.id}</p>
                            <p className="text-luxury-white/50 text-xs">Total: <span className="text-luxury-green font-bold">${order.price * order.quantity}</span></p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              /* No orders found */
              <div className="glass-card border border-luxury-green/10 p-12 text-center">
                <AlertCircle className="w-14 h-14 text-luxury-green/30 mx-auto mb-4" />
                <h3 className="text-xl font-serif text-luxury-white mb-2">No Order History Found</h3>
                <p className="text-luxury-white/40 text-sm max-w-sm mx-auto">
                  No order history found for this mobile number. Please check the number or place your first order.
                </p>
              </div>
            )}
          </motion.div>
        )}

        {/* Not searched yet - show empty state */}
        {!searched && (
          <div className="text-center py-12 text-luxury-white/20">
            <Clock className="w-16 h-16 mx-auto mb-4 opacity-30 text-luxury-green/30" />
            <p className="text-sm">Enter your mobile number above to view your order history.</p>
          </div>
        )}

      </div>
    </div>
  );
};

export default OrderHistory;
