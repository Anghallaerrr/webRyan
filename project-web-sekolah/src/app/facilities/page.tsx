"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import {
  Laptop,
  Cpu,
  Palette,
  Wrench,
  Wifi,
  BookOpen,
  CheckCircle,
  Sparkles,
  Layers,
  Building2,
  ShieldCheck,
  ChevronRight,
  ArrowRight,
} from "lucide-react";

export default function FacilitiesPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { id: "all", label: "Semua Fasilitas" },
    { id: "lab", label: "Laboratorium Praktik" },
    { id: "academic", label: "Ruang Akademik" },
    { id: "public", label: "Fasilitas Umum & Olahraga" },
  ];

  const facilities = [
    {
      id: "fac-1",
      category: "lab",
      title: "Cisco & Cloud Enterprise Network Lab",
      department: "Teknik Komputer & Jaringan",
      icon: Laptop,
      badge: "Standar Industri Cisco",
      desc: "Laboratorium jaringan komputer tingkat tinggi yang dilengkapi dengan rack server enterprise Cisco Catalyst, router MikroTik CCR Series, peranti optical fusion splicer, serta koneksi fiber optik dedicated 1 Gbps.",
      specs: [
        "40 Unit PC Intel Core i7 32GB RAM",
        "Cisco Enterprise Rack Router & Switches",
        "MikroTik CCR2004 Cloud Core Router",
        "Fiber Optic Fusion Splicer & OTDR Tester",
      ],
      color: "from-[#00288e] to-[#4648d4]",
    },
    {
      id: "fac-2",
      category: "lab",
      title: "Apple Mac Studio & Software House Lab",
      department: "Rekayasa Perangkat Lunak",
      icon: Cpu,
      badge: "Apple Authorized Lab",
      desc: "Studio pengembangan perangkat lunak modern berkonsep open-space yang dirancang seperti kantor perusahaan teknologi unicorn. Dilengkapi perangkat Apple Mac Studio M3 untuk pengembangan iOS & Fullstack web.",
      specs: [
        "35 Unit Apple Mac Studio M3 Max",
        "Dual-Monitor Setup 4K Resolution",
        "High-Speed Server Local Repository & CI/CD Pipeline",
        "Ergonomic Gaming/Workstation Chairs",
      ],
      color: "from-blue-600 to-cyan-600",
    },
    {
      id: "fac-3",
      category: "lab",
      title: "Wacom Art Studio & Podcast Sound Booth",
      department: "Desain Komunikasi Visual",
      icon: Palette,
      badge: "Digital Creative Hub",
      desc: "Fasilitas lengkap untuk industri multimedia kreatif, animasi 3D, dan audio visual production. Memiliki bilik podcast kedap suara profesional dengan mikrofon Shure SM7B dan mixer Rodecaster Pro.",
      specs: [
        "30 Unit Wacom Cintiq 22 Pro Pen Display",
        "Render Farm Station for 3D Animation",
        "Soundproof Podcast Studio + Rodecaster Pro",
        "Studio Video Lighting & Chroma Key Green Screen",
      ],
      color: "from-indigo-600 to-purple-600",
    },
    {
      id: "fac-4",
      category: "lab",
      title: "Bengkel Otomotif Standar Toyota ASTRA",
      department: "Teknik Kendaraan Ringan",
      icon: Wrench,
      badge: "Kelas Industri Toyota",
      desc: "Bengkel otomotif seluas 800 m² yang didesain persis seperti Authorized Service Station Toyota. Dilengkapi dengan hydraulic car lift, scanner diagnostic OBD-II, dan fasilitas pelatihan mobil listrik (EV).",
      specs: [
        "4 Bay Car Lift & Wheel Alignment Balancer",
        "Engine Diagnostic OBD-II Scanner",
        "EV Battery Safety Training Station",
        "Air Conditioner Servicing Station",
      ],
      color: "from-slate-800 to-[#00288e]",
    },
    {
      id: "fac-5",
      category: "academic",
      title: "Smart Classroom & Multimedia Hub",
      department: "Fasilitas Akademik Umum",
      icon: Building2,
      badge: "Interactive Class",
      desc: "Ruang kelas modern dengan Interactive Flat Panel 86-inch 4K touchscreen, pendingin ruangan sentral, dan tata letak meja modular yang mendukung pembelajaran kolaboratif.",
      specs: [
        "Interactive Touch Screen Panel 86 Inch",
        "Acoustic Ceiling & Soft Lighting",
        "Wi-Fi 6 High Density Access Points",
        "Integrated Sound Bar System",
      ],
      color: "from-teal-600 to-[#00288e]",
    },
    {
      id: "fac-6",
      category: "public",
      title: "Perpustakaan Digital & Learning Commons",
      department: "Fasilitas Umum",
      icon: BookOpen,
      badge: "E-Library Portal",
      desc: "Pusat sumber belajar modern yang menggabungkan ribuan koleksi buku cetak, akses jurnal e-book internasional (IEEE, ACM, Springer), dan area diskusi privat untuk siswa.",
      specs: [
        "Ribuan Judul Buku & Jurnal Ilmiah International",
        "Quiet Study Pods & Discussion Rooms",
        "Self-Service E-Library Tablet Kiosks",
        "Free High-Speed Wi-Fi & Charging Outlets",
      ],
      color: "from-amber-600 to-orange-700",
    },
  ];

  const filteredFacilities =
    activeCategory === "all"
      ? facilities
      : facilities.filter((f) => f.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#f8f9ff] text-[#0b1c30] flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 pt-28 pb-20">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-8 mb-16">
          <div className="bg-[#0b1c30] rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden border border-[#213145] shadow-2xl">
            <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-[#4648d4]/30 to-transparent rounded-full blur-3xl" />
            <div className="max-w-3xl relative z-10 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1e40af]/50 border border-[#a8b8ff]/30 text-xs font-semibold text-[#a8b8ff]">
                <Building2 className="w-3.5 h-3.5" />
                <span>Sarana & Prasarana Unggulan</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                Fasilitas Laboratorium & Kampus Berstandar Industri Global
              </h1>
              <p className="text-[#c4c5d5] text-sm sm:text-base leading-relaxed">
                Kami berkomitmen menyediakan sarana pembelajaran berteknologi mutakhir yang merepresentasikan lingkungan kerja riil di dunia industri modern.
              </p>
            </div>
          </div>
        </section>

        {/* Category Tabs */}
        <section className="max-w-7xl mx-auto px-4 sm:px-8 mb-12">
          <div className="flex items-center gap-3 overflow-x-auto pb-2 scrolling-wrapper">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all shrink-0 ${
                  activeCategory === cat.id
                    ? "bg-[#00288e] text-white shadow-md"
                    : "bg-white text-[#444653] hover:bg-[#eff4ff] hover:text-[#00288e] border border-gray-200"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </section>

        {/* Facilities Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-8 mb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredFacilities.map((fac) => {
              const IconComp = fac.icon;
              return (
                <div
                  key={fac.id}
                  className="bg-white rounded-3xl border border-gray-200/80 hover:border-[#00288e]/30 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    {/* Header Banner */}
                    <div className={`p-8 bg-gradient-to-r ${fac.color} text-white space-y-3`}>
                      <div className="flex items-center justify-between">
                        <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-md">
                          <IconComp className="w-6 h-6 text-white" />
                        </div>
                        <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold border border-white/30">
                          {fac.badge}
                        </span>
                      </div>
                      <div>
                        <span className="text-xs text-blue-200 font-medium block">
                          {fac.department}
                        </span>
                        <h2 className="text-2xl font-bold mt-1 leading-snug">{fac.title}</h2>
                      </div>
                    </div>

                    {/* Body Info */}
                    <div className="p-8 space-y-6">
                      <p className="text-sm text-[#444653] leading-relaxed">{fac.desc}</p>

                      <div className="space-y-3">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-[#00288e] flex items-center gap-1.5">
                          <ShieldCheck className="w-4 h-4 text-[#00288e]" /> Spesifikasi Utama
                        </h4>
                        <ul className="space-y-2">
                          {fac.specs.map((spec, i) => (
                            <li key={i} className="flex items-start gap-2.5 text-xs text-[#0b1c30]">
                              <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                              <span>{spec}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="p-8 pt-0">
                    <Link
                      href="/admissions"
                      className="w-full inline-flex items-center justify-center gap-2 bg-[#eff4ff] hover:bg-[#00288e] text-[#00288e] hover:text-white py-3 rounded-2xl text-xs font-bold transition-all duration-300"
                    >
                      <span>Lihat Alur Tur Sekolah & Pendaftaran</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* CTA Banner */}
        <section className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="bg-gradient-to-r from-[#00288e] to-[#4648d4] rounded-3xl p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
            <div className="space-y-2 max-w-xl">
              <h3 className="text-2xl sm:text-3xl font-extrabold">Ingin Melihat Kampus Secara Langsung?</h3>
              <p className="text-blue-100 text-sm">
                Jadwalkan Kunjungan Open House atau ikuti Virtual Campus Tour bersama tim konselor pendidikan SMK Unggul.
              </p>
            </div>
            <Link
              href="/contact"
              className="bg-white text-[#00288e] px-8 py-3.5 rounded-full font-bold text-sm hover:bg-amber-300 hover:text-[#00288e] transition-colors shrink-0 shadow-lg"
            >
              Hubungi Tim Konselor
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
