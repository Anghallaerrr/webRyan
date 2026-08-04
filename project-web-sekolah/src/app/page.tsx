import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import {
  Users,
  Award,
  TrendingUp,
  Building2,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  BookOpen,
  Laptop,
  Cpu,
  Palette,
  Wrench,
  Calendar,
  ChevronRight,
} from "lucide-react";

export default function HomePage() {
  const stats = [
    {
      icon: "groups",
      number: "2,500+",
      label: "Siswa Aktif",
      desc: "Tersebar di 5 konsentrasi keahlian unggulan",
    },
    {
      icon: "person_apron",
      number: "120+",
      label: "Guru & Praktisi",
      desc: "Tenaga pendidik bersertifikasi industri",
    },
    {
      icon: "workspace_premium",
      number: "98%",
      label: "Penyerapan Kerja",
      desc: "Lulusan langsung bekerja & berwirausaha",
    },
    {
      icon: "handshake",
      number: "50+",
      label: "Mitra Industri",
      desc: "Kerjasama Magang & Rekrutmen Kerja",
    },
  ];

  const majors = [
    {
      id: "tkj",
      title: "Teknik Komputer & Jaringan",
      code: "TKJ",
      icon: Laptop,
      desc: "Penguasaan infrastruktur jaringan, cloud computing, cybersecurity, dan administrasi server berstandar MikroTik & Cisco.",
      tags: ["Cloud Computing", "MikroTik", "Cybersecurity"],
      color: "from-blue-600 to-cyan-500",
    },
    {
      id: "rpl",
      title: "Rekayasa Perangkat Lunak",
      code: "RPL",
      icon: Cpu,
      desc: "Pengembangan aplikasi web, mobile (iOS/Android), AI integration, dan fullstack software engineering berbasis JavaScript & Python.",
      tags: ["Fullstack Dev", "Mobile Apps", "UI/UX"],
      color: "from-[#00288e] to-[#4648d4]",
    },
    {
      id: "dkv",
      title: "Desain Komunikasi Visual",
      code: "DKV",
      icon: Palette,
      desc: "Industri kreatif, 3D animation, motion graphics, branding visual, dan video production menggunakan tools Adobe Creative Cloud.",
      tags: ["3D Animation", "Motion Graphic", "Branding"],
      color: "from-indigo-600 to-purple-600",
    },
    {
      id: "tkr",
      title: "Teknik Kendaraan Ringan",
      code: "TKR",
      icon: Wrench,
      desc: "Spesialisasi otomotif modern, diagnosis kendali elektronik (EFI), sistem kelistrikan mobil, dan teknologi kendaraan listrik (EV).",
      tags: ["EV Technology", "EFI System", "Diagnostic"],
      color: "from-slate-700 to-[#00288e]",
    },
  ];

  const announcements = [
    {
      date: "04 Agustus 2026",
      category: "PPDB 2026",
      title: "Pembukaan Gelombang 1 PPDB Tahun Ajaran 2026/2027",
      desc: "Pendaftaran peserta didik baru resmi dibuka secara online. Dapatkan potongan biaya registrasi untuk 50 pendaftar pertama.",
    },
    {
      date: "01 Agustus 2026",
      category: "Prestasi",
      title: "Juara 1 LKS Nasional Bidang Cloud Computing & Web Technologies",
      desc: "Tim siswa RPL & TKJ SMK Unggul kembali mengukir prestasi gemilang di kompetisi vokasi tingkat nasional.",
    },
    {
      date: "25 Juli 2026",
      category: "Kerjasama",
      title: "Penandatanganan MoU Kelas Industri dengan Telkom & Google Cloud",
      desc: "Program magang langsung berbayar dan sertifikasi internasional gratis bagi seluruh siswa tingkat akhir.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#f8f9ff]">
      <Navbar />

      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="relative min-h-[800px] flex items-center justify-center overflow-hidden">
          {/* Background overlay */}
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-r from-[#00288e]/90 via-[#1e40af]/80 to-[#4648d4]/70 mix-blend-multiply z-10" />
            <img
              src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1920&q=80"
              alt="Kampus Modern SMK Unggul"
              className="w-full h-full object-cover object-center scale-105 transition-transform duration-1000"
            />
          </div>

          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-8 text-center pt-16 pb-20">
            <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-semibold mb-6 border border-white/30 shadow-lg">
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>SMK Pusat Keunggulan Berstandar Internasional</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight tracking-tight drop-shadow-md">
              Membentuk Generasi Unggul <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 via-white to-indigo-200">
                & Berkarakter Industri
              </span>
            </h1>

            <p className="text-base sm:text-lg text-blue-50 mb-10 max-w-3xl mx-auto leading-relaxed font-normal">
              Sekolah Menengah Kejuruan Pusat Keunggulan dengan kurikulum berbasis industri. Kami menyiapkan siswa dengan keahlian teknis unggul, sertifikasi internasional, dan jaminan karir masa depan.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/admissions"
                className="w-full sm:w-auto px-8 py-4 bg-white text-[#00288e] rounded-full font-bold text-sm hover:bg-blue-50 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <span>Daftar PPDB Online</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/majors"
                className="w-full sm:w-auto px-8 py-4 bg-white/10 backdrop-blur-md border border-white/40 text-white rounded-full font-bold text-sm hover:bg-white/20 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <span>Jelajahi Jurusan</span>
                <BookOpen className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Bento Grid Stats Section */}
        <section className="py-16 bg-[#ffffff] -mt-12 relative z-20 rounded-t-[2.5rem] shadow-[0_-10px_30px_rgba(0,0,0,0.03)] border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((item, idx) => (
                <div
                  key={idx}
                  className="glass-panel p-6 rounded-2xl border border-[#dce9ff] bg-[#eff4ff]/60 hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#00288e]/10 flex items-center justify-center text-[#00288e] mb-4 group-hover:bg-[#00288e] group-hover:text-white transition-all">
                    <span className="material-symbols-outlined text-2xl">
                      {item.icon}
                    </span>
                  </div>
                  <h3 className="text-3xl font-extrabold text-[#00288e] mb-1">
                    {item.number}
                  </h3>
                  <p className="text-sm font-bold text-[#0b1c30] mb-1">
                    {item.label}
                  </p>
                  <p className="text-xs text-[#444653] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Majors Section */}
        <section className="py-20 bg-[#f8f9ff]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-xs font-bold text-[#4648d4] tracking-widest uppercase bg-[#e1e0ff] px-3 py-1 rounded-full">
                Konsentrasi Keahlian
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b1c30] mt-3 mb-4">
                Pilih Jurusan Masa Depanmu
              </h2>
              <p className="text-sm sm:text-base text-[#444653]">
                Seluruh program keahlian dirancang bersama mitra dunia usaha & industri (DUDI) untuk memastikan kelulusan siap kerja.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {majors.map((major) => {
                const IconComponent = major.icon;
                return (
                  <div
                    key={major.id}
                    className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between group"
                  >
                    <div className="p-8">
                      <div className="flex items-center justify-between mb-6">
                        <div className={`p-4 rounded-2xl bg-gradient-to-r ${major.color} text-white shadow-md`}>
                          <IconComponent className="w-7 h-7" />
                        </div>
                        <span className="text-xs font-bold text-[#00288e] bg-[#eff4ff] border border-[#dce9ff] px-3 py-1 rounded-full">
                          Kode: {major.code}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-[#0b1c30] mb-3 group-hover:text-[#00288e] transition-colors">
                        {major.title}
                      </h3>
                      <p className="text-sm text-[#444653] leading-relaxed mb-6">
                        {major.desc}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {major.tags.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="text-xs bg-[#eff4ff] text-[#1e40af] font-medium px-3 py-1 rounded-lg"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="px-8 py-4 bg-[#f8f9ff] border-t border-gray-100 flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#444653]">
                        Fasilitas Lab Standar Industri
                      </span>
                      <Link
                        href={`/majors#${major.id}`}
                        className="text-xs font-bold text-[#00288e] flex items-center gap-1 hover:gap-2 transition-all"
                      >
                        Detail Jurusan
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-12 text-center">
              <Link
                href="/majors"
                className="inline-flex items-center gap-2 bg-[#00288e] text-white px-8 py-3.5 rounded-full text-sm font-semibold hover:bg-[#1e40af] transition-all shadow-md"
              >
                <span>Lihat Semua Kurikulum & Kurikulum Jurusan</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Announcements & Timeline */}
        <section className="py-20 bg-white border-y border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-14">
              <div>
                <span className="text-xs font-bold text-[#4648d4] tracking-widest uppercase bg-[#e1e0ff] px-3 py-1 rounded-full">
                  Informasi Terkini
                </span>
                <h2 className="text-3xl font-extrabold text-[#0b1c30] mt-3">
                  Pengumuman & Berita Sekolah
                </h2>
              </div>
              <p className="text-sm text-[#444653] max-w-md mt-2 md:mt-0">
                Update terbaru seputar agenda sekolah, prestasi peserta didik, dan program beasiswa industri.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {announcements.map((item, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl border border-gray-100 bg-[#f8f9ff] hover:bg-white hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-[#757684] mb-3">
                      <span className="flex items-center gap-1 font-medium text-[#1e40af]">
                        <Calendar className="w-3.5 h-3.5" />
                        {item.date}
                      </span>
                      <span className="bg-[#e5eeff] text-[#00288e] px-2.5 py-0.5 rounded-full font-semibold">
                        {item.category}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-[#0b1c30] mb-2 leading-snug hover:text-[#00288e] cursor-pointer">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#444653] leading-relaxed mb-4">
                      {item.desc}
                    </p>
                  </div>
                  <button className="text-xs font-bold text-[#00288e] flex items-center gap-1 hover:underline">
                    Baca Selengkapnya
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action Banner (PPDB) */}
        <section className="py-20 bg-gradient-to-r from-[#00288e] via-[#1e40af] to-[#4648d4] text-white relative overflow-hidden">
          <div className="max-w-5xl mx-auto px-4 sm:px-8 text-center relative z-10">
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-6">
              Siap Menjadi Bagian dari Generasi Unggul?
            </h2>
            <p className="text-base text-blue-100 max-w-2xl mx-auto mb-8 leading-relaxed">
              Penerimaan Peserta Didik Baru (PPDB) Tahun Ajaran 2026/2027 telah dibuka. Dapatkan kuota beasiswa prestasi & bebas biaya pendaftaran.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/admissions"
                className="px-8 py-4 bg-white text-[#00288e] rounded-full font-bold text-sm hover:bg-blue-50 hover:shadow-xl transition-all"
              >
                Daftar PPDB Online Sekarang
              </Link>
              <Link
                href="/design-system"
                className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/30 text-white rounded-full font-bold text-sm hover:bg-white/20 transition-all"
              >
                Lihat Design System & Token
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
