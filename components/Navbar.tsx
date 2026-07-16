"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";

interface NavLink {
  label: string;
  href: string;
}

const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Practice", href: "/practice" },
  { label: "Lessons", href: "/lessons" },
  { label: "Custom Lessons", href: "/custom" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-theme-border/40 bg-theme-bg/75 backdrop-blur-md transition-colors duration-200">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2 group">
              {/* Keyboard Icon */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-6 h-6 text-theme-accent group-hover:scale-110 transition-transform duration-200"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.5 10.5h15M4.5 13.5h15m-15 3h15M3.75 6H20.25C21.244 6 22 6.756 22 7.75v10.5c0 .994-.756 1.75-1.75 1.75H3.75A1.75 1.75 0 012 18.25V7.75C2 6.756 2.756 6 3.75 6z"
                />
              </svg>
              <span className="font-mono text-xl font-bold tracking-wider text-theme-text hover:text-theme-accent transition-colors duration-200">
                Mapla<span className="text-theme-accent">KeyBoard</span>
              </span>
            </Link>
          </div>

          {/* Navigation Links */}
          <div className="hidden sm:flex space-x-1 items-center">
            {NAV_LINKS.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== "/" && pathname?.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-theme-card ${
                    isActive
                      ? "text-theme-accent shadow-sm border border-theme-border/30 bg-theme-card"
                      : "text-theme-inactive hover:text-theme-text"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Right side controls */}
          <div className="flex items-center gap-4">
            <ThemeToggle />
            {/* Mobile menu button */}
            <div className="sm:hidden">
              <MobileMenu />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

function MobileMenu() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 rounded-lg bg-theme-card hover:bg-theme-border text-theme-inactive hover:text-theme-text transition-colors focus:outline-none"
        aria-label="Toggle Menu"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-5 h-5"
        >
          {isOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          )}
        </svg>
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/25"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 mt-2 w-48 origin-top-right rounded-lg bg-theme-card border border-theme-border p-2 shadow-lg ring-1 ring-black/5 focus:outline-none z-50">
            {NAV_LINKS.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== "/" && pathname?.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-2.5 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? "text-theme-accent bg-theme-bg/60"
                      : "text-theme-inactive hover:text-theme-text hover:bg-theme-bg/40"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
