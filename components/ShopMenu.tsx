"use client";

import { useState } from "react";

const ShopMenu = () => {
  const [isOpen, setIsOpen] = useState(false);

  const categories = {
    electronics: [
      { name: "هواتف ذكية", href: "#" },
      { name: "لابتوبات", href: "#" },
      { name: "سماعات", href: "#" },
      { name: "أجهزة منزلية", href: "#" },
    ],
    clothing: [
      { name: "ملابس رجالية", href: "#" },
      { name: "ملابس نسائية", href: "#" },
      { name: "أطفال", href: "#" },
      { name: "أحذية", href: "#" },
    ],
    home: [
      { name: "ديكور", href: "#" },
      { name: "أثاث", href: "#" },
      { name: "مطبخ", href: "#" },
      { name: "حديقة", href: "#" },
    ],
  };

  return (
    <div className="dropdown relative">
      <button
        className="text-gray-800 hover:text-primary-600 font-medium flex items-center transition-colors"
        onMouseEnter={() => setIsOpen(true)}
        onClick={() => setIsOpen(!isOpen)}
      >
        المتجر
        <i className="bx bx-chevron-down mr-1"></i>
      </button>

      {isOpen && (
        <div
          className="dropdown-menu mt-2 p-4 left-0 right-0 w-max bg-white shadow-xl rounded-lg"
          onMouseLeave={() => setIsOpen(false)}
        >
          <div className="grid grid-cols-3 gap-6">
            <div>
              <h4 className="font-bold mb-3 text-primary-700">إلكترونيات</h4>
              <div className="space-y-2">
                {categories.electronics.map((item, index) => (
                  <a
                    key={index}
                    href={item.href}
                    className="block text-gray-600 hover:text-primary-600 transition-colors py-1 px-2 rounded hover:bg-primary-50"
                  >
                    {item.name}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-bold mb-3 text-primary-700">ملابس</h4>
              <div className="space-y-2">
                {categories.clothing.map((item, index) => (
                  <a
                    key={index}
                    href={item.href}
                    className="block text-gray-600 hover:text-primary-600 transition-colors py-1 px-2 rounded hover:bg-primary-50"
                  >
                    {item.name}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-bold mb-3 text-primary-700">منزلية</h4>
              <div className="space-y-2">
                {categories.home.map((item, index) => (
                  <a
                    key={index}
                    href={item.href}
                    className="block text-gray-600 hover:text-primary-600 transition-colors py-1 px-2 rounded hover:bg-primary-50"
                  >
                    {item.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShopMenu;
