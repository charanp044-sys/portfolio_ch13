"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/skills" },
    { name: "Projects", href: "/projects" },
    { name: "Achievements", href: "/achievements" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#FFF9F6]/80 backdrop-blur-md border-b border-[#F5E6DE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl font-black text-[#1B1B38] tracking-tight">
              Charan <span className="text-[#F85E00]">P</span>
            </span>
          </Link>

          {/* Center Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-semibold transition-colors duration-150 ${
                    isActive
                      ? "text-[#1B1B38] border-b-2 border-[#1B1B38] pb-1 font-bold"
                      : "text-[#6C727F] hover:text-[#1B1B38]"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Right Action: Contact Me button */}
          <div className="hidden md:flex items-center">
            <Link
              href="/contact"
              className="px-7 py-3 rounded-full sample-button-orange text-sm font-bold transition-all duration-200 hover:scale-105 active:scale-95"
            >
              Contact Me
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-[#1B1B38] hover:bg-black/5 transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-b border-[#F0DCD3] px-6 pt-4 pb-6 space-y-3 shadow-lg">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-2.5 rounded-xl text-base font-semibold transition-colors ${
                  isActive
                    ? "bg-[#FFF0E8] text-[#F85E00]"
                    : "text-[#4A5568] hover:bg-gray-50"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          <div className="pt-2">
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center w-full py-3 rounded-full sample-button-orange text-white font-bold text-sm shadow-md"
            >
              Contact Me
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
