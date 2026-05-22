import { Link, useLocation } from 'react-router-dom';
import { Clock, Menu, X, Search, ClipboardList } from 'lucide-react';
import { useState } from 'react';
import { cn } from '../lib/utils';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Collection', path: '/products' },
    { name: 'Order History', path: '/order-history' },
  ];

  return (
    <nav className="fixed w-full z-50 bg-luxury-black/90 backdrop-blur-md border-b border-luxury-green/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center space-x-2 group">
            <Clock className="w-8 h-8 text-luxury-green group-hover:rotate-12 transition-transform duration-300" />
            <span className="text-2xl font-serif font-bold tracking-widest uppercase">Lumière</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={cn(
                  "text-sm uppercase tracking-widest hover:text-luxury-green transition-colors duration-300",
                  location.pathname === link.path ? "text-luxury-green" : "text-luxury-white/80"
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/products" className="p-2 hover:bg-luxury-green/10 rounded-full transition-colors duration-300">
              <Search className="w-5 h-5 text-luxury-green" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-luxury-green hover:text-luxury-white transition-colors p-2"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute w-full bg-luxury-black border-b border-luxury-green/20 shadow-xl shadow-black/50">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "block px-3 py-4 text-base font-medium tracking-wider uppercase border-b border-white/5",
                  location.pathname === link.path ? "text-luxury-green" : "text-luxury-white/80"
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
