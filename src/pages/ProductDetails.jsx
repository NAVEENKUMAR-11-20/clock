import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingBag, ArrowLeft, Minus, Plus, ShieldCheck, Truck, Clock as ClockIcon } from 'lucide-react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import { useOrder } from '../context/OrderContext';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [similarProducts, setSimilarProducts] = useState([]);

  useEffect(() => {
    // Scroll to top when product changes
    window.scrollTo(0, 0);
    
    const currentProduct = products.find(p => p.id === id);
    if (currentProduct) {
      setProduct(currentProduct);
      
      // Find similar products based on category, excluding current
      const similar = products
        .filter(p => p.category === currentProduct.category && p.id !== id)
        .slice(0, 4);
      
      // If not enough similar by category, just add some random ones
      if (similar.length < 4) {
        const more = products
          .filter(p => p.id !== id && !similar.find(s => s.id === p.id))
          .slice(0, 4 - similar.length);
        setSimilarProducts([...similar, ...more]);
      } else {
        setSimilarProducts(similar);
      }
    }
  }, [id]);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-luxury-black">
        <div className="text-center">
          <h2 className="text-2xl font-serif text-luxury-white mb-4">Product Not Found</h2>
          <Link to="/products" className="text-luxury-green hover:underline uppercase tracking-wider text-sm">
            Return to Collection
          </Link>
        </div>
      </div>
    );
  }

  const { openOrderModal } = useOrder();

  const handleOrderClick = () => {
    openOrderModal(product, quantity);
  };

  return (
    <div className="min-h-screen bg-luxury-black pt-8 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back navigation */}
        <Link to="/products" className="inline-flex items-center space-x-2 text-luxury-white/60 hover:text-luxury-green transition-colors mb-10 text-sm uppercase tracking-wider">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Collection</span>
        </Link>

        {/* Product Details Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          
          {/* Image Gallery (Single Image for now) */}
          <div className="relative aspect-square bg-[#111] border border-white/5 rounded-xl overflow-hidden group">
            <img 
              src={product.image} 
              alt={product.name}
              loading="eager"
              onError={(e) => { e.target.onerror = null; e.target.src = "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=800&auto=format&fit=crop"; }}
              className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
            {product.offerPrice < product.price && (
              <div className="absolute top-6 left-6 bg-luxury-green text-luxury-black text-sm font-bold uppercase tracking-widest px-4 py-2">
                Sale
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="flex flex-col justify-center">
            <div className="text-luxury-green/80 text-sm uppercase tracking-[0.2em] mb-4 font-semibold">
              {product.category}
            </div>
            
            <h1 className="text-4xl md:text-5xl font-serif text-luxury-white mb-6 leading-tight">
              {product.name}
            </h1>
            
            <div className="flex items-center space-x-4 mb-8 pb-8 border-b border-white/10">
              <span className="text-3xl font-serif text-luxury-green">${product.offerPrice}</span>
              {product.offerPrice < product.price && (
                <span className="text-xl text-luxury-white/40 line-through">${product.price}</span>
              )}
            </div>

            {/* Model Number & Specifications (Clearly visible) */}
            <div className="bg-luxury-gray/40 border border-luxury-green/20 p-6 rounded-lg mb-8">
              <h3 className="text-luxury-white uppercase tracking-widest text-sm font-semibold mb-4 pb-2 border-b border-white/10">Specifications</h3>
              <div className="grid grid-cols-2 gap-y-4">
                <div>
                  <p className="text-luxury-white/50 text-xs uppercase tracking-wider mb-1">Model Number</p>
                  <p className="text-luxury-green font-mono text-lg">{product.modelNo}</p>
                </div>
                <div>
                  <p className="text-luxury-white/50 text-xs uppercase tracking-wider mb-1">Dimensions</p>
                  <p className="text-luxury-white">{product.size}</p>
                </div>
                <div>
                  <p className="text-luxury-white/50 text-xs uppercase tracking-wider mb-1">Movement</p>
                  <p className="text-luxury-white">Silent Sweep</p>
                </div>
                <div>
                  <p className="text-luxury-white/50 text-xs uppercase tracking-wider mb-1">Material</p>
                  <p className="text-luxury-white">Premium Alloy</p>
                </div>
              </div>
            </div>

            <div className="mb-10">
              <h3 className="text-luxury-white uppercase tracking-widest text-sm font-semibold mb-3">Description</h3>
              <p className="text-luxury-white/70 leading-relaxed font-light text-lg">
                {product.description}
              </p>
            </div>

            {/* Quantity Selector UI */}
            <div className="flex flex-col sm:flex-row items-center gap-6 mb-10">
              <div className="flex items-center border border-white/20 rounded-lg overflow-hidden h-14 w-full sm:w-auto">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-5 text-luxury-white/60 hover:text-luxury-green hover:bg-white/5 h-full transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <div className="w-16 text-center font-semibold text-lg">{quantity}</div>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-5 text-luxury-white/60 hover:text-luxury-green hover:bg-white/5 h-full transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              
              {/* WhatsApp Order Button UI */}
              <button 
                onClick={handleOrderClick}
                className="btn-primary flex-1 h-14 flex items-center justify-center space-x-3 w-full"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>Order via WhatsApp</span>
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-white/10">
              <div className="flex items-center space-x-3">
                <ShieldCheck className="w-6 h-6 text-luxury-green" />
                <span className="text-xs text-luxury-white/60 uppercase tracking-wider">Premium Quality</span>
              </div>
              <div className="flex items-center space-x-3">
                <Truck className="w-6 h-6 text-luxury-green" />
                <span className="text-xs text-luxury-white/60 uppercase tracking-wider">Secure Shipping</span>
              </div>
              <div className="flex items-center space-x-3">
                <ClockIcon className="w-6 h-6 text-luxury-green" />
                <span className="text-xs text-luxury-white/60 uppercase tracking-wider">1 Year Warranty</span>
              </div>
            </div>

          </div>
        </div>

        {/* Similar Products Section */}
        {similarProducts.length > 0 && (
          <div className="border-t border-white/10 pt-20">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="text-3xl font-serif text-luxury-white mb-2">You May Also Like</h2>
                <div className="w-16 h-1 bg-luxury-green"></div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {similarProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default ProductDetails;
