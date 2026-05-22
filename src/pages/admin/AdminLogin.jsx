import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, Lock, Mail, Eye, EyeOff, AlertCircle } from 'lucide-react';

const ADMIN_EMAIL = 'admin@lumiere.com';
const ADMIN_PASSWORD = 'lumiere2024';

const AdminLogin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    setTimeout(() => {
      if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
        sessionStorage.setItem('adminAuth', 'true');
        navigate('/admin/dashboard');
      } else {
        setError('Invalid email or password.');
      }
      setLoading(false);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-luxury-black flex items-center justify-center px-4 relative overflow-hidden font-sans">
      {/* Ambient background glow */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-luxury-green/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-md">
        
        {/* Title */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-luxury-green/10 border border-luxury-green/30 mb-4">
            <Clock className="w-8 h-8 text-luxury-green" />
          </div>
          <h1 className="text-3xl font-serif text-luxury-white tracking-widest uppercase">Lumière</h1>
          <p className="text-luxury-white/40 text-xs uppercase tracking-widest mt-1">Admin Portal</p>
        </div>

        {/* Card */}
        <div className="glass-card p-8 border border-luxury-green/20">
          <h2 className="text-xl font-serif text-luxury-white mb-2">Sign In</h2>
          <p className="text-luxury-white/40 text-sm mb-6">Enter your credentials to access the admin panel.</p>

          {error && (
            <div className="flex items-center space-x-2 bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg p-3 mb-6 text-sm">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            {/* Email Field */}
            <div>
              <label className="block text-luxury-white/60 text-xs uppercase tracking-widest mb-2 font-semibold">Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-luxury-green/50" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@lumiere.com"
                  required
                  className="w-full bg-luxury-black border border-white/10 rounded-lg pl-11 pr-4 py-3 text-luxury-white placeholder:text-luxury-white/20 focus:outline-none focus:border-luxury-green focus:ring-1 focus:ring-luxury-green transition-colors text-sm"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-luxury-white/60 text-xs uppercase tracking-widest mb-2 font-semibold">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-luxury-green/50" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full bg-luxury-black border border-white/10 rounded-lg pl-11 pr-11 py-3 text-luxury-white placeholder:text-luxury-white/20 focus:outline-none focus:border-luxury-green focus:ring-1 focus:ring-luxury-green transition-colors text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-luxury-white/30 hover:text-luxury-green transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary py-3.5 mt-2 transition-all duration-300"
            >
              {loading ? 'Authenticating...' : 'Sign In'}
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};

export default AdminLogin;
