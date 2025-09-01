// pages/shop/index.tsx
import { useState, useEffect } from "react";
import Header from "@/components/ui/Header";
import Footer from "@/components/ui/Footer";
import ShopMenu from "@/components/shop/ShopMenu";
import ShopContent from "@/components/shop/ShopContent";

const ShopPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");

  useEffect(() => {
    // Animation on scroll for shop page
    const animateOnScroll = () => {
      const elements = document.querySelectorAll(".animate-on-scroll");

      elements.forEach((element) => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;

        if (elementTop < window.innerHeight - elementVisible) {
          element.classList.add("animated");
        }
      });
    };

    window.addEventListener("scroll", animateOnScroll);
    animateOnScroll();

    return () => {
      window.removeEventListener("scroll", animateOnScroll);
    };
  }, []);

  return (
    <div className="bg-gray-50">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-center mb-8 animate-on-scroll">
          المتجر
        </h1>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar with categories */}
          <div className="lg:w-1/4 animate-on-scroll">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-bold mb-4">الفئات</h2>
              <ul className="space-y-2">
                <li>
                  <button
                    className={`w-full text-right p-2 rounded ${selectedCategory === "all" ? "bg-primary-100 text-primary-600" : "hover:bg-gray-100"}`}
                    onClick={() => setSelectedCategory("all")}
                  >
                    جميع المنتجات
                  </button>
                </li>
                <li>
                  <button
                    className={`w-full text-right p-2 rounded ${selectedCategory === "electronics" ? "bg-primary-100 text-primary-600" : "hover:bg-gray-100"}`}
                    onClick={() => setSelectedCategory("electronics")}
                  >
                    إلكترونيات
                  </button>
                </li>
                <li>
                  <button
                    className={`w-full text-right p-2 rounded ${selectedCategory === "clothing" ? "bg-primary-100 text-primary-600" : "hover:bg-gray-100"}`}
                    onClick={() => setSelectedCategory("clothing")}
                  >
                    ملابس
                  </button>
                </li>
                <li>
                  <button
                    className={`w-full text-right p-2 rounded ${selectedCategory === "home" ? "bg-primary-100 text-primary-600" : "hover:bg-gray-100"}`}
                    onClick={() => setSelectedCategory("home")}
                  >
                    منتجات منزلية
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Main shop content */}
          <div className="lg:w-3/4">
            <ShopContent category={selectedCategory} />
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ShopPage;
