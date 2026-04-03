"use client";

import { ArrowUpRight, Hexagon, Moon, Sun } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [isInverted, setIsInverted] = useState(false);

  useEffect(() => {
    // Check if the theme was previously inverted
    const isDark = localStorage.getItem("theme") === "dark";
    if (isDark) {
      document.documentElement.classList.add("invert-theme");

      // Delay state update to avoid "synchronous setState in effect" lint warning
      const timeoutId = setTimeout(() => setIsInverted(true), 0);
      return () => clearTimeout(timeoutId);
    }
  }, []);

  const toggleTheme = () => {
    const isNowInverted =
      document.documentElement.classList.toggle("invert-theme");
    setIsInverted(isNowInverted);
    localStorage.setItem("theme", isNowInverted ? "dark" : "light");
  };

  const handleScroll = (e: React.MouseEvent, targetId: string) => {
    e.preventDefault();
    const targetElement = document.getElementById(targetId.replace("#", ""));
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 md:px-12 text-white mix-blend-difference pointer-events-auto"
    >
      {/* Logo & Links Group */}
      <div className="flex items-center gap-16">
        <Link
          href="/"
          className="relative flex items-center justify-center group w-8 h-8"
        >
          <Hexagon
            onClick={(e) => handleScroll(e, "#Hero")}
            className="absolute inset-0 w-full h-full fill-current transition-transform duration-500 group-hover:rotate-90 group-hover:scale-110"
          />
        </Link>

        {/* Nav Links */}
        <ul className="hidden md:flex items-center gap-10 text-sm font-medium tracking-wide">
          {["About", "Skills"].map((link) => {
            const targetId = `#${link.toLowerCase().replace(" ", "-")}`;
            return (
              <li key={link}>
                <a
                  href={targetId}
                  onClick={(e) => handleScroll(e, targetId)}
                  className="relative overflow-hidden group inline-block"
                >
                  <span className="inline-block transition-transform duration-300 ease-out group-hover:-translate-y-full">
                    {link}
                  </span>
                  <span className="absolute left-0 top-0 inline-block translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0 opacity-50">
                    {link}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-6">
        <button
          onClick={toggleTheme}
          className="relative group flex items-center justify-center transition-transform hover:scale-110 focus:outline-none"
          aria-label="Toggle Theme"
        >
          {isInverted ? (
            <Sun className="w-5 h-5 transition-transform duration-500 ease-in-out group-hover:rotate-90" />
          ) : (
            <Moon className="w-5 h-5 transition-transform duration-500 ease-in-out group-hover:-rotate-12" />
          )}
        </button>
        <a
          href="#contact"
          onClick={(e) => handleScroll(e, "#contact")}
          className="flex items-center gap-2 text-sm font-medium group relative overflow-hidden cursor-pointer"
        >
          <span className="border-b border-current pb-0.5 transition-all duration-300 group-hover:border-transparent">
            Contact
          </span>
          <div className="relative overflow-hidden text-lg w-5 h-5 flex items-center justify-center">
            <ArrowUpRight className="w-4 h-4 absolute transition-transform duration-300 ease-out group-hover:translate-x-full group-hover:-translate-y-full" />
            <ArrowUpRight className="w-4 h-4 absolute -translate-x-full translate-y-full transition-transform duration-300 ease-out group-hover:translate-x-0 group-hover:translate-y-0" />
          </div>
        </a>
      </div>
    </motion.nav>
  );
}
