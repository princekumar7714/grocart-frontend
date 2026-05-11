import { useEffect, useState } from "react";
import axios from "axios";
import { useCart } from "../context/CartContext";

function Categories() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");

  // 🔥 Cart Context
  const { addToCart } = useCart();

  // 🔥 Fetch Products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get(
          "http://localhost:3000/getallproducts"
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
  : [];

  return (
    <section className="py-12 max-w-7xl mx-auto px-4">

      {/* Heading */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">

        <h2 className="text-3xl font-bold text-gray-800">
          Shop by Category
        </h2>

        {/* Dropdown */}
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="border border-gray-300 px-4 py-3 rounded-lg w-full md:w-72 focus:outline-none focus:ring-2 focus:ring-green-500"
        >
          <option value="">Select Category</option>

          {categories.map((category, index) => (
            <option key={index} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      {/* Products */}
      {selectedCategory && (
        <>
          <h3 className="text-2xl font-semibold mb-6">
            {selectedCategory} Products
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

            {filteredProducts.map((item) => (
              <div
                key={item._id}
                className="bg-white shadow rounded-xl p-4 hover:shadow-lg transition"
              >
                {/* Image */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-40 w-full object-cover rounded-lg"
                />

                {/* Content */}
                <h3 className="mt-3 font-semibold text-lg">
                  {item.name}
                </h3>

                <p className="text-green-600 font-bold mt-1">
                  ₹{item.price}
                </p>

                {/* ✅ Add To Cart */}
                <button
                  onClick={() => addToCart(item)}
                  className="mt-3 w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
                >
                  Add to Cart
                </button>
              </div>
            ))}

          </div>
        </>
      )}
    </section>
  );
}

export default Categories;