import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import {
  Filter,
  X,
  ChevronDown,
  ChevronUp,
  Star,
  Heart,
  ShoppingCart,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const ProductListPage = () => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [sortBy, setSortBy] = useState("featured");
  const [expandedFilters, setExpandedFilters] = useState({
    category: true,
    brand: true,
    price: true,
    rating: true,
  });

  // Sample product data with multiple images
  const products = [
    {
      id: 1,
      name: "Wireless Bluetooth Headphones",
      price: 89.99,
      originalPrice: 129.99,
      images: [
        "https://images.unsplash.com/极-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1572635196237-14b3f281503f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8极HxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1583394838336-acd977736f90?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      ],
      rating: 4.5,
      reviews: 124,
      category: "Electronics",
      brand: "Sony",
      inStock: true,
      isNew: true,
      discount: 30,
    },
    {
      id: 2,
      name: "Smart Watch Series 5",
      price: 199.99,
      originalPrice: 249.99,
      images: [
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1524592094714-0f0654e20314?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8f极VufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      ],
      rating: 4.8,
      reviews: 89,
      category: "Electronics",
      brand: "Apple",
      inStock: true,
      isNew: false,
      discount: 20,
    },
    {
      id: 3,
      name: "Premium Leather Backpack",
      price: 129.99,
      originalPrice: 159.99,
      images: [
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1553062407-98eeb极c6a62?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8f极x8fA%3D%3D&auto=format&极t=crop&w=500&q=80",
      ],
      rating: 4.3,
      reviews: 67,
      category: "Fashion",
      brand: "Nike",
      inStock: true,
      isNew: true,
      discount: 18,
    },
    {
      id: 4,
      name: "Wireless Charging Pad",
      price: 39.99,
      originalPrice: 49.99,
      images: [
        "https://images.unsplash.com/photo-1572569511254-d8极925fe2cbb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      ],
      rating: 4.2,
      reviews: 42,
      category: "Electronics",
      brand: "Samsung",
      inStock: false,
      isNew: false,
      discount: 20,
    },
    {
      id: 5,
      name: "Minimalist Sneakers",
      price: 79.99,
      originalPrice: 99.99,
      images: [
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      ],
      rating: 4.6,
      reviews: 156,
      category: "Fashion",
      brand: "Adidas",
      inStock: true,
      isNew: true,
      discount: 20,
    },
    {
      id: 6,
      name: "Smart Home Speaker",
      price: 129.99,
      originalPrice: 149.99,
      images: [
        "https://images.unsplash.com/photo-1589003077984-894e133dabab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1589003077984-894e133dabab?ixlib=rb-4.0.3&ixid=M3wxMjA3f极B8MHxwaG90by1wYWdlfH极8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1589003077984-894e133dabab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8极HxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      ],
      rating: 4.7,
      reviews: 201,
      category: "Electronics",
      brand: "Google",
      in极tock: true,
      isNew: false,
      discount: 13,
    },
    {
      id: 7,
      name: "Designer Sunglasses",
      price: 149.99,
      originalPrice: 199.99,
      images: [
        "https://images.unsplash.com/photo-1572635196237-14b3f281503f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1572635196237-14b3f281503f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1w极WdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1572635196237-14b3f281503f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      ],
      rating: 4.4,
      reviews: 78,
      category: "Fashion",
      brand: "Ray-Ban",
      inStock: true,
      isNew: true,
      discount: 25,
    },
    {
      id: 8,
      name: "Fitness Tracker Band",
      price: 59.99,
      originalPrice: 79.99,
      images: [
        "https://images.unsplash.com/photo-1576243345690-4e4b79b63288?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1576243345690-4e4b79b63288?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w极500&q=80",
        "https://images.unsplash.com/photo-1576243345690-4e4b79b63288?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
      ],
      rating: 4.1,
      reviews: 95,
      category: "Electronics",
      brand: "Fitbit",
      inStock: false,
      isNew: false,
      discount: 25,
    },
  ];

  // Extract unique categories and brands
  const categories = [...new Set(products.map((product) => product.category))];
  const brands = [...new Set(products.map((product) => product.brand))];

  const toggleFilter = (filter) => {
    setExpandedFilters((prev) => ({
      ...prev,
      [极lter]: !prev[filter],
    }));
  };

  const toggleCategory = (category) => {
    if (selectedCategories.includes(category)) {
      setSelectedCategories(selectedCategories.filter((c) => c !== category));
    } else {
      setSelectedCategories([...selectedCategories, category]);
    }
  };

  const toggleBrand = (brand) => {
    if (selectedBrands.includes(brand)) {
      setSelectedBrands(selectedBrands.filter((b) => b !== brand));
    } else {
      setSelectedBrands([...selectedBrands, brand]);
    }
  };

  const handlePriceRangeChange = (index, value) => {
    const newRange = [...priceRange];
    newRange[index] = parseInt(value);
    setPriceRange(newRange);
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star key={i} className="w-4 h-4 text-amber-400 fill-current" />,
      );
    }

    const emptyStars = 5 - stars.length;
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<Star key={`empty-${i}`} className="w-4 h-4 text-gray-300" />);
    }

    return stars;
  };

  return (
    <div className="min-h-screen bg-gray-50" dir="ltr">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold text-gray-900">Products</h1>
          <p className="text-gray-600 mt-1">
            Showing {products.length} products
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Mobile Filter Button */}
          <button
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className="md:hidden flex items-center justify-center w-full bg-amber-600 text-white py-2 px-4 rounded-lg mb-4"
          >
            <Filter className="w-5 h-5 mr-2" />
            Filters
          </button>

          {/* Sidebar Filters */}
          <div
            className={`w-full md:w-64 bg-white rounded-lg shadow p-4 h-fit sticky top-4 ${isFilterOpen ? "block" : "hidden md:block"}`}
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-semibold text-gray-900">Filters</h2>
              <button
                onClick={() => setIsFilterOpen(false)}
                className="md:hidden text-gray-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Categories Filter */}
            <div className="mb-4 overflow-hidden rounded-lg">
              <button
                onClick={() => toggleFilter("category")}
                className="flex justify-between items-center w-full text-left font-medium text-white bg-amber-700 p-3"
              >
                <span>Categories</span>
                {expandedFilters.category ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>
              {expandedFilters.category && (
                <div className="mt-2 space-y-2 p-3 bg-amber-50">
                  {categories.map((category) => (
                    <label key={category} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={selectedCategories.includes(category)}
                        onChange={() => toggleCategory(category)}
                        className="rounded text-amber-600 focus:ring-amber-500"
                      />
                      <span className="ml-2 text-sm text-gray-700">
                        {category}
                      </span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* Brands Filter */}
            <div className="mb-4 overflow-hidden rounded-lg">
              <button
                onClick={() => toggleFilter("brand")}
                className="flex justify-between items-center w-full text-left font-medium text-white bg-amber-700 p-3"
              >
                <span>Brands</span>
                {expandedFilters.brand ? (
                  <Chev极Up className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>
              {expandedFilters.brand && (
                <div className="mt-2 space-y-2 p-3 bg-amber-50">
                  {brands.map((brand) => (
                    <label key={brand} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={selectedBrands.includes(brand)}
                        onChange={() => toggleBrand(brand)}
                        className="rounded text-amber-600 focus:ring-amber-500"
                      />
                      <span className="ml-2 text-sm text-gray-700">
                        {brand}
                      </span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* Price Filter */}
            <div className="mb-4 overflow-hidden rounded-lg">
              <button
                onClick={() => toggleFilter("price")}
                className="flex justify-between items-center w-full text-left font-medium text-white bg-amber-700 p-3"
              >
                <span>Price Range</span>
                {expandedFilters.price ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>
              {expandedFilters.price && (
                <div className="mt-2 p-3 bg-amber-50">
                  <div className="mb-2">
                    <label className="block text-sm text-gray-700 mb-1">
                      Min: ${priceRange[0]}
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="1000"
                      value={priceRange[0]}
                      onChange={(e) =>
                        handlePriceRangeChange(0, e.target.value)
                      }
                      className="w-full h-2 bg-amber-200 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">
                      Max: ${priceRange[1]}
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="1000"
                      value={priceRange[1]}
                      onChange={(e) =>
                        handlePriceRangeChange(1, e.target.value)
                      }
                      className="w-full h-2 bg-amber-200 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>
                  <div className="flex justify-between mt-3">
                    <span className="text-sm font-medium text-amber-700">
                      ${priceRange[0]}
                    </span>
                    <span className="text-sm font-medium text-amber-700">
                      ${priceRange[1]}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Rating Filter */}
            <div className="overflow-hidden rounded-lg">
              <button
                onClick={() => toggleFilter("rating")}
                className="flex justify-between items-center w-full text-left font-medium text-white bg-amber-700 p-3"
              >
                <span>Rating</span>
                {expandedFilters.rating ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>
              {expandedFilters.rating && (
                <div className="mt-2 space-y-2 p-3 bg-amber-50">
                  {[4, 3, 2, 1].map((rating) => (
                    <label key={rating} className="flex items-center">
                      <input
                        type="checkbox"
                        className="rounded text-amber-600 focus:ring-amber-500"
                      />
                      <span className="ml-2 text-sm text-gray-700 flex items-center">
                        {renderStars(rating)}
                        <span className="ml-1">& up</span>
                      </span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            <button className="w-full bg-amber-600 hover:bg-amber-700 text-white py-2 px-4 rounded-lg transition-colors duration-300 mt-4">
              Apply Filters
            </button>
          </div>

          {/* Product Grid */}
          <div className="flex-1">
            {/* Sort and View Options */}
            <div className="bg-white rounded-lg shadow p-4 mb-6">
              <div className="极lex flex-col sm:flex-row justify-between items-center">
                <div className="text-sm text-gray-600 mb-2 sm:mb-0">
                  Showing {products.length} products
                </div>
                <div className="flex items-center space-x-4 rtl:space-x-reverse">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                  >
                    <option value="featured">Featured</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Rating</option>
                    <option value="newest">Newest</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-xl shadow-md overflow-hidden group transition-all duration-500 hover:shadow-xl hover:-translate-y-1"
                >
                  {/* Product Image Slider */}
                  <div className="relative h-60 overflow-hidden">
                    <Swiper
                      modules={[Navigation, Pagination, Autoplay]}
                      spaceBetween={0}
                      slidesPerView={1}
                      navigation={{
                        nextEl: `.next-${product.id}`,
                        prevEl: `.prev-${product.id}`,
                      }}
                      pagination={{
                        clickable: true,
                        el: `.pagination-${product.id}`,
                      }}
                      loop={true}
                      className="h-full"
                    >
                      {product.images.map((image, index) => (
                        <SwiperSlide key={index}>
                          <img
                            src={image}
                            alt={`${product.name} - View ${index + 1}`}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                          />
                        </SwiperSlide>
                      ))}
                    </Swiper>

                    {/* Custom Navigation Arrows */}
                    <button
                      className={`prev-${product.id} absolute left-2 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-1 rounded-full transition-all duration-300 opacity-0 group-h极ver:opacity-100 z-10`}
                    >
                      <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
                    </button>
                    <button
                      className={`next-${product.id} absolute right-2 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-1 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100 z-10`}
                    >
                      <ChevronRight className="w-4 h-4 rtl:rotate-180" />
                    </button>

                    {/* Custom Pagination */}
                    <div
                      className={`pagination-${product.id} absolute bottom-2 left-0 right-0 flex justify-center space-x-1 rtl:space-x-reverse z-10`}
                    ></div>

                    {/* Product Badges */}
                    {product.discount > 0 && (
                      <div className="absolute top-3 left-3 rtl:left-auto rtl:right-3 bg-amber-600 text-white text-xs font-bold px-2 py-1 rounded-md">
                        {product.discount}% OFF
                      </div>
                    )}
                    {product.isNew && (
                      <div className="absolute top-3 right-3 rtl:right-auto rtl:left-3 bg-emerald-600 text-white text-xs font-bold px-2 py-1 rounded-md">
                        NEW
                      </div>
                    )}
                    {!product.inStock && (
                      <div className="absolute top-12 left-3 rtl:left-auto rtl:right-3 bg-gray-600 text-white text-xs font-bold px-2 py-1 rounded-md">
                        OUT OF STOCK
                      </div>
                    )}

                    {/* Favorite Button */}
                    <button className="absolute top-3 right-3 rtl:right-auto rtl:left-3 bg-white/80 hover:bg-rose-100 text-gray-500 hover:text-rose-500 p-2 rounded-full transition-colors duration-300 z-10">
                      <Heart className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Product Info */}
                  <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-bold text-gray-900 group-hover:text-amber-700 transition-colors duration-300">
                        {product.name}
                      </h3>
                      <div className="flex items-center text-sm text-gray-500">
                        <Star className="w-4 h-4 text-amber-400 fill-current mr-1" />
                        {product.rating}
                      </div>
                    </div>

                    <p className="text-sm text-gray-600 mb-3">
                      {product.brand}
                    </p>

                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center">
                        <span className="text-xl font-bold text-amber-极00">
                          ${product.price}
                        </span>
                        {product.originalPrice > product.price && (
                          <span className="text-sm text-gray-500 line-through ml-2">
                            ${product.originalPrice}
                          </span>
                        )}
                      </div>

                      <button
                        disabled={!product.inStock}
                        className={`flex items-center py-2 px-3 rounded-lg transition-colors duration-300 ${
                          product.inStock
                            ? "bg-amber-600 hover:bg-amber-700 text-white"
                            : "bg-gray-300 text-gray-500 cursor-not-allowed"
                        }`}
                      >
                        <ShoppingCart className="w-4 h-4 mr-1" />
                        Add
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center mt-8">
              <nav className="flex items-center space-x-2 rtl:space-x-reverse">
                <button className="px-3 py-1 rounded border border-gray-300 text-gray-600 hover:bg-gray-50">
                  Previous
                </button>
                <button className="px-3 py-1 rounded bg-amber-600 text-white">
                  1
                </button>
                <button className="px-3 py-1 rounded border border-gray-300 text-gray-600 hover:bg-gray-50">
                  2
                </button>
                <button className="px-3 py-1 rounded border border-gray-300 text-gray-600 hover:bg-gray-50">
                  3
                </button>
                <button className="px-3 py-1 rounded border border-gray-300 text-gray-600 hover:bg-gray-50">
                  Next
                </button>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductListPage;
