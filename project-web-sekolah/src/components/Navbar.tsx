"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Search, Menu, X, GraduationCap, ChevronRight } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const navLinks = [
    { name: "Beranda", href: "/" },
    { name: "Jurusan", href: "/majors" },
    { name: "Fasilitas Lab", href: "/facilities" },
    { name: "Berita", href: "/news" },
    { name: "Alumni & Karir", href: "/alumni" },
    { name: "PPDB Online", href: "/admissions" },
    { name: "Admin Portal", href: "/admin" },
    { name: "Kontak", href: "/contact" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/85 backdrop-blur-md border-b border-gray-100/80 shadow-[0_10px_25px_-5px_rgba(30,64,175,0.05)] transition-all duration-300">
      <div className="flex justify-between items-center h-20 px-4 sm:px-8 max-w-7xl mx-auto">
        {/* Brand */}
        <Link
          href="/"
          className="font-bold text-xl md:text-2xl text-[#00288e] flex items-center gap-2 tracking-tight group"
        >
          <div className="p-2 bg-[#00288e]/10 rounded-xl group-hover:bg-[#00288e]/20 transition-colors">
            <span className="material-symbols-outlined text-[#00288e] text-2xl font-bold">
              school
            </span>
          </div>
          <span className="font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-[#00288e] to-[#4648d4]">
            SMK Unggul
          </span>
        </Link>

        {/* Navigation Links (Desktop) */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors duration-200 py-1 border-b-2 ${
                  isActive
                    ? "text-[#4648d4] font-semibold border-[#4648d4]"
                    : "text-[#444653] border-transparent hover:text-[#00288e] hover:border-[#00288e]/30"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center bg-[#eff4ff] rounded-full px-4 py-2 border border-[#dce9ff] focus-within:border-[#1e40af] transition-all">
            <Search className="w-4 h-4 text-[#757684] mr-2" />
            <input
              type="text"
              placeholder="Cari info sekolah..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent border-none focus:outline-none text-xs text-[#0b1c30] w-32 placeholder-[#757684]"
            />
          </div>

          <Link
            href="/admissions"
            className="hidden md:inline-flex items-center justify-center bg-gradient-to-r from-[#00288e] to-[#4648d4] text-white px-5 py-2.5 rounded-full text-xs font-semibold hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
          >
            Daftar PPDB
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-[#00288e] p-2 rounded-lg hover:bg-gray-100"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-b border-gray-200 px-6 py-6 space-y-4 shadow-xl">
          <div className="space-y-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between p-3 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? "bg-[#eff4ff] text-[#00288e] font-bold"
                      : "text-[#444653] hover:bg-gray-50 hover:text-[#00288e]"
                  }`}
                >
                  <span>{link.name}</span>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </Link>
              );
            })}
          </div>

          <div className="pt-4 border-t border-gray-100">
            <Link
              href="/admissions"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full inline-flex items-center justify-center bg-gradient-to-r from-[#00288e] to-[#4648d4] text-white py-3 rounded-xl text-sm font-semibold shadow-md"
            >
              Daftar PPDB Online
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
