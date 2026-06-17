"use client";

import { useState } from "react";
import Link from "next/link";

const links = [
  { label: "Home", to: "/" },
  { label: "Majors", to: "/major" },
  { label: "Course Catalogs", to: "/course" },
  { label: "About Us", to: "/aboutus" },
  { label: "Inquery Degree", to: "/inquery" },
];

export function AppHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-background/75 backdrop-blur border-b border-gray-200 dark:border-gray-800 sticky top-0 z-50">
      <div className="flex items-center justify-between h-16 md:h-20 max-w-7xl mx-auto px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <img
            src="/favicon.ico"
            alt="Holy Family College"
            className="w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 object-contain"
          />
          <span
            className="text-lg md:text-2xl lg:text-3xl font-bold whitespace-nowrap"
            style={{ fontFamily: "'Times New Roman', Times, serif" }}
          >
            Holy Family College
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {links.map((link) => (
            <Link
              key={link.to}
              href={link.to}
              className="text-sm lg:text-base font-semibold px-2 lg:px-3 py-2 rounded-md hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden p-2 rounded-md hover:bg-accent"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {menuOpen && (
        <div className="md:hidden border-t border-gray-200 dark:border-gray-800 bg-background">
          <nav className="flex flex-col px-4 py-2">
            {links.map((link) => (
              <Link
                key={link.to}
                href={link.to}
                onClick={() => setMenuOpen(false)}
                className="text-base font-semibold py-3 border-b border-gray-100 dark:border-gray-800 last:border-0 hover:text-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
