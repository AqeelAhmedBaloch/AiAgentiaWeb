"use client";
import React from "react";
import Link from "next/link";
import { useState } from "react";
import { FaBrain, FaRobot } from "react-icons/fa";
import { BiMenu, BiX } from "react-icons/bi";
import { SiMagento } from "react-icons/si";
import { MdOutlinePriceChange, MdOutlineMail } from "react-icons/md";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full fixed top-0 z-50 bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 shadow-lg">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <FaRobot className="h-5 w-5 text-white" />
            <span className="text-sm text-white">Agentia <span className="text-purple-500">World</span></span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8 text-sm">
            <Link href="#technology" className="flex items-center space-x-1 text-blue-200 hover:text-white transition-colors">
              <FaBrain className="h-4 w-4" />
              <span>Technologies</span>
            </Link>
            <Link href="#agent" className="flex items-center space-x-1 text-blue-200 hover:text-white transition-colors">
              <SiMagento className="h-4 w-4" />
              <span>Agents</span>
            </Link>
            <Link href="#perfect" className="flex items-center space-x-1 text-blue-200 hover:text-white transition-colors">
              <MdOutlinePriceChange className="h-4 w-4" />
              <span>Pricing</span>
            </Link>
            <Link href="#contact" className="flex items-center space-x-1 text-blue-200 hover:text-white transition-colors">
              <MdOutlineMail className="h-4 w-4" />
              <span>Contact</span>
            </Link>
            <Link href="#" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-4 py-2 text-center me-2">
              Get Started
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white">
              {isOpen ? <BiX className="h-6 w-6" /> : <BiMenu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden px-2 pt-2 pb-3 space-y-3 bg-slate-800 rounded-lg m-2">
            <Link href="#technology" className="flex flex-col items-center justify-center p-3 text-blue-200 hover:text-white transition-colors hover:bg-slate-700 rounded-md">
              <FaBrain className="h-5 w-5 mb-1" />
              <span>Technologies</span>
            </Link>
            <Link href="#agent" className="flex flex-col items-center justify-center p-3 text-blue-200 hover:text-white transition-colors hover:bg-slate-700 rounded-md">
              <SiMagento className="h-5 w-5 mb-1" />
              <span>Agents</span>
            </Link>
            <Link href="#perfect" className="flex flex-col items-center justify-center p-3 text-blue-200 hover:text-white transition-colors hover:bg-slate-700 rounded-md">
              <MdOutlinePriceChange className="h-5 w-5 mb-1" />
              <span>Pricing</span>
            </Link>
            <Link href="#contact" className="flex flex-col items-center justify-center p-3 text-blue-200 hover:text-white transition-colors hover:bg-slate-700 rounded-md">
              <MdOutlineMail className="h-5 w-5 mb-1" />
              <span>Contact</span>
            </Link>
            <Link
              href="#"
              className="flex flex-col items-center justify-center bg-blue-500 text-white rounded-md hover:bg-blue-400 transition-colors mt-2 p-3 focus:outline-none"
            >
              <span>Get Started</span>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
