import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Clock, LayoutDashboard, Package, PlusCircle, FileText, LogOut, Menu, X, ShoppingBag } from 'lucide-react';
import { useState } from 'react';
import { cn } from '../../lib/utils';

const AdminLayout = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { label: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'Products', path: '/admin/products', icon: Package },
    { label: 'Add Product', path: '/admin/add-product', icon: PlusCircle },
    { label: 'PDF Upload', path: '/admin/pdf-upload', icon: FileText },
    { label: 'Orders', path: '/admin/orders', icon: ShoppingBag },
  ];

  const handleLogout = () => {
    sessionStorage.removeItem('adminAuth');
    navigate('/admin-login');
  };

  return (
    <div className="min-h-screen bg-luxury-black text-luxury-white flex flex-col md:flex-row font-sans relative">
      
      {/* Mobile Top Header */}
      <div className="md:hidden flex items-center justify-between bg-luxury-black/90 backdrop-blur-md border-b border-luxury-green/20 h-16 px-4 sticky top-0 z-40 w-full">
        <Link to="/" className="flex items-center space-x-2 group">
          <Clock className="w-6 h-6 text-luxury-green group-hover:rotate-12 transition-transform duration-305" />
          <span className="text-lg font-serif font-bold tracking-widest uppercase">Lumière</span>
          <span className="text-[10px] bg-luxury-green/10 border border-luxury-green/20 text-luxury-green px-1.5 py-0.5 rounded font-mono uppercase tracking-wider">Admin</span>
        </Link>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-luxury-green hover:text-luxury-white transition-colors p-2"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside className={cn(
        "fixed md:sticky top-16 md:top-0 left-0 w-64 h-[calc(100vh-4rem)] md:h-screen bg-luxury-black border-r border-luxury-green/10 flex flex-col z-30 transition-transform duration-300 md:translate-x-0 md:bg-luxury-gray/10 backdrop-blur-md",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        {/* Sidebar Brand Header */}
        <div className="hidden md:flex items-center space-x-3 h-20 px-6 border-b border-white/5">
          <Clock className="w-8 h-8 text-luxury-green" />
          <div>
            <h1 className="text-xl font-serif font-bold tracking-widest uppercase">LUMIÈRE</h1>
            <p className="text-[9px] text-luxury-green uppercase tracking-[0.2em] font-semibold">Admin Panel</p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-4 py-6 space-y-2">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.label}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-semibold uppercase tracking-wider transition-all duration-300 border",
                  isActive
                    ? "bg-luxury-green text-luxury-black border-luxury-green"
                    : "text-luxury-white/60 hover:text-luxury-green hover:bg-white/5 border-transparent"
                )}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Sidebar Logout Button */}
        <div className="p-4 border-t border-white/5">
          <button
            onClick={handleLogout}
            className="flex items-center space-x-3 px-4 py-3 w-full rounded-lg text-sm font-semibold uppercase tracking-wider text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors border border-transparent"
          >
            <LogOut className="w-5 h-5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Admin Page Content */}
      <main className="flex-1 p-6 md:p-10 w-full max-w-7xl mx-auto overflow-x-hidden">
        {children}
      </main>

    </div>
  );
};

export default AdminLayout;
