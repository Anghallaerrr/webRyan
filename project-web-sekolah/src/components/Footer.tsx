import Link from "next/link";
import { Mail, Phone, MapPin, Globe, Award, ChevronRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0b1c30] text-white pt-16 pb-12 border-t border-[#213145]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#213145]">
          {/* Col 1: Brand & Tagline */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2 text-2xl font-bold text-white">
              <span className="material-symbols-outlined text-[#a8b8ff] text-3xl">
                school
              </span>
              <span>SMK Unggul Indonesia</span>
            </Link>
            <p className="text-[#c4c5d5] text-sm leading-relaxed max-w-sm">
              Sekolah Menengah Kejuruan Pusat Keunggulan berstandar internasional. Menghasilkan lulusan kompeten, berkarakter, dan siap kerja di industri global.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <div className="flex items-center gap-2 bg-[#1e40af]/40 border border-[#a8b8ff]/30 px-3 py-1.5 rounded-full text-xs font-medium text-[#a8b8ff]">
                <Award className="w-4 h-4 text-amber-400" />
                <span>SMK Pusat Keunggulan</span>
              </div>
              <div className="bg-emerald-500/20 border border-emerald-400/30 px-3 py-1.5 rounded-full text-xs font-medium text-emerald-300">
                Akreditasi A
              </div>
            </div>
          </div>

          {/* Col 2: Program Keahlian */}
          <div className="space-y-4">
            <h4 className="text-base font-semibold text-white tracking-wide">
              Program Keahlian
            </h4>
            <ul className="space-y-2.5 text-sm text-[#c4c5d5]">
              <li>
                <Link href="/majors#tkj" className="hover:text-[#a8b8ff] transition-colors">
                  Teknik Komputer & Jaringan
                </Link>
              </li>
              <li>
                <Link href="/majors#rpl" className="hover:text-[#a8b8ff] transition-colors">
                  Rekayasa Perangkat Lunak
                </Link>
              </li>
              <li>
                <Link href="/majors#dkv" className="hover:text-[#a8b8ff] transition-colors">
                  Desain Komunikasi Visual
                </Link>
              </li>
              <li>
                <Link href="/majors#tkr" className="hover:text-[#a8b8ff] transition-colors">
                  Teknik Kendaraan Ringan
                </Link>
              </li>
              <li>
                <Link href="/majors#mechatronics" className="hover:text-[#a8b8ff] transition-colors">
                  Teknik Mekatronika
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Navigasi */}
          <div className="space-y-4">
            <h4 className="text-base font-semibold text-white tracking-wide">
              Akses Cepat
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#c4c5d5]">
              <li>
                <Link href="/" className="hover:text-[#a8b8ff] transition-colors">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="/majors" className="hover:text-[#a8b8ff] transition-colors">
                  Daftar Jurusan
                </Link>
              </li>
              <li>
                <Link href="/facilities" className="hover:text-[#a8b8ff] transition-colors">
                  Fasilitas & Lab
                </Link>
              </li>
              <li>
                <Link href="/news" className="hover:text-[#a8b8ff] transition-colors">
                  Berita & Pengumuman
                </Link>
              </li>
              <li>
                <Link href="/alumni" className="hover:text-[#a8b8ff] transition-colors">
                  Tracer Study Alumni
                </Link>
              </li>
              <li>
                <Link href="/admissions" className="hover:text-[#a8b8ff] transition-colors">
                  PPDB Online 2026
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#a8b8ff] transition-colors">
                  Kontak & FAQ
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-[#a8b8ff] transition-colors">
                  Admin Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Kontak */}
          <div className="space-y-4">
            <h4 className="text-base font-semibold text-white tracking-wide">
              Kontak Kami
            </h4>
            <ul className="space-y-3 text-sm text-[#c4c5d5]">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#a8b8ff] shrink-0 mt-0.5" />
                <span>Jl. Pendidikan Vokasi No. 100, Jakarta Selatan, Indonesia</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#a8b8ff] shrink-0" />
                <span>(021) 7890-1234</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#a8b8ff] shrink-0" />
                <span>info@smkunggul.sch.id</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#757684] gap-4">
          <p>© 2026 SMK Unggul Indonesia. Hak Cipta Dilindungi Undang-Undang.</p>
          <div className="flex items-center gap-6">
            <Link href="/design-system" className="hover:text-[#c4c5d5] transition-colors">
              Standard Design System
            </Link>
            <Link href="/admissions" className="hover:text-[#c4c5d5] transition-colors">
              Pendaftaran SIB
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
