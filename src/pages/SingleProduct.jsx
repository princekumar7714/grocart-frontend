import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useCart } from "../context/CartContext";

function SingleProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get(
          `https://grocart-backend-2.onrender.com/getsingleproduct/${id}`
        );
        setProduct(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-green-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-500">Loading product...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <div className="text-6xl mb-4">😕</div>
        <h2 className="text-2xl font-bold text-gray-700 mb-2">
          Product Not Found
        </h2>
        <button
          onClick={() => navigate("/products")}
          className="mt-4 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition"
        >
          Back to Products
        </button>
      </div>
    );
  }

  return (
    <section className="py-12 max-w-6xl mx-auto px-4">

      {/* BACK BUTTON */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-500 hover:text-green-600 transition mb-8 text-sm"
      >
        ← Back
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 bg-white shadow-lg rounded-2xl p-8">

        {/* LEFT — IMAGE */}
        <div className="flex items-center justify-center bg-gray-50 rounded-xl p-6">
          <img
            src={product.image}
            alt={product.name}
            className="w-full max-h-96 object-contain rounded-xl"
          />
        </div>

        {/* RIGHT — DETAILS */}
        <div className="flex flex-col justify-center">

          {/* Category Badge */}
          <span className="inline-block bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full w-fit mb-3">
            {product.category}
          </span>

          {/* Name */}
          <h1 className="text-3xl font-bold text-gray-800 mb-3">
            {product.name}
          </h1>

          {/* Price */}
          <p className="text-4xl font-bold text-green-600 mb-4">
            ₹{product.price}
          </p>

          {/* Divider */}
          <hr className="mb-4" />

          {/* Description */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">
              Description
            </h3>
            <p className="text-gray-600 leading-relaxed text-sm">
              {product.description}
            </p>
          </div>

          {/* Delivery Badge */}
          <div className="bg-green-50 border border-green-200 rounded-lg px-4 py-3 text-sm text-green-700 font-medium mb-6">
            🚚 Free Delivery &nbsp;|&nbsp; 💵 Cash on Delivery Available
          </div>

          {/* BUTTONS */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleAddToCart}
              className={`flex-1 py-3 rounded-xl font-semibold transition text-white ${
                added
                  ? "bg-green-400 cursor-not-allowed"
                  : "bg-green-600 hover:bg-green-700"
              }`}
            >
              {added ? "✅ Added to Cart!" : "🛒 Add to Cart"}
            </button>

            <button
              onClick={() => {
                addToCart(product);
                navigate("/checkout");
              }}
              className="flex-1 py-3 rounded-xl font-semibold border-2 border-green-600 text-green-600 hover:bg-green-50 transition"
            >
              ⚡ Buy Now
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}

export default SingleProduct;