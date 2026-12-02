"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const topLinks = [
  { href: "/testimonials", label: "Testimonials" },
  { href: "/blog", label: "Blog" },
  { href: "/digital-piano", label: "Digital Piano Deal" },
  { href: "/teaching-positions", label: "Teaching Positions" },
  { href: "/student-portal", label: "Student Portal" },
];

const volzMethodLinks = [
  { href: "/volz-method-best-piano-teaching-medthod", label: "The Method" },
  { href: "/pricing", label: "How It Works" },
  { href: "/core-values", label: "Core Values" },
  { href: "/areas-we-serve", label: "Areas We Serve" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const dropdownButtonRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const isVolzActive =
    pathname === "/volz-method-best-piano-teaching-medthod" ||
    pathname === "/pricing" ||
    pathname === "/core-values";

  // Close dropdown on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // Escape closes whichever menu is open and returns focus to its button.
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      if (dropdownOpen) {
        setDropdownOpen(false);
        dropdownButtonRef.current?.focus();
      }
      if (menuOpen) {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [dropdownOpen, menuOpen]);

  // PPC landing pages under /lp are intentionally distraction-free: no site
  // nav so the only path forward is the booking CTA. (Guard placed after all
  // hooks to satisfy the rules of hooks.)
  if (pathname === "/lp" || pathname?.startsWith("/lp/")) return null;

  const current = (href: string) => (pathname === href ? "page" : undefined);

  return (
    <header className="fixed top-0 left-0 z-40 w-full backdrop-blur-md border-b border-white/10" style={{ background: "linear-gradient(135deg, rgba(26,16,53,0.9) 0%, rgba(45,27,105,0.9) 50%, rgba(99,67,212,0.9) 100%)" }}>
      {/* ── Scholarship banner ── */}
      <div className="w-full bg-accent text-white border-b border-white/10">
        <p className="mx-auto flex max-w-[90rem] items-center justify-center gap-2 px-4 py-1.5 text-center text-xs font-bold uppercase tracking-wider">
          <svg className="h-3.5 w-3.5 shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
            <path fillRule="evenodd" d="M10 1l2.928 5.934 6.546.952-4.737 4.617 1.118 6.515L10 15.897l-5.855 3.121 1.118-6.515L.526 7.886l6.546-.952L10 1z" clipRule="evenodd" />
          </svg>
          We Accept the Utah Fits All Scholarship
        </p>
      </div>
      <nav aria-label="Main" className="mx-auto flex max-w-[90rem] items-center px-4 py-4 lg:px-8">
        {/* Logo — fixed width so center nav is truly centered */}
        <Link href="/" aria-label="Volz Piano, home" className="shrink-0 text-xl font-extrabold tracking-tight text-white mr-8">
          Volz<span className="text-accent-light">Piano</span>
        </Link>

        {/* Desktop links — centered */}
        <div className="hidden flex-1 items-center justify-center gap-5 lg:gap-6 lg:flex">
          {/* Home */}
          <Link
            href="/"
            aria-current={current("/")}
            className={`whitespace-nowrap text-xs font-semibold uppercase tracking-wider transition-colors duration-200 ${
              pathname === "/" ? "text-brand" : "text-white/70 hover:text-white"
            }`}
          >
            Home
          </Link>

          {/* Volz Method dropdown — a disclosure of links (not an ARIA menu) */}
          <div
            ref={dropdownRef}
            className="relative"
            onBlur={(e) => {
              // Close when keyboard focus moves outside the dropdown.
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setDropdownOpen(false);
            }}
          >
            <button
              ref={dropdownButtonRef}
              type="button"
              onClick={() => setDropdownOpen(!dropdownOpen)}
              aria-expanded={dropdownOpen}
              aria-controls="nav-volz-method"
              className={`flex items-center gap-1.5 whitespace-nowrap text-xs font-semibold uppercase tracking-wider transition-colors duration-200 ${
                isVolzActive ? "text-brand" : "text-white/70 hover:text-white"
              }`}
            >
              Volz Method
              <svg
                className={`h-3 w-3 transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`}
                fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {dropdownOpen && (
              <ul id="nav-volz-method" className="absolute top-full left-0 mt-3 w-48 rounded-xl border border-white/10 backdrop-blur-md py-2 shadow-xl" style={{ background: "linear-gradient(135deg, rgba(26,16,53,0.97) 0%, rgba(45,27,105,0.97) 100%)" }}>
                {volzMethodLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={current(link.href)}
                      onClick={() => setDropdownOpen(false)}
                      className={`block px-4 py-2.5 text-sm font-medium transition-colors duration-150 ${
                        pathname === link.href
                          ? "text-brand bg-white/5"
                          : "text-white/70 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {topLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={current(link.href)}
              className={`whitespace-nowrap text-xs font-semibold uppercase tracking-wider transition-colors duration-200 ${
                pathname === link.href
                  ? "text-brand"
                  : "text-white/70 hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* CTA — right side */}
        <Link
          href="/schedule-call"
          className="hidden shrink-0 rounded-full bg-cta ml-8 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-all duration-200 hover:bg-cta-hover hover:-translate-y-0.5 lg:inline-flex"
        >
          Schedule a Call
        </Link>

        {/* Mobile hamburger */}
        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="ml-auto lg:hidden text-white p-2.5 -m-2.5"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div id="mobile-menu" className="border-t border-white/10 px-6 pb-6 pt-4 lg:hidden" style={{ background: "linear-gradient(135deg, rgba(26,16,53,0.97) 0%, rgba(45,27,105,0.97) 50%, rgba(99,67,212,0.97) 100%)" }}>
          <nav aria-label="Mobile" className="flex flex-col">
            <Link
              href="/"
              aria-current={current("/")}
              onClick={() => setMenuOpen(false)}
              className={`flex min-h-11 items-center text-sm font-semibold uppercase tracking-wider ${
                pathname === "/" ? "text-brand" : "text-white/70"
              }`}
            >
              Home
            </Link>
            <span className="mt-2 flex min-h-9 items-center text-xs font-bold uppercase tracking-widest text-white/70">
              Volz Method
            </span>
            {volzMethodLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={current(link.href)}
                onClick={() => setMenuOpen(false)}
                className={`flex min-h-11 items-center pl-3 text-sm font-semibold uppercase tracking-wider ${
                  pathname === link.href ? "text-brand" : "text-white/70"
                }`}
              >
                {link.label}
              </Link>
            ))}
            {topLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={current(link.href)}
                onClick={() => setMenuOpen(false)}
                className={`flex min-h-11 items-center text-sm font-semibold uppercase tracking-wider ${
                  pathname === link.href ? "text-brand" : "text-white/70"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/schedule-call"
              onClick={() => setMenuOpen(false)}
              className="mt-4 inline-block rounded-full bg-cta px-6 py-3 text-center text-sm font-bold text-white"
            >
              Schedule a Call
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
