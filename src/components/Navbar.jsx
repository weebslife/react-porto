import React, { useState, useEffect } from "react";
import { ArrowUpRight, Moon, Sun } from "lucide-react";

const Navbar = () => {
  const [darkMode, setDarkMode] = useState(false); 
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedDarkMode = localStorage.getItem("darkMode") === "true";
    setDarkMode(savedDarkMode);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      if (darkMode) {
        document.documentElement.classList.add("dark");
        localStorage.setItem("darkMode", "true");
      } else {
        document.documentElement.classList.remove("dark");
        localStorage.setItem("darkMode", "false");
      }
    }
  }, [darkMode, mounted]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  if (!mounted) {
    return null;
  }

  return (
    <nav className="bg-white dark:bg-gray-900 fixed w-full z-20 top-0 start-0">
      <div className="max-w-4xl flex flex-wrap items-center justify-between mx-auto py-4 max-lg:px-4">
        <a
          href="#home"
          className="flex items-center space-x-3 rtl:space-x-reverse"
        >
          <span className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">
            Asobi.
          </span>
        </a>

        <div className="flex md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
          <button
            onClick={toggleDarkMode}
            type="button"
            className="text-gray-500 dark:text-gray-400 focus:outline-none rounded-lg text-sm p-2.5 sm:mx-2"
          >
            {darkMode ? <Sun /> : <Moon />}
            <span className="sr-only">Toggle dark mode</span>
          </button>

          <a
            href="#contact"
            className="text-blue-700 hover:text-white dark:text-white border border-blue-700 hover:bg-blue-800 focus:ring-4 font-medium rounded-full duration-100 ease-in text-sm text-center dark:border-blue-500 dark:hover:text-white dark:hover:bg-blue-800 focus:outline-none items-center flex gap-2 px-8 py-3 max-sm:py-2 max-sm:px-6"
          >
            Contact <ArrowUpRight />
          </a>
        </div>

        <div
          className="items-center justify-between w-full max-md:hidden md:w-auto md:order-1 ml-28"
          id="navbar-sticky"
        >
          <ul className="flex flex-col p-4 md:p-0 mt-4 font-medium border border-gray-100 rounded-lg bg-gray-50 md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 md:bg-white dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700">
            <li>
              <a
                href="#home"
                className="block py-2 px-3 text-gray-900 rounded-sm hover:text-blue-700 dark:text-white md:hover:bg-transparent md:p-0 md:dark:hover:text-blue-500"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#about"
                className="block py-2 px-3 text-gray-900 rounded-sm hover:text-blue-700 dark:text-white md:hover:bg-transparent md:p-0 md:dark:hover:text-blue-500"
              >
                About Me
              </a>
            </li>
            <li>
              <a
                href="#projects"
                className="block py-2 px-3 text-gray-900 rounded-sm hover:text-blue-700 dark:text-white md:hover:bg-transparent md:p-0 md:dark:hover:text-blue-500"
              >
                Project
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="block py-2 px-3 text-gray-900 rounded-sm hover:text-blue-700 dark:text-white md:hover:bg-transparent md:p-0 md:dark:hover:text-blue-500"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
