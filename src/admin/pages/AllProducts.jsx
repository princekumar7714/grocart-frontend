import { useEffect, useState } from "react";
import axios from "axios";

function AllProducts() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const { data } = await axios.get(
        "https://grocart-backend-2.onrender.com/getallproducts"
      );

      setProducts(data);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteProduct = async (id) => {
    try {
      await axios.delete(`https://grocart-backend-2.onrender.com/deleteproduct/${id}`);

      fetchProducts();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">
        All Products
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {products.map((item) => (
          <div
            key={item._id}
            className="bg-white p-4 rounded-xl shadow"
          >
            <img
              src={item.image}
              alt={item.name}
              className="h-52 w-full object-cover rounded-lg"
            />

            <h2 className="text-xl font-semibold mt-3">
              {item.name}
            </h2>

            <p className="text-green-600 font-bold mt-2">
              ₹{item.price}
            </p>

            <button
              onClick={() => deleteProduct(item._id)}
              className="mt-4 bg-red-500 text-white px-4 py-2 rounded-lg"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AllProducts;