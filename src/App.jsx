import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';

// Context
import { OrderProvider } from './context/OrderContext';

// Admin Panel Components
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminProducts from './pages/admin/AdminProducts';
import AdminAddProduct from './pages/admin/AdminAddProduct';
import AdminEditProduct from './pages/admin/AdminEditProduct';
import AdminPdfUpload from './pages/admin/AdminPdfUpload';
import AdminOrders from './pages/admin/AdminOrders';

function App() {
  return (
    <OrderProvider>
      <Router>
        <Routes>
          {/* Customer Facing Routes with Main Layout */}
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="products" element={<Products />} />
            <Route path="product/:id" element={<ProductDetails />} />
          </Route>

          {/* Separate Admin Routes */}
          <Route path="admin-login" element={<AdminLogin />} />
          <Route path="admin/dashboard" element={<AdminDashboard />} />
          <Route path="admin/products" element={<AdminProducts />} />
          <Route path="admin/add-product" element={<AdminAddProduct />} />
          <Route path="admin/edit-product/:id" element={<AdminEditProduct />} />
          <Route path="admin/pdf-upload" element={<AdminPdfUpload />} />
          <Route path="admin/orders" element={<AdminOrders />} />
        </Routes>
      </Router>
    </OrderProvider>
  );
}

export default App;
