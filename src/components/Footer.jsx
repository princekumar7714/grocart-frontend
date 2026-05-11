import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-black text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12 grid md:grid-cols-4 gap-8">

        {/* 🔷 Brand */}
        <div>
          <h2 className="text-3xl font-bold text-green-500">GroCart</h2>
          <p className="mt-4 text-sm leading-6">
            Your trusted online grocery store delivering fresh products,
            daily essentials, and amazing offers directly to your doorstep.
          </p>
        </div>

        {/* 🔗 Company Links */}
        <div>
          <h3 className="text-white font-semibold mb-4">Company</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-white">Home</Link></li>
            <li><Link to="/products" className="hover:text-white">Shop</Link></li>
            <li><Link to="/about" className="hover:text-white">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>

        {/* 📦 Categories */}
        <div>
          <h3 className="text-white font-semibold mb-4">Categories</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/category/fruits" className="hover:text-white">Fruits</Link></li>
            <li><Link to="/category/vegetables" className="hover:text-white">Vegetables</Link></li>
            <li><Link to="/category/dairy" className="hover:text-white">Dairy</Link></li>
            <li><Link to="/category/snacks" className="hover:text-white">Snacks</Link></li>
          </ul>
        </div>

        {/* 📞 Contact */}
        <div>
          <h3 className="text-white font-semibold mb-4">Contact</h3>
          <ul className="space-y-2 text-sm">
            <li>📍 Meerut, India</li>
            <li>📞 +91 9876543210</li>
            <li>📧 support@grocart.com</li>
          </ul>
        </div>
      </div>

      {/* 🔻 Bottom */}
      <div className="border-t border-gray-800 py-6 px-4 flex flex-col md:flex-row justify-between items-center text-sm">
        <p>© 2026 GroCart. All rights reserved.</p>

        <div className="flex gap-4 mt-4 md:mt-0">
          <span className="bg-gray-800 px-3 py-1 rounded">Visa</span>
          <span className="bg-gray-800 px-3 py-1 rounded">Mastercard</span>
          <span className="bg-gray-800 px-3 py-1 rounded">UPI</span>
        </div>
      </div>

    </footer>
  );
}

export default Footer;