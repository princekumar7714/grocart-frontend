import { Routes, Route, Navigate } from "react-router-dom";

import AdminLayout from "./components/AdminLayout";

import Dashboard from "./pages/Dashboard";
import AddProduct from "./pages/AddProduct";
import AllProducts from "./pages/AllProducts";
import Orders from "./pages/Orders";
import Users from "./pages/Users";

function AdminRoutes() {
  const isAdmin = localStorage.getItem("admin");

  // ❌ If not logged in → go to admin login
  if (!isAdmin) {
    return <Navigate to="/admin/login" replace />;
  }

  return (
    <Routes>
      <Route path="/" element={<AdminLayout />}>

        {/* Dashboard */}
        <Route index element={<Dashboard />} />

        {/* Pages */}
        <Route path="add-product" element={<AddProduct />} />
        <Route path="products" element={<AllProducts />} />
        <Route path="orders" element={<Orders />} />
        <Route path="users" element={<Users />} />

      </Route>
    </Routes>
  );
}

export default AdminRoutes;