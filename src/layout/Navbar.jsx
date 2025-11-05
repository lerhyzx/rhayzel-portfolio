
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-pink-200 shadow-md fixed w-full top-0 left-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        
        <div className="flex items-center space-x-3">
          <img
            src="/favicon.ico"
            alt="logo"
            className="w-8 h-8 rounded-full"
          />
          <Link to="/" className="text-xl font-bold text-pink-700">
            My Portfolio
          </Link>
        </div>

       
        <div className="hidden md:flex space-x-8 font-medium">
          <Link to="/" className="hover:text-pink-600 transition">
            Home
          </Link>
          <Link to="/about" className="hover:text-pink-600 transition">
            About
          </Link>
          <Link to="/projects" className="hover:text-pink-600 transition">
            Projects
          </Link>
          <Link
  to="/contact"
  className="text-gray-800 hover:text-pink-500 transition duration-300"
>
  Contact
</Link>

        </div>

        
        <button
          className="md:hidden text-pink-700"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

     
     {isOpen && (
  <div className="md:hidden bg-pink-100/90 backdrop-blur-md py-3 px-6 flex flex-col items-center space-y-2 font-medium text-pink-700 rounded-xl shadow-md mx-4 mt-2 animate-fade-in-down text-base">
    <Link to="/" onClick={() => setIsOpen(false)} className="hover:text-pink-500 transition-colors">
      Home
    </Link>
    <Link to="/about" onClick={() => setIsOpen(false)} className="hover:text-pink-500 transition-colors">
      About
    </Link>
    <Link to="/projects" onClick={() => setIsOpen(false)} className="hover:text-pink-500 transition-colors">
      Projects
    </Link>
    <Link to="/contact" onClick={() => setIsOpen(false)} className="hover:text-pink-500 transition-colors">
      Contact
    </Link>
  </div>
)}

    </nav>
  );
}
