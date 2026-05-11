import { useEffect, useState } from "react";
import axios from "axios";

const statusColors = {
  Pending: "bg-yellow-100 text-yellow-700",
  Processing: "bg-blue-100 text-blue-700",
  Shipped: "bg-purple-100 text-purple-700",
  Delivered: "bg-green-100 text-green-700",
  Cancelled: "bg-red-100 text-red-700",
};

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Admin token sahi se fetch karo
  const getToken = () => {
    const admin = JSON.parse(localStorage.getItem("admin"));
    return admin?.token;
  };

  const fetchOrders = async () => {
    try {
      const token = getToken();

      const { data } = await axios.get(
        "https://grocart-backend-2.onrender.com/api/orders/admin/all",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setOrders(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // ✅ Status Update
  const handleStatusChange = async (orderId, newStatus) => {
    try {
      const token = getToken();

      await axios.put(
        `https://grocart-backend-2.onrender.com/api/orders/admin/${orderId}/status`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // UI update karo
      setOrders((prev) =>
        prev.map((order) =>
          order._id === orderId
            ? { ...order, status: newStatus }
            : order
        )
      );
    } catch (error) {
      console.log(error);
      alert("Status update failed");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[40vh]">
        <div className="w-10 h-10 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Orders Management</h1>

      {orders.length === 0 ? (
        <div className="bg-white p-10 rounded-xl shadow text-center">
          <div className="text-5xl mb-3">📦</div>
          <p className="text-gray-500">No Orders Yet</p>
        </div>
      ) : (
        <div className="overflow-x-auto bg-white rounded-xl shadow">
          <table className="w-full">
            <thead className="bg-green-600 text-white">
              <tr>
                <th className="p-4 text-left">Order ID</th>
                <th className="p-4 text-left">Customer</th>
                <th className="p-4 text-left">Address</th>
                <th className="p-4 text-left">Items</th>
                <th className="p-4 text-left">Amount</th>
                <th className="p-4 text-left">Status</th>
                <th className="p-4 text-left">Date</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr
                  key={order._id}
                  className="border-b hover:bg-gray-50"
                >
                  {/* ORDER ID */}
                  <td className="p-4 font-mono text-xs text-gray-500">
                    #{order._id.slice(-8).toUpperCase()}
                  </td>

                  {/* CUSTOMER */}
                  <td className="p-4">
                    <p className="font-semibold">
                      {order.user?.name || order.address?.fullName}
                    </p>
                    <p className="text-sm text-gray-500">
                      {order.user?.email}
                    </p>
                    <p className="text-sm text-gray-500">
                      📞 {order.address?.phone}
                    </p>
                  </td>

                  {/* ADDRESS */}
                  <td className="p-4 text-sm text-gray-600">
                    <p>{order.address?.street}</p>
                    <p>
                      {order.address?.city}, {order.address?.state}
                    </p>
                    <p>{order.address?.pincode}</p>
                  </td>

                  {/* ITEMS */}
                  <td className="p-4">
                    <div className="space-y-1">
                      {order.items.map((item, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-8 h-8 object-cover rounded"
                          />
                          <div>
                            <p className="text-xs font-medium line-clamp-1 max-w-[120px]">
                              {item.name}
                            </p>
                            <p className="text-xs text-gray-400">
                              Qty: {item.quantity}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </td>

                  {/* TOTAL */}
                  <td className="p-4 font-bold text-green-600">
                    ₹{order.totalAmount}
                  </td>

                  {/* STATUS DROPDOWN */}
                  <td className="p-4">
                    <select
                      value={order.status}
                      onChange={(e) =>
                        handleStatusChange(order._id, e.target.value)
                      }
                      className={`text-xs font-semibold px-2 py-1 rounded-full border-0 cursor-pointer focus:outline-none ${
                        statusColors[order.status] ||
                        "bg-gray-100 text-gray-600"
                      }`}
                    >
                      <option value="Pending">Pending</option>
                      <option value="Processing">Processing</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </td>

                  {/* DATE */}
                  <td className="p-4 text-sm text-gray-500">
                    {new Date(order.createdAt).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Orders;