"use client";

import { useState } from "react";
// Import Link from react-router-dom to prevent full page reloads
import { Link } from "react-router-dom";
import { Search, Menu, X, BookOpen } from "lucide-react";
import logo from "../assets/logo.png"; // Adjust the path to your logo image
const NAV_LINKS = [
  { label: "Home", href: "/", active: true },
  { label: "All Courses", href: "/courses", active: false },
  { label: "Aarthik Varsity", href: "/varsity", active: false },
  { label: "My Learning", href: "/dashboard", active: false }
];

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <>
      {/* ─── MAIN HEADER NAVIGATION ─── */}
      <header className="sticky top-0 z-50 bg-gradient-to-r from-brand-navy via-brand-navy-light to-brand-blue border-b border-white/10 shadow-lg backdrop-blur-md">
        <div className="max-w-[1400px] mx-auto h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          
          {/* Brand Identity / Logo */}
          <Link to="/" className="flex items-center gap-3 shrink-0 cursor-pointer hover:opacity-90 transition-opacity">
          <img
  src={logo}
  alt="Aarthik Logo"
  className="w-12 h-12 object-contain"
/>
            <div>
<p className="text-[#FFFFFF] font-black text-base tracking-tight leading-none">
  Aarthik
</p>              <p className="text-brand-green text-[9px] font-bold tracking-widest uppercase mt-0.5 leading-none">MUTUAL FUND</p>
            </div>
          </Link>

          {/* Desktop Nav Links (Using <Link> instead of <a>) */}
          <nav className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className={`text-sm font-semibold tracking-wide transition-all duration-200 py-1 border-b-2 ${
                  link.active
                    ? "text-brand-green border-brand-green font-bold"
                    : "text-slate-300 border-transparent hover:text-white hover:border-white/40"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Search, Action CTA, and Responsive Buttons */}
          <div className="flex items-center gap-4">
            
            {/* Inline Desktop Search Field */}
            <div className="hidden md:flex items-center bg-white/5 border border-white/10 rounded-full px-4 py-1.5 gap-2.5 max-w-xs focus-within:border-brand-green focus-within:bg-white/10 transition-all">
              <Search className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Quick catalog search..."
                className="bg-transparent border-none outline-none text-white text-xs w-36 placeholder:text-slate-400"
              />
            </div>

            {/* Platform Authentication Actions */}
            <div className="hidden sm:flex items-center gap-3">
              <button className="bg-transparent border border-white/20 hover:border-white text-white text-xs font-semibold px-4 py-2 rounded-full transition-all">
                Explore Now
              </button>
              <button className="bg-brand-green hover:bg-brand-green-hover text-brand-navy text-xs font-extrabold px-5 py-2 rounded-full shadow-md shadow-brand-green/15 transition-all">
                Get Started
              </button>
            </div>

            {/* Handheld Device Hamburger Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-slate-300 hover:text-white transition-colors focus:outline-none"
              aria-label="Toggle navigation drawer"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </header>

      {/* ─── DYNAMIC SUB-HEADER HERO SEARCH BAR ─── */}
      <div className="bg-gradient-to-r from-brand-navy-dark via-brand-navy to-brand-navy-light border-b border-white/5 px-4 sm:px-6 lg:px-8 py-3.5 shadow-inner">
        <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          
          {/* Promotional Segment Info Tag */}
          <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
            <BookOpen className="w-3.5 h-3.5 text-brand-green shrink-0" />
            <span>Ready to decode systemic SIP growth algorithms?</span>
          </div>

          {/* Broad Focal Search Field Action */}
          <div className="w-full sm:max-w-md flex items-center bg-white/10 backdrop-blur-md rounded-xl border border-white/15 overflow-hidden focus-within:border-brand-green/50 transition-all shadow-premium">
            <input
              type="text"
              placeholder="Search mutual fund categories, analytics, strategies..."
              className="flex-1 px-4 py-2.5 bg-transparent border-none outline-none text-white text-sm placeholder:text-slate-400"
            />
            <button className="bg-gradient-to-r from-brand-blue to-brand-navy-light text-white text-xs font-bold px-5 h-[40px] hover:brightness-110 transition-all shrink-0 border-l border-white/10">
              Search
            </button>
          </div>
        </div>
      </div>

      {/* ─── MOBILE DRAWER OVERLAY PANEL ─── */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[64px] bg-brand-navy border-b border-white/10 z-40 p-4 shadow-2xl transition-all duration-300 ease-in-out">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                onClick={() => setIsMobileMenuOpen(false)} // Closes menu when navigation changes
                className={`px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                  link.active
                    ? "bg-brand-green text-brand-navy font-bold"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
            
            {/* Quick Actions Stream Inside Mobile Shell Drawer */}
            <div className="pt-4 border-t border-white/10 grid grid-cols-2 gap-3 mt-2">
              <button className="w-full bg-white/5 border border-white/10 text-white text-xs font-semibold py-3 rounded-xl text-center">
                Explore Now
              </button>
              <button className="w-full bg-brand-green text-brand-navy text-xs font-black py-3 rounded-xl text-center">
                Get Started
              </button>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
