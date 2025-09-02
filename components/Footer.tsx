"use client";

import {
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  MapPin,
  Phone,
  Mail,
  Clock,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-amber-700 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 rtl:space-x-reverse mb-4">
              <div className="bg-white text-amber-600 p-2 rounded-lg">
                <div className="w-8 h-8 flex items-center justify-center font-bold text-xl">
                  AS
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold">Auto Spares</h3>
                <p className="text-sm text-white">
                  Quality Parts for Every Car
                </p>
              </div>
            </div>
            <p className="text-white mb-4">
              We provide high-quality auto spare parts with trusted service and
              fast delivery.
            </p>
            <div className="flex space-x-4 rtl:space-x-reverse">
              <Facebook className="w-5 h-5 text-white hover:text-orange-500 cursor-pointer" />
              <Twitter className="w-5 h-5 text-white hover:text-orange-400 cursor-pointer" />
              <Instagram className="w-5 h-5 text-white hover:text-orange-500 cursor-pointer" />
              <Youtube className="w-5 h-5 text-white hover:text-orange-600 cursor-pointer" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="/shop" className="text-white hover:text-orange-400">
                  Shop
                </a>
              </li>
              <li>
                <a
                  href="/categories"
                  className="text-white hover:text-orange-400"
                >
                  Categories
                </a>
              </li>
              <li>
                <a href="/brands" className="text-white hover:text-orange-400">
                  Brands
                </a>
              </li>
              <li>
                <a href="/deals" className="text-white hover:text-orange-400">
                  Special Deals
                </a>
              </li>
              <li>
                <a
                  href="/warranty"
                  className="text-white hover:text-orange-400"
                >
                  Warranty
                </a>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">
              Categories
            </h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="/engine-parts"
                  className="text-white hover:text-orange-400"
                >
                  Engine Parts
                </a>
              </li>
              <li>
                <a
                  href="/brake-system"
                  className="text-white hover:text-orange-400"
                >
                  Brake System
                </a>
              </li>
              <li>
                <a
                  href="/suspension"
                  className="text-white hover:text-orange-400"
                >
                  Suspension
                </a>
              </li>
              <li>
                <a
                  href="/electrical"
                  className="text-white hover:text-orange-400"
                >
                  Electrical
                </a>
              </li>
              <li>
                <a href="/filters" className="text-white hover:text-orange-400">
                  Filters
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">
              Contact Us
            </h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 rtl:space-x-reverse">
                <MapPin className="w-5 h-5 text-white" />
                <span className="text-white">
                  123 Auto Street, Riyadh, Saudi Arabia
                </span>
              </div>
              <div className="flex items-center space-x-3 rtl:space-x-reverse">
                <Phone className="w-5 h-5 text-white" />
                <span className="text-white">+966 123 456 789</span>
              </div>
              <div className="flex items-center space-x-3 rtl:space-x-reverse">
                <Mail className="w-5 h-5 text-white" />
                <span className="text-white">info@autospares.com</span>
              </div>
              <div className="flex items-center space-x-3 rtl:space-x-reverse">
                <Clock className="w-5 h-5 text-white" />
                <span className="text-white">Mon - Fri: 9:00 AM - 6:00 PM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-amber-800 mt-8 pt-8 text-center">
          <p className="text-white">
            © 2025 Auto Spares. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
