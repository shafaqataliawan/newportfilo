import { useEffect, useState } from "react";
import { Moon, Sun, Menu, X } from "lucide-react";

const Navbar = () => {
  const [isDark, setIsDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  const links = ["Home", "About", "Project", "Skill", "Contact"];

  return (
    <nav className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-[90%] md:w-auto">
      <div className="bg-white dark:bg-black shadow-lg shadow-gray-400/40 dark:shadow-gray-700/50 rounded-xl flex items-center justify-between px-4 md:px-8 py-3 gap-4 md:gap-8">
        <div className="font-bold text-xl">
          <span className="relative inline-block text-black bg-gradient-to-r from-orange-500 via-yellow-400 to-orange-500 bg-clip-text text-transparent animate-gradient">
            Portfolio
          </span>
        </div>

        {/* Desktop Links */}
        <ul className="hidden md:flex flex-1 justify-center items-center gap-6">
          {links.map((link) => (
            <li key={link} className="cursor-pointer hover:text-orange-400 transition">
              <a href={`#${link.toLowerCase()}`}>{link}</a>
            </li>
          ))}
        </ul>

        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <button className="px-4 py-2 font-bold text-white rounded-lg bg-gradient-to-r from-orange-500 via-yellow-400 to-orange-500 bg-[length:200%_100%] bg-left hover:bg-right transition-all duration-500">
            HireMe
          </button>
          <button onClick={() => setIsDark(!isDark)}>
            {isDark ? <Sun /> : <Moon />}
          </button>
        </div>

        {/* Mobile Icons */}
        <div className="flex md:hidden items-center gap-3">
          <button onClick={() => setIsDark(!isDark)}>
            {isDark ? <Sun className="text-[#FFD700]" /> : <Moon />}
          </button>
          <button onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Slide Menu */}
      <div
        className={`md:hidden fixed top-20 right-0 w-64 h-full bg-white dark:bg-black shadow-xl shadow-gray-400/30 dark:shadow-gray-700/50 transition-transform duration-300 ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        } z-[60]`}
      >
        <ul className="flex flex-col gap-6 p-6 bg-white dark:bg-black">
          {links.map((link) => (
            <li key={link} className="border-b pb-2">
              <a href={`#${link.toLowerCase()}`} onClick={() => setMenuOpen(false)}>
                {link}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
