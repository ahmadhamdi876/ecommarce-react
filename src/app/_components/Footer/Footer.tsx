
import {
  FaShoppingCart,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaCreditCard,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="w-full bg-[#101a2b] text-gray-400">

      {/* Main Footer */}
      <div className="max-w-[1600px] mx-auto px-6 lg:px-9 py-10">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr] gap-10 lg:gap-12">

          {/* Brand Section */}
          <div className="max-w-md">

            <div className="inline-flex items-center gap-2 bg-white rounded-lg px-4 py-2 mb-7">
              <FaShoppingCart className="text-green-600 text-2xl" />

              <span className="text-[#263442] text-2xl font-extrabold tracking-tight">
                FreshCart
              </span>
            </div>

            <p className="text-sm leading-6 mb-6">
              FreshCart is your one-stop destination for quality products.
              From fashion to electronics, we bring you the best brands
              at competitive prices with a seamless shopping experience.
            </p>

            {/* Contact Info */}
            <div className="space-y-3 text-sm">

              <div className="flex items-center gap-3">
                <FaPhone className="text-green-500 text-sm" />
                <span>+1 (800) 123-4567</span>
              </div>

              <div className="flex items-center gap-3">
                <FaEnvelope className="text-green-500 text-sm" />
                <span>support@freshcart.com</span>
              </div>

              <div className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-green-500 text-sm shrink-0" />
                <span>123 Commerce Street, New York, NY 10001</span>
              </div>

            </div>

            {/* Social Media */}
            <div className="flex items-center gap-3 mt-7">

              <a href="#" className="w-10 h-10 rounded-full bg-[#1d2a3d] flex items-center justify-center hover:bg-green-600 hover:text-white transition-all">
                <FaFacebookF />
              </a>

              <a href="#" className="w-10 h-10 rounded-full bg-[#1d2a3d] flex items-center justify-center hover:bg-green-600 hover:text-white transition-all">
                <FaTwitter />
              </a>

              <a href="#" className="w-10 h-10 rounded-full bg-[#1d2a3d] flex items-center justify-center hover:bg-green-600 hover:text-white transition-all">
                <FaInstagram />
              </a>

              <a href="#" className="w-10 h-10 rounded-full bg-[#1d2a3d] flex items-center justify-center hover:bg-green-600 hover:text-white transition-all">
                <FaYoutube />
              </a>

            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className="text-white text-lg font-bold mb-6">
              Shop
            </h3>

            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-green-500 transition-colors">All Products</a></li>
              <li><a href="#" className="hover:text-green-500 transition-colors">Categories</a></li>
              <li><a href="#" className="hover:text-green-500 transition-colors">Brands</a></li>
              <li><a href="#" className="hover:text-green-500 transition-colors">Electronics</a></li>
              <li><a href="#" className="hover:text-green-500 transition-colors">Men's Fashion</a></li>
              <li><a href="#" className="hover:text-green-500 transition-colors">Women's Fashion</a></li>
            </ul>
          </div>

          {/* Account Links */}
          <div>
            <h3 className="text-white text-lg font-bold mb-6">
              Account
            </h3>

            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-green-500 transition-colors">My Account</a></li>
              <li><a href="#" className="hover:text-green-500 transition-colors">Order History</a></li>
              <li><a href="#" className="hover:text-green-500 transition-colors">Wishlist</a></li>
              <li><a href="#" className="hover:text-green-500 transition-colors">Shopping Cart</a></li>
              <li><a href="#" className="hover:text-green-500 transition-colors">Sign In</a></li>
              <li><a href="#" className="hover:text-green-500 transition-colors">Create Account</a></li>
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="text-white text-lg font-bold mb-6">
              Support
            </h3>

            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-green-500 transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-green-500 transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-green-500 transition-colors">Shipping Info</a></li>
              <li><a href="#" className="hover:text-green-500 transition-colors">Returns & Refunds</a></li>
              <li><a href="#" className="hover:text-green-500 transition-colors">Track Order</a></li>
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="text-white text-lg font-bold mb-6">
              Legal
            </h3>

            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-green-500 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-green-500 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-green-500 transition-colors">Cookie Policy</a></li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-700/50">

        <div className="max-w-[1600px] mx-auto px-6 lg:px-9 py-5 flex flex-col sm:flex-row items-center justify-between gap-5">

          <p className="text-sm text-gray-500 text-center sm:text-left">
            © 2026 FreshCart. All rights reserved.
          </p>

          {/* Payment Methods */}
          <div className="flex flex-wrap items-center justify-center gap-5 text-sm text-gray-500">

            <div className="flex items-center gap-2">
              <FaCreditCard />
              <span>Visa</span>
            </div>

            <div className="flex items-center gap-2">
              <FaCreditCard />
              <span>Mastercard</span>
            </div>

            <div className="flex items-center gap-2">
              <FaCreditCard />
              <span>PayPal</span>
            </div>

          </div>

        </div>
      </div>

    </footer>
  );
}
