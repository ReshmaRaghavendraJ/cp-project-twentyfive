import { useState } from "react";
import {Link} from 'react-router-dom';

export default function Navbarss() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-blue-800 border text-white border-gray-200 px-2 sm:px-4 py-2.5 shadow-md sticky top-0 z-50">
      <div className="container flex flex-wrap justify-between items-center mx-auto">
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <span className="self-center text-xl font-semibold whitespace-nowrap text-white">
            Population Growth Analysis System
          </span>
        </Link>

        {/* Mobile Menu Toggle Button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="inline-flex items-center p-2 ml-3 text-sm text-white rounded-lg 
                     hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 
                     md:hidden"
        >
          <span className="sr-only">Open main menu</span>
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}
            />
          </svg>
        </button>

        {/* Menu Links */}
        <div
          className={`w-full md:block md:w-auto ${
            isMenuOpen ? "block" : "hidden"
          } bg-blue-800 md:bg-transparent transition-all duration-300`}
          id="mobile-menu"
        >
          <ul className="flex flex-col mt-4 md:flex-row md:space-x-8 md:mt-0 md:text-sm md:font-medium">
            <li>
              <Link
                to="/"
                className="block py-2 pr-4 pl-3 text-white hover:text-blue-300 md:text-white md:hover:text-blue-300 md:p-0"
                aria-current="page"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/About"
                className="block py-2 pr-4 pl-3 text-white hover:text-blue-300 md:text-white md:hover:text-blue-300 md:p-0"
              >
                About
              </Link>
            </li>
           
            <li>
              <Link
                to="/Login"
                className="block py-2 pr-4 pl-3 text-white hover:text-blue-300 md:text-white md:hover:text-blue-300 md:p-0"
              >
                Login
              </Link>
            </li>
            <li>
              <Link
                to="/Contact"
                className="block py-2 pr-4 pl-3 text-white hover:text-blue-300 md:text-white md:hover:text-blue-300 md:p-0"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
