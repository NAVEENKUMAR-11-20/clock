import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import OrderModal from './OrderModal';

const Layout = () => {
  return (
    <div className="flex flex-col min-h-screen bg-luxury-black font-sans text-luxury-white">
      <Navbar />
      <main className="flex-grow pt-20">
        <Outlet />
      </main>
      <Footer />
      <OrderModal />
    </div>
  );
};

export default Layout;
