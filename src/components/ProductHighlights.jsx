import { Truck, ShieldCheck, BadgePercent, Headphones } from "lucide-react";

function ProductHighlights() {
  const features = [
    {
      icon: <Truck size={40} />,
      title: "Free Delivery",
      desc: "Get free delivery on all orders above ₹499.",
    },
    {
      icon: <ShieldCheck size={40} />,
      title: "100% Fresh Products",
      desc: "Fresh groceries directly from trusted suppliers.",
    },
    {
      icon: <BadgePercent size={40} />,
      title: "Best Offers",
      desc: "Daily discounts and exclusive member deals.",
    },
    {
      icon: <Headphones size={40} />,
      title: "24/7 Support",
      desc: "Our support team is always ready to help you.",
    },
  ];

  return (
    <section className="py-16 bg-gray-50">

      <div className="max-w-7xl mx-auto px-4">

        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800">
            Why Shop With GroCart?
          </h2>

          <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
            We provide premium quality grocery products with fast delivery,
            secure payments, and amazing customer support.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {features.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow hover:shadow-2xl transition duration-300 text-center group"
            >

              {/* Icon */}
              <div className="flex justify-center mb-5 text-green-600 group-hover:scale-110 transition">
                {item.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-gray-800">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-gray-500 text-sm mt-3 leading-6">
                {item.desc}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default ProductHighlights;