"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  MessageSquare,
  HelpCircle,
  ChevronDown,
  CheckCircle2,
  Sparkles,
  Search,
  Building2,
} from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    department: "PPDB",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [faqSearch, setFaqSearch] = useState("");

  const faqs = [
    {
      q: "Kapan jadwal pendaftaran PPDB Gelombang 1 dibuka?",
      a: "Pendaftaran PPDB Gelombang 1 dibuka mulai tanggal 1 Agustus 2026 hingga 31 Agustus 2026 secara online melalui portal PPDB SMK Unggul.",
    },
    {
      q: "Apa saja syarat utama pendaftaran peserta didik baru?",
      a: "Persyaratan umum meliputi Scan Ijazah/SKL SMP/MTs, Scan Kartu Keluarga & Akta Kelahiran, Pas Foto 3x4 (Background Merah), serta Sertifikat Prestasi (jika ada).",
    },
    {
      q: "Apakah ada beasiswa potongan biaya pendidikan?",
      a: "Ya! Kami menyediakan beasiswa potongan SPP hingga 100% bagi peraih juara minimal tingkat kota/kabupaten dan beasiswa khusus bagi siswa berprestasi akademik.",
    },
    {
      q: "Apakah lulusan SMK Unggul dijamin kerja?",
      a: "SMK Unggul memiliki kemitraan dengan 50+ perusahaan industri (Toyota, AWS, Cisco, Tokopedia) yang mengadakan rekrutmen khusus untuk siswa tingkat akhir.",
    },
    {
      q: "Bagaimana cara melakukan tes seleksi masuk?",
      a: "Tes seleksi meliputi Tes Minat & Bakat Online serta Wawancara Motivasi yang dapat dilaksanakan secara daring maupun luring di kampus sekolah.",
    },
  ];

  const filteredFaqs = faqs.filter(
    (f) =>
      f.q.toLowerCase().includes(faqSearch.toLowerCase()) ||
      f.a.toLowerCase().includes(faqSearch.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9ff] text-[#0b1c30] flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 pt-28 pb-20">
        {/* Header Hero */}
        <section className="max-w-7xl mx-auto px-4 sm:px-8 mb-16">
          <div className="bg-[#0b1c30] rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden border border-[#213145] shadow-2xl">
            <div className="max-w-3xl relative z-10 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1e40af]/50 border border-[#a8b8ff]/30 text-xs font-semibold text-[#a8b8ff]">
                <MessageSquare className="w-4 h-4" />
                <span>Pusat Layanan Informasi</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                Hubungi Kami & Layanan Konsultasi Pendidikan
              </h1>
              <p className="text-[#c4c5d5] text-sm sm:text-base leading-relaxed">
                Tim administrasi dan konselor PPDB SMK Unggul siap melayani pertanyaan seputar pendaftaran, informasi jurusan, serta jadwal open house.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Info Cards + Form */}
        <section className="max-w-7xl mx-auto px-4 sm:px-8 mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Info Cards Column */}
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4">
                <div className="flex items-center gap-3 text-[#00288e]">
                  <div className="p-3 bg-[#eff4ff] rounded-xl">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-[#0b1c30]">Lokasi Kampus Utama</h3>
                    <p className="text-xs text-[#757684]">Jakarta Selatan, Indonesia</p>
                  </div>
                </div>
                <p className="text-xs text-[#444653] leading-relaxed">
                  Jl. Pendidikan Vokasi No. 100, Kebayoran Baru, Jakarta Selatan, 12150.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4">
                <div className="flex items-center gap-3 text-[#00288e]">
                  <div className="p-3 bg-[#eff4ff] rounded-xl">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-[#0b1c30]">Telepon & WhatsApp</h3>
                    <p className="text-xs text-[#757684]">Fast Response Layanan PPDB</p>
                  </div>
                </div>
                <div className="text-xs text-[#444653] space-y-1">
                  <p>Call Center: (021) 7890-1234</p>
                  <p>WhatsApp Hotline: +62 812-3456-7890</p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4">
                <div className="flex items-center gap-3 text-[#00288e]">
                  <div className="p-3 bg-[#eff4ff] rounded-xl">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-[#0b1c30]">Jam Operasional Layanan</h3>
                    <p className="text-xs text-[#757684]">Sekretariat & PTSP</p>
                  </div>
                </div>
                <div className="text-xs text-[#444653] space-y-1">
                  <p>Senin - Jumat: 07.30 - 16.00 WIB</p>
                  <p>Sabtu: 08.00 - 13.00 WIB</p>
                  <p className="text-red-500 font-medium">Minggu & Hari Libur: Tutup</p>
                </div>
              </div>
            </div>

            {/* Interactive Form */}
            <div className="lg:col-span-2">
              <div className="bg-white p-8 sm:p-10 rounded-3xl border border-gray-200 shadow-lg space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-[#00288e]">Kirim Pesan atau Pertanyaan</h2>
                  <p className="text-xs text-[#757684] mt-1">
                    Isi formulir di bawah ini untuk terhubung dengan unit kerja yang dituju.
                  </p>
                </div>

                {submitted ? (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center space-y-3">
                    <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
                    <h3 className="text-lg font-bold text-emerald-800">Pesan Terkirim!</h3>
                    <p className="text-xs text-emerald-700 max-w-md mx-auto">
                      Terima kasih telah menghubungi kami. Tim Sekretariat SMK Unggul akan membalas pesan Anda ke email ({formData.email}) dalam 1x24 jam kerja.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="px-6 py-2 rounded-full bg-[#00288e] text-white text-xs font-semibold mt-4"
                    >
                      Kirim Pesan Lain
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-[#0b1c30] mb-1.5">
                          Nama Lengkap *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Contoh: Ahmad Fauzi"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full bg-[#f8f9ff] border border-gray-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-[#00288e]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#0b1c30] mb-1.5">
                          Email Aktif *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="nama@email.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full bg-[#f8f9ff] border border-gray-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-[#00288e]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-[#0b1c30] mb-1.5">
                          Nomor HP / WhatsApp
                        </label>
                        <input
                          type="tel"
                          placeholder="08123456789"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full bg-[#f8f9ff] border border-gray-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-[#00288e]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#0b1c30] mb-1.5">
                          Tujuan Unit Kerja *
                        </label>
                        <select
                          value={formData.department}
                          onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                          className="w-full bg-[#f8f9ff] border border-gray-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-[#00288e]"
                        >
                          <option value="PPDB">Panitia PPDB Online</option>
                          <option value="Kurikulum">Bidang Kurikulum & Akademik</option>
                          <option value="Industri">Hubungan Industri & PKL</option>
                          <option value="Umum">Informasi Umum & Hubungan Masyarakat</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#0b1c30] mb-1.5">
                        Pesan / Pertanyaan *
                      </label>
                      <textarea
                        rows={4}
                        required
                        placeholder="Tuliskan pertanyaan atau keperluan Anda di sini..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full bg-[#f8f9ff] border border-gray-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-[#00288e]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-xl bg-[#00288e] text-white font-bold text-xs hover:bg-[#1e40af] transition-all flex items-center justify-center gap-2 shadow-md"
                    >
                      <Send className="w-4 h-4" />
                      <span>Kirim Pesan Sekarang</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Accordion Section */}
        <section className="max-w-4xl mx-auto px-4 sm:px-8">
          <div className="text-center space-y-3 mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#00288e]">
              Pertanyaan Sering Diajukan (FAQ)
            </h2>
            <p className="text-xs sm:text-sm text-[#757684]">
              Jawaban cepat untuk hal-hal yang paling sering ditanyakan oleh calon siswa dan orang tua.
            </p>

            <div className="relative max-w-md mx-auto pt-2">
              <Search className="w-4 h-4 text-gray-400 absolute left-4 top-5" />
              <input
                type="text"
                placeholder="Cari FAQ..."
                value={faqSearch}
                onChange={(e) => setFaqSearch(e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-2xl pl-10 pr-4 py-2.5 text-xs focus:outline-none focus:border-[#00288e]"
              />
            </div>
          </div>

          <div className="space-y-4">
            {filteredFaqs.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <div
                  key={i}
                  className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm transition-all"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-sm text-[#0b1c30] hover:text-[#00288e]"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#00288e] shrink-0 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 text-xs text-[#444653] leading-relaxed border-t border-gray-100 pt-3">
                      {faq.a}
                    </div>
                  )}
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
