import { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Package, MessageSquare, Tag, PlusCircle, FileText } from 'lucide-react';
import { products } from '../../data/products';
import AdminLayout from '../../components/admin/AdminLayout';

const StatCard = ({ icon: Icon, label, value, color }) => (
  <div className="glass-card p-6 border border-luxury-green/10 hover:border-luxury-green/30 transition-all duration-300 flex items-center space-x-4">
    <div className={`p-4 rounded-lg ${color}`}>
      <Icon className="w-6 h-6" />
    </div>
    <div>
      <div className="text-3xl font-serif text-luxury-white mb-0.5">{value}</div>
      <div className="text-xs font-semibold text-luxury-white/60 uppercase tracking-widest">{label}</div>
    </div>
  </div>
);

const AdminDashboard = () => {
  const navigate = useNavigate();

  useEffect(() => {
    if (sessionStorage.getItem('adminAuth') !== 'true') {
      navigate('/admin-login');
    }
  }, [navigate]);

  const recentProducts = [...products].reverse().slice(0, 5);
  const categoriesCount = new Set(products.map(p => p.category)).size;

  const quickLinks = [
    { label: 'Add Product', icon: PlusCircle, path: '/admin/add-product', color: 'text-luxury-green border-luxury-green/30 hover:border-luxury-green bg-luxury-gray/25' },
    { label: 'Manage Products', icon: Package, path: '/admin/products', color: 'text-blue-400 border-blue-500/20 hover:border-blue-400 bg-blue-500/5' },
    { label: 'PDF Upload', icon: FileText, path: '/admin/pdf-upload', color: 'text-purple-400 border-purple-500/20 hover:border-purple-400 bg-purple-500/5' },
  ];

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-serif text-luxury-white mb-1">Dashboard</h1>
        <p className="text-luxury-white/40 text-xs uppercase tracking-[0.2em] font-semibold">Welcome back to your shop manager panel</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
        <StatCard icon={Package} label="Total Products" value={products.length} color="bg-luxury-green/10 text-luxury-green" />
        <StatCard icon={MessageSquare} label="Total Enquiries" value={24} color="bg-blue-550/10 text-blue-400" />
        <StatCard icon={Tag} label="Total Categories" value={categoriesCount} color="bg-purple-550/10 text-purple-400" />
      </div>

      {/* Quick Actions */}
      <div className="glass-card border border-luxury-green/10 p-6 mb-10">
        <h2 className="text-xs font-semibold uppercase tracking-widest text-luxury-white/60 mb-5">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {quickLinks.map((ql) => (
            <Link
              key={ql.label}
              to={ql.path}
              className={`flex items-center space-x-3 p-4 rounded-lg border transition-all font-semibold uppercase tracking-wider text-xs ${ql.color}`}
            >
              <ql.icon className="w-5 h-5" />
              <span>{ql.label}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Recently Added Products List */}
      <div className="glass-card border border-luxury-green/10 p-6">
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/5">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-luxury-white/60">Recently Added Products</h2>
          <Link to="/admin/products" className="text-xs text-luxury-green font-semibold uppercase tracking-wider hover:underline">View All</Link>
        </div>
        <div className="divide-y divide-white/5">
          {recentProducts.map((p) => (
            <div key={p.id} className="flex items-center justify-between py-4">
              <div className="flex items-center space-x-4 min-w-0">
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-12 h-12 object-cover rounded-lg border border-white/10 flex-shrink-0"
                  onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=200&auto=format&fit=crop'; }}
                />
                <div className="min-w-0">
                  <p className="text-luxury-white font-semibold text-sm truncate">{p.name}</p>
                  <p className="text-luxury-white/40 text-xs font-mono">Model: {p.modelNo}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-luxury-green font-bold text-sm">${p.offerPrice}</p>
                <p className="text-luxury-white/30 text-xs">{p.category}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
