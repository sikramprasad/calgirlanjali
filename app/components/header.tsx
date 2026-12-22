"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

const topHeaderLocations = [
  { name: "Koregaon Park", slug: "koregaon-park" },
  { name: "Kalyani Nagar", slug: "kalyani-nagar" },
  { name: "Viman Nagar", slug: "viman-nagar" },
  { name: "Hinjewadi", slug: "hinjewadi" },
  { name: "Baner", slug: "baner" },
  { name: "Wakad", slug: "wakad" },
  { name: "Kothrud", slug: "kothrud" },
  { name: "Shivajinagar", slug: "shivajinagar" },
  { name: "Aundh", slug: "aundh" },
  { name: "Magarpatta City", slug: "magarpatta-city" },
  { name: "Kharadi", slug: "kharadi" },
  { name: "Hadapsar", slug: "hadapsar" },
  { name: "Pune Railway Station", slug: "pune-railway-station" },
  { name: "Swargate", slug: "swargate" },
  { name: "Pimpri Chinchwad", slug: "pimpri-chinchwad" },
  { name: "Pimple Saudagar", slug: "pimple-saudagar" },
  { name: "Bhosari MIDC", slug: "bhosari" },
  { name: "Chakan MIDC", slug: "chakan" },
  { name: "Pune Camp", slug: "camp-pune" },
  { name: "Katraj", slug: "katraj" },
  { name: "Wagholi", slug: "wagholi" },
  { name: "Pashan", slug: "pashan" },
  { name: "Bavdhan", slug: "bavdhan" },
  { name: "Yerwada", slug: "yerwada" },
];

const servicesList = [
  "VIP Escorts",
  "High Class Escorts",
  "Independent Escorts",
  "College Girl Escorts",
  "Russian Escorts",
  "Model Escorts",
  "Girlfriend Experience",
  "Hotel Escorts",
];

