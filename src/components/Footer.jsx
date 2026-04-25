import { Link } from "react-router-dom";

import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
     <footer className="bg-gray-950 text-gray-400 mt-16">

      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid gap-10 grid-cols-1 sm:grid-cols-2">

        {/* Brand */}
        <div>
          <h2 className="text-3xl font-bold text-white tracking-wide">
            ShopSphere
          </h2>

          <p className="mt-4 text-sm leading-6 max-w-sm">
            Discover the best products with unbeatable prices. Quality meets trust.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 mt-6">
            <div className="p-2 bg-gray-800 rounded-full hover:bg-blue-600 hover:-translate-y-1 hover:scale-110 transition duration-300 cursor-pointer">
              <FaFacebookF />
            </div>
            <div className="p-2 bg-gray-800 rounded-full hover:bg-pink-500 hover:-translate-y-1 hover:scale-110 transition duration-300 cursor-pointer">
              <FaInstagram />
            </div>
            <div className="p-2 bg-gray-800 rounded-full hover:bg-sky-500 hover:-translate-y-1 hover:scale-110 transition duration-300 cursor-pointer">
              <FaTwitter />
            </div>
            <div className="p-2 bg-gray-800 rounded-full hover:bg-blue-700 hover:-translate-y-1 hover:scale-110 transition duration-300 cursor-pointer">
              <FaLinkedinIn />
            </div>
          </div>

        </div>

        {/* Links */}
        <div className="sm:justify-self-end">
          <h3 className="text-white font-semibold mb-4 text-lg">
            Quick Links
          </h3>

          <ul className="space-y-3 text-sm">
            <li>
              <Link
                className="hover:text-white hover:translate-x-2 transition inline-block"
                to="/"
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                className="hover:text-white hover:translate-x-2 transition inline-block"
                to="/about"
              >
                About
              </Link>
            </li>

            <li>
              <Link
                className="hover:text-white hover:translate-x-2 transition inline-block"
                to="/cart"
              >
                Cart
              </Link>
            </li>
          </ul>
        </div>

      </div>

      {/* Divider */}
      <div className="border-t border-gray-800 mx-6"></div>

      {/* Bottom Section */}
      <div className="max-w-7xl mx-auto px-6 py-5 text-center text-sm">
        <p className="hover:text-white transition">
          © 2026 ShopSphere. All rights reserved.
        </p>
      </div>

    </footer>
  );
};

export default Footer;