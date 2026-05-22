import { useState, useEffect } from 'react';
import { useOrder } from '../context/OrderContext';
import { X, ArrowLeft, Clock, User, MapPin, ClipboardList, CheckCircle } from 'lucide-react';

const OrderModal = () => {
  const {
    isOpen,
    activeProduct,
    defaultQuantity,
    step,
    phoneNumber,
    pastOrders,
    closeOrderModal,
    handlePhoneSubmit,
    submitOrder,
  } = useOrder();

  const [phoneInput, setPhoneInput] = useState('');
  const [form, setForm] = useState({
    customerName: '',
    address: '',
    quantity: 1,
    note: '',
  });

  useEffect(() => {
    if (isOpen) {
      setPhoneInput('');
      setForm({
        customerName: '',
        address: '',
        quantity: defaultQuantity,
        note: '',
      });
    }
  }, [isOpen, defaultQuantity]);

  if (!isOpen || !activeProduct) return null;

  const handleNextStep = (e) => {
    e.preventDefault();
    if (!phoneInput.trim()) return;
    handlePhoneSubmit(phoneInput.trim());
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!form.customerName.trim() || !form.address.trim()) return;
    submitOrder(form);
  };

  const inputCls = "w-full bg-luxury-black border border-white/10 rounded-lg px-4 py-2.5 text-luxury-white placeholder:text-luxury-white/20 focus:outline-none focus:border-luxury-green focus:ring-1 focus:ring-luxury-green transition-all text-sm";
  const labelCls = "block text-luxury-white/60 text-xs uppercase tracking-widest mb-1.5 font-semibold";

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="glass-card border border-luxury-green/20 max-w-lg w-full p-6 md:p-8 relative shadow-2xl overflow-y-auto max-h-[90vh] text-luxury-white">
        
        {/* Close Button */}
        <button
          onClick={closeOrderModal}
          className="absolute right-4 top-4 text-luxury-white/40 hover:text-luxury-green transition-colors p-1"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Modal Header */}
        <div className="mb-6 pb-4 border-b border-white/5 pr-8">
          <div className="text-luxury-green/80 text-xs uppercase tracking-[0.2em] font-semibold mb-1">
            Showroom Order
          </div>
          <h2 className="text-2xl font-serif text-luxury-white leading-tight">
            {activeProduct.name}
          </h2>
          <p className="text-luxury-white/40 text-xs font-mono mt-1">
            Model: {activeProduct.modelNo} &bull; Size: {activeProduct.size}
          </p>
        </div>

        {/* Step 1: Phone Number Input */}
        {step === 1 && (
          <form onSubmit={handleNextStep} className="space-y-5">
            <div>
              <label className={labelCls}>Phone Number</label>
              <input
                type="tel"
                value={phoneInput}
                onChange={(e) => setPhoneInput(e.target.value)}
                placeholder="Enter your phone number..."
                required
                className={inputCls}
              />
              <p className="text-luxury-white/30 text-[10px] mt-1.5 uppercase tracking-wider">
                We use your phone number to check order status and history.
              </p>
            </div>
            
            <button type="submit" className="w-full btn-primary py-3 flex items-center justify-center space-x-2">
              <span>Continue to Checkout</span>
            </button>
          </form>
        )}

        {/* Step 2: Customer Order Form */}
        {step === 2 && (
          <form onSubmit={handleFormSubmit} className="space-y-5">
            
            {/* Past Orders History Section */}
            {pastOrders.length > 0 && (
              <div className="bg-[#06241a] border border-luxury-green/20 rounded-lg p-4 mb-4 max-h-[160px] overflow-y-auto">
                <div className="flex items-center space-x-2 mb-3 pb-1 border-b border-luxury-green/10">
                  <Clock className="w-4 h-4 text-luxury-green" />
                  <h3 className="text-xs uppercase tracking-wider text-luxury-green font-semibold">Your Previous Order History</h3>
                </div>
                <div className="space-y-3">
                  {pastOrders.map((ord) => (
                    <div key={ord.id} className="text-xs flex justify-between items-start">
                      <div>
                        <p className="font-semibold text-luxury-white">{ord.productName} ({ord.modelNo})</p>
                        <p className="text-[10px] text-luxury-white/45">Qty: {ord.quantity} &bull; {ord.date}</p>
                      </div>
                      <span className={`px-2 py-0.5 rounded-[4px] text-[10px] font-semibold uppercase tracking-wider ${
                        ord.status === 'Pending' ? 'bg-amber-500/10 text-amber-400' :
                        ord.status === 'Completed' ? 'bg-luxury-green/15 text-luxury-green' :
                        'bg-red-500/10 text-red-400'
                      }`}>
                        {ord.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Form Fields */}
            <div className="space-y-4">
              <div>
                <label className={labelCls}>Customer Name</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-luxury-green/50" />
                  <input
                    type="text"
                    value={form.customerName}
                    onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                    placeholder="Enter your full name..."
                    required
                    className={inputCls + " pl-10"}
                  />
                </div>
              </div>

              <div>
                <label className={labelCls}>Delivery Address</label>
                <div className="relative">
                  <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-luxury-green/50" />
                  <input
                    type="text"
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    placeholder="Street, City, State..."
                    required
                    className={inputCls + " pl-10"}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Quantity</label>
                  <input
                    type="number"
                    min="1"
                    value={form.quantity}
                    onChange={(e) => setForm({ ...form, quantity: parseInt(e.target.value) || 1 })}
                    required
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Phone Number</label>
                  <input
                    type="text"
                    value={phoneNumber}
                    disabled
                    className={inputCls + " opacity-50 cursor-not-allowed"}
                  />
                </div>
              </div>

              <div>
                <label className={labelCls}>Additional Note (Optional)</label>
                <div className="relative">
                  <ClipboardList className="absolute left-3.5 top-3.5 w-4 h-4 text-luxury-green/50" />
                  <textarea
                    value={form.note}
                    onChange={(e) => setForm({ ...form, note: e.target.value })}
                    placeholder="Special requests or instructions..."
                    rows={2}
                    className={inputCls + " pl-10 resize-none"}
                  />
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex space-x-3 pt-3 border-t border-white/5">
              <button
                type="submit"
                className="btn-primary flex-1 py-3 text-center flex items-center justify-center space-x-2"
              >
                <CheckCircle className="w-4 h-4" />
                <span>Submit & Order via WhatsApp</span>
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};

export default OrderModal;
