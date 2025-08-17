"use client"
import Link from "next/link";
import { useState } from "react";
import { IoIosMail } from "react-icons/io";
import { FaPhoneAlt } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FaPinterestP } from "react-icons/fa";
import { FaUser } from "react-icons/fa";
import { TiThMenu } from "react-icons/ti";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="w-full absolute top-0 left-0 z-50">
      
      <div className="bg-black/30 backdrop-blur-lg text-white text-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-4 py-2">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1"><FaPhoneAlt/> 12 8888 6666</span>
            <span className="flex items-center gap-1"><IoIosMail/> info@sitename.com</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-gray-500">
              <FaFacebookF />
            </a>
            <a href="#" className="hover:text-gray-500">
              <FaTwitter />
            </a>
            <a href="#" className="hover:text-gray-500">
              <FaLinkedinIn />
            </a>
            <a href="#" className="hover:text-gray-500">
              <FaPinterestP />
            </a>
          </div>
        </div>
      </div>

      
      <nav className="">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-4 py-4">
      
          <Link href="/" className="text-3xl font-bold text-white dm-serif-font">
            Smart <span className="text-gray-800">Seating</span>
          </Link>

      
          <ul className="hidden lg:flex items-center gap-10 font-semibold text-white">
            <li>
              <Link href="#home" className="hover:text-gray-700 transition">
                Home
              </Link>
            </li>
            <li>
              <Link href="#how-it-works" className="hover:text-gray-700 transition">
                How It Works
              </Link>
            </li>
            <li>
              <Link href="#features" className="hover:text-gray-700 transition">
                Features
              </Link>
            </li>
            <li>
              <Link href="#testimonials" className="hover:text-gray-700 transition">
                Testimonials
              </Link>
            </li>
            <li>
              <Link href="#pricing" className="hover:text-gray-700 transition">
                Pricing
              </Link>
            </li>
          
            <li>
              <Link href="/signin">
                <button className="flex items-center gap-2 text-white border border-white font-semibold px-4 py-2 rounded-full hover:bg-white/15 transition duration-300 cursor-pointer">
                  <FaUser /> Sign In
                </button>
              </Link>
            </li>
          </ul>

          
          <button
            className="lg:hidden text-white text-xl "
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <TiThMenu/>
          </button>
        </div>

        
        {isMenuOpen && (
          <div className="lg:hidden bg-black/30 backdrop-blur-lg text-white">
            <ul className="flex flex-col px-4 py-2 text-white font-sans">
              <li className="py-2">
                <Link href="/" className="block hover:text-gray-700">
                  Home
                </Link>
              </li>
              <li className="py-2">
                <Link href="#how-it-works" className="block hover:text-gray-700">
                  How it works
                </Link>
              </li>
              <li className="py-2">
                <Link href="#features" className="block hover:text-gray-700">
                  Features
                </Link>
              </li>
              <li className="py-2">
                <Link href="#testimonials" className="block hover:text-gray-700">
                Testimonials
                </Link>
              </li>
              <li className="py-2">
                <Link href="#pricing" className="block hover:text-gray-700">
                  Pricing 
                </Link>
              </li>
          
              <Link href="/signin">
                <button className="flex items-center justify-center gap-2 text-gray-200 border border-gray-200 font-semibold px-4 py-2 rounded-full hover:bg-white/15 transition duration-300 cursor-pointer">
                  <FaUser /> Sign In
                </button>
              </Link>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
