import { useEffect, useState } from "react";
import axios from "axios";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import ProductHighlights from "../components/ProductHighlights";

function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");

  const { addToCart } = useCart();
  const navigate = useNavigate();

  // 🔥 Fetch Products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get(
          "https://grocart-backend-2.onrender.com/getallproducts"
        );

        setProducts(data);

        // ✅ Unique Categories
        const uniqueCategories = [
          ...new Set(data.map((item) => item.category))
        ];

        setCategories(uniqueCategories);

      } catch (error) {
        console.error(error);
      }
    };

    fetchProducts();
  }, []);

  // 🔥 Filter Products
  const filteredProducts = selectedCategory
    ? products.filter(
        (item) =>
          item?.category?.toLowerCase() ===
          selectedCategory.toLowerCase()
      )
    : products;

  return (
    <section className="py-12 max-w-7xl mx-auto px-4">

      {/* TOP SECTION */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">

        <h1 className="text-3xl font-bold text-gray-800">
          All Products
        </h1>

        {/* CATEGORY DROPDOWN */}
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="border border-gray-300 px-4 py-3 rounded-lg w-full md:w-72 focus:outline-none focus:ring-2 focus:ring-green-500"
        >
          <option value="">All Categories</option>

          {categories.map((category, index) => (
            <option key={index} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      {/* PRODUCTS GRID */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

        {filteredProducts.map((item) => (
          <div
            key={item._id}
            onClick={() => navigate(`/product/${item._id}`)}
            className="bg-white shadow rounded-xl p-4 hover:shadow-lg transition cursor-pointer"
          >
            {/* IMAGE */}
            <img
              src={item.image}
              alt={item.name}
              className="h-44 w-full object-cover rounded-lg"
            />

            {/* CONTENT */}
            <h3 className="mt-3 font-semibold text-lg">
              {item.name}
            </h3>

            <p className="text-sm text-gray-500 mt-1">
              {item.category}
            </p>

            <p className="text-green-600 font-bold text-lg mt-2">
              ₹{item.price}
            </p>

            {/* BUTTON */}
            <button
              onClick={(e) => {
                e.stopPropagation(); // ✅ card click cancel karo sirf button click hoga
                addToCart(item);
              }}
              className="mt-4 w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
            >
              Add to Cart
            </button>
          </div>
        ))}

      </div>
      <ProductHighlights />
    </section>
  );
}

export default Products;