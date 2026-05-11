import { useState } from "react";
import axios from "axios";

function AddProduct() {
  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      await axios.post("https://grocart-backend-2.onrender.com/createproduct", {
        name,
        image,
        category,
        description,
        price,
      });

      alert("Product Added Successfully");

      setName("");
      setImage("");
      setCategory("");
      setDescription("");
      setPrice("");

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow max-w-2xl">

      <h1 className="text-3xl font-bold mb-6">
        Add Product
      </h1>

      <form onSubmit={submitHandler} className="space-y-4">

        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border p-3 rounded-lg"
        />

        <input
          type="text"
          placeholder="Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          className="w-full border p-3 rounded-lg"
        />

        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full border p-3 rounded-lg"
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full border p-3 rounded-lg"
        />

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="w-full border p-3 rounded-lg"
        />

        <button className="bg-green-600 text-white px-6 py-3 rounded-lg">
          Add Product
        </button>
      </form>
    </div>
  );
}

export default AddProduct;