import { useEffect, useState, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Upload, Image, CheckCircle, ArrowLeft } from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout';
import { categories } from '../../data/products';

const AdminAddProduct = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [saved, setSaved] = useState(false);
  const [preview, setPreview] = useState(null);
  const [form, setForm] = useState({
    name: '', modelNo: '', size: '', price: '', offerPrice: '',
    category: 'Modern Minimalist', description: '', inStock: 'true',
  });

  useEffect(() => {
    if (sessionStorage.getItem('adminAuth') !== 'true') navigate('/admin-login');
  }, [navigate]);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => navigate('/admin/products'), 1500);
  };

  if (saved) {
    return (
      <AdminLayout>
        <div className="flex flex-col items-center justify-center min-h-[50vh] text-center glass-card border border-luxury-green/20 p-8 shadow-xl">
          <CheckCircle className="w-16 h-16 text-luxury-green mb-4" />
          <h2 className="text-2xl font-serif text-luxury-white mb-2">Product Saved Successfully!</h2>
          <p className="text-luxury-white/40">Redirecting to products list…</p>
        </div>
      </AdminLayout>
    );
  }

  const inputCls = "w-full bg-luxury-black border border-white/10 rounded-lg px-4 py-3 text-luxury-white placeholder:text-luxury-white/20 focus:outline-none focus:border-luxury-green focus:ring-1 focus:ring-luxury-green transition-all text-sm";
  const labelCls = "block text-luxury-white/60 text-xs uppercase tracking-widest mb-2 font-semibold";

  return (
    <AdminLayout>
      <div className="mb-8">
        <Link to="/admin/products" className="inline-flex items-center space-x-2 text-luxury-white/40 hover:text-luxury-green transition-colors text-xs font-semibold uppercase tracking-wider mb-4">
          <ArrowLeft className="w-4 h-4" /><span>Back to Products</span>
        </Link>
        <h1 className="text-3xl font-serif text-luxury-white mb-1">Add New Product</h1>
        <p className="text-luxury-white/40 text-sm">Add a new luxury timepiece to the showroom catalogue.</p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Upload Column */}
        <div className="lg:col-span-1">
          <div className="glass-card border border-luxury-green/10 p-6 sticky top-24">
            <p className={labelCls}>Upload Image</p>
            <div
              onClick={() => fileInputRef.current?.click()}
              className="relative aspect-square bg-[#0a2018] border-2 border-dashed border-white/20 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-luxury-green/50 transition-colors group overflow-hidden"
            >
              {preview ? (
                <img src={preview} alt="Preview" className="w-full h-full object-cover" />
              ) : (
                <>
                  <Image className="w-10 h-10 text-luxury-green/30 mb-2 group-hover:text-luxury-green/60 transition-colors" />
                  <p className="text-luxury-white/40 text-xs text-center px-4">Click to upload product image</p>
                </>
              )}
              {preview && (
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Upload className="w-6 h-6 text-white" />
                </div>
              )}
            </div>
            <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
            {preview && (
              <button type="button" onClick={() => setPreview(null)} className="w-full mt-3 text-xs text-red-400 hover:underline transition-colors uppercase tracking-wider font-semibold">
                Remove Image
              </button>
            )}
          </div>
        </div>

        {/* Fields Column */}
        <div className="lg:col-span-2 glass-card border border-luxury-green/10 p-6 md:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="sm:col-span-2">
              <label className={labelCls}>Product Name</label>
              <input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Obsidian Classic" required className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Model Number</label>
              <input name="modelNo" value={form.modelNo} onChange={handleChange} placeholder="e.g. 1221" required className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Size (Dimensions)</label>
              <input name="size" value={form.size} onChange={handleChange} placeholder="e.g. 300 x 300 MM" required className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Price (MRP / Old Price)</label>
              <input type="number" name="price" value={form.price} onChange={handleChange} placeholder="e.g. 150" min="0" required className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Offer Price (Selling Price)</label>
              <input type="number" name="offerPrice" value={form.offerPrice} onChange={handleChange} placeholder="e.g. 110" min="0" required className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Category</label>
              <select name="category" value={form.category} onChange={handleChange} className={inputCls}>
                {categories.filter(c => c !== 'All').map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelCls}>Stock Status</label>
              <select name="inStock" value={form.inStock} onChange={handleChange} className={inputCls}>
                <option value="true">In Stock</option>
                <option value="false">Out of Stock</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls}>Description</label>
              <textarea name="description" value={form.description} onChange={handleChange} placeholder="Details about dial texture, framing material, sweep hands..." required rows={4} className={inputCls + " resize-none"} />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-8 pt-6 border-t border-white/5">
            <button type="submit" className="btn-primary flex items-center justify-center space-x-2 flex-grow transition-all duration-350">
              <span>Save Product</span>
            </button>
            <Link to="/admin/products" className="btn-outline flex items-center justify-center py-3.5 px-6">
              Cancel
            </Link>
          </div>
        </div>
      </form>
    </AdminLayout>
  );
};

export default AdminAddProduct;
