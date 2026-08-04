"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useState } from "react";
import {
  User,
  BookOpen,
  FileCheck,
  CheckCircle2,
  Calendar,
  Search,
  Upload,
  Sparkles,
  ArrowRight,
  ChevronDown,
  Info,
  ShieldCheck,
} from "lucide-react";

export default function AdmissionsPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [regId, setRegId] = useState("");

  // Form State
  const [formData, setFormData] = useState({
    fullName: "",
    nik: "",
    nisn: "",
    email: "",
    phone: "",
    originSchool: "",
    firstChoice: "rpl",
    secondChoice: "tkj",
    mathScore: "88",
    scienceScore: "85",
    indonesianScore: "90",
    englishScore: "86",
  });

  // Status Lookup State
  const [searchRegCode, setSearchRegCode] = useState("");
  const [lookupResult, setLookupResult] = useState<null | {
    found: boolean;
    name?: string;
    major?: string;
    status?: string;
  }>(null);

  const steps = [
    { number: 1, title: "Data Diri", icon: User },
    { number: 2, title: "Pilihan Jurusan", icon: BookOpen },
    { number: 3, title: "Nilai Rapor", icon: FileCheck },
    { number: 4, title: "Konfirmasi", icon: CheckCircle2 },
  ];

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    const generatedId = `PPDB-2026-${Math.floor(100000 + Math.random() * 900000)}`;
    setRegId(generatedId);
    setSubmitted(true);
  };

  const handleLookup = () => {
    if (!searchRegCode.trim()) return;
    setLookupResult({
      found: true,
      name: "Ahmad Rizky Pratama",
      major: "Rekayasa Perangkat Lunak (RPL)",
      status: "BERKAS DITERIMA - MENUNGGU JADWAL TES WAWANCARA",
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f8f9ff]">
      <Navbar />

      <main className="flex-1 pt-20">
        {/* Header */}
        <section className="bg-gradient-to-r from-[#00288e] via-[#1e40af] to-[#4648d4] text-white py-16 px-4 sm:px-8">
          <div className="max-w-7xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 py-1 px-3 rounded-full bg-white/20 text-white text-xs font-semibold mb-4 border border-white/30">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>PPDB Online T.A 2026/2027</span>
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold mb-4">
              Pendaftaran Peserta Didik Baru
            </h1>
            <p className="text-base sm:text-lg text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Bergabunglah dengan SMK Unggul Indonesia. Proses pendaftaran mudah, transparan, dan dapat diakses 24/7 dari manapun.
            </p>
          </div>
        </section>

        {/* Timeline Schedule */}
        <section className="py-12 bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-8">
            <h2 className="text-center text-xl font-bold text-[#0b1c30] mb-8">
              Jadwal Gelombang Pendaftaran
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-[#eff4ff] border-2 border-[#1e40af] relative">
                <span className="absolute -top-3 right-4 bg-[#1e40af] text-white text-[10px] font-extrabold px-3 py-0.5 rounded-full uppercase">
                  Sedang Berlangsung
                </span>
                <div className="flex items-center gap-3 text-[#00288e] font-bold mb-2">
                  <Calendar className="w-5 h-5" />
                  <span>Gelombang 1 (Jalur Beasiswa)</span>
                </div>
                <p className="text-sm font-semibold text-[#0b1c30]">01 Juni - 15 Juli 2026</p>
                <p className="text-xs text-[#444653] mt-2">
                  Potongan DSP 50% & Beasiswa Bebas SPP 1 Tahun untuk 50 Pendaftar Pertama.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#f8f9ff] border border-gray-200">
                <div className="flex items-center gap-3 text-[#757684] font-bold mb-2">
                  <Calendar className="w-5 h-5" />
                  <span>Gelombang 2 (Jalur Reguler)</span>
                </div>
                <p className="text-sm font-semibold text-[#0b1c30]">16 Juli - 20 Agustus 2026</p>
                <p className="text-xs text-[#444653] mt-2">
                  Seleksi berdasarkan Nilai Rapor & Tes Potensi Akademik Online.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#f8f9ff] border border-gray-200">
                <div className="flex items-center gap-3 text-[#757684] font-bold mb-2">
                  <FileCheck className="w-5 h-5" />
                  <span>Pengumuman & Daftar Ulang</span>
                </div>
                <p className="text-sm font-semibold text-[#0b1c30]">25 Agustus 2026</p>
                <p className="text-xs text-[#444653] mt-2">
                  Pengumuman kelulusan dapat dicek langsung melalui portal ini.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Main Section: Form & Status Checker */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Form Column */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-3xl border border-gray-200 shadow-xl overflow-hidden">
                {/* Step Indicator */}
                <div className="bg-[#00288e] p-6 text-white">
                  <div className="flex items-center justify-between">
                    {steps.map((step) => {
                      const IconComp = step.icon;
                      const isCompleted = currentStep > step.number;
                      const isCurrent = currentStep === step.number;
                      return (
                        <div
                          key={step.number}
                          className="flex flex-col items-center gap-2 relative z-10"
                        >
                          <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                              isCurrent
                                ? "bg-white text-[#00288e] shadow-lg scale-110"
                                : isCompleted
                                ? "bg-emerald-400 text-white"
                                : "bg-white/20 text-white"
                            }`}
                          >
                            {isCompleted ? (
                              <CheckCircle2 className="w-5 h-5" />
                            ) : (
                              <IconComp className="w-5 h-5" />
                            )}
                          </div>
                          <span className="text-[11px] font-semibold hidden sm:block">
                            {step.title}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Form Content */}
                <div className="p-8">
                  {submitted ? (
                    <div className="text-center py-10 space-y-6">
                      <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                        <CheckCircle2 className="w-12 h-12" />
                      </div>
                      <h2 className="text-2xl font-extrabold text-[#0b1c30]">
                        Pendaftaran Berhasil Terkirim!
                      </h2>
                      <div className="bg-[#eff4ff] border border-[#dce9ff] p-6 rounded-2xl max-w-md mx-auto">
                        <p className="text-xs text-[#444653] uppercase font-bold mb-1">
                          Nomor Registrasi PPDB Anda:
                        </p>
                        <p className="text-2xl font-mono font-extrabold text-[#00288e] tracking-wider">
                          {regId}
                        </p>
                        <p className="text-xs text-[#757684] mt-2">
                          Simpan nomor registrasi ini untuk mengecek status seleksi.
                        </p>
                      </div>
                      <p className="text-sm text-[#444653]">
                        Bukti pendaftaran telah dikirim ke email <strong>{formData.email || "calon_siswa@gmail.com"}</strong>.
                      </p>
                      <button
                        onClick={() => {
                          setSubmitted(false);
                          setCurrentStep(1);
                        }}
                        className="px-6 py-2.5 bg-[#00288e] text-white text-xs font-bold rounded-full hover:bg-[#1e40af]"
                      >
                        Isi Formulir Baru
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmitForm}>
                      {/* Step 1: Data Diri */}
                      {currentStep === 1 && (
                        <div className="space-y-6">
                          <h3 className="text-lg font-bold text-[#0b1c30]">
                            Langkah 1: Identitas Calon Siswa
                          </h3>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-xs font-bold text-[#0b1c30] mb-2">
                                Nama Lengkap (Sesuai Ijazah) *
                              </label>
                              <input
                                type="text"
                                name="fullName"
                                required
                                placeholder="Contoh: Budi Santoso"
                                value={formData.fullName}
                                onChange={handleInputChange}
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm focus:border-[#00288e] focus:ring-2 focus:ring-[#00288e]/20 outline-none"
                              />
                            </div>

                            <div>
                              <label className="block text-xs font-bold text-[#0b1c30] mb-2">
                                NISN (Nomor Induk Siswa Nasional) *
                              </label>
                              <input
                                type="text"
                                name="nisn"
                                required
                                placeholder="10 digit NISN"
                                value={formData.nisn}
                                onChange={handleInputChange}
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm focus:border-[#00288e] focus:ring-2 focus:ring-[#00288e]/20 outline-none"
                              />
                            </div>

                            <div>
                              <label className="block text-xs font-bold text-[#0b1c30] mb-2">
                                Email WhatsApp/Aktif *
                              </label>
                              <input
                                type="email"
                                name="email"
                                required
                                placeholder="email@gmail.com"
                                value={formData.email}
                                onChange={handleInputChange}
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm focus:border-[#00288e] focus:ring-2 focus:ring-[#00288e]/20 outline-none"
                              />
                            </div>

                            <div>
                              <label className="block text-xs font-bold text-[#0b1c30] mb-2">
                                No. HP / WhatsApp Siswa/Orang Tua *
                              </label>
                              <input
                                type="tel"
                                name="phone"
                                required
                                placeholder="081234567890"
                                value={formData.phone}
                                onChange={handleInputChange}
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm focus:border-[#00288e] focus:ring-2 focus:ring-[#00288e]/20 outline-none"
                              />
                            </div>

                            <div className="sm:col-span-2">
                              <label className="block text-xs font-bold text-[#0b1c30] mb-2">
                                Sekolah Asal (SMP / MTs) *
                              </label>
                              <input
                                type="text"
                                name="originSchool"
                                required
                                placeholder="SMP Negeri 1 Jakarta"
                                value={formData.originSchool}
                                onChange={handleInputChange}
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm focus:border-[#00288e] focus:ring-2 focus:ring-[#00288e]/20 outline-none"
                              />
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Step 2: Pilihan Jurusan */}
                      {currentStep === 2 && (
                        <div className="space-y-6">
                          <h3 className="text-lg font-bold text-[#0b1c30]">
                            Langkah 2: Peminatan Konsentrasi Keahlian
                          </h3>
                          <div className="space-y-4">
                            <div>
                              <label className="block text-xs font-bold text-[#0b1c30] mb-2">
                                Pilihan Utama Jurusan (Prioritas 1) *
                              </label>
                              <select
                                name="firstChoice"
                                value={formData.firstChoice}
                                onChange={handleInputChange}
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm focus:border-[#00288e] outline-none"
                              >
                                <option value="rpl">Rekayasa Perangkat Lunak (RPL)</option>
                                <option value="tkj">Teknik Komputer & Jaringan (TKJ)</option>
                                <option value="dkv">Desain Komunikasi Visual (DKV)</option>
                                <option value="tkr">Teknik Kendaraan Ringan (TKR)</option>
                                <option value="mechatronics">Teknik Mekatronika & Otomasi</option>
                              </select>
                            </div>

                            <div>
                              <label className="block text-xs font-bold text-[#0b1c30] mb-2">
                                Pilihan Cadangan (Prioritas 2) *
                              </label>
                              <select
                                name="secondChoice"
                                value={formData.secondChoice}
                                onChange={handleInputChange}
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm focus:border-[#00288e] outline-none"
                              >
                                <option value="tkj">Teknik Komputer & Jaringan (TKJ)</option>
                                <option value="rpl">Rekayasa Perangkat Lunak (RPL)</option>
                                <option value="dkv">Desain Komunikasi Visual (DKV)</option>
                                <option value="tkr">Teknik Kendaraan Ringan (TKR)</option>
                                <option value="mechatronics">Teknik Mekatronika & Otomasi</option>
                              </select>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Step 3: Nilai Rapor */}
                      {currentStep === 3 && (
                        <div className="space-y-6">
                          <h3 className="text-lg font-bold text-[#0b1c30]">
                            Langkah 3: Rata-Rata Nilai Rapor Semester 1 - 5
                          </h3>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="block text-xs font-bold text-[#0b1c30] mb-2">
                                Matematika *
                              </label>
                              <input
                                type="number"
                                name="mathScore"
                                value={formData.mathScore}
                                onChange={handleInputChange}
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm focus:border-[#00288e] outline-none"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-bold text-[#0b1c30] mb-2">
                                IPA *
                              </label>
                              <input
                                type="number"
                                name="scienceScore"
                                value={formData.scienceScore}
                                onChange={handleInputChange}
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm focus:border-[#00288e] outline-none"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-bold text-[#0b1c30] mb-2">
                                Bahasa Indonesia *
                              </label>
                              <input
                                type="number"
                                name="indonesianScore"
                                value={formData.indonesianScore}
                                onChange={handleInputChange}
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm focus:border-[#00288e] outline-none"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-bold text-[#0b1c30] mb-2">
                                Bahasa Inggris *
                              </label>
                              <input
                                type="number"
                                name="englishScore"
                                value={formData.englishScore}
                                onChange={handleInputChange}
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm focus:border-[#00288e] outline-none"
                              />
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Step 4: Konfirmasi */}
                      {currentStep === 4 && (
                        <div className="space-y-6">
                          <h3 className="text-lg font-bold text-[#0b1c30]">
                            Langkah 4: Ringkasan & Persetujuan
                          </h3>
                          <div className="bg-[#f8f9ff] p-6 rounded-2xl border border-gray-200 space-y-3 text-sm">
                            <div className="flex justify-between">
                              <span className="text-[#757684]">Nama:</span>
                              <span className="font-bold text-[#0b1c30]">
                                {formData.fullName || "Ahmad Rizky"}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-[#757684]">NISN:</span>
                              <span className="font-bold text-[#0b1c30]">
                                {formData.nisn || "0081234567"}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-[#757684]">Pilihan Jurusan 1:</span>
                              <span className="font-bold text-[#00288e] uppercase">
                                {formData.firstChoice}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-[#757684]">Rata-rata Nilai:</span>
                              <span className="font-bold text-emerald-600">87.25</span>
                            </div>
                          </div>
                          <p className="text-xs text-[#757684]">
                            Dengan menekan tombol Kirim, saya menyatakan bahwa data yang diisikan adalah jujur dan dapat dipertanggungjawabkan.
                          </p>
                        </div>
                      )}

                      {/* Navigation buttons */}
                      <div className="flex justify-between items-center pt-8 border-t border-gray-100">
                        {currentStep > 1 ? (
                          <button
                            type="button"
                            onClick={() => setCurrentStep(currentStep - 1)}
                            className="px-6 py-2.5 rounded-full border border-gray-300 text-xs font-bold text-[#0b1c30] hover:bg-gray-50"
                          >
                            Sebelumnya
                          </button>
                        ) : (
                          <div />
                        )}

                        {currentStep < 4 ? (
                          <button
                            type="button"
                            onClick={() => setCurrentStep(currentStep + 1)}
                            className="px-8 py-3 bg-[#00288e] text-white rounded-full text-xs font-bold hover:bg-[#1e40af] flex items-center gap-2"
                          >
                            <span>Selanjutnya</span>
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        ) : (
                          <button
                            type="submit"
                            className="px-8 py-3 bg-emerald-600 text-white rounded-full text-xs font-bold hover:bg-emerald-700 flex items-center gap-2 shadow-lg"
                          >
                            <span>Kirim Pendaftaran</span>
                            <CheckCircle2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>

            {/* Sidebar Column: Status Checker & FAQ */}
            <div className="space-y-8">
              {/* Lookup Card */}
              <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-md">
                <div className="flex items-center gap-2 text-base font-bold text-[#00288e] mb-4">
                  <Search className="w-5 h-5" />
                  <span>Cek Status Pendaftaran</span>
                </div>
                <p className="text-xs text-[#444653] mb-4">
                  Masukkan nomor registrasi atau NISN untuk melihat hasil verifikasi berkas.
                </p>
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder="Contoh: PPDB-2026-102938"
                    value={searchRegCode}
                    onChange={(e) => setSearchRegCode(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm focus:border-[#00288e] outline-none"
                  />
                  <button
                    onClick={handleLookup}
                    className="w-full py-3 bg-[#00288e] text-white text-xs font-bold rounded-xl hover:bg-[#1e40af] transition-all"
                  >
                    Cari Status
                  </button>
                </div>

                {lookupResult && (
                  <div className="mt-4 p-4 rounded-xl bg-[#eff4ff] border border-[#dce9ff] text-xs space-y-2">
                    <p className="font-bold text-[#0b1c30]">{lookupResult.name}</p>
                    <p className="text-[#4648d4] font-medium">{lookupResult.major}</p>
                    <span className="inline-block bg-emerald-100 text-emerald-800 font-extrabold px-2.5 py-1 rounded-md text-[10px]">
                      {lookupResult.status}
                    </span>
                  </div>
                )}
              </div>

              {/* Bantuan PPDB */}
              <div className="bg-[#0b1c30] text-white rounded-3xl p-6 shadow-md space-y-4">
                <div className="flex items-center gap-2 font-bold text-amber-400">
                  <ShieldCheck className="w-5 h-5" />
                  <span>Layanan Bantuan PPDB</span>
                </div>
                <p className="text-xs text-[#c4c5d5] leading-relaxed">
                  Mengalami kendala saat pengisian formulir? Tim Helpdesk Panitia PPDB siap membantu secara langsung.
                </p>
                <div className="pt-2 text-xs space-y-2 font-semibold">
                  <p className="flex items-center gap-2">
                    <span>WhatsApp Panitia:</span>
                    <span className="text-[#a8b8ff]">0812-9988-7766</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <span>Jam Operasional:</span>
                    <span className="text-[#a8b8ff]">08.00 - 16.00 WIB</span>
                  </p>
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
