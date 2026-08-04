"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import {
  Award,
  Briefcase,
  GraduationCap,
  Building2,
  CheckCircle2,
  TrendingUp,
  Star,
  Users,
  Quote,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

export default function AlumniPage() {
  const [activeTab, setActiveTab] = useState("all");

  const alumniProfiles = [
    {
      name: "Rizky Ramadhan",
      major: "Rekayasa Perangkat Lunak (RPL) '23",
      role: "Software Engineer at Tokopedia",
      location: "Jakarta, Indonesia",
      desc: "Berkat kurikulum fullstack modern & bimbingan guru di SMK Unggul, saya langsung diterima sebagai Junior Developer di Tokopedia melalui jalur rekrutmen mitra industri.",
      achievements: ["Juara 1 LKS Nasional Web Technologies", "AWS Certified Developer"],
      color: "from-blue-600 to-indigo-800",
    },
    {
      name: "Anisa Fitriani",
      major: "Teknik Komputer & Jaringan (TKJ) '24",
      role: "Cloud Infrastructure Specialist at Biznet",
      location: "Jakarta, Indonesia",
      desc: "Fasilitas Lab Cisco Enterprise di sekolah membuat ujian sertifikasi MTCNA & CCNA terasa mudah. Pengalaman praktikalnya sangat applicable di dunia industri telekomunikasi.",
      achievements: ["Cisco CCNA Certified", "Best Graduate TKJ 2024"],
      color: "from-[#00288e] to-[#4648d4]",
    },
    {
      name: "Dimas Anggara",
      major: "Desain Komunikasi Visual (DKV) '23",
      role: "3D Motion Graphic Artist at Infinite Frameworks",
      location: "Batam / Singapore",
      desc: "Portfolio animasi 3D yang saya buat di studio Wacom sekolah berhasil membuka jalan karier saya di industri kreatif internasional.",
      achievements: ["Adobe Certified Professional", "Juara 2 Animasi 3D LKS Nasional"],
      color: "from-purple-600 to-pink-600",
    },
    {
      name: "Fajar Prasetyo",
      major: "Teknik Kendaraan Ringan (TKR) '24",
      role: "Diagnostic Master Technician at Toyota Astra",
      location: "Tangerang, Indonesia",
      desc: "Mengikuti Kelas Industri Toyota di SMK Unggul langsung memberikan kepastian magang dan rekrutmen kerja tepat setelah lulus.",
      achievements: ["Sertifikasi Toyota STEP 2", "Best Technician Apprentice"],
      color: "from-slate-800 to-blue-900",
    },
  ];

  const partners = [
    { name: "PT Toyota-Astra Motor", type: "Otomotif & Manufaktur", icon: Building2 },
    { name: "AWS Cloud Academy", type: "Cloud Computing Partner", icon: Briefcase },
    { name: "Cisco Networking Academy", type: "Network Infrastructure", icon: Award },
    { name: "Oracle University", type: "Database & Software", icon: GraduationCap },
    { name: "Tokopedia / GoTo", type: "Technology Unicorn", icon: Building2 },
    { name: "Telkom Indonesia", type: "Telecommunication", icon: Briefcase },
  ];

  const stats = [
    { label: "Tingkat Penyerapan Kerja", value: "98%", desc: "Lulusan bekerja / berwirausaha dlm 6 bulan" },
    { label: "Mitra Industri Aktif", value: "50+", desc: "Perusahaan skala nasional & multinasional" },
    { label: "Sertifikat Internasional", value: "1,200+", desc: "Diterbitkan untuk lulusan 3 tahun terakhir" },
    { label: "Gaji Pertama Rata-rata", value: "1.4x UMR", desc: "Sesuai kualifikasi teknisi ahli kejuruan" },
  ];

  return (
    <div className="min-h-screen bg-[#f8f9ff] text-[#0b1c30] flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 pt-28 pb-20">
        {/* Hero */}
        <section className="max-w-7xl mx-auto px-4 sm:px-8 mb-16">
          <div className="bg-[#00288e] rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-2xl">
            <div className="max-w-3xl relative z-10 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-xs font-semibold">
                <GraduationCap className="w-4 h-4 text-amber-300" />
                <span>Tracer Study & Alumni Network</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                Jejak Karier Alumni & Kemitraan Industri Global
              </h1>
              <p className="text-blue-100 text-sm sm:text-base leading-relaxed">
                Temukan kisah sukses para alumnus SMK Unggul Indonesia yang kini berkarier di perusahaan teknologi papan atas, industri otomotif ternama, serta wirausahawan muda.
              </p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-8 mb-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((st, i) => (
              <div
                key={i}
                className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-2 hover:border-[#00288e]/30 transition-all"
              >
                <span className="text-3xl sm:text-4xl font-extrabold text-[#00288e]">{st.value}</span>
                <h3 className="text-sm font-bold text-[#0b1c30]">{st.label}</h3>
                <p className="text-xs text-[#757684]">{st.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Alumni Spotlights */}
        <section className="max-w-7xl mx-auto px-4 sm:px-8 mb-20">
          <div className="flex items-center gap-2 mb-8">
            <Award className="w-6 h-6 text-[#00288e]" />
            <h2 className="text-2xl font-bold text-[#00288e]">Kisah Sukses Alumni (Alumni Spotlight)</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {alumniProfiles.map((alumni, i) => (
              <div
                key={i}
                className="bg-white rounded-3xl border border-gray-200 shadow-sm hover:shadow-xl transition-all p-8 space-y-6 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-[#0b1c30]">{alumni.name}</h3>
                      <p className="text-xs text-[#4648d4] font-semibold">{alumni.major}</p>
                    </div>
                    <span className="p-3 rounded-2xl bg-[#eff4ff] text-[#00288e]">
                      <Briefcase className="w-5 h-5" />
                    </span>
                  </div>

                  <div className="bg-[#f8f9ff] p-4 rounded-xl border border-gray-100 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-[#0b1c30]">{alumni.role}</p>
                      <p className="text-[11px] text-[#757684]">{alumni.location}</p>
                    </div>
                  </div>

                  <div className="relative">
                    <Quote className="w-8 h-8 text-[#00288e]/10 absolute -top-2 -left-2 pointer-events-none" />
                    <p className="text-xs text-[#444653] leading-relaxed italic pl-4">
                      &quot;{alumni.desc}&quot;
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100 flex flex-wrap gap-2">
                  {alumni.achievements.map((ach, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-md bg-[#eff4ff] text-[#00288e] text-[11px] font-medium flex items-center gap-1"
                    >
                      <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                      {ach}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Partners Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-8 mb-16">
          <div className="bg-white rounded-3xl border border-gray-200 p-8 sm:p-12 space-y-8 shadow-sm">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#00288e]">
                Mitra Perusahaan & Industri Strategis
              </h2>
              <p className="text-xs sm:text-sm text-[#444653]">
                Kami menjalin kerja sama resmi dengan puluhan institusi global untuk penyusunan kurikulum, prakerin (PKL), dan rekrutmen langsung.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {partners.map((pt, i) => {
                const IconC = pt.icon;
                return (
                  <div
                    key={i}
                    className="p-4 rounded-2xl bg-[#f8f9ff] border border-gray-100 flex flex-col items-center justify-center text-center space-y-2 hover:border-[#00288e]/30 transition-all"
                  >
                    <IconC className="w-6 h-6 text-[#00288e]" />
                    <span className="text-xs font-bold text-[#0b1c30] line-clamp-1">{pt.name}</span>
                    <span className="text-[10px] text-[#757684] line-clamp-1">{pt.type}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