export default function HeaderPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileLocationsOpen, setMobileLocationsOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/product?city=${encodeURIComponent(searchQuery.trim())}`);
      setMenuOpen(false);
    }
  };

  return (
    <header className="w-full bg-gray-50 border-b border-zinc-200/80 py-3 px-4 sm:px-6 lg:px-12 flex items-center justify-between sticky top-0 z-50 shadow-xs gap-4">

      {/* Brand / Logo */}
      <Link href="/" className="flex items-center gap-2 group flex-shrink-0">
        <Image
          src="/images/logo.avif"
          alt="Anjali Escort Service Logo"
          width={40}
          height={40}
          priority
          className="w-10 h-10 object-contain flex-shrink-0"
        />
        <div className="flex flex-col leading-none">
          <span className="text-xl font-extrabold italic text-blue-600 tracking-tight">Anjali Escort Service</span>
        </div>
      </Link>

      {/* Desktop Search Bar */}
      <form onSubmit={handleSearchSubmit} className="hidden lg:flex items-center relative max-w-xs w-full">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search call girl, city, model..."
          aria-label="Search call girls, cities, or models"
          className="w-full pl-9 pr-4 py-1.5 text-xs bg-white border border-zinc-200 rounded-full focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 text-zinc-800 placeholder-zinc-400 transition-all shadow-2xs"
        />
        <button type="submit" aria-label="Search" className="absolute left-3 text-zinc-400 hover:text-rose-500">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </button>
      </form>

      {/* Desktop Navigation Links */}
      <nav aria-label="Main navigation" className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-semibold text-zinc-700 ml-auto">
        <Link href="/" className="hover:text-blue-600 transition-colors">
          Home
        </Link>
        <Link href="/product" className="hover:text-blue-600 transition-colors">
          Models
        </Link>

        {/* Locations Dropdown on Hover */}
        <div className="relative group py-2">
          <Link
            href="/location"
            className="hover:text-blue-600 group-hover:text-blue-600 transition-colors flex items-center gap-1 cursor-pointer"
          >
            Locations
            <svg className="w-4 h-4 transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </Link>

          {/* Locations Hover Card */}
          <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 hidden group-hover:block z-50 w-[440px]">
            <div className="bg-white border border-blue-100/80 rounded-3xl p-6 sm:p-7 shadow-2xl space-y-4">
              <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-xs sm:text-sm font-medium text-zinc-700">
                {topHeaderLocations.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/location/${item.slug}`}
                    className="hover:text-blue-600 transition-colors block py-0.5"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
              <div className="pt-3 border-t border-zinc-100 text-center">
                <Link
                  href="/location"
                  className="text-xs font-bold text-blue-600 hover:underline"
                >
                  View All 25+ Pune Locations →
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Services Dropdown on Hover */}
        <div className="relative group py-2">
          <span className="hover:text-blue-600 group-hover:text-blue-600 transition-colors flex items-center gap-1 cursor-pointer">
            Services
            <svg className="w-4 h-4 transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </span>

          {/* Services Hover Card */}
          <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 hidden group-hover:block z-50 w-[300px]">
            <div className="bg-white border border-blue-100/80 rounded-3xl p-6 shadow-2xl space-y-2.5 text-sm font-medium text-zinc-700">
              {servicesList.map((srv) => (
                <Link
                  key={srv}
                  href="/product"
                  className="hover:text-blue-600 transition-colors block py-0.5"
                >
                  {srv}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <Link href="/blog" className="hover:text-blue-600 transition-colors">
          Blog
        </Link>
        <Link href="/contact" className="hover:text-blue-600 transition-colors">
          Contact
        </Link>
      </nav>

      {/* Action Button & Mobile Hamburger */}
      <div className="flex items-center gap-3">
        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-zinc-800 hover:text-blue-600 p-2 rounded-lg transition-colors"
          aria-label="Toggle Menu"
          aria-expanded={menuOpen}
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

      {/* Mobile Drawer Dropdown */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-gray-50 border-b border-zinc-200 p-5 space-y-3.5 md:hidden shadow-lg flex flex-col text-sm font-medium text-zinc-700 max-h-[80vh] overflow-y-auto">
          {/* Mobile Search Form */}
          <form onSubmit={handleSearchSubmit} className="relative w-full pb-2">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search call girl, city, model..."
              aria-label="Search call girls, cities, or models"
              className="w-full pl-9 pr-4 py-2 text-xs bg-white border border-zinc-200 rounded-xl focus:outline-none focus:border-rose-500 text-zinc-800"
            />
            <button type="submit" aria-label="Search" className="absolute left-3 top-2.5 text-zinc-400">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </form>

          <Link href="/" onClick={() => setMenuOpen(false)} className="hover:text-blue-600 py-1">Home</Link>
          <Link href="/product" onClick={() => setMenuOpen(false)} className="hover:text-blue-600 py-1">Models</Link>

          {/* Mobile Locations Expandable */}
          <div>
            <button
              onClick={() => setMobileLocationsOpen(!mobileLocationsOpen)}
              aria-expanded={mobileLocationsOpen}
              className="w-full flex items-center justify-between hover:text-blue-600 py-1 font-medium"
            >
              <span>Locations</span>
              <svg className={`w-4 h-4 transition-transform ${mobileLocationsOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {mobileLocationsOpen && (
              <div className="pl-4 pt-2 space-y-2">
                <div className="grid grid-cols-2 gap-2 text-xs text-zinc-600">
                  {topHeaderLocations.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/location/${item.slug}`}
                      onClick={() => setMenuOpen(false)}
                      className="hover:text-blue-600 py-1"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
                <div className="pt-2 border-t border-zinc-200">
                  <Link
                    href="/location"
                    onClick={() => setMenuOpen(false)}
                    className="text-xs font-bold text-blue-600 hover:underline block"
                  >
                    View All 25+ Locations →
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Mobile Services Expandable */}
          <div>
            <button
              onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
              className="w-full flex items-center justify-between hover:text-blue-600 py-1 font-medium"
            >
              <span>Services</span>
              <svg className={`w-4 h-4 transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {mobileServicesOpen && (
              <div className="pl-4 pt-2 space-y-1 text-xs text-zinc-600">
                {servicesList.map((srv) => (
                  <Link
                    key={srv}
                    href="/product"
                    onClick={() => setMenuOpen(false)}
                    className="block hover:text-blue-600 py-1"
                  >
                    {srv}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link href="/blog" onClick={() => setMenuOpen(false)} className="hover:text-blue-600 py-1">Blog</Link>
          <Link href="/contact" onClick={() => setMenuOpen(false)} className="hover:text-blue-600 py-1">Contact</Link>
        </div>
      )}

    </header>
  );
}
