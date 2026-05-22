import { useEffect, useState, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Upload, FileText, CheckCircle, ArrowLeft, Loader2, Play } from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout';

const AdminPdfUpload = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [isExtracting, setIsExtracting] = useState(false);
  const [extractedProducts, setExtractedProducts] = useState([]);
  const [isPublishing, setIsPublishing] = useState(false);
  const [published, setPublished] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem('adminAuth') !== 'true') navigate('/admin-login');
  }, [navigate]);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.type === 'application/pdf') {
      setFile(selectedFile);
      setExtractedProducts([]);
    } else {
      alert('Please upload a valid PDF file.');
    }
  };

  const handleExtract = () => {
    if (!file) return;
    setIsExtracting(true);
    setTimeout(() => {
      setExtractedProducts([
        {
          id: "temp-1",
          modelNo: "1331",
          name: "Solstice Gold Modern",
          size: "300 x 300 MM",
          price: 180,
          offerPrice: 139,
          category: "Modern Minimalist",
          description: "Extracted from PDF. Beautiful gold frame with minimalist line markers.",
        },
        {
          id: "temp-2",
          modelNo: "1341",
          name: "Chrono Drift Slate",
          size: "320 x 320 MM",
          price: 220,
          offerPrice: 175,
          category: "Contemporary",
          description: "Extracted from PDF. Slate stone texture dial.",
        },
        {
          id: "temp-3",
          modelNo: "1351",
          name: "Vantage Gilded Rose",
          size: "310 x 310 MM",
          price: 250,
          offerPrice: 199,
          category: "Luxury Vintage",
          description: "Extracted from PDF. Elegant rose gold highlights.",
        }
      ]);
      setIsExtracting(false);
    }, 1500);
  };

  const handlePublish = () => {
    if (extractedProducts.length === 0) return;
    setIsPublishing(true);
    setTimeout(() => {
      setIsPublishing(false);
      setPublished(true);
      setTimeout(() => {
        navigate('/admin/products');
      }, 1200);
    }, 1200);
  };

  const labelCls = "block text-luxury-white/60 text-xs uppercase tracking-widest mb-2 font-semibold";

  return (
    <AdminLayout>
      <div className="mb-8">
        <Link to="/admin/products" className="inline-flex items-center space-x-2 text-luxury-white/40 hover:text-luxury-green transition-colors text-xs font-semibold uppercase tracking-wider mb-4">
          <ArrowLeft className="w-4 h-4" /><span>Back to Products</span>
        </Link>
        <h1 className="text-3xl font-serif text-luxury-white mb-1">PDF Catalogue Upload</h1>
        <p className="text-luxury-white/40 text-sm">Upload a PDF catalogue to extract and publish products.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Upload Box */}
        <div className="lg:col-span-1">
          <div className="glass-card border border-luxury-green/10 p-6 sticky top-24">
            <p className={labelCls}>Upload PDF File</p>
            <div
              onClick={() => fileInputRef.current?.click()}
              className="relative aspect-[4/3] bg-luxury-black border-2 border-dashed border-white/20 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-luxury-green/50 transition-colors group overflow-hidden"
            >
              <FileText className="w-10 h-10 text-luxury-green/30 mb-2 group-hover:text-luxury-green/60 transition-colors" />
              <p className="text-luxury-white/70 text-xs text-center px-4 font-semibold truncate max-w-full">
                {file ? file.name : "Select PDF Catalogue"}
              </p>
              <p className="text-luxury-white/20 text-[10px] mt-1">Only PDF format up to 20MB</p>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf"
              onChange={handleFileChange}
              className="hidden"
            />
            {file && (
              <div className="mt-4 space-y-2">
                <button
                  onClick={handleExtract}
                  disabled={isExtracting}
                  className="w-full btn-primary flex items-center justify-center space-x-2 py-2.5 text-xs"
                >
                  {isExtracting ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Extracting...</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" />
                      <span>Extract Products</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setFile(null);
                    setExtractedProducts([]);
                  }}
                  className="w-full text-xs text-red-400 hover:underline py-1"
                >
                  Clear File
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Preview Table */}
        <div className="lg:col-span-2">
          <div className="glass-card border border-luxury-green/10 p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-white/5">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-luxury-white/60">Preview Table</h2>
              {extractedProducts.length > 0 && (
                <button
                  onClick={handlePublish}
                  disabled={isPublishing || published}
                  className="btn-primary py-2 px-4 flex items-center space-x-1.5 text-xs"
                >
                  {isPublishing ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : published ? (
                    <CheckCircle className="w-3.5 h-3.5" />
                  ) : null}
                  <span>{published ? 'Published!' : isPublishing ? 'Publishing...' : 'Publish Products'}</span>
                </button>
              )}
            </div>

            {extractedProducts.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead>
                    <tr className="border-b border-white/10 bg-luxury-black/60 text-luxury-white/60">
                      <th className="py-3 px-2 font-semibold">Model No</th>
                      <th className="py-3 px-2 font-semibold">Product Name</th>
                      <th className="py-3 px-2 font-semibold">Size</th>
                      <th className="py-3 px-2 font-semibold">Category</th>
                      <th className="py-3 px-2 text-right font-semibold">Offer Price</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-luxury-white/80">
                    {extractedProducts.map((p) => (
                      <tr key={p.id} className="hover:bg-luxury-green/5 transition-colors">
                        <td className="py-3 px-2 font-mono text-luxury-green">{p.modelNo}</td>
                        <td className="py-3 px-2 font-semibold text-luxury-white">{p.name}</td>
                        <td className="py-3 px-2 text-luxury-white/60">{p.size}</td>
                        <td className="py-3 px-2 text-luxury-white/60">{p.category}</td>
                        <td className="py-3 px-2 text-right text-luxury-green font-bold">${p.offerPrice}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-16 text-luxury-white/20">
                <FileText className="w-12 h-12 mx-auto mb-3 opacity-40 text-luxury-green/30" />
                <p className="text-xs">Upload a catalogue PDF and click "Extract Products" to see the preview table.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminPdfUpload;
