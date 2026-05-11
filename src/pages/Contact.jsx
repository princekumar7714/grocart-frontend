import { useState } from "react";
import axios from "axios";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // 🔥 Replace with your backend API later
      await axios.post("https://grocart-backend-2.onrender.com/contact", form);

      alert("Message sent successfully!");
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      console.error(error);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="bg-gray-50">

      {/* 🔷 Hero */}
      <section className="bg-green-600 text-white py-16 text-center">
        <h1 className="text-4xl font-bold">Contact Us</h1>
        <p className="mt-4">We’d love to hear from you</p>
      </section>

      {/* 📞 Main Section */}
      <section className="max-w-7xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-10">

        {/* 📝 Form */}
        <div className="bg-white p-8 shadow rounded-xl">
          <h2 className="text-2xl font-bold mb-6">Send a Message</h2>

          <form onSubmit={handleSubmit} className="space-y-4">

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full border px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full border px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />

            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              value={form.message}
              onChange={handleChange}
              required
              className="w-full border px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            ></textarea>

            <button
              type="submit"
              className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 w-full"
            >
              Send Message
            </button>

          </form>
        </div>

        {/* 📍 Contact Info */}
        <div className="flex flex-col justify-center">
          <h2 className="text-2xl font-bold mb-6">Get in Touch</h2>

          <p className="text-gray-600 mb-4">
            Have questions or need help? Reach out to us anytime.
          </p>

          <div className="space-y-3 text-gray-700">
            <p><strong>Address:</strong> Meerut, Uttar Pradesh, India</p>
            <p><strong>Phone:</strong> +91 9876543210</p>
            <p><strong>Email:</strong> support@grocart.com</p>
          </div>
        </div>

      </section>

      {/* 🗺️ Map */}
      <section className="px-4 pb-16">
        <div className="max-w-7xl mx-auto">
          <iframe
            title="map"
            src="https://www.google.com/maps?q=Meerut&output=embed"
            className="w-full h-80 rounded-xl border"
            loading="lazy"
          ></iframe>
        </div>
      </section>

    </div>
  );
}

export default Contact;