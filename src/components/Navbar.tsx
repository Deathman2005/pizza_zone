"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sun, Moon, Menu as MenuIcon, X } from "lucide-react";
import Logo from "./Logo";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isLightMode, setIsLightMode] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const pathname = usePathname();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Menu", path: "/menu" },
    { name: "About Us", path: "/about" },
    { name: "Offers", path: "/offers" },
    { name: "Gallery", path: "/gallery" },
    { name: "Reviews", path: "/reviews" },
    { name: "Contact", path: "/contact" },
  ];

  // Handle scroll event for sticky backdrop styling
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Theme Toggle Logic
  useEffect(() => {
    const savedTheme = localStorage.getItem("pz_theme");
    const isLight = savedTheme === "light";
    setIsLightMode(isLight);
    if (isLight) {
      document.documentElement.classList.add("light");
    } else {
      document.documentElement.classList.remove("light");
    }
  }, []);

  const toggleTheme = () => {
    const newLightMode = !isLightMode;
    setIsLightMode(newLightMode);
    if (newLightMode) {
      document.documentElement.classList.add("light");
      localStorage.setItem("pz_theme", "light");
    } else {
      document.documentElement.classList.remove("light");
      localStorage.setItem("pz_theme", "dark");
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled ? "glass-navbar py-3 shadow-lg" : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link href="/">
            <Logo />
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link key={link.path} href={link.path}>
                  <span
                    className={`relative text-sm font-bold tracking-wide uppercase cursor-pointer transition-colors duration-300 py-1 ${
                      isActive
                        ? "text-brand-yellow font-black"
                        : "text-brand-cream/80 hover:text-brand-yellow"
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 w-full h-[2px] bg-brand-yellow rounded" />
                    )}
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Utility Buttons */}
          <div className="flex items-center gap-4">


            {/* Light/Dark Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl bg-brand-navy-light/60 hover:bg-white/10 text-brand-cream border border-brand-cream/10 transition-colors shrink-0"
              title={isLightMode ? "Switch to Dark Mode" : "Switch to Light Mode"}
            >
              {isLightMode ? <Moon size={18} /> : <Sun size={18} />}
            </button>



            {/* Mobile Hamburger menu */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-xl bg-brand-navy-light/60 text-brand-cream border border-brand-cream/10 transition-colors"
            >
              {isMobileMenuOpen ? <X size={20} /> : <MenuIcon size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile menu drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-brand-navy-light border-b border-brand-cream/10 p-5 shadow-2xl space-y-4 animate-fade-in">
            <nav className="flex flex-col gap-3">
              {navLinks.map((link) => {
                const isActive = pathname === link.path;
                return (
                  <Link key={link.path} href={link.path} onClick={() => setIsMobileMenuOpen(false)}>
                    <span
                      className={`block py-2 px-3.5 rounded-lg text-sm font-bold uppercase transition-all ${
                        isActive
                          ? "bg-brand-red text-brand-cream font-black"
                          : "text-brand-cream/70 hover:bg-white/5 hover:text-brand-yellow"
                      }`}
                    >
                      {link.name}
                    </span>
                  </Link>
                );
              })}

            </nav>
          </div>
        )}
      </header>



      <style jsx global>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fadeIn 0.25s ease-out forwards;
        }
      `}</style>
    </>
  );
}
