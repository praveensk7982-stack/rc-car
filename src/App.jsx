import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { AdminAuthProvider } from './context/AdminAuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import ProtectedRoute from './routes/ProtectedRoute';
import AdminLayout from './components/admin/AdminLayout';

import Home from './pages/Home';
import Collection from './pages/Collection';
import Contact from './pages/Contact';
import CartPage from './pages/CartPage';
import WishlistPage from './pages/WishlistPage';
import CustomBuild from './pages/CustomBuild';
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminProducts from './pages/admin/AdminProducts';
import AdminOrders from './pages/admin/AdminOrders';
import AdminCustomers from './pages/admin/AdminCustomers';
import AdminReviews from './pages/admin/AdminReviews';

const ShopLayout = ({ children }) => {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div className="min-h-screen bg-carbon-950 text-slate-100 flex flex-col justify-between">
      <Navbar />
      <main className="flex-grow">{children}</main>
      {!isHome && <Footer />}
      <CartDrawer />
    </div>
  );
};

function App() {
  return (
    <CartProvider>
      <AdminAuthProvider>
        <Routes>
          {/* Admin routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<AdminDashboard />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="orders" element={<AdminOrders />} />
            <Route path="customers" element={<AdminCustomers />} />
            <Route path="reviews" element={<AdminReviews />} />
          </Route>

          {/* Shop routes */}
          <Route
            path="/"
            element={
              <ShopLayout>
                <Home />
              </ShopLayout>
            }
          />
          <Route
            path="/collection"
            element={
              <ShopLayout>
                <Collection />
              </ShopLayout>
            }
          />
          <Route
            path="/wishlist"
            element={
              <ShopLayout>
                <WishlistPage />
              </ShopLayout>
            }
          />
          <Route
            path="/custom-build"
            element={
              <ShopLayout>
                <CustomBuild />
              </ShopLayout>
            }
          />
          <Route
            path="/cart"
            element={
              <ShopLayout>
                <CartPage />
              </ShopLayout>
            }
          />
          <Route
            path="/contact"
            element={
              <ShopLayout>
                <Contact />
              </ShopLayout>
            }
          />
        </Routes>
      </AdminAuthProvider>
    </CartProvider>
  );
}

export default App;
