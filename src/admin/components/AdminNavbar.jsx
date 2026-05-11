import { useNavigate } from "react-router-dom";

function AdminNavbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // ✅ remove admin login
    localStorage.removeItem("admin");

    // ✅ force redirect to login
    navigate("/admin/login", { replace: true });

    // ✅ optional (force full refresh if still issue)
    window.location.reload();
  };

  return (
    <div className="bg-white shadow px-6 py-4 flex justify-between items-center">
      <h2 className="text-2xl font-bold">GroCart Admin</h2>

      <button
        onClick={handleLogout}
        className="bg-red-500 text-white px-4 py-2 rounded-lg"
      >
        Logout
      </button>
    </div>
  );
}

export default AdminNavbar;