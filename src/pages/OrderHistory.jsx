import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const statusColors = {
  Pending: "bg-yellow-100 text-yellow-700",
  Processing: "bg-blue-100 text-blue-700",
  Shipped: "bg-purple-100 text-purple-700",
  Delivered: "bg-green-100 text-green-700",
  Cancelled: "bg-red-100 text-red-700",
};

function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem("token");
        const { data } = await axios.get(
          "https://grocart-backend-2.onrender.com/api/orders/myorders",
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setOrders(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <p className="text-gray-500 text-lg">Loading orders...</p>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <div className="text-6xl mb-4">📦</div>
        <h2 className="text-2xl font-bold text-gray-700 mb-2">
          No Orders Yet
        </h2>
        <p className="text-gray-500 text-sm mb-6">
          You haven't placed any orders yet.
        </p>
        <button
          onClick={() => navigate("/products")}
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition"
        >
          Start Shopping
        </button>
      </div>
    );
  }

  return (
    <section className="py-12 max-w-4xl mx-auto px-4">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">📦 My Orders</h1>

      <div className="space-y-6">
        {orders.map((order) => (
          <div
            key={order._id}
            className="bg-white shadow rounded-xl p-5 border border-gray-100"
          >
            {/* Order Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <div>
                <p className="text-xs text-gray-400">Order ID</p>
                <p className="font-mono text-sm text-gray-600">
                  #{order._id.slice(-8).toUpperCase()}
                </p>
              </div>

              <div className="text-sm text-gray-500">
                {new Date(order.createdAt).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </div>

              <span
                className={`text-xs font-semibold px-3 py-1 rounded-full w-fit ${
                  statusColors[order.status] || "bg-gray-100 text-gray-600"
                }`}
              >
                {order.status}
              </span>
            </div>

            {/* Items */}
            <div className="space-y-3">
              {order.items.map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-14 w-14 object-cover rounded-lg border"
                  />
                  <div className="flex-1">
                    <p className="font-medium text-sm text-gray-800 line-clamp-1">
                      {item.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      Qty: {item.quantity} × ₹{item.price}
                    </p>
                  </div>
                  <p className="text-sm font-semibold text-green-600">
                    ₹{item.price * item.quantity}
                  </p>
                </div>
              ))}
            </div>

            <hr className="my-3" />

            {/* Footer */}
            <div className="flex justify-between items-center">
              <div className="text-sm text-gray-500">
                📍 {order.address.city}, {order.address.state} —{" "}
                {order.address.pincode}
              </div>
              <div className="font-bold text-green-600 text-lg">
                ₹{order.totalAmount}
              </div>
            </div>

            <div className="mt-2 text-xs text-gray-400">
              💵 Cash on Delivery
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default OrderHistory;
