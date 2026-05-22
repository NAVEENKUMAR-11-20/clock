import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { PlusCircle, Pencil, Trash2, Search } from 'lucide-react';
import { products as initialProducts } from '../../data/products';
import AdminLayout from '../../components/admin/AdminLayout';

const AdminProducts = () => {
  const navigate = useNavigate();
  const [productList, setProductList] = useState(initialProducts);
  const [search, setSearch] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  useEffect(() => {
    if (sessionStorage.getItem('adminAuth') !== 'true') navigate('/admin-login');
  }, [navigate]);

  const filtered = productList.filter((p) => {
    const q = search.toLowerCase();
    return p.name.toLowerCase().includes(q) || p.modelNo.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
  });

  const handleDelete = (id) => {
    setProductList((prev) => prev.filter((p) => p.id !== id));
    setDeleteConfirm(null);
  };

  return (
    <AdminLayout>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-serif text-luxury-white mb-1">Manage Products</h1>
          <p className="text-luxury-white/40 text-sm uppercase tracking-[0.2em] font-semibold">{productList.length} products listed in catalogue</p>
        </div>
        <Link to="/admin/add-product" className="btn-primary flex items-center space-x-2 self-start sm:self-auto transition-all duration-300">
          <PlusCircle className="w-4 h-4" />
          <span>Add Product</span>
        </Link>
      </div>

      {/* Search Bar */}
      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-luxury-green/50" />
        <input
          type="text"
          placeholder="Search by name, model number, or category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-luxury-black border border-white/10 rounded-lg pl-11 pr-4 py-3 text-luxury-white placeholder:text-luxury-white/30 focus:outline-none focus:border-luxury-green focus:ring-1 focus:ring-luxury-green transition-all text-sm"
        />
      </div>

      {/* Table Container */}
      <div className="glass-card border border-luxury-green/10 overflow-hidden shadow-xl shadow-black/40">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b border-white/10 bg-luxury-black/60 text-luxury-white/60">
                <th className="px-6 py-4 font-semibold uppercase tracking-widest text-xs">Product Image</th>
                <th className="px-4 py-4 font-semibold uppercase tracking-widest text-xs">Product Name</th>
                <th className="px-4 py-4 font-semibold uppercase tracking-widest text-xs">Model Number</th>
                <th className="px-4 py-4 font-semibold uppercase tracking-widest text-xs">Size</th>
                <th className="px-4 py-4 font-semibold uppercase tracking-widest text-xs">Price</th>
                <th className="px-4 py-4 font-semibold uppercase tracking-widest text-xs">Category</th>
                <th className="px-6 py-4 font-semibold uppercase tracking-widest text-xs text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-luxury-white/80">
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-luxury-green/5 transition-colors">
                  {/* Image */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-12 h-12 object-cover rounded-lg border border-white/10"
                      onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=200&auto=format&fit=crop'; }}
                    />
                  </td>
                  {/* Name */}
                  <td className="px-4 py-4 font-semibold text-luxury-white text-base">
                    {p.name}
                  </td>
                  {/* Model */}
                  <td className="px-4 py-4 font-mono text-luxury-green">
                    {p.modelNo}
                  </td>
                  {/* Size */}
                  <td className="px-4 py-4 text-luxury-white/60">
                    {p.size}
                  </td>
                  {/* Price */}
                  <td className="px-4 py-4 font-bold text-luxury-green">
                    ${p.offerPrice}
                    {p.offerPrice < p.price && (
                      <span className="text-luxury-white/40 font-normal line-through text-xs ml-2">${p.price}</span>
                    )}
                  </td>
                  {/* Category */}
                  <td className="px-4 py-4 text-luxury-white/60">
                    {p.category}
                  </td>
                  {/* Actions */}
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <Link
                        to={`/admin/edit-product/${p.id}`}
                        className="p-2 rounded bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 transition-colors"
                        title="Edit"
                      >
                        <Pencil className="w-4.5 h-4.5" />
                      </Link>
                      {deleteConfirm === p.id ? (
                        <div className="flex items-center space-x-1">
                          <button
                            onClick={() => handleDelete(p.id)}
                            className="px-3 py-1 bg-red-600 text-white rounded text-xs font-semibold hover:bg-red-700 transition-colors"
                          >
                            Confirm
                          </button>
                          <button
                            onClick={() => setDeleteConfirm(null)}
                            className="px-3 py-1 bg-white/10 text-luxury-white rounded text-xs font-semibold hover:bg-white/20 transition-colors border border-white/10"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => setDeleteConfirm(p.id)}
                          className="p-2 rounded bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-4.5 h-4.5" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-16 text-luxury-white/30">
                    No products found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminProducts;
