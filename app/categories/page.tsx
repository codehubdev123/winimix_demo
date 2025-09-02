"use client";
import React from "react";
import Link from "next/link";
import { ChevronRight, Home, ArrowLeft, ChevronLeft } from "lucide-react";

const CategoryListPage = () => {
  // Sample category data
  const categories = [
    {
      id: 1,
      title: "Electronics",
      subtitle: "Latest Gadgets & Devices",
      image:
        "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      productCount: 245,
    },
    {
      id: 2,
      title: "Fashion",
      subtitle: "Trending Styles",
      image:
        "https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-4.0.3&ixid=M3wxMjA3f极B8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      productCount: 512,
    },
    {
      id: 3,
      title: "Home & Kitchen",
      subtitle: "Upgrade Your Space",
      image:
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      productCount: 387,
    },
    {
      id: 4,
      title: "Beauty",
      subtitle: "Premium Products",
      image:
        "https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      productCount: 198,
    },
    {
      id: 5,
      title: "Sports",
      subtitle: "Equipment & Apparel",
      image:
        "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      productCount: 276,
    },
    {
      id: 6,
      title: "Books",
      subtitle: "Best Sellers & More",
      image:
        "https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      productCount: 154,
    },
    {
      id: 7,
      title: "Toys",
      subtitle: "Fun for Everyone",
      image:
        "https://images.unsplash.com/photo-1587654780291-39c9404d746b?极lib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      productCount: 321,
    },
    {
      id: 8,
      title: "Jewelry",
      subtitle: "Elegant Pieces",
      image:
        "https://media.istockphoto.com/id/1291336646/photo/black-pearl-gold-chain-necklace-on-black-background.jpg?s=2048x2048&w=is&k=20&c=B-pKdQbdn2himuqbOZ_geBQ1yef-OID0q0wdmrxj14I=",
      productCount: 132,
    },
  ];

  // Breadcrumb items
  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Categories", href: "#" },
  ];

  return (
    <div className="min-h-screen bg-gray-50" dir="ltr">
      {/* Banner Section */}
      <div className="relative py-16 md:py-24 overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1600&q=80')`,
          }}
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-amber-600/80 to-amber-800/80 z-1"></div>

        {/* Animated Blobs */}
        <div className="absolute top-0 left-0 w-full h-full z-2">
          <div className="absolute top-10 left-10 w-72 h-72 bg-amber-500 rounded-full filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute top-40 right-32 w-96 h-96 bg-amber-400 rounded-full filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-20 left-32 w-80 h-80 bg-amber-300 rounded-full filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>

        {/* Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            All Categories
          </h1>
          <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto">
            Discover our wide range of products organized by category
          </p>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex" aria-label="Breadcrumb">
            <ol className="flex items-center space-x-2 rtl:space-x-reverse">
              <li>
                <div>
                  <Link
                    href="/"
                    className="text-gray-400 hover:text-amber-600 transition-colors duration-200"
                  >
                    <Home className="w-5 h-5" />
                    <span className="sr-only">Home</span>
                  </Link>
                </div>
              </li>
              {breadcrumbItems.map((item, index) => (
                <li key={index}>
                  <div className="flex items-center">
                    <ChevronRight className="w-4 h-4 text-gray-400 mx-2 rtl:rotate-180" />
                    {index === breadcrumbItems.length - 1 ? (
                      <span className="text-sm font-medium text-amber-600">
                        {item.label}
                      </span>
                    ) : (
                      <Link
                        href={item.href}
                        className="text-sm font-medium text-gray-500 hover:text-amber-600 transition-colors duration-200"
                      >
                        {item.label}
                      </Link>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </div>

      {/* Back Button for Mobile */}
      <div className="bg-white border-b border-gray-200 py-2 px-4 sm:hidden">
        <button className="flex items-center text-gray-600 hover:text-amber-700 transition-colors duration-200">
          <ArrowLeft className="w-5 h-5 mr-1 rtl:mr-0 rtl:ml-1 rtl:rotate-180" />
          Back
        </button>
      </div>

      {/* Categories Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">All Categories</h2>
          <div className="text-sm text-amber-600">
            Showing <span className="font-semibold">{categories.length}</span>{" "}
            categories
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categories.map((category) => (
            <div
              className="relative group overflow-hidden rounded-xl shadow-md hover:shadow-lg h-48 cursor-pointer bg-white transition-all duration-300"
              key={category.id}
            >
              <div className="absolute top-3 right-3 rtl:left-auto rtl:right-3 bg-white/80 text-gray-800 text-xs font-bold px-2 py-1 rounded-md z-50">
                {category.productCount} products
              </div>
              {/* Background Image with Overlay */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${category.image})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-gray-900/30"></div>
              </div>
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white text-center">
                <h3 className="text-sm font-bold mb-1">{category.title}</h3>
                <p className="text-xs opacity-90">{category.subtitle}</p>
              </div>
              {/* Hover Effect Indicator */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="bg-amber-600 text-white text-xs font-bold py-2 px-4 rounded-full">
                  Shop Now
                </div>
              </div>
            </div>
          ))}
          {categories.map((category) => (
            <div
              className="relative group overflow-hidden rounded-xl shadow-md hover:shadow-lg h-48 cursor-pointer bg-white transition-all duration-300"
              key={category.id}
            >
              <div className="absolute top-3 right-3 rtl:left-auto rtl:right-3 bg-white/80 text-gray-800 text-xs font-bold px-2 py-1 rounded-md z-50">
                {category.productCount} products
              </div>
              {/* Background Image with Overlay */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${category.image})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-gray-900/30"></div>
              </div>
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white text-center">
                <h3 className="text-sm font-bold mb-1">{category.title}</h3>
                <p className="text-xs opacity-90">{category.subtitle}</p>
              </div>
              {/* Hover Effect Indicator */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="bg-amber-600 text-white text-xs font-bold py-2 px-4 rounded-full">
                  Shop Now
                </div>
              </div>
            </div>
          ))}
          {categories.map((category) => (
            <div
              className="relative group overflow-hidden rounded-xl shadow-md hover:shadow-lg h-48 cursor-pointer bg-white transition-all duration-300"
              key={category.id}
            >
              <div className="absolute top-3 right-3 rtl:left-auto rtl:right-3 bg-white/80 text-gray-800 text-xs font-bold px-2 py-1 rounded-md z-50">
                {category.productCount} products
              </div>
              {/* Background Image with Overlay */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${category.image})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-gray-900/30"></div>
              </div>
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white text-center">
                <h3 className="text-sm font-bold mb-1">{category.title}</h3>
                <p className="text-xs opacity-90">{category.subtitle}</p>
              </div>
              {/* Hover Effect Indicator */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="bg-amber-600 text-white text-xs font-bold py-2 px-4 rounded-full">
                  Shop Now
                </div>
              </div>
            </div>
          ))}
          {categories.map((category) => (
            <div
              className="relative group overflow-hidden rounded-xl shadow-md hover:shadow-lg h-48 cursor-pointer bg-white transition-all duration-300"
              key={category.id}
            >
              <div className="absolute top-3 right-3 rtl:left-auto rtl:right-3 bg-white/80 text-gray-800 text-xs font-bold px-2 py-1 rounded-md z-50">
                {category.productCount} products
              </div>
              {/* Background Image with Overlay */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${category.image})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-gray-900/30"></div>
              </div>
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white text-center">
                <h3 className="text-sm font-bold mb-1">{category.title}</h3>
                <p className="text-xs opacity-90">{category.subtitle}</p>
              </div>
              {/* Hover Effect Indicator */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="bg-amber-600 text-white text-xs font-bold py-2 px-4 rounded-full">
                  Shop Now
                </div>
              </div>
            </div>
          ))}
          {categories.map((category) => (
            <div
              className="relative group overflow-hidden rounded-xl shadow-md hover:shadow-lg h-48 cursor-pointer bg-white transition-all duration-300"
              key={category.id}
            >
              <div className="absolute top-3 right-3 rtl:left-auto rtl:right-3 bg-white/80 text-gray-800 text-xs font-bold px-2 py-1 rounded-md z-50">
                {category.productCount} products
              </div>
              {/* Background Image with Overlay */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${category.image})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-gray-900/30"></div>
              </div>
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white text-center">
                <h3 className="text-sm font-bold mb-1">{category.title}</h3>
                <p className="text-xs opacity-90">{category.subtitle}</p>
              </div>
              {/* Hover Effect Indicator */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="bg-amber-600 text-white text-xs font-bold py-2 px-4 rounded-full">
                  Shop Now
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More Button */}
        {/* <div className="text-center mt-12"> */}
        {/*   <button className="bg-white border border-amber-600 text-amber-700 hover:bg-amber-50 px-6 py-3 rounded-lg transition-all duration-300 transform hover:scale-105"> */}
        {/*     Load More Categories */}
        {/*   </button> */}
        {/* </div> */}
      </div>

      {/* Newsletter Section */}
      <div className="bg-amber-50 border-t border-amber-200 py-12 px-4 sm:px-6 lg:px-8 mt-12">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Stay Updated
          </h2>
          <p className="text-gray-600 mb-6">
            Subscribe to our newsletter to get updates on new categories and
            products
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
            />
            <button className="bg-amber-600 hover:bg-amber-700 text-white font-medium py-2 px-6 rounded-lg transition-colors duration-300">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes blob {
          0% {
            transform: scale(1) translate(0px, 0px);
          }
          33% {
            transform: scale(1.1) translate(30px, -50px);
          }
          66% {
            transform: scale(0.9) translate(-20px, 20px);
          }
          100% {
            transform: scale(1) translate(0px, 0px);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
};

export default CategoryListPage;
