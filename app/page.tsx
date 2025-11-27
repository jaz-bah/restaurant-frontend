import Banner from "@/components/sections/Banner";
import Brands from "@/components/sections/Brands";
import Footer from "@/components/sections/Footer";
import Header from "@/components/sections/Header";
import ProductGrid from "@/components/sections/ProductGrid";
import Team from "@/components/sections/Team";
import Testimonial from "@/components/sections/Testimonial";

export default function Home() {
  return (
    <>
      <Header />
      <Banner />
      <ProductGrid />
      <Testimonial />
      <Team />
      <Brands />
      <Footer />
    </>
  );
}
