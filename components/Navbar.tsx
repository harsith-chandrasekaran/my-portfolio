"use client";

import { ArrowUpRight, Hexagon, Moon, Sun, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

interface NavItem {
  label: string;
  href: string;
  sectionId?: string;
}

const navLinks: NavItem[] = [
  { label: "About", href: "/#about", sectionId: "about" },
  { label: "Projects", href: "/#projects", sectionId: "projects" },
  { label: "Experience", href: "/#experience", sectionId: "experience" },
  { label: "Skills", href: "/#skills", sectionId: "skills" },
  { label: "Resume", href: "/resume" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isInverted, setIsInverted] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const isDark = localStorage.getItem("theme") === "dark";
    const timeoutId = setTimeout(() => {
      if (isDark) {
        document.documentElement.classList.add("invert-theme");
        setIsInverted(true);
      }
      setIsScrolled(window.scrollY > 24);
    }, 0);

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const toggleTheme = () => {
    const isNowInverted =
      document.documentElement.classList.toggle("invert-theme");
    setIsInverted(isNowInverted);
    localStorage.setItem("theme", isNowInverted ? "dark" : "light");
  };

  const handleNavClick = (e: React.MouseEvent, item: NavItem) => {
    setIsMenuOpen(false);
    if (item.sectionId && pathname === "/") {
      const targetElement = document.getElementById(item.sectionId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const handleContactClick = (e: React.MouseEvent) => {
    setIsMenuOpen(false);
    if (pathname === "/") {
      const targetElement = document.getElementById("contact");
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const handleLogoClick = (e: React.MouseEvent) => {
    setIsMenuOpen(false);
    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 w-full z-50 pointer-events-auto print:hidden transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 ${
          isMenuOpen
            ? "bg-transparent text-white border-b border-transparent"
            : isScrolled
              ? "bg-[#e9e9e9]/75 backdrop-blur-md backdrop-saturate-150 text-zinc-900 border-b border-zinc-900/10 shadow-[0_4px_30px_rgba(0,0,0,0.04)]"
              : "bg-transparent text-zinc-900 border-b border-transparent"
        }`}
      >
        <div className="flex items-center justify-between relative z-50 w-full px-8 py-6 md:px-12">
          {/* Logo & Desktop Nav */}
          <div className="flex items-center gap-16">
            <Link
              href="/"
              onClick={handleLogoClick}
              aria-label="Harsith Chandrasekaran Home"
              className="relative flex items-center justify-center group w-8 h-8 shrink-0"
            >
              <Hexagon className="absolute inset-0 w-full h-full fill-current transition-transform duration-500 group-hover:rotate-90 group-hover:scale-110" />
            </Link>

            {/* Desktop Nav Links */}
            <ul className="hidden md:flex items-center gap-10 text-sm font-medium tracking-wide">
              {navLinks.map((link) => {
                const isActive = !link.sectionId && pathname === link.href;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link)}
                      className={`relative overflow-hidden group inline-block ${
                        isActive ? "underline underline-offset-4" : ""
                      }`}
                    >
                      <span className="inline-block transition-transform duration-300 ease-out group-hover:-translate-y-full">
                        {link.label}
                      </span>
                      <span className="absolute left-0 top-0 inline-block translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0 opacity-50">
                        {link.label}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-6">
            <button
              onClick={toggleTheme}
              className="relative group flex items-center justify-center transition-transform hover:scale-110 focus:outline-none shrink-0 cursor-pointer"
              aria-label="Toggle Theme"
            >
              {isInverted ? (
                <Sun className="w-5 h-5 transition-transform duration-500 ease-in-out group-hover:rotate-90" />
              ) : (
                <Moon className="w-5 h-5 transition-transform duration-500 ease-in-out group-hover:-rotate-12" />
              )}
            </button>

            {/* Desktop Contact Link */}
            <Link
              href="/#contact"
              onClick={handleContactClick}
              className="hidden md:flex items-center gap-2 text-sm font-medium group relative overflow-hidden cursor-pointer"
            >
              <span className="border-b border-current pb-0.5 transition-all duration-300 group-hover:border-transparent">
                Contact
              </span>
              <div className="relative overflow-hidden text-lg w-5 h-5 flex items-center justify-center">
                <ArrowUpRight className="w-4 h-4 absolute transition-transform duration-300 ease-out group-hover:translate-x-full group-hover:-translate-y-full" />
                <ArrowUpRight className="w-4 h-4 absolute -translate-x-full translate-y-full transition-transform duration-300 ease-out group-hover:translate-x-0 group-hover:translate-y-0" />
              </div>
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden relative group flex items-center justify-center transition-transform hover:scale-110 focus:outline-none cursor-pointer"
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
            className="md:hidden overflow-hidden fixed top-0 left-0 w-full z-[45] bg-zinc-950 text-white border-b border-zinc-800 print:hidden"
          >
            <div className="pt-28 pb-12 flex flex-col items-center gap-8 text-2xl font-light tracking-widest">
              <Link
                href="/"
                onClick={handleLogoClick}
                className="relative overflow-hidden group inline-block"
              >
                <span className="inline-block transition-transform duration-500 ease-[0.16,1,0.3,1] group-hover:-translate-y-full">
                  Home
                </span>
                <span className="absolute left-0 top-0 inline-block translate-y-full transition-transform duration-500 ease-[0.16,1,0.3,1] group-hover:translate-y-0 opacity-50">
                  Home
                </span>
              </Link>

              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link)}
                  className="relative overflow-hidden group inline-block"
                >
                  <span className="inline-block transition-transform duration-500 ease-[0.16,1,0.3,1] group-hover:-translate-y-full">
                    {link.label}
                  </span>
                  <span className="absolute left-0 top-0 inline-block translate-y-full transition-transform duration-500 ease-[0.16,1,0.3,1] group-hover:translate-y-0 opacity-50">
                    {link.label}
                  </span>
                </Link>
              ))}

              <Link
                href="/#contact"
                onClick={handleContactClick}
                className="flex items-center gap-2 group relative overflow-hidden cursor-pointer mt-2"
              >
                <span className="border-b border-current pb-0.5 transition-all duration-300 group-hover:border-transparent">
                  Contact
                </span>
                <div className="relative overflow-hidden text-2xl w-6 h-6 flex items-center justify-center">
                  <ArrowUpRight className="w-5 h-5 absolute transition-transform duration-500 ease-[0.16,1,0.3,1] group-hover:translate-x-full group-hover:-translate-y-full" />
                  <ArrowUpRight className="w-5 h-5 absolute -translate-x-full translate-y-full transition-transform duration-500 ease-[0.16,1,0.3,1] group-hover:translate-x-0 group-hover:translate-y-0" />
                </div>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
