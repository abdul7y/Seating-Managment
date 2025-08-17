
"use client";
import Link from "next/link";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";
import { IoIosArrowForward } from "react-icons/io";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-[#4B352A] to-yellow-600 text-white pt-16 pb-10 font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-1 md:grid-cols-4 lg:gap-5 sm:gap-2 sm:space-y-4 px-6">
        {/* About Us */}
        <div>
          <h2 className="text-2xl sm:text-3xl text-white mb-4 dm-serif-font">
            Smart Seating
          </h2>
          <p className="text-sm text-gray-200 leading-relaxed">
            Smart Event Seating Arrangement System helps you organize events
            with ease. From AI-powered seating optimization to VIP arrangements,
            we make sure every guest finds their perfect place.
          </p>
        </div>

        {/* Event Categories */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Seating Categories</h3>
          <ul className="space-y-2 text-sm text-gray-200">
            {[
              "Weddings & Receptions",
              "Corporate Events",
              "Family Gatherings",
              "Birthday Celebrations",
              "Conferences & Seminars",
              "Charity & Gala Dinners",
            ].map((item, i) => (
              <li
                key={i}
                className="flex items-center gap-2 hover:translate-x-2 transition duration-200 cursor-pointer"
              >
                <IoIosArrowForward /> {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm text-gray-200">
            {[
              { href: "#home", label: "Home" },
              { href: "#about", label: "How it Works" },
              { href: "#services", label: "Features" },
              { href: "#events", label: "Testimonials" },
              { href: "#pricing", label: "Pricing" },
            ].map((link, i) => (
              <li key={i}>
                <Link
                  href={link.href}
                  className="flex items-center gap-2 hover:translate-x-2 transition duration-200 cursor-pointer"
                >
                  <IoIosArrowForward /> {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
          <div className="space-y-2 text-sm text-gray-200">
            <p>123 Event Avenue, City Name</p>
            <p>Phone: +1 (555) 123-4567</p>
            <p>Email: support@smartseating.com</p>
            <p>Website: www.smartseating.com</p>
          </div>

          {/* Social Icons */}
          <div className="flex gap-3 mt-4 flex-wrap">
            {[FaFacebookF, FaTwitter, FaInstagram, FaYoutube, FaLinkedinIn].map(
              (Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 flex items-center justify-center bg-gray-700 rounded-full hover:bg-gray-600 hover:scale-110 duration-200 transition"
                >
                  <Icon />
                </a>
              )
            )}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-200 mt-10 pt-6 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center text-gray-200 text-xs sm:text-sm gap-3">
          <p>© {new Date().getFullYear()} Smart Seating. All Rights Reserved.</p>
          <p>Designed by ByteVibe</p>
        </div>
      </div>
    </footer>
  );
}
