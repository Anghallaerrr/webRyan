"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import {
  Search,
  Calendar,
  User,
  Tag,
  ArrowRight,
  TrendingUp,
  Award,
  Sparkles,
  Share2,
  Bookmark,
  X,
  ChevronRight,
  Clock,
  Eye,
} from "lucide-react";

interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: "Prestasi" | "Akademik" | "PPDB" | "Industri" | "Kegiatan";
  date: string;
  author: string;
  authorRole: string;
  readTime: string;
  views: number;
  featured?: boolean;
  imageBg: string;
  tags: string[];
}

export default function NewsPage() {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedArticle, setSelectedArticle] = useState<NewsItem | null>(null);

  const newsData: NewsItem[] = [
    {
      id: "news-1",
      title: "SMK Unggul Raih Juara 1 LKS Nasional Bidang Cloud Computing & Web Tech 2026",
      excerpt:
        "Tim siswa RPL dan TKJ berhasil meraih medali emas pada Lomba Kompetensi Siswa (LKS) Tingkat Nasional 2026 yang diselenggarakan di Surabaya.",
      content:
        "Prestasi membanggakan kembali diukir oleh siswa-siswi SMK Unggul Indonesia. Dalam ajang Lomba Kompetensi Siswa (LKS) SMK Tingkat Nasional ke-34 Tahun 2026, kontingen SMK Unggul berhasil menyabet Juara 1 (Medali Emas) pada cabang perlombaan Cloud Computing dan Web Technologies.\n\nPerwakilan siswa yakni Ahmad Rifai (Siswa Class RPL XII) dan Farhan Naufal (Siswa Class TKJ XII) menunjukkan performa luar biasa dalam mengonfigurasi infrastruktur AWS Cloud serta membangun aplikasi web microservices skala enterprise hanya dalam waktu 6 jam perlombaan.\n\nKepala Sekolah SMK Unggul menyampaikan apresiasi setinggi-tingginya kepada para pembimbing, mitra industri (AWS & Google Cloud Academy), serta seluruh civitas akademika yang telah mendukung penuh proses persiapan kontingen sejak 6 bulan lalu.",
      category: "Prestasi",
      date: "02 Agustus 2026",
      author: "Dra. Hajah Rahmawati, M.Pd",
      authorRole: "Humas & Publikasi SMK",
      readTime: "4 mnt baca",
      views: 1420,
      featured: true,
      imageBg: "from-blue-700 via-indigo-800 to-[#00288e]",
      tags: ["LKS 2026", "Cloud Computing", "Prestasi National", "RPL & TKJ"],
    },
    {
      id: "news-2",
      title: "Penandatanganan MoU Kelas Industri dengan PT Toyota-Astra Motor",
      excerpt:
        "Kerja sama ini mencakup keselarasan kurikulum otomotif modern, hibah unit latihan EV (Electric Vehicle), dan jaminan rekrutmen lulusan TKR.",
      content:
        "SMK Unggul Indonesia resmi memperpanjang dan meningkatkan status kemitraan dengan PT Toyota-Astra Motor (TAM) melalui peresmian 'Toyota Technical Education Program (TTEP) Class'.\n\nDalam kerja sama ini, Toyota memberikan hibah berupa 2 unit mesin EFI generasi terbaru, 1 paket simulator baterai Electric Vehicle (EV), serta perangkat diagnostic OBD-II terbaru. Pembelajaran di jurusan TKR SMK Unggul kini 100% tersertifikasi standar kualifikasi teknisi resmi Toyota.",
      category: "Industri",
      date: "28 Juli 2026",
      author: "Bambang Sujipto, S.T.",
      authorRole: "Kepala Kaprodi Otomotif",
      readTime: "3 mnt baca",
      views: 980,
      featured: true,
      imageBg: "from-slate-800 via-blue-900 to-indigo-950",
      tags: ["Kerjasama Industri", "Toyota Astra", "TKR", "Kelas Industri"],
    },
    {
      id: "news-3",
      title: "Jadwal Gelombang 1 PPDB Online TA 2026/2027 Resmi Dibuka",
      excerpt:
        "Pendaftaran calon siswa baru dibuka mulai 1 Agustus hingga 31 Agustus 2026. Tersedia beasiswa bagi siswa berprestasi akademik & non-akademik.",
      content:
        "Panitia Penerimaan Peserta Didik Baru (PPDB) SMK Unggul mengumumkan bahwa jalur pendaftaran Gelombang 1 resmi dibuka. Calon peserta didik dapat mendaftar secara penuh melalui portal PPDB Online.\n\nTahun ajaran ini SMK Unggul menyediakan 5 program keahlian unggulan yaitu TKJ, RPL, DKV, TKR, dan Mekatronika dengan total kuota 900 siswa. Beasiswa potongan SPP hingga 100% tersedia untuk pemegang sertifikat prestasi minimal tingkat kota/kabupaten.",
      category: "PPDB",
      date: "01 Agustus 2026",
      author: "Panitia PPDB 2026",
      authorRole: "Sekretariat PPDB",
      readTime: "2 mnt baca",
      views: 3100,
      featured: false,
      imageBg: "from-emerald-700 to-teal-900",
      tags: ["PPDB 2026", "Informasi Pendaftaran", "Beasiswa"],
    },
    {
      id: "news-4",
      title: "Workshop UI/UX Design & Prototyping Bersama Senior Product Designer Tokopedia",
      excerpt:
        "Siswa DKV dan RPL mendapatkan kesempatan belajar langsung tentang Design System, Wireframing, dan Design Thinking di dunia kerja industri tech.",
      content:
        "Sebanyak 150 siswa dari jurusan DKV dan RPL mengikuti workshop eksklusif 'Building Product with Design System' yang dibawakan langsung oleh Bapak Kevin Ardiansyah, Lead Product Designer Tokopedia.\n\nDalam workshop ini, para siswa mempraktikkan alur kerja perancangan antarmuka pengguna berbasis komponen fungsional di Figma dan menerapkannya dalam proyek aplikasi sekolah.",
      category: "Akademik",
      date: "24 Juli 2026",
      author: "Siti Sarah, S.Sn.",
      authorRole: "Kaprodi DKV",
      readTime: "5 mnt baca",
      views: 760,
      featured: false,
      imageBg: "from-purple-700 to-indigo-900",
      tags: ["Workshop", "UI/UX", "DKV", "Tokopedia"],
    },
    {
      id: "news-5",
      title: "Tim Robotik SMK Unggul Lolos ke Babak Final Indonesia Robotics Olympiad",
      excerpt:
        "Robot autonomous karya siswa jurusan Mekatronika berhasil menembus babak final kategori Autonomous Line Follower & Maze Solving.",
      content:
        "Kabar gembira datang dari Tim Robotik SMK Unggul yang berhasil lolos ke babak final Indonesia Robotics Olympiad (IRO) 2026. Robot buatan mereka memadukan sensor lidar, mikrokolntroler STM32, dan algoritma PID tuning canggih.",
      category: "Prestasi",
      date: "19 Juli 2026",
      author: "Ir. Hendra Gunawan",
      authorRole: "Pembina Ekstrakurikuler Robotik",
      readTime: "3 mnt baca",
      views: 1120,
      featured: false,
      imageBg: "from-amber-600 to-orange-800",
      tags: ["Robotik", "Mekatronika", "Kompetisi"],
    },
    {
      id: "news-6",
      title: "Pelaksanaan Sertifikasi Internasional Cisco CCNA & AWS Cloud Associate",
      excerpt:
        "Ujian sertifikasi internasional digelar di Authorized Testing Center Lab Komputer SMK Unggul dengan kelulusan mencapai 95%.",
      content:
        "Sebagai bagian dari komitmen mencetak lulusan berstandar global, SMK Unggul kembali menggelar sertifikasi internasional Cisco Certified Network Associate (CCNA) dan AWS Certified Cloud Practitioner untuk siswa tingkat akhir jurusan TKJ.",
      category: "Akademik",
      date: "15 Juli 2026",
      author: "Dedi Kurniawan, M.Kom",
      authorRole: "Kaprodi TKJ",
      readTime: "4 mnt baca",
      views: 890,
      featured: false,
      imageBg: "from-blue-800 to-[#00288e]",
      tags: ["Cisco CCNA", "AWS Sertifikasi", "TKJ"],
    },
  ];

  const categories = ["Semua", "Prestasi", "Akademik", "PPDB", "Industri", "Kegiatan"];

  const filteredNews = newsData.filter((item) => {
    const matchesCategory = activeCategory === "Semua" || item.category === activeCategory;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const featuredNews = newsData.filter((item) => item.featured);

  return (
    <div className="min-h-screen bg-[#f8f9ff] text-[#0b1c30] flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 pt-28 pb-20">
        {/* Header Hero */}
        <section className="max-w-7xl mx-auto px-4 sm:px-8 mb-12">
          <div className="bg-gradient-to-br from-[#00288e] via-[#1e40af] to-[#4648d4] rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-2xl">
            <div className="absolute -right-16 -bottom-16 w-80 h-80 bg-white/10 rounded-full blur-3xl pointer-events-none" />
            <div className="max-w-3xl relative z-10 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-xs font-semibold tracking-wide uppercase">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>Portal Kabar & Informasi</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                Berita, Prestasi & Pengumuman Resmi SMK Unggul
              </h1>
              <p className="text-blue-100 text-sm sm:text-base leading-relaxed">
                Dapatkan informasi terkini seputar kegiatan akademik, kejuaraan nasional, kemitraan industri, dan perkembangan pendaftaran siswa baru.
              </p>

              {/* Search Bar */}
              <div className="pt-4 max-w-xl">
                <div className="relative flex items-center">
                  <Search className="w-5 h-5 text-gray-400 absolute left-4 pointer-events-none" />
                  <input
                    type="text"
                    placeholder="Cari berita, kata kunci, atau prestasi..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-white text-[#0b1c30] pl-12 pr-4 py-3.5 rounded-2xl text-sm font-medium focus:outline-none focus:ring-4 focus:ring-blue-300/50 shadow-lg placeholder:text-gray-400"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery("")}
                      className="absolute right-4 text-gray-400 hover:text-gray-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured News Carousel / Highlight Grid */}
        {!searchQuery && activeCategory === "Semua" && (
          <section className="max-w-7xl mx-auto px-4 sm:px-8 mb-16">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-[#00288e]" />
                <h2 className="text-xl sm:text-2xl font-bold text-[#00288e]">
                  Berita Utama & Sorotan
                </h2>
              </div>
              <span className="text-xs text-[#757684]">Update Harian</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {featuredNews.map((news) => (
                <div
                  key={news.id}
                  onClick={() => setSelectedArticle(news)}
                  className="group cursor-pointer bg-white rounded-3xl overflow-hidden border border-[#dce9ff] shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                >
                  <div className={`p-8 bg-gradient-to-br ${news.imageBg} text-white min-h-[220px] flex flex-col justify-between relative`}>
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold border border-white/30">
                        {news.category}
                      </span>
                      <span className="text-xs text-white/80 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {news.readTime}
                      </span>
                    </div>

                    <div>
                      <span className="text-xs text-blue-200 block mb-1">{news.date}</span>
                      <h3 className="text-xl sm:text-2xl font-bold group-hover:text-amber-200 transition-colors leading-snug">
                        {news.title}
                      </h3>
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    <p className="text-sm text-[#444653] line-clamp-3 leading-relaxed">
                      {news.excerpt}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {news.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-md bg-[#eff4ff] text-[#00288e] text-xs font-medium"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-[#eff4ff] flex items-center justify-between text-xs text-[#757684]">
                      <div className="flex items-center gap-2">
                        <User className="w-3.5 h-3.5 text-[#00288e]" />
                        <span>{news.author}</span>
                      </div>
                      <span className="font-semibold text-[#00288e] group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                        Baca Selengkapnya <ChevronRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Category Tabs & All News Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            {/* Filter Buttons */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrolling-wrapper">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all shrink-0 ${
                    activeCategory === cat
                      ? "bg-[#00288e] text-white shadow-md"
                      : "bg-white text-[#444653] hover:bg-[#eff4ff] hover:text-[#00288e] border border-gray-200/80"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="text-xs text-[#757684] self-end md:self-auto">
              Menampilkan <span className="font-bold text-[#00288e]">{filteredNews.length}</span> artikel
            </div>
          </div>

          {filteredNews.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-gray-200 max-w-lg mx-auto my-12">
              <Search className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-gray-800 mb-2">Artikel Tidak Ditemukan</h3>
              <p className="text-sm text-gray-500 mb-6">
                Tidak ada berita yang cocok dengan kata kunci kata kunci &quot;{searchQuery}&quot;.
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("Semua");
                }}
                className="px-5 py-2.5 rounded-full bg-[#00288e] text-white text-xs font-semibold"
              >
                Reset Pencarian
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredNews.map((news) => (
                <div
                  key={news.id}
                  onClick={() => setSelectedArticle(news)}
                  className="group cursor-pointer bg-white rounded-2xl border border-gray-200/80 hover:border-[#00288e]/30 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col justify-between"
                >
                  <div className="p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-1 rounded-md bg-[#eff4ff] text-[#00288e] text-xs font-bold">
                        {news.category}
                      </span>
                      <span className="text-xs text-gray-400 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {news.readTime}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-[#0b1c30] group-hover:text-[#00288e] transition-colors leading-snug line-clamp-2">
                      {news.title}
                    </h3>

                    <p className="text-xs text-[#444653] line-clamp-3 leading-relaxed">
                      {news.excerpt}
                    </p>
                  </div>

                  <div className="p-6 pt-0 space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {news.tags.slice(0, 2).map((t) => (
                        <span key={t} className="text-[10px] text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                          #{t}
                        </span>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-400">
                      <span>{news.date}</span>
                      <span className="font-semibold text-[#00288e] group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                        Baca <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Article Detail Modal */}
        {selectedArticle && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
              {/* Modal Header */}
              <div className={`p-8 bg-gradient-to-br ${selectedArticle.imageBg} text-white relative rounded-t-3xl`}>
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-black/30 text-white hover:bg-black/50 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="space-y-3 pr-8">
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold border border-white/30">
                      {selectedArticle.category}
                    </span>
                    <span className="text-xs text-white/80">{selectedArticle.date}</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold leading-snug">
                    {selectedArticle.title}
                  </h2>
                </div>
              </div>

              {/* Modal Content */}
              <div className="p-8 space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-gray-100 text-xs text-gray-500">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-[#00288e]" />
                    <div>
                      <p className="font-bold text-gray-800">{selectedArticle.author}</p>
                      <p>{selectedArticle.authorRole}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4 text-gray-400" />
                      {selectedArticle.readTime}
                    </span>
                    <span className="flex items-center gap-1">
                      <Eye className="w-4 h-4 text-gray-400" />
                      {selectedArticle.views} dibaca
                    </span>
                  </div>
                </div>

                <div className="prose max-w-none text-sm text-[#0b1c30] leading-relaxed whitespace-pre-line space-y-4">
                  {selectedArticle.content}
                </div>

                <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
                  <div className="flex flex-wrap gap-2">
                    {selectedArticle.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-lg bg-[#eff4ff] text-[#00288e] text-xs font-semibold"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => setSelectedArticle(null)}
                    className="px-6 py-2.5 rounded-full bg-[#00288e] text-white text-xs font-semibold hover:bg-[#1e40af] transition-colors"
                  >
                    Tutup Artikel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
