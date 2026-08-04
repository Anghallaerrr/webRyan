"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useState } from "react";
import {
  Laptop,
  Cpu,
  Palette,
  Wrench,
  Zap,
  CheckCircle,
  Award,
  ArrowRight,
  Sparkles,
  BookOpen,
  Briefcase,
} from "lucide-react";

export default function MajorsPage() {
  const [activeFilter, setActiveFilter] = useState("all");

  const categories = [
    { id: "all", name: "Semua Jurusan" },
    { id: "it", name: "Teknologi Informasi" },
    { id: "engineering", name: "Teknik & Rekayasa" },
    { id: "creative", name: "Seni & Industri Kreatif" },
  ];

  const majors = [
    {
      id: "tkj",
      category: "it",
      title: "Teknik Komputer & Jaringan (TKJ)",
      icon: Laptop,
      badge: "Paling Diminati",
      desc: "Konsentrasi keahlian yang mempelajari cara membangun, mengamankan, dan mengelola infrastruktur jaringan komputer berskala enterprise, cloud computing, serta sistem keamanan jaringan.",
      skills: [
        "Routing & Switching Enterprise (MikroTik / Cisco)",
        "Administrasi Linux Server & Cloud Infrastructure",
        "Cybersecurity Fundamentals & Ethical Hacking",
        "Fiber Optic Installation & Maintenance",
      ],
      careers: ["Network Engineer", "Cloud Administrator", "Cyber Security Analyst", "IT Support Specialist"],
      certifications: ["MikroTik MTCNA", "Cisco CCNA", "CompTIA Network+"],
      labs: "Lab Server Cisco Enterprise, Cloud Computing Lab, Fiber Optic Splicing Lab",
    },
    {
      id: "rpl",
      category: "it",
      title: "Rekayasa Perangkat Lunak (RPL)",
      icon: Cpu,
      badge: "Kurikulum Google & Oracle",
      desc: "Menghasilkan software developer handal dengan penguasaan pemrograman modern, arsitektur microservices, pengembangan aplikasi mobile, AI integration, dan database management.",
      skills: [
        "Fullstack Web Development (React, Next.js, Node.js)",
        "Mobile App Development (Flutter / React Native)",
        "Database Architecture & RESTful APIs",
        "Agile Software Engineering & Git Workflow",
      ],
      careers: ["Frontend Developer", "Backend Engineer", "Fullstack Developer", "Mobile App Developer"],
      certifications: ["Oracle Java Certified", "AWS Certified Developer", "Google Associate Android Developer"],
      labs: "Apple Mac Lab for iOS, High-Spec PC Workstation Lab, Software House Simulation",
    },
    {
      id: "dkv",
      category: "creative",
      title: "Desain Komunikasi Visual (DKV)",
      icon: Palette,
      badge: "Industri Kreatif",
      desc: "Fokus pada industri multimedia kreatif, pembuatan animasi 2D & 3D, videografi profesional, UI/UX design, motion graphics, dan branding visual produk.",
      skills: [
        "Digital Illustration & Graphic Design",
        "3D Modeling & Animation (Blender / Maya)",
        "Video Editing & Color Grading (Premiere / DaVinci)",
        "UI/UX Design & Prototyping (Figma)",
      ],
      careers: ["UI/UX Designer", "3D Animator", "Video Editor", "Creative Director", "Motion Graphic Artist"],
      certifications: ["Adobe Certified Professional (ACP)", "Figma Product Design", "Autodesk Certified"],
      labs: "Studio Recording & Editing, Podcast Studio, Wacom Cintiq Digital Art Studio",
    },
    {
      id: "tkr",
      category: "engineering",
      title: "Teknik Kendaraan Ringan (TKR)",
      icon: Wrench,
      badge: "Kelas Industri Toyota",
      desc: "Mempelajari pemeliharaan dan perbaikan kendaraan roda empat modern, sistem injeksi bahan bakar elektronik (EFI), sistem rem ABS/ESP, serta pengenalan kendaraan listrik (EV).",
      skills: [
        "Electronic Fuel Injection (EFI) Engine Overhaul",
        "Electrical Diagnosis & Scanner OBD-II",
        "Chassis & Automatic Transmission Service",
        "Electric Vehicle (EV) Safety & Battery Maintenance",
      ],
      careers: ["Otomotif Master Technician", "Service Advisor", "Diagnostic Specialist", "Quality Control Inspector"],
      certifications: ["Toyota STEP 1 & 2", "BNSP Otomotif Roda 4", "EV Technician Certificate"],
      labs: "Bengkel Otomotif Standar Toyota ASTRA, Dynamic Engine Test Lab, EV Battery Training Bay",
    },
    {
      id: "mechatronics",
      category: "engineering",
      title: "Teknik Mekatronika & Otomasi",
      icon: Zap,
      badge: "Industri 4.0",
      desc: "Perpaduan harmonis antara teknik mesin, elektronika, pemrograman mikrokontroler, dan sistem robotika industri berstandar PLC Schneider & Siemens.",
      skills: [
        "Industrial Automation & PLC Programming (Siemens/Schneider)",
        "Robotics & Microcontroller (Arduino, ESP32, STM32)",
        "Pneumatic & Hydraulic System Control",
        "IoT Industrial Monitoring Systems",
      ],
      careers: ["Automation Engineer", "Robotics Technician", "PLC Programmer", "Maintenance Specialist"],
      certifications: ["Fest Pneuamatic Certificate", "Schneider Electric Industrial Automation", "BNSP Mechatronics"],
      labs: "Festo Industrial Automation Lab, Robotics Arm Bay, Smart Factory Simulator",
    },
  ];

  const filteredMajors =
    activeFilter === "all"
      ? majors
      : majors.filter((m) => m.category === activeFilter);

  return (
    <div className="min-h-screen flex flex-col bg-[#f8f9ff]">
      <Navbar />

      <main className="flex-1 pt-20">
        {/* Header Banner */}
        <section className="bg-gradient-to-r from-[#00288e] via-[#1e40af] to-[#4648d4] text-white py-16 px-4 sm:px-8">
          <div className="max-w-7xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 py-1 px-3 rounded-full bg-white/20 text-white text-xs font-semibold mb-4 border border-white/30">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Program Keahlian SMK Unggul</span>
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold mb-4">
              Kurikulum Vokasi Berstandar Industri
            </h1>
            <p className="text-base sm:text-lg text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Pilih dari 5 konsentrasi keahlian berstandar nasional & internasional. Setiap program dilengkapi kelas industri, sertifikasi profesi, dan praktek kerja lapangan.
            </p>
          </div>
        </section>

        {/* Filter Navigation */}
        <section className="py-8 bg-white border-b border-gray-200 sticky top-20 z-30 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="flex items-center justify-center gap-2 sm:gap-4 overflow-x-auto pb-2 scrolling-wrapper">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveFilter(cat.id)}
                  className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
                    activeFilter === cat.id
                      ? "bg-[#00288e] text-white shadow-md"
                      : "bg-[#eff4ff] text-[#444653] hover:bg-[#dce9ff] hover:text-[#00288e]"
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Majors List */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
            {filteredMajors.map((major) => {
              const IconComp = major.icon;
              return (
                <div
                  key={major.id}
                  id={major.id}
                  className="bg-white rounded-3xl border border-gray-100 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden"
                >
                  <div className="p-8 lg:p-10">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6 pb-6 border-b border-gray-100">
                      <div className="flex items-center gap-4">
                        <div className="p-4 rounded-2xl bg-[#00288e] text-white shadow-lg">
                          <IconComp className="w-8 h-8" />
                        </div>
                        <div>
                          <span className="text-xs font-extrabold text-[#4648d4] bg-[#e1e0ff] px-3 py-1 rounded-full uppercase">
                            {major.badge}
                          </span>
                          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0b1c30] mt-1">
                            {major.title}
                          </h2>
                        </div>
                      </div>

                      <Link
                        href="/admissions"
                        className="self-start lg:self-center inline-flex items-center gap-2 bg-[#00288e] text-white px-6 py-3 rounded-full text-xs font-bold hover:bg-[#1e40af] transition-all shadow-md"
                      >
                        <span>Daftar Jurusan Ini</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>

                    <p className="text-sm sm:text-base text-[#444653] leading-relaxed mb-8">
                      {major.desc}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                      {/* Skills */}
                      <div className="bg-[#f8f9ff] p-6 rounded-2xl border border-[#dce9ff]">
                        <div className="flex items-center gap-2 text-sm font-bold text-[#00288e] mb-4">
                          <BookOpen className="w-4 h-4" />
                          <span>Kompetensi Keahlian</span>
                        </div>
                        <ul className="space-y-2.5 text-xs text-[#0b1c30]">
                          {major.skills.map((skill, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                              <span>{skill}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Career Opportunities */}
                      <div className="bg-[#f8f9ff] p-6 rounded-2xl border border-[#dce9ff]">
                        <div className="flex items-center gap-2 text-sm font-bold text-[#00288e] mb-4">
                          <Briefcase className="w-4 h-4" />
                          <span>Peluang Karir Lulusan</span>
                        </div>
                        <ul className="space-y-2.5 text-xs text-[#0b1c30]">
                          {major.careers.map((career, idx) => (
                            <li key={idx} className="flex items-center gap-2">
                              <span className="w-2 h-2 rounded-full bg-[#4648d4]" />
                              <span className="font-semibold">{career}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Certifications & Lab */}
                      <div className="bg-[#f8f9ff] p-6 rounded-2xl border border-[#dce9ff] md:col-span-2 lg:col-span-1">
                        <div className="flex items-center gap-2 text-sm font-bold text-[#00288e] mb-4">
                          <Award className="w-4 h-4" />
                          <span>Sertifikasi & Lab</span>
                        </div>
                        <div className="space-y-4 text-xs">
                          <div>
                            <span className="font-bold text-[#0b1c30] block mb-1">
                              Sertifikasi Profesi:
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {major.certifications.map((cert, idx) => (
                                <span
                                  key={idx}
                                  className="bg-amber-100 text-amber-800 font-semibold px-2.5 py-0.5 rounded-full"
                                >
                                  {cert}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div>
                            <span className="font-bold text-[#0b1c30] block mb-1">
                              Fasilitas Lab Utama:
                            </span>
                            <p className="text-[#444653] leading-relaxed">
                              {major.labs}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
