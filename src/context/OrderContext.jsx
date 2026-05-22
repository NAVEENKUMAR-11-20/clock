import { createContext, useContext, useState } from 'react';

// Provide safe defaults so useOrder never returns undefined
const OrderContext = createContext({
  isOpen: false,
  activeProduct: null,
  defaultQuantity: 1,
  step: 1,
  phoneNumber: '',
  pastOrders: [],
  openOrderModal: () => {},
  closeOrderModal: () => {},
  handlePhoneSubmit: () => {},
  submitOrder: () => {},
});

export const useOrder = () => useContext(OrderContext);

export const OrderProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState(null);
  const [defaultQuantity, setDefaultQuantity] = useState(1);
  const [step, setStep] = useState(1); // 1 = Phone Number, 2 = Order Details
  const [phoneNumber, setPhoneNumber] = useState('');
  const [pastOrders, setPastOrders] = useState([]);

  const openOrderModal = (product, quantity = 1) => {
    setActiveProduct(product);
    setDefaultQuantity(quantity);
    setStep(1);
    setPhoneNumber('');
    setPastOrders([]);
    setIsOpen(true);
  };

  const closeOrderModal = () => {
    setIsOpen(false);
    setActiveProduct(null);
    setDefaultQuantity(1);
  };

  // Helper to fetch orders for a specific phone number
  const checkPastOrders = (phone) => {
    const allOrders = JSON.parse(localStorage.getItem('lumiere_orders') || '[]');
    const filtered = allOrders.filter(o => o.phoneNumber === phone);
    setPastOrders(filtered);
  };

  const handlePhoneSubmit = (phone) => {
    setPhoneNumber(phone);
    checkPastOrders(phone);
    setStep(2);
  };

  const submitOrder = (details) => {
    const allOrders = JSON.parse(localStorage.getItem('lumiere_orders') || '[]');
    
    const newOrder = {
      id: 'ORD-' + Date.now(),
      phoneNumber: phoneNumber,
      customerName: details.customerName,
      address: details.address,
      productName: activeProduct.name,
      modelNo: activeProduct.modelNo,
      size: activeProduct.size,
      price: activeProduct.offerPrice,
      image: activeProduct.image,
      quantity: parseInt(details.quantity) || 1,
      note: details.note || 'None',
      date: new Date().toLocaleDateString(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'Pending',
    };

    allOrders.push(newOrder);
    localStorage.setItem('lumiere_orders', JSON.stringify(allOrders));

    // Format WhatsApp message
    const waText = `Hello, I want to order this clock.%0A%0A` +
      `*Customer Name:* ${newOrder.customerName}%0A` +
      `*Phone Number:* ${newOrder.phoneNumber}%0A` +
      `*Address:* ${newOrder.address}%0A%0A` +
      `*Product Name:* ${newOrder.productName}%0A` +
      `*Model Number:* ${newOrder.modelNo}%0A` +
      `*Size:* ${newOrder.size}%0A` +
      `*Price:* $${newOrder.price}%0A` +
      `*Quantity:* ${newOrder.quantity}%0A` +
      `*Note:* ${newOrder.note}%0A%0A` +
      `Please confirm availability.`;

    const whatsappUrl = `https://wa.me/?text=${waText}`;
    window.open(whatsappUrl, '_blank');
    
    closeOrderModal();
  };

  return (
    <OrderContext.Provider value={{
      isOpen,
      activeProduct,
      defaultQuantity,
      step,
      phoneNumber,
      pastOrders,
      openOrderModal,
      closeOrderModal,
      handlePhoneSubmit,
      submitOrder,
    }}>
      {children}
    </OrderContext.Provider>
  );
};
