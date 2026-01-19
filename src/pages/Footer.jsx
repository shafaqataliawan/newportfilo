import React from "react";
import { FaLinkedin, FaGithub, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-50 dark:bg-gray-900 py-12 px-4">
      <div className="max-w-6xl mx-auto text-center">

        {/* Horizontal Divider */}
        <hr className="border-gray-300 dark:border-gray-700 mb-6" />

        {/* Portfolio Heading */}
        <h2 className="text-3xl font-bold mb-2">
          <span className="relative inline-block bg-gradient-to-r from-orange-500 via-yellow-400 to-orange-500 bg-clip-text text-transparent animate-gradient">
            Portfolio
          </span>
        </h2>

        {/* Subtitle */}
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          Full Stack Developer & UI/UX Designer
        </p>

        {/* Social Icons */}
        <div className="flex justify-center gap-6 mb-6 text-2xl">
          <a
            href="#"
            className="hover:text-orange-500 transition text-gray-800 dark:text-gray-200"
          >
            <FaLinkedin />
          </a>
          <a
            href="#"
            className="hover:text-orange-500 transition text-gray-800 dark:text-gray-200"
          >
            <FaGithub />
          </a>
          <a
            href="#"
            className="hover:text-orange-500 transition text-gray-800 dark:text-gray-200"
          >
            <FaTwitter />
          </a>
        </div>

        {/* Copyright */}
        <p className="text-gray-500 dark:text-gray-400 text-sm">
          &copy; 2026 Made by Shafaqat Ali
        </p>
      </div>
    </footer>
  );
};

export default Footer;
