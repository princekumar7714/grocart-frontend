import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();

  const handleShopNow = () => {
    const user = localStorage.getItem("user"); // 👈 user login check

    if (!user) {
      // ❌ not logged in → go login first
      navigate("/login");
    } else {
      // ✅ already logged in → go products
      navigate("/products");
    }
  };

  return (
    <section className="bg-green-100 py-16">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 items-center">

        <div>
          <h1 className="text-4xl font-bold mb-4">
            Fresh Groceries Delivered to Your Door 🚚
          </h1>

          <p className="mb-6 text-gray-600">
            Shop from a wide range of fresh fruits, vegetables, and daily essentials.
          </p>

          <button
            onClick={handleShopNow}
            className="bg-green-600 text-white px-6 py-3 rounded-lg"
          >
            Shop Now
          </button>
        </div>

        <img
          src="https://images.unsplash.com/photo-1542838132-92c53300491e"
          alt="hero"
          className="rounded-xl"
        />
      </div>
    </section>
  );
}

export default Hero;