

import Categories from "../components/Categories";
import FeaturedProducts from "../components/FeaturedProducts";

import Hero from "../components/Hero";
import LatestProducts from "../components/LatestProducts";
import Newsletter from "../components/Newsletter";
import OfferBanner from "../components/OfferBanner";

function Home() {
  return (
    <>
      <Hero />
      <Categories/>
      <FeaturedProducts/>
      <OfferBanner/>
      <LatestProducts/>
       <Newsletter/>
       {/* <Footer/> */}
    </>
  );
}

export default Home;