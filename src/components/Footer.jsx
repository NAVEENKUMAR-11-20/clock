import { Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-[#050505] border-t border-luxury-green/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <Link to="/" className="flex items-center space-x-2 mb-6">
              <Clock className="w-6 h-6 text-luxury-green" />
              <span className="text-xl font-serif font-bold tracking-widest uppercase">Lumière</span>
            </Link>
            <p className="text-luxury-white/60 text-sm leading-relaxed mb-6">
              Discover premium clocks with beautiful designs and perfect finishing. Timeless elegance for every wall in your home or office.
            </p>
          </div>
          
          <div>
            <h4 className="text-luxury-green font-serif text-lg mb-6 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="text-luxury-white/60 hover:text-luxury-green transition-colors text-sm uppercase tracking-wider">Home</Link></li>
              <li><Link to="/products" className="text-luxury-white/60 hover:text-luxury-green transition-colors text-sm uppercase tracking-wider">Collection</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-luxury-green font-serif text-lg mb-6 uppercase tracking-wider">Contact Us</h4>
            <ul className="space-y-4">
              <li className="text-luxury-white/60 text-sm">123 Luxury Avenue, Suite 100<br/>New York, NY 10001</li>
              <li className="text-luxury-white/60 text-sm">contact@lumiereclocks.com</li>
              <li className="text-luxury-white/60 text-sm">+1 (555) 123-4567</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-luxury-white/40 text-xs tracking-wider">
            &copy; {new Date().getFullYear()} LUMIÈRE CLOCKS. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
