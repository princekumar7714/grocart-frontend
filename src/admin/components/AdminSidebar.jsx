import { Link } from "react-router-dom";

function AdminSidebar() {
  return (
    <div className="w-64 min-h-screen bg-black text-white p-5 fixed">
      <h1 className="text-3xl font-bold text-green-500 mb-10">
        Admin Panel
      </h1>

      <div className="flex flex-col gap-5 text-lg">
        <Link to="/admin">Dashboard</Link>
        <Link to="/admin/add-product">Add Product</Link>
        <Link to="/admin/products">All Products</Link>
        <Link to="/admin/orders">Orders</Link>
        <Link to="/admin/users">Users</Link>
      </div>
    </div>
  );
}

export default AdminSidebar;