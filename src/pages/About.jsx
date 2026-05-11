  function About() {
    return (
      <div className="bg-gray-50">

        {/* 🔷 Hero Section */}
        <section className="bg-green-600 text-white py-16 text-center">
          <h1 className="text-4xl font-bold">About GroCart</h1>
          <p className="mt-4 max-w-2xl mx-auto">
            We are committed to delivering fresh groceries and daily essentials
            to your doorstep with convenience, quality, and trust.
          </p>
        </section>

        {/* 🧠 Our Story */}
        <section className="max-w-7xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-10 items-center">
          <img
            src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d"
            alt="about"
            className="rounded-xl shadow-md"
          />

          <div>
            <h2 className="text-3xl font-bold mb-4">Our Story</h2>
            <p className="text-gray-600 mb-4">
              GroCart started with a simple idea — to make grocery shopping easier,
              faster, and more reliable. We noticed how people struggle with time
              and availability, so we built a platform that delivers everything you need,
              right at your doorstep.
            </p>
            <p className="text-gray-600">
              Today, we serve hundreds of customers with fresh products, competitive
              prices, and excellent customer support.
            </p>
          </div>
        </section>

        {/* 🎯 Mission & Vision */}
        <section className="bg-white py-16">
          <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-10">

            <div className="p-6 shadow rounded-xl">
              <h3 className="text-2xl font-bold mb-3 text-green-600">Our Mission</h3>
              <p className="text-gray-600">
                To provide high-quality groceries and essentials with fast delivery,
                ensuring customer satisfaction and convenience at every step.
              </p>
            </div>

            <div className="p-6 shadow rounded-xl">
              <h3 className="text-2xl font-bold mb-3 text-green-600">Our Vision</h3>
              <p className="text-gray-600">
                To become the most trusted and preferred online grocery platform
                across India by delivering excellence and innovation.
              </p>
            </div>

          </div>
        </section>

        {/* ⭐ Why Choose Us */}
        <section className="py-16 bg-gray-100">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-10">Why Choose Us?</h2>

            <div className="grid md:grid-cols-3 gap-8">

              <div className="bg-white p-6 rounded-xl shadow">
                <h3 className="font-semibold text-lg mb-2">Fresh Products</h3>
                <p className="text-gray-600">
                  We ensure every product is fresh and high quality.
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow">
                <h3 className="font-semibold text-lg mb-2">Fast Delivery</h3>
                <p className="text-gray-600">
                  Quick and reliable delivery at your convenience.
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow">
                <h3 className="font-semibold text-lg mb-2">Best Prices</h3>
                <p className="text-gray-600">
                  Competitive prices with amazing offers.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* 👥 Team Section */}
     {/* 👥 Team Section */}
<section className="py-16 bg-white">
  <div className="max-w-7xl mx-auto px-4 text-center">
    <h2 className="text-3xl font-bold mb-10">Our Team</h2>

    <div className="grid md:grid-cols-3 gap-8">

      <div className="bg-gray-100 p-6 rounded-xl">
        <img
          src="/prince.jpeg"
          className="w-24 h-24 mx-auto rounded-full mb-4 object-cover"
        />
        <h3 className="font-semibold">Prince Rajput</h3>
        <p className="text-sm text-gray-500">Founder & Developer</p>
      </div>

      <div className="bg-gray-100 p-6 rounded-xl">
        <img
          src="/prince.jpeg"
          className="w-24 h-24 mx-auto rounded-full mb-4 object-cover"
        />
        <h3 className="font-semibold">Team Member</h3>
        <p className="text-sm text-gray-500">UI Designer</p>
      </div>

      <div className="bg-gray-100 p-6 rounded-xl">
        <img
          src="/prince.jpeg"
          className="w-24 h-24 mx-auto rounded-full mb-4 object-cover"
        />
        <h3 className="font-semibold">Team Member</h3>
        <p className="text-sm text-gray-500">Backend Developer</p>
      </div>

    </div>
  </div>
</section>

      </div>
    );
  }

  export default About;