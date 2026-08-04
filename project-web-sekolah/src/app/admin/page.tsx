"use client";

import { useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  Users,
  FileCheck,
  CheckCircle,
  Clock,
  AlertCircle,
  Search,
  Filter,
  Download,
  Plus,
  ArrowUpRight,
  TrendingUp,
  Settings,
  LogOut,
  Bell,
  ChevronRight,
  School,
  BookOpen,
} from "lucide-react";

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState("overview");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const kpis = [
    {
      title: "Total Pendaftar PPDB",
      value: "2,845",
      change: "+14% dari minggu lalu",
      icon: Users,
      color: "bg-blue-500",
    },
    {
      title: "Berkas Terverifikasi",
      value: "2,120",
      change: "74.5% dari total",
      icon: FileCheck,
      color: "bg-emerald-500",
    },
    {
      title: "Menunggu Verifikasi",
      value: "485",
      change: "Memerlukan peninjauan",
      icon: Clock,
      color: "bg-amber-500",
    },
    {
      title: "Sisa Kuota Diterima",
      value: "240 Kursi",
      change: "Dari total 900 kapasitas",
      icon: School,
      color: "bg-indigo-500",
    },
  ];

  const applicants = [
    {
      id: "PPDB-2026-00129",
      name: "Budi Pratama",
      school: "SMPN 1 Jakarta",
      major: "Rekayasa Perangkat Lunak (RPL)",
      score: "89.5",
      date: "04 Aug 2026",
      status: "Terverifikasi",
    },
    {
      id: "PPDB-2026-00130",
      name: "Siti Nurhaliza",
      school: "SMPN 4 Jakarta",
      major: "Teknik Komputer & Jaringan (TKJ)",
      score: "87.0",
      date: "04 Aug 2026",
      status: "Pending",
    },
    {
      id: "PPDB-2026-00131",
      name: "Rian Hidayat",
      school: "MTs Negeri 2 Jakarta",
      major: "Desain Komunikasi Visual (DKV)",
      score: "91.2",
      date: "03 Aug 2026",
      status: "Terverifikasi",
    },
    {
      id: "PPDB-2026-00132",
      name: "Dewi Anggraini",
      school: "SMP Al-Azhar",
      major: "Teknik Kendaraan Ringan (TKR)",
      score: "84.8",
      date: "03 Aug 2026",
      status: "Ditolak",
    },
    {
      id: "PPDB-2026-00133",
      name: "Fajar Ramadan",
      school: "SMP N 10 Jakarta",
      major: "Teknik Mekatronika",
      score: "88.4",
      date: "02 Aug 2026",
      status: "Pending",
    },
  ];

  const filteredApplicants = applicants.filter((app) => {
    const matchesSearch =
      app.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === "all" ||
      app.status.toLowerCase() === statusFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  const quotas = [
    { major: "Rekayasa Perangkat Lunak (RPL)", filled: 180, total: 200, percent: 90 },
    { major: "Teknik Komputer & Jaringan (TKJ)", filled: 195, total: 200, percent: 97.5 },
    { major: "Desain Komunikasi Visual (DKV)", filled: 140, total: 150, percent: 93.3 },
    { major: "Teknik Kendaraan Ringan (TKR)", filled: 120, total: 150, percent: 80 },
    { major: "Teknik Mekatronika", filled: 110, total: 120, percent: 91.6 },
  ];

  return (
    <div className="min-h-screen bg-[#f8f9ff] flex">
      {/* Fixed Sidebar */}
      <aside className="w-72 bg-[#0b1c30] text-white flex flex-col justify-between p-6 shrink-0 min-h-screen hidden md:flex border-r border-[#213145]">
        <div className="space-y-8">
          {/* Brand */}
          <Link href="/" className="flex items-center gap-3 font-bold text-lg text-white">
            <div className="p-2 rounded-xl bg-[#1e40af]">
              <span className="material-symbols-outlined text-white text-xl">
                school
              </span>
            </div>
            <span>Admin SMK Portal</span>
          </Link>

          {/* Navigation Links */}
          <nav className="space-y-1">
            <button
              onClick={() => setActiveTab("overview")}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-bold transition-all ${
                activeTab === "overview"
                  ? "bg-[#1e40af] text-white shadow-md"
                  : "text-[#c4c5d5] hover:bg-[#213145]"
              }`}
            >
              <div className="flex items-center gap-3">
                <LayoutDashboard className="w-4 h-4" />
                <span>Dashboard Overview</span>
              </div>
              <ChevronRight className="w-4 h-4 opacity-50" />
            </button>

            <button
              onClick={() => setActiveTab("applicants")}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-bold transition-all ${
                activeTab === "applicants"
                  ? "bg-[#1e40af] text-white shadow-md"
                  : "text-[#c4c5d5] hover:bg-[#213145]"
              }`}
            >
              <div className="flex items-center gap-3">
                <Users className="w-4 h-4" />
                <span>Data Pendaftar</span>
              </div>
              <span className="bg-[#4648d4] text-white px-2 py-0.5 rounded-full text-[10px]">
                485
              </span>
            </button>

            <button
              onClick={() => setActiveTab("quotas")}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-bold transition-all ${
                activeTab === "quotas"
                  ? "bg-[#1e40af] text-white shadow-md"
                  : "text-[#c4c5d5] hover:bg-[#213145]"
              }`}
            >
              <div className="flex items-center gap-3">
                <BookOpen className="w-4 h-4" />
                <span>Kuota Jurusan</span>
              </div>
            </button>

            <Link
              href="/design-system"
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold text-[#c4c5d5] hover:bg-[#213145] transition-all"
            >
              <Settings className="w-4 h-4" />
              <span>Design System Tokens</span>
            </Link>
          </nav>
        </div>

        {/* User profile footer */}
        <div className="pt-6 border-t border-[#213145] flex items-center justify-between text-xs">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#1e40af] flex items-center justify-center font-bold text-white">
              AD
            </div>
            <div>
              <p className="font-bold text-white">Admin Panitia</p>
              <p className="text-[#757684] text-[10px]">admin@smkunggul.sch.id</p>
            </div>
          </div>
          <Link href="/" className="text-[#757684] hover:text-white">
            <LogOut className="w-4 h-4" />
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 lg:p-10 overflow-y-auto">
        {/* Top Navbar */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-extrabold text-[#0b1c30]">
              Dashboard Panitia PPDB
            </h1>
            <p className="text-xs text-[#444653] mt-1">
              Portal Manajemen Pendaftaran Peserta Didik Baru SMK Unggul 2026
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button className="p-2.5 rounded-xl bg-white border border-gray-200 text-[#0b1c30] hover:bg-gray-50 relative">
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500" />
            </button>
            <button className="flex items-center gap-2 bg-[#00288e] text-white px-4 py-2.5 rounded-xl text-xs font-bold hover:bg-[#1e40af] shadow-md">
              <Download className="w-4 h-4" />
              <span>Export Excel Data</span>
            </button>
          </div>
        </header>

        {/* KPI Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {kpis.map((kpi, idx) => {
            const IconComp = kpi.icon;
            return (
              <div
                key={idx}
                className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold text-[#757684]">
                    {kpi.title}
                  </span>
                  <div className={`p-2 rounded-xl text-white ${kpi.color}`}>
                    <IconComp className="w-4 h-4" />
                  </div>
                </div>
                <h3 className="text-3xl font-extrabold text-[#0b1c30] mb-1">
                  {kpi.value}
                </h3>
                <p className="text-xs font-medium text-emerald-600">
                  {kpi.change}
                </p>
              </div>
            );
          })}
        </div>

        {/* Data Table & Quota Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Table Column */}
          <div className="lg:col-span-2 bg-white rounded-3xl border border-gray-200 p-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <h2 className="text-lg font-extrabold text-[#0b1c30]">
                Data Pendaftar Terbaru
              </h2>

              <div className="flex items-center gap-3">
                <div className="flex items-center bg-[#eff4ff] rounded-xl px-3 py-1.5 border border-[#dce9ff]">
                  <Search className="w-4 h-4 text-[#757684] mr-2" />
                  <input
                    type="text"
                    placeholder="Cari nama / ID..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="bg-transparent border-none outline-none text-xs text-[#0b1c30] w-36"
                  />
                </div>

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="bg-[#eff4ff] border border-[#dce9ff] text-xs font-bold text-[#0b1c30] rounded-xl px-3 py-1.5 outline-none"
                >
                  <option value="all">Semua Status</option>
                  <option value="terverifikasi">Terverifikasi</option>
                  <option value="pending">Pending</option>
                  <option value="ditolak">Ditolak</option>
                </select>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-gray-200 text-[#757684] font-bold uppercase">
                    <th className="pb-3 px-2">ID Registrasi</th>
                    <th className="pb-3 px-2">Nama Siswa</th>
                    <th className="pb-3 px-2">Pilihan Jurusan</th>
                    <th className="pb-3 px-2">Rata Rapor</th>
                    <th className="pb-3 px-2">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredApplicants.map((app) => (
                    <tr key={app.id} className="hover:bg-[#f8f9ff] transition-colors">
                      <td className="py-3.5 px-2 font-mono font-bold text-[#00288e]">
                        {app.id}
                      </td>
                      <td className="py-3.5 px-2">
                        <p className="font-bold text-[#0b1c30]">{app.name}</p>
                        <p className="text-[10px] text-[#757684]">{app.school}</p>
                      </td>
                      <td className="py-3.5 px-2 font-semibold text-[#444653]">
                        {app.major}
                      </td>
                      <td className="py-3.5 px-2 font-bold text-[#0b1c30]">
                        {app.score}
                      </td>
                      <td className="py-3.5 px-2">
                        <span
                          className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-extrabold ${
                            app.status === "Terverifikasi"
                              ? "bg-emerald-100 text-emerald-800"
                              : app.status === "Pending"
                              ? "bg-amber-100 text-amber-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {app.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Quota Progress Sidebar */}
          <div className="space-y-6">
            <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm">
              <h2 className="text-lg font-extrabold text-[#0b1c30] mb-4">
                Kapasitas & Kuota Jurusan
              </h2>
              <div className="space-y-5">
                {quotas.map((q, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-bold text-[#0b1c30]">
                      <span className="truncate pr-2">{q.major}</span>
                      <span>
                        {q.filled}/{q.total}
                      </span>
                    </div>
                    <div className="w-full h-2.5 bg-[#eff4ff] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#00288e] rounded-full"
                        style={{ width: `${q.percent}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#eff4ff] rounded-3xl p-6 border border-[#dce9ff] space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-[#00288e]">
                <TrendingUp className="w-4 h-4" />
                <span>Statistik Pendaftaran Hari Ini</span>
              </div>
              <p className="text-xs text-[#444653] leading-relaxed">
                Sebanyak <strong>42 berkas baru</strong> telah diunggah calon siswa dalam 24 jam terakhir. Sistem otomatis melakukan validasi awal NISN.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
