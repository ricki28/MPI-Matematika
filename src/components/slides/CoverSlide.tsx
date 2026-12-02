import React from 'react';
import {
  Sparkles,
  BookMarked,
  ArrowRight,
  Calculator,
  Layers,
  Scale,
  ArrowUpDown,
  Volume2,
} from 'lucide-react';
import { soundFx, speakIndonesian } from '../../utils/audio';

interface CoverSlideProps {
  studentName: string;
  setStudentName: (name: string) => void;
  onStart: () => void;
}

export const CoverSlide: React.FC<CoverSlideProps> = ({
  studentName,
  setStudentName,
  onStart,
}) => {
  const handleTeacherVoice = () => {
    soundFx.playClick();
    speakIndonesian(
      'Halo Sobat Juara Kelas 5! Selamat datang di Media Pembelajaran Interaktif Matematika Fase C. Hari ini kita akan menjelajahi keajaiban bilangan cacah sampai seratus ribu. Siapkan semangat belajarmu!'
    );
  };

  return (
    <div className="max-w-5xl mx-auto flex flex-col justify-center min-h-[calc(100vh-140px)] py-4 sm:py-8 px-2 sm:px-4">
      {/* Teacher greeting bar */}
      <div className="bg-amber-100/80 border border-amber-300 rounded-2xl p-4 sm:p-5 mb-6 flex flex-col sm:flex-row items-center gap-4 shadow-xs">
        <div className="w-14 h-14 rounded-2xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-md">
          <BookMarked className="w-7 h-7" />
        </div>
        <div className="flex-1 text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 text-xs font-bold text-amber-900 mb-1">
            <span>MODUL AJAR KURIKULUM MERDEKA</span>
            <span aria-hidden="true">·</span>
            <span>FASE C KELAS 5 SD</span>
            <span aria-hidden="true">·</span>
            <span>USIA 11-12 TAHUN</span>
          </div>
          <p className="text-sm sm:text-base text-slate-800 font-medium">
            <strong className="text-amber-950 font-bold">
              “Halo Sobat Juara Kelas 5!”
            </strong>{' '}
            Selamat datang di petualangan angka ajaib bersama Guru Matematika. Siap menaklukkan bilangan hingga 100.000?
          </p>
        </div>
        <button
          onClick={handleTeacherVoice}
          className="flex items-center gap-2 px-3 py-2 bg-white text-amber-800 hover:bg-amber-50 rounded-xl border border-amber-300 text-xs font-bold transition-all shadow-xs shrink-0 active:scale-95"
          title="Dengarkan Sapaan Guru"
        >
          <Volume2 className="w-4 h-4 text-amber-600 animate-pulse-subtle" />
          <span>Dengarkan Guru</span>
        </button>
      </div>

      {/* Main Slide Card (PowerPoint Style) */}
      <div className="bg-white rounded-3xl border border-amber-200/90 p-6 sm:p-10 shadow-lg relative overflow-hidden">
        {/* Decorative corner background shapes */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-linear-to-bl from-amber-200/40 via-orange-100/30 to-transparent rounded-bl-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-linear-to-tr from-emerald-100/40 via-teal-50/20 to-transparent rounded-tr-full pointer-events-none" />

        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-700 tracking-wide uppercase mb-3">
            <Sparkles className="w-4 h-4 text-amber-500" />
            Media Pembelajaran Interaktif (MPI)
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 leading-tight mb-4 font-display">
            Petualangan Hebat <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-600 via-orange-600 to-rose-600">
              Bilangan Cacah s.d. 100.000
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mb-8 leading-relaxed">
            Kuasai seni membaca lambang angka raksasa, menguak rahasia nilai tempat, membandingkan nilai dengan adil, dan menyusun deret bilangan seperti detektif ulung!
          </p>

          {/* 4 Feature Columns */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-8">
            <div className="p-3.5 sm:p-4 rounded-2xl bg-amber-50/80 border border-amber-200 text-left">
              <div className="w-8 h-8 rounded-xl bg-amber-500 text-white flex items-center justify-center mb-2 shadow-xs">
                <Calculator className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-slate-800 text-xs sm:text-sm">
                1. Membaca Bilangan
              </h3>
              <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
                Mengurai periode ribuan & satuan dengan tepat.
              </p>
            </div>

            <div className="p-3.5 sm:p-4 rounded-2xl bg-blue-50/80 border border-blue-200 text-left">
              <div className="w-8 h-8 rounded-xl bg-blue-500 text-white flex items-center justify-center mb-2 shadow-xs">
                <Layers className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-slate-800 text-xs sm:text-sm">
                2. Menulis & Nilai Tempat
              </h3>
              <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
                Bentuk panjang & rahasia lima rumah angka.
              </p>
            </div>

            <div className="p-3.5 sm:p-4 rounded-2xl bg-emerald-50/80 border border-emerald-200 text-left">
              <div className="w-8 h-8 rounded-xl bg-emerald-500 text-white flex items-center justify-center mb-2 shadow-xs">
                <Scale className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-slate-800 text-xs sm:text-sm">
                3. Membandingkan
              </h3>
              <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
                Trik tanda &gt;, &lt;, = dengan membandingkan digit kiri.
              </p>
            </div>

            <div className="p-3.5 sm:p-4 rounded-2xl bg-purple-50/80 border border-purple-200 text-left">
              <div className="w-8 h-8 rounded-xl bg-purple-500 text-white flex items-center justify-center mb-2 shadow-xs">
                <ArrowUpDown className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-slate-800 text-xs sm:text-sm">
                4. Mengurutkan
              </h3>
              <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
                Menyusun gerbong angka menaik & menurun.
              </p>
            </div>
          </div>

          {/* Student Name Input & Start Button */}
          <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-center gap-4 justify-between">
            <div className="w-full sm:w-auto flex-1">
              <label
                htmlFor="student-name-input"
                className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1"
              >
                Nama Siswa Petualang:
              </label>
              <input
                id="student-name-input"
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Contoh: Raditya Pratama (Kelas 5A)"
                className="w-full bg-white px-3.5 py-2.5 rounded-xl border border-slate-300 text-slate-800 text-sm focus:outline-hidden focus:ring-2 focus:ring-amber-500 font-medium"
              />
            </div>

            <button
              onClick={() => {
                soundFx.playClick();
                onStart();
              }}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-linear-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold text-base shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 group active:scale-95"
            >
              <span>Mulai Petualangan Belajar!</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
