import { useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      return alert("Please fill all fields");
    }

    try {
      setLoading(true);

      const { data } = await axios.post(
        "https://grocart-backend-2.onrender.com/api/users/login",
        { email, password }
      );

      login(data);
      navigate("/");
    } catch (error) {
      alert(error.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-100 via-white to-green-200 px-4">

      <div className="w-full max-w-5xl grid md:grid-cols-2 backdrop-blur-lg bg-white/80 shadow-2xl rounded-3xl overflow-hidden">

        {/* 🔷 LEFT SIDE (VISUAL) */}
        <div className="hidden md:flex flex-col justify-center items-start p-10 bg-gradient-to-br from-green-600 to-green-400 text-white relative">

          <h1 className="text-5xl font-bold leading-tight">
            Welcome Back
          </h1>

          <p className="mt-4 text-sm opacity-90">
            Login and continue your journey with fresh groceries and amazing deals.
          </p>

          <div className="mt-8 text-xs opacity-80">
            ✔ Fresh Products <br />
            ✔ Fast Delivery <br />
            ✔ Secure Payments
          </div>

          {/* Decorative blur */}
          <div className="absolute bottom-0 right-0 w-40 h-40 bg-white/20 rounded-full blur-2xl"></div>
        </div>

        {/* 🔷 RIGHT SIDE (FORM) */}
        <div className="p-8 md:p-12">

          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            Login Account
          </h2>

          <p className="text-sm text-gray-500 mb-6">
            Please enter your details
          </p>

          <form onSubmit={submitHandler} className="space-y-5">

            {/* EMAIL */}
            <div>
              <label className="text-sm font-medium text-gray-600">
                Email Address
              </label>
              <input
                type="email"
                placeholder="example@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full mt-1 px-4 py-3 border rounded-xl focus:ring-2 focus:ring-green-500 outline-none transition"
              />
            </div>

            {/* PASSWORD */}
            <div>
              <label className="text-sm font-medium text-gray-600">
                Password
              </label>

              <div className="relative">
                <input
                  type={show ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full mt-1 px-4 py-3 border rounded-xl focus:ring-2 focus:ring-green-500 outline-none transition"
                />

                {/* Show / Hide */}
                <span
                  onClick={() => setShow(!show)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-sm text-gray-500"
                >
                  {show ? "Hide" : "Show"}
                </span>
              </div>
            </div>

            {/* BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-600 text-white py-3 rounded-xl font-semibold hover:bg-green-700 transition duration-300 shadow-md hover:shadow-lg"
            >
              {loading ? "Logging in..." : "Login"}
            </button>

          </form>

          {/* LINKS */}
          <div className="text-center mt-6 text-sm text-gray-600">
            Don’t have an account?{" "}
            <Link to="/register" className="text-green-600 font-semibold">
              Create Account
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Login;