import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import ProductList from './pages/ProductList';
import ProductPage from './pages/ProductPage';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import AdminDashboard from './pages/AdminDashboard';
import ProtectedRoute from './components/ProtectedRoute';
import Orders from './pages/Orders';
import OrderDetails from './pages/OrderDetails';
import ForgotPassword from './pages/ForgotPassword';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-lilac-50 via-soft-plum-50 to-caramel-50">
      {/* Header */}
      <Header />

      {/* Main content */}
      <main className="container flex-1 py-6 space-y-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<ProductList />} />
          <Route path="/products/:id" element={<ProductPage />} />
          <Route path="/cart" element={<Cart />} />
          <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            }
          />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/orders"
            element={
              <ProtectedRoute>
                <Orders />
              </ProtectedRoute>
            }
          />
          <Route
            path="/orders/:id"
            element={
              <ProtectedRoute>
                <OrderDetails />
              </ProtectedRoute>
            }
          />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route
            path="/oauth-callback"
            element={
              <div className="text-center p-6 rounded-xl shadow-lg bg-soft-teal-50 text-soft-plum-700 font-semibold">
                OAuth callback
              </div>
            }
          />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-lilac-100 via-soft-plum-100 to-caramel-100 text-soft-plum-800 font-medium p-6 rounded-t-3xl shadow-inner text-center">
        © MyStore
      </footer>
    </div>
  );
}
