import { Route, Routes, useLocation, Navigate } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { useAuth } from "../store/authStore";
import RootLayout from "../components/layout/RootLayout";
import Landing from "../pages/Landing";
import Login from "../pages/Auth/Login";
import AdminLogin from "../pages/Auth/AdminLogin";
import Register from "../pages/Auth/Register";
import Dashboard from "../pages/Dashboard";
import POS from "../pages/POS/POS";
import Inventory from "../pages/Inventory/Inventory";
import Customers from "../pages/Customers/Customers";
import AdminDashboard from "../pages/Admin/Dashboard";
import AdminUsers from "../pages/Admin/Users";
import AdminShops from "../pages/Admin/Shops";
import AdminOrders from "../pages/Admin/Orders";

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-graphite-900">
        <div className="flex flex-col items-center gap-4">
          <div className="relative h-10 w-10">
            <span className="absolute inset-0 inline-block animate-spin rounded-full border border-emerald-400 border-t-transparent" />
            <span className="absolute inset-1 inline-block animate-spin rounded-full border border-emerald-400/30 border-b-transparent" style={{ animationDirection: "reverse", animationDuration: "0.8s" }} />
          </div>
          <p className="font-display text-[10px] uppercase tracking-widest text-warmgray-500">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth/login" replace />;
  }

  return children;
}

export default function AppRouter() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Landing />} />
        <Route path="/auth/login" element={<Login />} />
        <Route path="/auth/admin" element={<AdminLogin />} />
        <Route path="/auth/register" element={<Register />} />

        <Route element={<RootLayout />}>
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/pos" element={<ProtectedRoute><POS /></ProtectedRoute>} />
          <Route path="/inventory" element={<ProtectedRoute><Inventory /></ProtectedRoute>} />
          <Route path="/customers" element={<ProtectedRoute><Customers /></ProtectedRoute>} />
        </Route>

        <Route path="/admin" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
        <Route path="/admin/users" element={<ProtectedRoute><AdminUsers /></ProtectedRoute>} />
        <Route path="/admin/shops" element={<ProtectedRoute><AdminShops /></ProtectedRoute>} />
        <Route path="/admin/orders" element={<ProtectedRoute><AdminOrders /></ProtectedRoute>} />
      </Routes>
    </AnimatePresence>
  );
}
