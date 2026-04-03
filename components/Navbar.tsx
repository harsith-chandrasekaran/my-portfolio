"use client";

import { ArrowUpRight, Hexagon, Moon, Sun, Menu, X } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [isInverted, setIsInverted] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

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
    setIsMenuOpen(false);
    const targetElement = document.getElementById(targetId.replace("#", ""));
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 w-full z-50 text-white mix-blend-difference pointer-events-auto"
      >
      <div className="flex items-center justify-between relative z-50 w-full px-8 py-6 md:px-12">
        {/* Logo & Desktop Nav */}
        <div className="flex items-center gap-16">
          <Link
            href="/"
            className="relative flex items-center justify-center group w-8 h-8 shrink-0"
          >
            <Hexagon
              onClick={(e) => handleScroll(e, "#Hero")}
              className="absolute inset-0 w-full h-full fill-current transition-transform duration-500 group-hover:rotate-90 group-hover:scale-110"
            />
          </Link>

          {/* Desktop Nav Links */}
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
            className="relative group flex items-center justify-center transition-transform hover:scale-110 focus:outline-none shrink-0"
            aria-label="Toggle Theme"
          >
            {isInverted ? (
              <Sun className="w-5 h-5 transition-transform duration-500 ease-in-out group-hover:rotate-90" />
            ) : (
              <Moon className="w-5 h-5 transition-transform duration-500 ease-in-out group-hover:-rotate-12" />
            )}
          </button>

          {/* Desktop Contact Link */}
          <a
            href="#contact"
            onClick={(e) => handleScroll(e, "#contact")}
            className="hidden md:flex items-center gap-2 text-sm font-medium group relative overflow-hidden cursor-pointer"
          >
            <span className="border-b border-current pb-0.5 transition-all duration-300 group-hover:border-transparent">
              Contact
            </span>
            <div className="relative overflow-hidden text-lg w-5 h-5 flex items-center justify-center">
              <ArrowUpRight className="w-4 h-4 absolute transition-transform duration-300 ease-out group-hover:translate-x-full group-hover:-translate-y-full" />
              <ArrowUpRight className="w-4 h-4 absolute -translate-x-full translate-y-full transition-transform duration-300 ease-out group-hover:translate-x-0 group-hover:translate-y-0" />
            </div>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden relative group flex items-center justify-center transition-transform hover:scale-110 focus:outline-none"
            aria-label="Toggle Menu"
          >
            <div className="w-6 h-6 relative flex items-center justify-center">
              <span
                className={`absolute transition-all duration-300 ease-[0.16,1,0.3,1] ${isMenuOpen ? "opacity-0 scale-50" : "opacity-100 scale-100"}`}
              >
                <Menu className="w-6 h-6" />
              </span>
              <span
                className={`absolute transition-all duration-300 ease-[0.16,1,0.3,1] ${isMenuOpen ? "opacity-100 scale-100 rotate-0" : "opacity-0 scale-50 -rotate-90"}`}
              >
                <X className="w-6 h-6" />
              </span>
            </div>
          </button>
        </div>
      </div>
    </motion.nav>

      {/* Mobile Dropdown Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden overflow-hidden fixed top-0 left-0 w-full z-[45] bg-zinc-950 text-white border-b border-zinc-800"
          >
            <div className="pt-28 pb-12 flex flex-col items-center gap-10 text-2xl font-light tracking-widest">
              {["About", "Skills"].map((link) => {
                const targetId = `#${link.toLowerCase().replace(" ", "-")}`;
                return (
                  <a
                    key={link}
                    href={targetId}
                    onClick={(e) => handleScroll(e, targetId)}
                    className="relative overflow-hidden group inline-block"
                  >
                    <span className="inline-block transition-transform duration-500 ease-[0.16,1,0.3,1] group-hover:-translate-y-full">
                      {link}
                    </span>
                    <span className="absolute left-0 top-0 inline-block translate-y-full transition-transform duration-500 ease-[0.16,1,0.3,1] group-hover:translate-y-0 opacity-50">
                      {link}
                    </span>
                  </a>
                );
              })}

              <a
                href="#contact"
                onClick={(e) => handleScroll(e, "#contact")}
                className="flex items-center gap-2 group relative overflow-hidden cursor-pointer mt-4"
              >
                <span className="border-b border-current pb-0.5 transition-all duration-300 group-hover:border-transparent">
                  Contact
                </span>
                <div className="relative overflow-hidden text-2xl w-6 h-6 flex items-center justify-center">
                  <ArrowUpRight className="w-5 h-5 absolute transition-transform duration-500 ease-[0.16,1,0.3,1] group-hover:translate-x-full group-hover:-translate-y-full" />
                  <ArrowUpRight className="w-5 h-5 absolute -translate-x-full translate-y-full transition-transform duration-500 ease-[0.16,1,0.3,1] group-hover:translate-x-0 group-hover:translate-y-0" />
                </div>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
