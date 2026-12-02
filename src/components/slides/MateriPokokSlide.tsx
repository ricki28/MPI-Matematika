import React, { useState } from 'react';
import {
  BookOpen,
  Volume2,
  CheckCircle,
  HelpCircle,
  Layers,
  Scale,
  ArrowUpDown,
  Calculator,
  Lightbulb,
  ArrowRight,
  TrendingUp,
} from 'lucide-react';
import { soundFx, speakIndonesian } from '../../utils/audio';
import { formatIndonesianNumber, numberToIndonesianWords } from '../../utils/numberToWords';

interface MateriPokokSlideProps {
  onProceed: () => void;
}

type SubMaterialTab = 'membaca' | 'nilai-tempat' | 'membandingkan' | 'mengurutkan';

export const MateriPokokSlide: React.FC<MateriPokokSlideProps> = ({ onProceed }) => {
  const [activeTab, setActiveTab] = useState<SubMaterialTab>('membaca');

  // Mini-quiz states
  const [miniQuizAnswered, setMiniQuizAnswered] = useState<Record<string, string>>({});

  const handleSelectMiniAnswer = (quizKey: string, choice: string, isCorrect: boolean) => {
    if (miniQuizAnswered[quizKey]) return;
    if (isCorrect) soundFx.playCorrect();
    else soundFx.playWrong();
    setMiniQuizAnswered((prev) => ({ ...prev, [quizKey]: choice }));
  };

  return (
    <div className="max-w-5xl mx-auto py-4 sm:py-6 px-2 sm:px-4">
      {/* Header Banner */}
      <div className="bg-amber-500/10 border border-amber-300 rounded-2xl p-4 sm:p-5 mb-5 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-xs">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-bold text-amber-800 uppercase tracking-wide">
              Materi Pokok Fase C
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-display">
              Ruang Eksplorasi Bilangan Cacah s.d. 100.000
            </h2>
          </div>
        </div>
        <div className="text-xs text-slate-600 bg-white/80 px-3 py-1.5 rounded-xl border border-amber-200">
          Pilih salah satu dari 4 sub-materi di bawah ini untuk belajar
        </div>
      </div>

      {/* Sub-Material Tab Buttons */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-6">
        <button
          onClick={() => {
            soundFx.playClick();
            setActiveTab('membaca');
          }}
          className={`py-3 px-3 rounded-xl font-bold text-xs sm:text-sm border transition-all flex items-center justify-center gap-2 ${
            activeTab === 'membaca'
              ? 'bg-amber-500 text-white border-amber-500 shadow-xs'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-amber-50 hover:border-amber-300'
          }`}
        >
          <Calculator className="w-4 h-4 shrink-0" />
          <span>1. Membaca</span>
        </button>

        <button
          onClick={() => {
            soundFx.playClick();
            setActiveTab('nilai-tempat');
          }}
          className={`py-3 px-3 rounded-xl font-bold text-xs sm:text-sm border transition-all flex items-center justify-center gap-2 ${
            activeTab === 'nilai-tempat'
              ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-blue-50 hover:border-blue-300'
          }`}
        >
          <Layers className="w-4 h-4 shrink-0" />
          <span>2. Nilai Tempat</span>
        </button>

        <button
          onClick={() => {
            soundFx.playClick();
            setActiveTab('membandingkan');
          }}
          className={`py-3 px-3 rounded-xl font-bold text-xs sm:text-sm border transition-all flex items-center justify-center gap-2 ${
            activeTab === 'membandingkan'
              ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-emerald-50 hover:border-emerald-300'
          }`}
        >
          <Scale className="w-4 h-4 shrink-0" />
          <span>3. Membandingkan</span>
        </button>

        <button
          onClick={() => {
            soundFx.playClick();
            setActiveTab('mengurutkan');
          }}
          className={`py-3 px-3 rounded-xl font-bold text-xs sm:text-sm border transition-all flex items-center justify-center gap-2 ${
            activeTab === 'mengurutkan'
              ? 'bg-purple-600 text-white border-purple-600 shadow-xs'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-purple-50 hover:border-purple-300'
          }`}
        >
          <ArrowUpDown className="w-4 h-4 shrink-0" />
          <span>4. Mengurutkan</span>
        </button>
      </div>

      {/* Tab 1: Membaca Bilangan Cacah */}
      {activeTab === 'membaca' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold px-2.5 py-1 bg-amber-100 text-amber-900 rounded-lg">
                Sub-Materi 1: Aturan Membaca Bilangan Cacah
              </span>
              <button
                onClick={() => {
                  soundFx.playClick();
                  speakIndonesian(
                    'Untuk membaca bilangan cacah lima angka, bagilah menjadi dua periode yaitu periode ribuan di sebelah kiri tanda titik, dan periode satuan di sebelah kanan tanda titik.'
                  );
                }}
                className="flex items-center gap-1.5 text-xs text-amber-700 hover:text-amber-900 font-semibold"
              >
                <Volume2 className="w-4 h-4" />
                <span>Dengarkan Konsep</span>
              </button>
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2 font-display">
              Rahasia Tanda Titik Pemisah Ribuan
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed mb-6">
              Bilangan sampai 100.000 memiliki hingga 5 angka (digit). Tanda titik (<code className="px-1.5 py-0.5 bg-amber-100 rounded text-amber-900 font-bold">.</code>) diletakkan setiap <strong className="text-amber-950">3 angka dari sebelah kanan</strong> untuk membedakan antara <span className="text-blue-700 font-bold">Periode Ribuan</span> dan <span className="text-emerald-700 font-bold">Periode Satuan</span>.
            </p>

            {/* Visual Period Chart */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-6 mb-6">
              <div className="text-center text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
                Contoh Bilangan: 78.542
              </div>

              <div className="grid grid-cols-2 gap-3 max-w-lg mx-auto text-center mb-4">
                {/* Periode Ribuan */}
                <div className="bg-blue-100/80 border border-blue-300 rounded-xl p-3">
                  <div className="text-xs font-bold text-blue-800 uppercase tracking-wide">
                    Periode Ribuan
                  </div>
                  <div className="text-3xl font-extrabold text-blue-900 my-1 font-mono">
                    78
                  </div>
                  <p className="text-xs text-blue-700 font-medium">
                    Dibaca: <em>“Tujuh puluh delapan ribu”</em>
                  </p>
                </div>

                {/* Periode Satuan */}
                <div className="bg-emerald-100/80 border border-emerald-300 rounded-xl p-3">
                  <div className="text-xs font-bold text-emerald-800 uppercase tracking-wide">
                    Periode Satuan
                  </div>
                  <div className="text-3xl font-extrabold text-emerald-900 my-1 font-mono">
                    542
                  </div>
                  <p className="text-xs text-emerald-700 font-medium">
                    Dibaca: <em>“Lima ratus empat puluh dua”</em>
                  </p>
                </div>
              </div>

              <div className="bg-white border border-amber-300 rounded-xl p-3 text-center flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="text-left">
                  <span className="text-xs text-slate-500 font-semibold">Penggabungan Lengkap:</span>
                  <div className="text-base font-bold text-slate-900">
                    “Tujuh puluh delapan ribu lima ratus empat puluh dua”
                  </div>
                </div>
                <button
                  onClick={() => {
                    soundFx.playClick();
                    speakIndonesian('Tujuh puluh delapan ribu lima ratus empat puluh dua');
                  }}
                  className="px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xs shrink-0"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Dengar Lafal</span>
                </button>
              </div>
            </div>

            {/* Interactive Real World Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { label: 'Tiket Kereta Cepat', val: 54200, icon: '🚄' },
                { label: 'Koleksi Buku Perpustakaan', val: 82015, icon: '📚' },
                { label: 'Peserta Lari Maraton', val: 99500, icon: '🏃' },
              ].map((ex) => (
                <div
                  key={ex.val}
                  className="p-3.5 bg-white border border-slate-200 rounded-xl shadow-xs hover:border-amber-400 transition-colors"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-lg">{ex.icon}</span>
                    <span className="text-xs text-slate-500 font-medium">{ex.label}</span>
                  </div>
                  <div className="text-xl font-bold text-slate-800 font-mono">
                    {formatIndonesianNumber(ex.val)}
                  </div>
                  <p className="text-xs text-slate-600 mt-1 capitalize italic">
                    {numberToIndonesianWords(ex.val)}
                  </p>
                  <button
                    onClick={() => {
                      soundFx.playClick();
                      speakIndonesian(numberToIndonesianWords(ex.val));
                    }}
                    className="mt-2 text-[11px] text-amber-700 hover:text-amber-900 font-semibold flex items-center gap-1"
                  >
                    <Volume2 className="w-3 h-3" />
                    <span>Lafalkan</span>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Mini-Quiz Penguat Tab 1 */}
          <div className="bg-amber-50/80 border border-amber-200 rounded-2xl p-5">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-900 uppercase tracking-wide mb-2">
              <Lightbulb className="w-4 h-4 text-amber-600" />
              Kuis Cek Cepat: Uji Pemahaman Membaca!
            </div>
            <p className="text-sm font-semibold text-slate-800 mb-3">
              Bagaimana cara membaca bilangan <strong className="text-amber-950 font-mono">60.408</strong>?
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[
                { id: '1', text: 'Enam puluh ribu empat ratus delapan', correct: true },
                { id: '2', text: 'Enam ratus empat ribu delapan', correct: false },
                { id: '3', text: 'Enam puluh empat ribu delapan', correct: false },
                { id: '4', text: 'Enam puluh ribu empat puluh delapan', correct: false },
              ].map((opt) => {
                const isSelected = miniQuizAnswered['mini1'] === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => handleSelectMiniAnswer('mini1', opt.id, opt.correct)}
                    className={`p-3 text-left rounded-xl border text-xs sm:text-sm font-medium transition-all ${
                      isSelected
                        ? opt.correct
                          ? 'bg-emerald-500 text-white border-emerald-600 font-bold'
                          : 'bg-rose-500 text-white border-rose-600'
                        : 'bg-white border-amber-200 text-slate-800 hover:bg-amber-100/60'
                    }`}
                  >
                    {opt.text}
                  </button>
                );
              })}
            </div>
            {miniQuizAnswered['mini1'] && (
              <div className="mt-3 text-xs text-amber-950 bg-white/90 p-2.5 rounded-xl border border-amber-300">
                {miniQuizAnswered['mini1'] === '1'
                  ? 'Tepat sekali! Angka 60 di depan titik dibaca "enam puluh ribu", dan 408 dibaca "empat ratus delapan" (karena puluhan bernilai 0).'
                  : 'Jawaban tepat adalah "Enam puluh ribu empat ratus delapan". Ingat, angka nol di nilai ribuan dan puluhan tidak perlu dibaca satu-satu.'}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 2: Menulis & Nilai Tempat */}
      {activeTab === 'nilai-tempat' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold px-2.5 py-1 bg-blue-100 text-blue-900 rounded-lg">
                Sub-Materi 2: Nilai Tempat & Dekomposisi
              </span>
              <button
                onClick={() => {
                  soundFx.playClick();
                  speakIndonesian(
                    'Nilai tempat pada bilangan cacah lima angka terdiri dari: puluh ribuan, ribuan, ratusan, puluhan, dan satuan.'
                  );
                }}
                className="flex items-center gap-1.5 text-xs text-blue-700 hover:text-blue-900 font-semibold"
              >
                <Volume2 className="w-4 h-4" />
                <span>Dengarkan</span>
              </button>
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2 font-display">
              Rumah Angka & Bentuk Penjumlahan Panjang
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed mb-6">
              Setiap angka memiliki <strong className="text-blue-900">Nama Nilai Tempat</strong> (di mana ia tinggal) dan <strong className="text-blue-900">Nilai Angka</strong> (berapa harga nilainya).
            </p>

            {/* Interactive 5-Column Place Value Visual Table */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5 mb-6">
              <div className="text-center font-bold text-sm text-slate-700 mb-3">
                Membedah Bilangan: <span className="font-mono text-blue-700 text-lg">94.725</span>
              </div>

              <div className="grid grid-cols-5 gap-1.5 sm:gap-3 text-center">
                {/* Puluh Ribuan */}
                <div className="bg-purple-100/90 border border-purple-300 rounded-xl p-2.5">
                  <div className="text-[10px] sm:text-xs font-bold text-purple-900 uppercase">
                    Puluh Ribuan
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-purple-900 my-1 font-mono">
                    9
                  </div>
                  <div className="text-[11px] sm:text-xs font-bold text-purple-800">
                    90.000
                  </div>
                </div>

                {/* Ribuan */}
                <div className="bg-blue-100/90 border border-blue-300 rounded-xl p-2.5">
                  <div className="text-[10px] sm:text-xs font-bold text-blue-900 uppercase">
                    Ribuan
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-blue-900 my-1 font-mono">
                    4
                  </div>
                  <div className="text-[11px] sm:text-xs font-bold text-blue-800">
                    4.000
                  </div>
                </div>

                {/* Ratusan */}
                <div className="bg-emerald-100/90 border border-emerald-300 rounded-xl p-2.5">
                  <div className="text-[10px] sm:text-xs font-bold text-emerald-900 uppercase">
                    Ratusan
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-emerald-900 my-1 font-mono">
                    7
                  </div>
                  <div className="text-[11px] sm:text-xs font-bold text-emerald-800">
                    700
                  </div>
                </div>

                {/* Puluhan */}
                <div className="bg-amber-100/90 border border-amber-300 rounded-xl p-2.5">
                  <div className="text-[10px] sm:text-xs font-bold text-amber-900 uppercase">
                    Puluhan
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-amber-900 my-1 font-mono">
                    2
                  </div>
                  <div className="text-[11px] sm:text-xs font-bold text-amber-800">
                    20
                  </div>
                </div>

                {/* Satuan */}
                <div className="bg-rose-100/90 border border-rose-300 rounded-xl p-2.5">
                  <div className="text-[10px] sm:text-xs font-bold text-rose-900 uppercase">
                    Satuan
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-rose-900 my-1 font-mono">
                    5
                  </div>
                  <div className="text-[11px] sm:text-xs font-bold text-rose-800">
                    5
                  </div>
                </div>
              </div>

              {/* Dekomposisi Formula Box */}
              <div className="mt-4 p-3 bg-white border border-blue-200 rounded-xl text-center">
                <span className="text-xs text-slate-500 font-semibold block mb-1">
                  Bentuk Penjumlahan Panjang (Dekomposisi):
                </span>
                <span className="text-sm sm:text-base font-extrabold text-blue-950 font-mono">
                  94.725 = 90.000 + 4.000 + 700 + 20 + 5
                </span>
              </div>
            </div>
          </div>

          {/* Mini-Quiz Penguat Tab 2 */}
          <div className="bg-blue-50/80 border border-blue-200 rounded-2xl p-5">
            <div className="flex items-center gap-2 text-xs font-bold text-blue-900 uppercase tracking-wide mb-2">
              <Lightbulb className="w-4 h-4 text-blue-600" />
              Kuis Cek Cepat: Nilai Angka
            </div>
            <p className="text-sm font-semibold text-slate-800 mb-3">
              Berapakah nilai angka dari angka <strong className="text-blue-900 font-mono">8</strong> pada bilangan <strong className="text-blue-900 font-mono">48.315</strong>?
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: '1', text: '80.000', correct: false },
                { id: '2', text: '8.000', correct: true },
                { id: '3', text: '800', correct: false },
                { id: '4', text: '80', correct: false },
              ].map((opt) => {
                const isSelected = miniQuizAnswered['mini2'] === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => handleSelectMiniAnswer('mini2', opt.id, opt.correct)}
                    className={`p-3 text-center rounded-xl border text-xs sm:text-sm font-medium transition-all ${
                      isSelected
                        ? opt.correct
                          ? 'bg-emerald-500 text-white border-emerald-600 font-bold'
                          : 'bg-rose-500 text-white border-rose-600'
                        : 'bg-white border-blue-200 text-slate-800 hover:bg-blue-100/60'
                    }`}
                  >
                    {opt.text}
                  </button>
                );
              })}
            </div>
            {miniQuizAnswered['mini2'] && (
              <div className="mt-3 text-xs text-blue-950 bg-white/90 p-2.5 rounded-xl border border-blue-300">
                {miniQuizAnswered['mini2'] === '2'
                  ? 'Benar sekali! Angka 8 berada di tempat ribuan, sehingga nilai angkanya adalah 8.000.'
                  : 'Ingat urutannya: 4 (puluh ribuan = 40.000), 8 (ribuan = 8.000), 3 (ratusan = 300), 1 (puluhan = 10), 5 (satuan = 5).'}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 3: Membandingkan Bilangan Cacah */}
      {activeTab === 'membandingkan' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold px-2.5 py-1 bg-emerald-100 text-emerald-900 rounded-lg">
                Sub-Materi 3: Membandingkan Dua Bilangan
              </span>
              <button
                onClick={() => {
                  soundFx.playClick();
                  speakIndonesian(
                    'Untuk membandingkan dua bilangan cacah, selalu bandingkan mulai dari nilai tempat paling kiri atau nilai tempat tertinggi.'
                  );
                }}
                className="flex items-center gap-1.5 text-xs text-emerald-700 hover:text-emerald-900 font-semibold"
              >
                <Volume2 className="w-4 h-4" />
                <span>Dengarkan Trik</span>
              </button>
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2 font-display">
              Trik Mulut Buaya Lapar & Tiga Langkah Emas
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed mb-6">
              Ingat analogi ramah anak: Simbol perbandingan selalu membuka mulutnya lebar-lebar ke arah angka yang <strong className="text-emerald-800">LEBIH BESAR</strong>!
            </p>

            {/* Comparison Symbol Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-center">
                <div className="text-3xl font-extrabold text-emerald-700 font-mono mb-1">&gt;</div>
                <div className="text-xs font-bold text-emerald-900 uppercase">Lebih Besar Dari</div>
                <p className="text-xs text-emerald-700 mt-1">Contoh: 75.000 &gt; 42.000</p>
              </div>

              <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 text-center">
                <div className="text-3xl font-extrabold text-blue-700 font-mono mb-1">&lt;</div>
                <div className="text-xs font-bold text-blue-900 uppercase">Lebih Kecil Dari</div>
                <p className="text-xs text-blue-700 mt-1">Contoh: 31.200 &lt; 38.500</p>
              </div>

              <div className="p-4 rounded-xl bg-purple-50 border border-purple-200 text-center">
                <div className="text-3xl font-extrabold text-purple-700 font-mono mb-1">=</div>
                <div className="text-xs font-bold text-purple-900 uppercase">Sama Dengan</div>
                <p className="text-xs text-purple-700 mt-1">Contoh: 60.000 = 60.000</p>
              </div>
            </div>

            {/* 3 Golden Steps Walkthrough */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5">
              <h4 className="font-bold text-slate-800 text-sm mb-3">
                3 Langkah Emas Membandingkan Bilangan:
              </h4>
              <div className="space-y-2 text-xs sm:text-sm text-slate-700">
                <div className="flex items-start gap-2 bg-white p-2.5 rounded-xl border border-slate-200">
                  <span className="w-5 h-5 rounded-full bg-emerald-600 text-white font-bold text-xs flex items-center justify-center shrink-0">1</span>
                  <span><strong>Hitung banyaknya angka (digit):</strong> Bilangan dengan digit lebih banyak sudah pasti lebih besar (contoh: 12.000 memiliki 5 digit &gt; 9.800 yang hanya 4 digit).</span>
                </div>
                <div className="flex items-start gap-2 bg-white p-2.5 rounded-xl border border-slate-200">
                  <span className="w-5 h-5 rounded-full bg-emerald-600 text-white font-bold text-xs flex items-center justify-center shrink-0">2</span>
                  <span><strong>Bandingkan dari nilai tempat paling kiri (tertinggi):</strong> Lihat angka puluh ribuannya terlebih dahulu.</span>
                </div>
                <div className="flex items-start gap-2 bg-white p-2.5 rounded-xl border border-slate-200">
                  <span className="w-5 h-5 rounded-full bg-emerald-600 text-white font-bold text-xs flex items-center justify-center shrink-0">3</span>
                  <span><strong>Jika sama, bergeser ke kanan:</strong> Bandingkan ribuan, ratusan, puluhan, hingga menemukan angka yang berbeda.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Mini-Quiz Penguat Tab 3 */}
          <div className="bg-emerald-50/80 border border-emerald-200 rounded-2xl p-5">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-900 uppercase tracking-wide mb-2">
              <Lightbulb className="w-4 h-4 text-emerald-600" />
              Kuis Cek Cepat: Tanda Perbandingan
            </div>
            <p className="text-sm font-semibold text-slate-800 mb-3">
              Tanda perbandingan manakah yang tepat untuk: <strong className="text-emerald-950 font-mono">53.480 ... 53.840</strong>?
            </p>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: '1', text: '> (Lebih Besar)', correct: false },
                { id: '2', text: '< (Lebih Kecil)', correct: true },
                { id: '3', text: '= (Sama Dengan)', correct: false },
              ].map((opt) => {
                const isSelected = miniQuizAnswered['mini3'] === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => handleSelectMiniAnswer('mini3', opt.id, opt.correct)}
                    className={`p-3 text-center rounded-xl border text-xs sm:text-sm font-medium transition-all ${
                      isSelected
                        ? opt.correct
                          ? 'bg-emerald-600 text-white border-emerald-700 font-bold'
                          : 'bg-rose-500 text-white border-rose-600'
                        : 'bg-white border-emerald-200 text-slate-800 hover:bg-emerald-100/60'
                    }`}
                  >
                    {opt.text}
                  </button>
                );
              })}
            </div>
            {miniQuizAnswered['mini3'] && (
              <div className="mt-3 text-xs text-emerald-950 bg-white/90 p-2.5 rounded-xl border border-emerald-300">
                {miniQuizAnswered['mini3'] === '2'
                  ? 'Hebat! Angka 5 (puluh ribuan) dan 3 (ribuan) sama. Di tempat ratusan: 400 < 800. Jadi 53.480 < 53.840.'
                  : 'Perhatikan nilai tempat ratusannya! 400 lebih kecil dari 800, maka tandanya adalah < (Lebih Kecil).'}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 4: Mengurutkan Bilangan Cacah */}
      {activeTab === 'mengurutkan' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold px-2.5 py-1 bg-purple-100 text-purple-900 rounded-lg">
                Sub-Materi 4: Mengurutkan Bilangan Cacah
              </span>
              <button
                onClick={() => {
                  soundFx.playClick();
                  speakIndonesian(
                    'Mengurutkan bilangan bisa dilakukan dari yang terkecil ke terbesar atau urutan menaik, dan dari terbesar ke terkecil atau urutan menurun.'
                  );
                }}
                className="flex items-center gap-1.5 text-xs text-purple-700 hover:text-purple-900 font-semibold"
              >
                <Volume2 className="w-4 h-4" />
                <span>Dengarkan</span>
              </button>
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2 font-display">
              Urutan Naik (Menaik) vs Urutan Turun (Menurun)
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed mb-6">
              Mengurutkan bilangan mirip seperti menyusun anak tangga. Kita bisa menaiki tangga dari bawah (angka kecil ke besar) atau menuruni tangga dari puncak (angka besar ke kecil).
            </p>

            {/* Real World Case: Ketinggian Gunung di Pulau Jawa */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5 mb-6">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase mb-3">
                <TrendingUp className="w-4 h-4 text-purple-600" />
                Studi Kasus Nyata: Ketinggian 4 Gunung Populer
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-4">
                {[
                  { name: 'Gn. Bromo', alt: '2.329 m', color: 'bg-amber-100 text-amber-900 border-amber-300' },
                  { name: 'Gn. Prau', alt: '2.590 m', color: 'bg-blue-100 text-blue-900 border-blue-300' },
                  { name: 'Gn. Slamet', alt: '3.428 m', color: 'bg-emerald-100 text-emerald-900 border-emerald-300' },
                  { name: 'Gn. Semeru', alt: '3.676 m', color: 'bg-purple-100 text-purple-900 border-purple-300' },
                ].map((g) => (
                  <div key={g.name} className={`p-3 rounded-xl border text-center ${g.color}`}>
                    <div className="text-xs font-bold">{g.name}</div>
                    <div className="text-base font-extrabold font-mono mt-0.5">{g.alt}</div>
                  </div>
                ))}
              </div>

              {/* Two Sorting Ways */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3 bg-white border border-purple-200 rounded-xl">
                  <span className="text-xs font-bold text-purple-900 block mb-1">
                    1. Urutan Naik (Terkecil ke Terbesar):
                  </span>
                  <div className="text-xs sm:text-sm font-semibold text-slate-800">
                    2.329 m &rarr; 2.590 m &rarr; 3.428 m &rarr; 3.676 m
                  </div>
                </div>

                <div className="p-3 bg-white border border-purple-200 rounded-xl">
                  <span className="text-xs font-bold text-purple-900 block mb-1">
                    2. Urutan Turun (Terbesar ke Terkecil):
                  </span>
                  <div className="text-xs sm:text-sm font-semibold text-slate-800">
                    3.676 m &rarr; 3.428 m &rarr; 2.590 m &rarr; 2.329 m
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mini-Quiz Penguat Tab 4 */}
          <div className="bg-purple-50/80 border border-purple-200 rounded-2xl p-5">
            <div className="flex items-center gap-2 text-xs font-bold text-purple-900 uppercase tracking-wide mb-2">
              <Lightbulb className="w-4 h-4 text-purple-600" />
              Kuis Cek Cepat: Urutan Bilangan
            </div>
            <p className="text-sm font-semibold text-slate-800 mb-3">
              Manakah deret bilangan yang tersusun dari yang <strong className="text-purple-950">TERKECIL ke TERBESAR</strong>?
            </p>
            <div className="space-y-2">
              {[
                { id: '1', text: '12.400, 12.800, 13.100, 13.050', correct: false },
                { id: '2', text: '12.400, 12.800, 13.050, 13.100', correct: true },
                { id: '3', text: '13.100, 13.050, 12.800, 12.400', correct: false },
              ].map((opt) => {
                const isSelected = miniQuizAnswered['mini4'] === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => handleSelectMiniAnswer('mini4', opt.id, opt.correct)}
                    className={`w-full p-3 text-left rounded-xl border text-xs sm:text-sm font-medium transition-all ${
                      isSelected
                        ? opt.correct
                          ? 'bg-purple-600 text-white border-purple-700 font-bold'
                          : 'bg-rose-500 text-white border-rose-600'
                        : 'bg-white border-purple-200 text-slate-800 hover:bg-purple-100/60'
                    }`}
                  >
                    {opt.text}
                  </button>
                );
              })}
            </div>
            {miniQuizAnswered['mini4'] && (
              <div className="mt-3 text-xs text-purple-950 bg-white/90 p-2.5 rounded-xl border border-purple-300">
                {miniQuizAnswered['mini4'] === '2'
                  ? 'Benar sekali! 12.400 < 12.800 < 13.050 < 13.100. Pilihan 2 tersusun menaik dengan tepat.'
                  : 'Perhatikan 13.050 dan 13.100. Nilai 13.050 lebih kecil daripada 13.100, jadi 13.050 harus ditulis lebih dulu.'}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Footer Proceed Button */}
      <div className="flex justify-end mt-6">
        <button
          onClick={() => {
            soundFx.playClick();
            onProceed();
          }}
          className="px-6 py-3 rounded-xl bg-linear-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center gap-2 active:scale-95"
        >
          <span>Lanjut ke Laboratorium Simulasi</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
