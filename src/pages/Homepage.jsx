import React, { useState } from 'react'
import { RxCross2 } from "react-icons/rx";

const Homepage = () => {
 const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="font-sans relative">
      {/* Navbar */}
      <nav className="bg-black text-white fixed top-0 left-0 w-full z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between md:px-0 px-4 py-4">
          {/* Logo */}
          <div className="text-2xl font-bold">KRIZIANO</div>

          {/* Desktop Menu */}
          <ul className="hidden md:flex space-x-6 text-sm">
            <li className="hover:underline cursor-pointer">Home</li>
            <li className="hover:underline cursor-pointer">Women</li>
            <li className="hover:underline cursor-pointer">Men</li>
            <li className="hover:underline cursor-pointer">Kids</li>
            <li className="hover:underline cursor-pointer">About Us</li>
            <li className="hover:underline cursor-pointer">Contact Us</li>
          </ul>

          {/* Search + Icons (Desktop Only) */}
          <div className="hidden md:flex items-center space-x-4">
            <input
              type="text"
              placeholder="Search"
              className="bg-transparent border-b border-gray-400 focus:outline-none text-sm"
            />
            <button>👤</button>
            <button>❤</button>
            <button>🛒</button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-2xl focus:outline-none"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <RxCross2 /> : "☰"}
          </button>
        </div>

        {/* Mobile Menu Dropdown (Below Navbar) */}
        {menuOpen && (
          <div className="absolute top-full left-0 w-full bg-black text-white md:hidden z-40 shadow-lg">
            {/* Search Bar for Mobile */}
            <div className="px-4 py-3">
              <input
                type="text"
                placeholder="Search"
                className="w-full bg-transparent border-b border-gray-400 focus:outline-none text-sm"
              />
            </div>

            {/* Menu Links */}
            <ul className="flex flex-col items-center px-4 pb-4 space-y-3 text-sm ">
              <li className="hover:underline cursor-pointer">Home</li>
              <li className="hover:underline cursor-pointer">Women</li>
              <li className="hover:underline cursor-pointer">Men</li>
              <li className="hover:underline cursor-pointer">Kids</li>
              <li className="hover:underline cursor-pointer">About Us</li>
              <li className="hover:underline cursor-pointer">Contact Us</li>
            </ul>
          </div>
        )}
      </nav>

      {/* Homepage Full Image */}
      <div className="pt-[64px]">
        <img
          src="/home.png"
          alt="Homepage Banner"
          className="w-full h-full sm:h-full md:h-screen object-cover"
        />
      </div>
    </div>
  );
}

export default Homepage


