"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Sparkles, Check, ArrowRight, Layers, Type, Palette, Shield, Sliders } from "lucide-react";

export default function DesignSystemPage() {
  const colorTokens = [
    { name: "Primary Deep Blue", hex: "#00288e", class: "bg-[#00288e]", text: "text-white" },
    { name: "Primary Container", hex: "#1e40af", class: "bg-[#1e40af]", text: "text-white" },
    { name: "Secondary Indigo", hex: "#4648d4", class: "bg-[#4648d4]", text: "text-white" },
    { name: "Secondary Container", hex: "#6063ee", class: "bg-[#6063ee]", text: "text-white" },
    { name: "Surface Bright", hex: "#f8f9ff", class: "bg-[#f8f9ff] border border-gray-300", text: "text-[#0b1c30]" },
    { name: "Surface Container High", hex: "#dce9ff", class: "bg-[#dce9ff]", text: "text-[#0b1c30]" },
    { name: "On Surface Text", hex: "#0b1c30", class: "bg-[#0b1c30]", text: "text-white" },
    { name: "On Surface Variant", hex: "#444653", class: "bg-[#444653]", text: "text-white" },
    { name: "Error Container", hex: "#ffdad6", class: "bg-[#ffdad6]", text: "text-[#93000a]" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#f8f9ff]">
      <Navbar />

      <main className="flex-1 pt-20">
        {/* Header */}
        <section className="bg-gradient-to-r from-[#00288e] via-[#1e40af] to-[#4648d4] text-white py-16 px-4 sm:px-8">
          <div className="max-w-7xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 py-1 px-3 rounded-full bg-white/20 text-white text-xs font-semibold mb-4 border border-white/30">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Stitch Design System Tokens</span>
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold mb-4">
              Academic Precision Design System
            </h1>
            <p className="text-base sm:text-lg text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Dokumentasi visual token warna, tipografi Geist & Inter, komponen UI glassmorphic, dan aturan tata letak resmi SMK Unggul Indonesia.
            </p>
          </div>
        </section>

        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-8 space-y-16">
          {/* Section 1: Color Palette Tokens */}
          <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm space-y-6">
            <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
              <div className="p-3 bg-[#00288e]/10 text-[#00288e] rounded-xl">
                <Palette className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-extrabold text-[#0b1c30]">
                  Color System (Material 3 Palette)
                </h2>
                <p className="text-xs text-[#444653]">
                  Warna utama Deep Blue (#00288e) dan Indigo Gradient (#4648d4) memberikan kesan profesional dan tepercaya.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4">
              {colorTokens.map((token, idx) => (
                <div key={idx} className="rounded-2xl border border-gray-200 overflow-hidden shadow-xs">
                  <div className={`h-24 ${token.class} p-4 flex items-end justify-between font-mono text-xs ${token.text}`}>
                    <span className="font-bold">{token.name}</span>
                    <span className="opacity-90">{token.hex}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 2: Typography Scale */}
          <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm space-y-6">
            <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
              <div className="p-3 bg-[#00288e]/10 text-[#00288e] rounded-xl">
                <Type className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-extrabold text-[#0b1c30]">
                  Typography (Geist & Inter Fonts)
                </h2>
                <p className="text-xs text-[#444653]">
                  Geist digunakan untuk Judul & Headline (Technical & Precision), Inter digunakan untuk Body Copy.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="p-6 bg-[#f8f9ff] rounded-2xl border border-[#dce9ff] space-y-2">
                <span className="text-xs font-bold text-[#4648d4] uppercase">
                  display-lg (Geist 48px / Bold)
                </span>
                <p className="text-4xl sm:text-5xl font-extrabold text-[#00288e]">
                  Membentuk Generasi Unggul
                </p>
              </div>

              <div className="p-6 bg-[#f8f9ff] rounded-2xl border border-[#dce9ff] space-y-2">
                <span className="text-xs font-bold text-[#4648d4] uppercase">
                  headline-md (Geist 24px / SemiBold)
                </span>
                <p className="text-2xl font-bold text-[#0b1c30]">
                  Penerimaan Peserta Didik Baru (PPDB 2026)
                </p>
              </div>

              <div className="p-6 bg-[#f8f9ff] rounded-2xl border border-[#dce9ff] space-y-2">
                <span className="text-xs font-bold text-[#4648d4] uppercase">
                  body-lg (Inter 18px / Regular)
                </span>
                <p className="text-lg text-[#444653] leading-relaxed">
                  Sekolah Menengah Kejuruan Pusat Keunggulan dengan kurikulum berbasis industri modern.
                </p>
              </div>
            </div>
          </div>

          {/* Section 3: Interactive UI Component Library */}
          <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm space-y-6">
            <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
              <div className="p-3 bg-[#00288e]/10 text-[#00288e] rounded-xl">
                <Layers className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-extrabold text-[#0b1c30]">
                  UI Components Showcase
                </h2>
                <p className="text-xs text-[#444653]">
                  Varian Tombol, Chip Kategori, Panel Glassmorphism, dan Elemen Form.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Buttons */}
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-[#0b1c30]">Varian Tombol (Buttons)</h3>
                <div className="flex flex-wrap gap-3">
                  <button className="bg-gradient-to-r from-[#00288e] to-[#4648d4] text-white px-5 py-2.5 rounded-full text-xs font-bold hover:shadow-lg transition-all">
                    Primary Gradient
                  </button>
                  <button className="bg-[#00288e] text-white px-5 py-2.5 rounded-full text-xs font-bold hover:bg-[#1e40af]">
                    Primary Solid
                  </button>
                  <button className="bg-transparent border-2 border-[#00288e] text-[#00288e] px-5 py-2.5 rounded-full text-xs font-bold hover:bg-[#eff4ff]">
                    Ghost Secondary
                  </button>
                  <button className="bg-[#ba1a1a] text-white px-5 py-2.5 rounded-full text-xs font-bold">
                    Destructive
                  </button>
                </div>
              </div>

              {/* Chips & Badges */}
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-[#0b1c30]">Chips & Status Badges</h3>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-[#eff4ff] text-[#00288e] border border-[#dce9ff] text-xs font-bold px-3 py-1 rounded-full">
                    #TeknologiInformasi
                  </span>
                  <span className="bg-[#e1e0ff] text-[#4648d4] text-xs font-bold px-3 py-1 rounded-full">
                    Akreditasi A
                  </span>
                  <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full">
                    Terverifikasi
                  </span>
                  <span className="bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1 rounded-full">
                    Pending
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
