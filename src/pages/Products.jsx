import { useState, useMemo } from 'react';
import { Search, Filter, X } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';
import { motion, AnimatePresence } from 'framer-motion';

const Products = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        product.name.toLowerCase().includes(q) ||
        product.modelNo.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q);

      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="min-h-screen bg-luxury-black pt-10 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif text-luxury-white mb-4">Our Collection</h1>
          <div className="w-24 h-1 bg-luxury-green mx-auto mb-6"></div>
          <p className="text-luxury-white/60 max-w-2xl mx-auto">
            Explore our curated selection of premium wall clocks. Find the perfect timepiece to elevate your space.
          </p>
        </div>

        {/* Search and Filter UI */}
        <div className="mb-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-luxury-gray/50 p-4 rounded-xl border border-white/5">
            
            {/* Search Bar */}
            <div className="relative w-full md:w-96">
              <input
                type="text"
                placeholder="Search by name or model number..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-luxury-black border border-white/10 rounded-lg pl-12 pr-4 py-3 text-luxury-white focus:outline-none focus:border-luxury-green transition-colors placeholder:text-luxury-white/30"
              />
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-luxury-green/50 w-5 h-5" />
            </div>

            {/* Mobile Filter Toggle */}
            <button 
              className="md:hidden w-full flex items-center justify-center space-x-2 bg-luxury-black border border-white/10 rounded-lg py-3 text-luxury-white"
              onClick={() => setIsFilterOpen(!isFilterOpen)}
            >
              <Filter className="w-5 h-5 text-luxury-green" />
              <span>Filters</span>
            </button>

            {/* Desktop Categories */}
            <div className="hidden md:flex space-x-2 overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-3 rounded-lg whitespace-nowrap text-sm uppercase tracking-wider font-semibold transition-all duration-300 ${
                    selectedCategory === category 
                      ? 'bg-luxury-green text-luxury-black' 
                      : 'bg-luxury-black text-luxury-white/70 hover:text-luxury-green border border-white/10'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Mobile Categories Dropdown */}
          <AnimatePresence>
            {isFilterOpen && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="md:hidden mt-4 bg-luxury-gray/50 border border-white/5 rounded-xl overflow-hidden"
              >
                <div className="p-2 flex flex-col space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => {
                        setSelectedCategory(category);
                        setIsFilterOpen(false);
                      }}
                      className={`px-4 py-3 text-left rounded-lg text-sm uppercase tracking-wider font-semibold transition-colors ${
                        selectedCategory === category 
                          ? 'bg-luxury-green text-luxury-black' 
                          : 'text-luxury-white/70 hover:bg-white/5'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Results Info */}
        <div className="mb-8 text-luxury-white/60 text-sm tracking-wider uppercase">
          Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'Product' : 'Products'}
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-luxury-gray/30 rounded-xl border border-white/5">
            <X className="w-16 h-16 text-luxury-green/50 mx-auto mb-4" />
            <h3 className="text-2xl font-serif text-luxury-white mb-2">No products found</h3>
            <p className="text-luxury-white/50">Try adjusting your search or filter criteria.</p>
            <button 
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="mt-6 text-luxury-green hover:text-luxury-white uppercase tracking-wider text-sm font-semibold transition-colors underline underline-offset-4"
            >
              Clear all filters
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default Products;
