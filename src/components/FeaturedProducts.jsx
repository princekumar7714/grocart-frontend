import { useEffect, useState } from "react";
import axios from "axios";
import { useCart } from "../context/CartContext";

// 🔥 Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

// 🔥 Swiper CSS
import "swiper/css";
import "swiper/css/navigation";

function FeaturedProducts() {
  const [products, setProducts] = useState([]);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get(
          "http://localhost:3000/getallproducts"
        );

        setProducts(data.slice(0, 8));
      } catch (error) {
        console.error(error);
      }
    };

    fetchProducts();
  }, []);

  return (
    <section className="py-14 bg-gray-50">

      <div className="max-w-7xl mx-auto px-4">

        {/* Heading */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800">
            Featured Products
          </h2>
        </div>

        {/* 🔥 Swiper */}
       <Swiper
  modules={[Autoplay, Navigation]}
  spaceBetween={20}
  navigation={true}
  autoplay={{
    delay: 2500,
    disableOnInteraction: false,
  }}
  loop={true}

  // 🔥 important
  className="px-10"

  breakpoints={{
    320: {
      slidesPerView: 1,
    },
    640: {
      slidesPerView: 2,
    },
    768: {
      slidesPerView: 3,
    },
    1024: {
      slidesPerView: 4,
    },
  }}
>
          {products.map((item) => (
            <SwiperSlide key={item._id}>

              <div className="bg-white p-4 rounded-2xl shadow hover:shadow-xl transition duration-300">

                {/* Image */}
                <div className="overflow-hidden rounded-xl">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-52 w-full object-cover hover:scale-105 transition duration-300"
                  />
                </div>

                {/* Content */}
                <div className="mt-4">

                  <h3 className="font-semibold text-lg text-gray-800">
                    {item.name}
                  </h3>

                  <p className="text-sm text-gray-500 mt-1">
                    {item.category}
                  </p>

                  <p className="text-green-600 font-bold text-xl mt-2">
                    ₹{item.price}
                  </p>

                  {/* Button */}
                  <button
                    onClick={() => addToCart(item)}
                    className="mt-4 w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>

            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

export default FeaturedProducts;