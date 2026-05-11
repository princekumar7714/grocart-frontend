import { useNavigate } from "react-router-dom";

function OrderSuccess() {
  const navigate = useNavigate();

  return (
    <section className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <div className="bg-white shadow-lg rounded-2xl p-10 max-w-md w-full">

        {/* Success Icon */}
        <div className="text-6xl mb-4">🎉</div>

        <h1 className="text-3xl font-bold text-green-600 mb-2">
          Order Placed!
        </h1>

        <p className="text-gray-500 text-sm mb-6">
          Your order has been placed successfully. We will deliver it soon!
        </p>

        {/* COD Badge */}
        <div className="bg-green-50 border border-green-200 rounded-lg px-4 py-3 text-green-700 text-sm font-medium mb-6">
          💵 Pay on Delivery — No online payment needed
        </div>

        <div className="flex flex-col gap-3">
          <button
            onClick={() => navigate("/orders")}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition"
          >
            View My Orders
          </button>

          <button
            onClick={() => navigate("/products")}
            className="w-full border border-green-600 text-green-600 hover:bg-green-50 font-semibold py-3 rounded-lg transition"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </section>
  );
}

export default OrderSuccess;
