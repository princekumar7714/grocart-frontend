import AdminSidebar from "./AdminSidebar";
import AdminNavbar from "./AdminNavbar";
import 
{ Outlet } from "react-router-dom";

function AdminLayout() {
  return (
    <div className="flex">
      <AdminSidebar />

      <div className="ml-64 w-full min-h-screen bg-gray-100">
        <AdminNavbar />

        <div className="p-6">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default AdminLayout;