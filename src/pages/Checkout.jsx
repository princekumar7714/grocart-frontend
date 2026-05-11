import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Checkout() {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    street: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const totalAmount = cart.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = async () => {
    for (let key in form) {
      if (!form[key].trim()) {
        setError("Please fill all address fields.");
        return;
      }
    }

    if (cart.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      // ✅ FIXED - user object se token nikalo
      const user = JSON.parse(localStorage.getItem("user"));
      const token = user?.token;

      if (!token) {
        setError("Please login first.");
        setLoading(false);
        return;
      }

      const items = cart.map((item) => ({
        product: item._id,
        name: item.name,
        image: item.image,
        price: item.price,
        quantity: item.qty,
      }));

      await axios.post(
        "https://grocart-backend-2.onrender.com/api/orders/place",
        { items, address: form, totalAmount },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      clearCart();
      navigate("/order-success");
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-12 max-w-5xl mx-auto px-4">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Checkout</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

        {/* LEFT — Address Form */}
        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="text-xl font-semibold text-gray-700 mb-5">
            🏠 Delivery Address
          </h2>

          <div className="space-y-4">
            {[
              { name: "fullName", placeholder: "Full Name", type: "text" },
              { name: "phone", placeholder: "Phone Number", type: "tel" },
              { name: "street", placeholder: "Street / Area", type: "text" },
              { name: "city", placeholder: "City", type: "text" },
              { name: "state", placeholder: "State", type: "text" },
              { name: "pincode", placeholder: "Pincode", type: "text" },
            ].map((field) => (
              <input
                key={field.name}
                type={field.type}
                name={field.name}
                placeholder={field.placeholder}
                value={form[field.name]}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
              />
            ))}
          </div>
        </div>

        {/* RIGHT — Order Summary */}
        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="text-xl font-semibold text-gray-700 mb-5">
            🛒 Order Summary
          </h2>

          {cart.length === 0 ? (
            <p className="text-gray-500 text-sm">Your cart is empty.</p>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => (
                <div key={item._id} className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-14 w-14 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <p className="font-medium text-sm text-gray-800 line-clamp-1">
                      {item.name}
                    </p>
                    <p className="text-xs text-gray-500">Qty: {item.qty}</p>
                  </div>
                  <p className="font-semibold text-green-600 text-sm">
                    ₹{item.price * item.qty}
                  </p>
                </div>
              ))}

              <hr className="my-2" />

              <div className="flex justify-between font-bold text-gray-800 text-lg">
                <span>Total</span>
                <span className="text-green-600">₹{totalAmount}</span>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg px-4 py-3 text-sm text-green-700 font-medium">
                💵 Payment: Cash on Delivery (COD)
              </div>

              {error && (
                <p className="text-red-500 text-sm">{error}</p>
              )}

              <button
                onClick={handlePlaceOrder}
                disabled={loading}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? "Placing Order..." : "Place Order"}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Checkout;