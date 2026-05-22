import { Link } from 'react-router-dom';
import { ShoppingBag, Eye } from 'lucide-react';
import { motion } from 'framer-motion';
import { useOrder } from '../context/OrderContext';

const FALLBACK = "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=800&auto=format&fit=crop";

const ProductCard = ({ product }) => {
  const { openOrderModal } = useOrder();

  const handleOrderClick = (e) => {
    e.preventDefault();
    openOrderModal(product, 1);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass-card group flex flex-col overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-luxury-green/10"
    >
      <div className="relative aspect-square overflow-hidden bg-[#0a2018]">
        <img 
          src={product.image} 
          alt={product.name} 
          loading="lazy"
          onError={(e) => { e.target.onerror = null; e.target.src = FALLBACK; }}
          className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
          <Link to={`/product/${product.id}`} className="bg-luxury-white text-luxury-black p-3 rounded-full hover:bg-luxury-green transition-colors">
            <Eye className="w-5 h-5" />
          </Link>
          <button onClick={handleOrderClick} className="bg-luxury-green text-luxury-black p-3 rounded-full hover:bg-luxury-white transition-colors">
            <ShoppingBag className="w-5 h-5" />
          </button>
        </div>
        {product.offerPrice < product.price && (
          <div className="absolute top-4 left-4 bg-luxury-green text-luxury-black text-xs font-bold uppercase tracking-wider px-3 py-1">
            Sale
          </div>
        )}
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <div className="text-luxury-green/80 text-xs uppercase tracking-widest mb-2 font-semibold">
          {product.category}
        </div>
        <h3 className="text-xl font-serif text-luxury-white mb-2">{product.name}</h3>
        
        {/* Model Number explicitly visible */}
        <div className="bg-luxury-black border border-white/10 px-3 py-2 rounded mb-4 mt-auto">
          <p className="text-luxury-white/60 text-xs uppercase tracking-wider mb-1">Model Number</p>
          <p className="text-luxury-green font-mono tracking-widest">{product.modelNo}</p>
        </div>
        
        <div className="flex justify-between items-end mb-6">
          <div>
            <p className="text-luxury-white/50 text-sm mb-1">{product.size}</p>
            <div className="flex items-center space-x-2">
              <span className="text-2xl font-serif text-luxury-green">${product.offerPrice}</span>
              {product.offerPrice < product.price && (
                <span className="text-sm text-luxury-white/40 line-through">${product.price}</span>
              )}
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-3 mt-auto">
          <Link to={`/product/${product.id}`} className="btn-outline text-center !px-2">
            Details
          </Link>
          <button onClick={handleOrderClick} className="btn-primary text-center flex items-center justify-center space-x-1 !px-2">
            <span>Order</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
