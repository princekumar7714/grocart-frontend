import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // 🔥 TEMPORARY LOGIN (replace with backend later)
    if (email === "admin@gmail.com" && password === "123456") {
      localStorage.setItem("admin", "true");
      navigate("/admin");
    } else {
      alert("Invalid Admin Credentials");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form
        onSubmit={handleLogin}
        className="bg-white p-8 rounded-xl shadow w-96 flex flex-col gap-4"
      >
        <h2 className="text-2xl font-bold text-center">Admin Login</h2>

        <input
          type="email"
          placeholder="Admin Email"
          className="border p-3 rounded"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="border p-3 rounded"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="bg-green-600 text-white py-3 rounded">
          Login
        </button>
      </form>
    </div>
  );
}

export default AdminLogin;