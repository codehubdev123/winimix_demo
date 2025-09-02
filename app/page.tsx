import Header from "@/components/Header";
import AnimationWrapper from "@/components/AnimationWrapper";
// import TopBar from "@/components/TopBar";
// import MainSlider from "@/components/MainSlider";
import BrandsSlider from "@/components/BrandsSlider";
import CategorySlider from "@/components/CategorySlider";
import TopNav from "@/components/TopNav";
import Navbar from "@/components/Navbar";
import NavbarTwo from "@/components/NavbarTwo";
import EcommerceSlider from "@/components/EcommerceSlider";
import ContentBanner from "@/components/ContentBanner";
import ProductCard from "@/components/ProductCard";
import ProductCardSingleImage from "@/components/ProductCardSingleImage";
import Features from "@/components/Features";
// import FeaturedProducts from "@/components/FeaturedProducts";
// import SpecialOffers from "@/components/SpecialOffers";
// import Testimonials from "@/components/Testimonials";
// import Newsletter from "@/components/Newsletter";
// import Services from "@/components/Services";
// import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="bg-gray-50" dir="ltr">
      {/* <TopBar /> */}
      {/* <TopNav /> */}
      {/* <Navbar /> */}
      {/* <NavbarTwo /> */}

      <EcommerceSlider />
      <Features />
      <AnimationWrapper direction="right" delay={2}>
        <CategorySlider />
      </AnimationWrapper>
      <AnimationWrapper>{/* <MainSlider /> */}</AnimationWrapper>

      <AnimationWrapper direction="left" delay={1}>
        <BrandsSlider />
      </AnimationWrapper>

      <AnimationWrapper direction="up" delay={3}>
        {/* <FeaturedProducts /> */}
        <ContentBanner />
      </AnimationWrapper>

      <AnimationWrapper direction="down" delay={4}>
        {/* <SpecialOffers /> */}
        <ProductCard />
      </AnimationWrapper>

      <AnimationWrapper direction="left" delay={5}>
        {/* <ProductCardSingleImage /> */}
        {/* <Testimonials /> */}
      </AnimationWrapper>

      <AnimationWrapper direction="right" delay={6}>
        {/* <Newsletter /> */}
      </AnimationWrapper>

      <AnimationWrapper direction="up" delay={7}>
        {/* <Services /> */}
      </AnimationWrapper>

      {/* <Footer /> */}
    </div>
  );
}
