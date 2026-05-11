import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {
  const { cart, removeFromCart, updateQty } = useCart();
  const navigate = useNavigate();

  const total = cart.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  return (
    <div className="bg-gray-100 min-h-screen py-10">
      <div className="max-w-6xl mx-auto px-4">

        <h1 className="text-3xl font-bold mb-8">🛒 Shopping Cart</h1>

        {cart.length === 0 ? (
          <div className="bg-white p-10 text-center rounded-xl shadow">
            <p className="text-gray-500 text-lg">Your cart is empty</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">

            {/* LEFT - ITEMS */}
            <div className="md:col-span-2 space-y-4">
              {cart.map((item) => (
                <div
                  key={item._id}
                  className="bg-white p-4 rounded-xl shadow flex items-center justify-between"
                >
                  {/* LEFT */}
                  <div className="flex gap-4 items-center">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-lg"
                    />

                    <div>
                      <h3 className="font-semibold text-lg">
                        {item.name}
                      </h3>
                      <p className="text-green-600 font-bold">
                        ₹{item.price}
                      </p>

                      {/* REMOVE */}
                      <button
                        onClick={() => removeFromCart(item._id)}
                        className="text-red-500 text-sm mt-1"
                      >
                        Remove
                      </button>
                    </div>
                  </div>

                  {/* RIGHT */}
                  <div className="flex items-center gap-4">

                    {/* QTY */}
                    <input
                      type="number"
                      value={item.qty}
                      min="1"
                      onChange={(e) =>
                        updateQty(item._id, Number(e.target.value))
                      }
                      className="w-16 border rounded px-2 py-1 text-center"
                    />

                    {/* SUBTOTAL */}
                    <p className="font-semibold">
                      ₹{item.price * item.qty}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* RIGHT - SUMMARY */}
            <div className="bg-white p-6 rounded-xl shadow h-fit">
              <h2 className="text-xl font-bold mb-4">Order Summary</h2>

              <div className="flex justify-between mb-2">
                <span>Items</span>
                <span>{cart.length}</span>
              </div>

              <div className="flex justify-between mb-2">
                <span>Total Price</span>
                <span>₹{total}</span>
              </div>

              <div className="flex justify-between mb-4">
                <span>Delivery</span>
                <span className="text-green-600">Free</span>
              </div>

              <hr className="mb-4" />

              <div className="flex justify-between font-bold text-lg mb-6">
                <span>Grand Total</span>
                <span>₹{total}</span>
              </div>

              {/* ✅ FIXED - navigate to checkout */}
              <button
                onClick={() => navigate("/checkout")}
                className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;