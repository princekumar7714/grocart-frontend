import { useEffect, useState } from "react";
import axios from "axios";
import { useCart } from "../context/CartContext";

function LatestProducts() {
  const [products, setProducts] = useState([]);
  const { addToCart } = useCart(); // 🔥 important

  useEffect(() => {
    const fetchLatestProducts = async () => {
      try {
        const { data } = await axios.get("http://localhost:3000/getallproducts");

        // 🔥 Sort by latest
        const sorted = data.sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );

        setProducts(sorted.slice(0, 6));
      } catch (error) {
        console.error(error);
      }
    };

    fetchLatestProducts();
  }, []);

  return (
    <section className="py-12 max-w-7xl mx-auto px-4">
      <h2 className="text-2xl font-bold mb-6">Latest Products</h2>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((item) => (
          <div
            key={item._id}
            className="bg-white p-4 shadow rounded-xl hover:shadow-lg transition"
          >
            <img
              src={item.image}
              alt={item.name}
              className="h-40 w-full object-cover rounded-lg"
            />

            <h3 className="mt-2 font-semibold">{item.name}</h3>

            <p className="text-green-600 font-bold">
              ₹{item.price}
            </p>

            <button
              onClick={() => addToCart(item)}  // 🔥 working
              className="mt-2 bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default LatestProducts;