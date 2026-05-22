import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

const Home = () => {
  const featuredProducts = products.filter(p => p.featured).slice(0, 3);
  const trendingProducts = products.filter(p => p.trending).slice(0, 4);

  return (
    <div className="min-h-screen bg-luxury-black">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=1600&auto=format&fit=crop"
            alt="Luxury Wall Clock" 
            className="w-full h-full object-cover object-center opacity-40"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/50 to-transparent"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <h4 className="text-luxury-green tracking-[0.3em] uppercase text-sm mb-6 font-semibold">Lumière Collection</h4>
            <h1 className="text-5xl md:text-7xl font-serif text-luxury-white mb-6 leading-tight">
              Timeless Elegance <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-luxury-green-light via-luxury-green to-luxury-green-dark">For Every Wall</span>
            </h1>
            <p className="text-lg text-luxury-white/70 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
              Discover premium clocks with beautiful designs and perfect finishing. Elevate your space with our masterfully crafted timepieces.
            </p>
            <Link to="/products" className="btn-primary inline-flex items-center space-x-2 text-base px-8 py-4">
              <span>Explore Collection</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Clocks */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/5">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif text-luxury-white mb-4">Featured Timepieces</h2>
          <div className="w-24 h-1 bg-luxury-green mx-auto"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Offer Banner */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-luxury-gray z-0"></div>
        <div className="absolute inset-0 opacity-10 bg-cover bg-fixed" style={{backgroundImage: "url('https://images.unsplash.com/photo-1508688487771-6c2e36601b5f?w=1200&auto=format&fit=crop')"}}></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-serif text-luxury-green mb-6">Exclusive Showroom Offer</h2>
          <p className="text-xl text-luxury-white/80 mb-8 max-w-2xl mx-auto">
            Experience our premium collection with an exclusive 20% discount on all modern minimalist designs this season.
          </p>
          <Link to="/products" className="btn-outline inline-block text-base px-8 py-4 border-2">
            Claim Offer Now
          </Link>
        </div>
      </section>

      {/* Trending Collections */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/5">
        <div className="flex justify-between items-end mb-12 border-b border-white/10 pb-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-serif text-luxury-white mb-2">Trending Now</h2>
            <p className="text-luxury-white/60">Our most sought-after designs</p>
          </div>
          <Link to="/products" className="hidden md:flex items-center text-luxury-green hover:text-luxury-white transition-colors uppercase tracking-widest text-sm font-semibold">
            View All <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trendingProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="mt-8 text-center md:hidden">
          <Link to="/products" className="btn-outline inline-block w-full">
            View All Products
          </Link>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="py-24 bg-luxury-gray/30 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif text-luxury-white mb-4">Client Testimonials</h2>
            <div className="w-24 h-1 bg-luxury-green mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="glass-card p-8">
                <div className="flex text-luxury-green mb-6">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <p className="text-luxury-white/80 leading-relaxed mb-6 italic">
                  "Absolutely stunning craftsmanship. The clock became the centerpiece of our living room immediately. The attention to detail is remarkable."
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-luxury-green/20 rounded-full flex items-center justify-center text-luxury-green font-serif font-bold text-xl mr-4">
                    C{i}
                  </div>
                  <div>
                    <h4 className="text-luxury-white font-semibold">Client Name {i}</h4>
                    <p className="text-luxury-white/40 text-sm">Verified Buyer</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
