import React, { useState } from 'react';
import {
  HeartHandshake,
  Smile,
  CheckSquare,
  Square,
  Printer,
  Award,
  Sparkles,
  BookCheck,
  Send,
  CheckCircle2,
  Volume2,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundFx, speakIndonesian } from '../../utils/audio';

interface RefleksiKesimpulanSlideProps {
  studentName: string;
  setStudentName: (name: string) => void;
  finalScore: number;
}

type FeelingType = 'sangat-senang' | 'senang' | 'penasaran' | 'perlu-latihan';

export const RefleksiKesimpulanSlide: React.FC<RefleksiKesimpulanSlideProps> = ({
  studentName,
  setStudentName,
  finalScore,
}) => {
  const [selectedFeeling, setSelectedFeeling] = useState<FeelingType>('sangat-senang');
  const [selfAssessment, setSelfAssessment] = useState<Record<string, boolean>>({
    reading: true,
    placeValue: true,
    comparing: true,
    ordering: true,
  });
  const [favPart, setFavPart] = useState('Saya paling suka saat bermain simulator neraca dan teka-teki stadion!');
  const [futureGoal, setFutureGoal] = useState('Saya ingin terus giat berlatih berhitung dan teliti saat membandingkan angka.');
  const [isSaved, setIsSaved] = useState(false);

  const toggleSelfCheck = (key: string) => {
    soundFx.playClick();
    setSelfAssessment((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleSaveReflection = (e: React.FormEvent) => {
    e.preventDefault();
    soundFx.playFanfare();
    setIsSaved(true);
    confetti({
      particleCount: 90,
      spread: 70,
      origin: { y: 0.6 },
    });
  };

  const handlePrintCertificate = () => {
    soundFx.playClick();
    window.print();
  };

  const todayDate = new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="max-w-5xl mx-auto py-4 sm:py-6 px-2 sm:px-4">
      {/* Header Banner */}
      <div className="bg-teal-500/10 border border-teal-200 rounded-2xl p-4 sm:p-5 mb-5 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-teal-600 text-white flex items-center justify-center shrink-0 shadow-xs">
            <HeartHandshake className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-bold text-teal-800 uppercase tracking-wide">
              Refleksi Belajar & Rangkuman Akhir
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-display">
              Refleksi Mandiri, Kesimpulan & Sertifikat
            </h2>
          </div>
        </div>

        <button
          onClick={() => {
            soundFx.playClick();
            speakIndonesian(
              'Selamat kamu telah menyelesaikan seluruh pembelajaran! Sekarang saatnya merefleksikan apa yang sudah dipelajari dan mencetak sertifikat kelulusanmu!'
            );
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-white text-teal-800 hover:bg-teal-50 border border-teal-200 rounded-xl text-xs font-bold transition-all shadow-xs shrink-0"
        >
          <Volume2 className="w-4 h-4 text-teal-600" />
          <span>Dengarkan Apresiasi</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
        {/* LEFT COLUMN: REFLECTION FORM */}
        <div className="lg:col-span-7 space-y-5">
          {/* 1. Ekspresi Perasaan & Emosi Belajar */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wide mb-3 flex items-center gap-2">
              <Smile className="w-4 h-4 text-teal-600" />
              1. Bagaimana Perasaanmu Setelah Belajar Hari Ini?
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: 'sangat-senang' as const, emoji: '🤩', label: 'Sangat Senang' },
                { id: 'senang' as const, emoji: '😊', label: 'Paham & Seru' },
                { id: 'penasaran' as const, emoji: '🧐', label: 'Makin Penasaran' },
                { id: 'perlu-latihan' as const, emoji: '💪', label: 'Perlu Latihan' },
              ].map((f) => (
                <button
                  key={f.id}
                  onClick={() => {
                    soundFx.playClick();
                    setSelectedFeeling(f.id);
                  }}
                  className={`p-3 rounded-xl border text-center transition-all ${
                    selectedFeeling === f.id
                      ? 'bg-teal-50 border-teal-400 ring-2 ring-teal-400/30 font-bold'
                      : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <div className="text-2xl mb-1">{f.emoji}</div>
                  <div className="text-xs text-slate-700">{f.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* 2. Self-Assessment Checklist */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wide mb-3 flex items-center gap-2">
              <BookCheck className="w-4 h-4 text-teal-600" />
              2. Penilaian Pemahaman Mandiri (Self-Assessment)
            </h3>
            <div className="space-y-2">
              {[
                {
                  key: 'reading',
                  text: 'Saya sudah bisa membaca lambang bilangan cacah sampai 100.000 dengan benar sesuai tanda titik pemisah.',
                },
                {
                  key: 'placeValue',
                  text: 'Saya memahami nilai tempat (puluh ribuan s.d. satuan) dan bentuk penjumlahan panjang (dekomposisi).',
                },
                {
                  key: 'comparing',
                  text: 'Saya bisa membandingkan dua bilangan cacah secara logis mulai dari angka paling kiri menggunakan tanda >, <, atau =.',
                },
                {
                  key: 'ordering',
                  text: 'Saya mampu mengurutkan deret bilangan cacah baik dari yang terkecil maupun terbesar.',
                },
              ].map((item) => {
                const checked = selfAssessment[item.key];
                return (
                  <button
                    key={item.key}
                    onClick={() => toggleSelfCheck(item.key)}
                    className={`w-full text-left p-3 rounded-xl border transition-all flex items-start gap-3 ${
                      checked
                        ? 'bg-emerald-50/80 border-emerald-300'
                        : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <div className="mt-0.5 text-emerald-600">
                      {checked ? (
                        <CheckSquare className="w-5 h-5" />
                      ) : (
                        <Square className="w-5 h-5 text-slate-400" />
                      )}
                    </div>
                    <span className="text-xs sm:text-sm text-slate-800 font-medium leading-relaxed">
                      {item.text}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Kesan & Motivasi Masa Depan */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
            <form onSubmit={handleSaveReflection}>
              <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wide mb-3 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-teal-600" />
                3. Kesan Pembelajaran & Tekad Belajar ke Depan
              </h3>

              <div className="space-y-3 mb-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Hal apa yang paling seru dan kamu sukai dalam pembelajaran ini?
                  </label>
                  <input
                    type="text"
                    value={favPart}
                    onChange={(e) => setFavPart(e.target.value)}
                    placeholder="Tuliskan pengalaman belajarmu..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs sm:text-sm text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-teal-500 font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Motivasi & tekad belajarmu untuk perbaikan masa depan:
                  </label>
                  <input
                    type="text"
                    value={futureGoal}
                    onChange={(e) => setFutureGoal(e.target.value)}
                    placeholder="Contoh: Saya akan lebih teliti memeriksa urutan angka..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs sm:text-sm text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-teal-500 font-medium"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all shadow-xs active:scale-95"
                >
                  <Send className="w-4 h-4" />
                  <span>Simpan Refleksi Diri</span>
                </button>
                {isSaved && (
                  <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" /> Refleksi Tersimpan!
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* RIGHT COLUMN: RANGKUMAN & SERTIFIKAT */}
        <div className="lg:col-span-5 space-y-5">
          {/* Kesimpulan & Rangkuman Materi */}
          <div className="bg-amber-50/80 border border-amber-200 rounded-2xl p-5 shadow-xs">
            <h3 className="text-sm font-bold text-amber-900 uppercase tracking-wide mb-3 flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-600" />
              Kesimpulan & Rangkuman Materi
            </h3>
            <div className="space-y-2.5 text-xs text-slate-700">
              <div className="bg-white p-3 rounded-xl border border-amber-200">
                <strong className="text-amber-900 block mb-0.5">1. Membaca:</strong>
                Gunakan titik pemisah setiap 3 digit dari kanan untuk memisahkan periode ribuan dan periode satuan.
              </div>
              <div className="bg-white p-3 rounded-xl border border-amber-200">
                <strong className="text-amber-900 block mb-0.5">2. Nilai Tempat:</strong>
                5 digit terdiri dari puluh ribuan, ribuan, ratusan, puluhan, dan satuan. Bentuk panjang adalah hasil penjumlahannya.
              </div>
              <div className="bg-white p-3 rounded-xl border border-amber-200">
                <strong className="text-amber-900 block mb-0.5">3. Membandingkan:</strong>
                Hitung jumlah digit lebih dulu, lalu bandingkan angka dari nilai tempat paling kiri (tertinggi).
              </div>
              <div className="bg-white p-3 rounded-xl border border-amber-200">
                <strong className="text-amber-900 block mb-0.5">4. Mengurutkan:</strong>
                Urutan menaik (kecil ke besar) atau urutan menurun (besar ke kecil) dengan membandingkan nilai tempat secara sistematis.
              </div>
            </div>
          </div>

          {/* Student Name updater for certificate */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
              Nama di Sertifikat Kelulusan:
            </label>
            <input
              type="text"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="Ketik nama lengkapmu di sini..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs sm:text-sm font-bold text-slate-800"
            />
          </div>
        </div>
      </div>

      {/* PRINTABLE OFFICIAL CERTIFICATE */}
      <div className="print-area bg-linear-to-b from-amber-50 to-orange-50/40 rounded-3xl border-4 border-amber-300 p-6 sm:p-10 shadow-lg relative overflow-hidden mb-6 text-center">
        {/* Certificate Decorative Border */}
        <div className="border-2 border-dashed border-amber-400/80 rounded-2xl p-6 sm:p-8 bg-white/90">
          <div className="w-16 h-16 rounded-2xl bg-amber-500 text-white flex items-center justify-center mx-auto mb-3 shadow-md">
            <Award className="w-8 h-8" />
          </div>

          <div className="text-xs font-bold text-amber-800 uppercase tracking-widest mb-1">
            KEMENTERIAN PENDIDIKAN, KEBUDAYAAN, RISET, DAN TEKNOLOGI
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 font-display mb-1">
            SERTIFIKAT PENGHARGAAN JUARA
          </h2>
          <div className="text-xs text-slate-500 uppercase tracking-wider mb-4">
            MEDIA PEMBELAJARAN INTERAKTIF MATEMATIKA FASE C (KELAS 5 SD)
          </div>

          <p className="text-xs sm:text-sm text-slate-600">
            Diberikan dengan penuh bangga dan apresiasi setinggi-tingginya kepada:
          </p>

          {/* Student Name */}
          <div className="my-3 py-2 border-b-2 border-amber-400 max-w-md mx-auto">
            <h3 className="text-xl sm:text-3xl font-extrabold text-amber-950 font-display">
              {studentName.trim() || 'Raditya Pratama (Sobat Juara)'}
            </h3>
          </div>

          <p className="text-xs sm:text-sm text-slate-700 max-w-xl mx-auto leading-relaxed mb-6">
            Atas keberhasilan luar biasa dalam menuntaskan modul <strong>Bilangan Cacah sampai 100.000</strong>, menguasai keterampilan membaca, menulis, membandingkan, serta mengurutkan bilangan cacah dengan tekun dan ceria.
          </p>

          {/* Signatures & Date */}
          <div className="grid grid-cols-2 gap-4 max-w-lg mx-auto pt-4 border-t border-slate-200 text-xs">
            <div>
              <span className="text-slate-500">Tanggal Penyelesaian:</span>
              <p className="font-bold text-slate-800">{todayDate}</p>
            </div>
            <div>
              <span className="text-slate-500">Guru Pengampu:</span>
              <p className="font-bold text-slate-800">Guru Matematika Fase C</p>
            </div>
          </div>
        </div>
      </div>

      {/* Print Button */}
      <div className="flex justify-center mb-6">
        <button
          onClick={handlePrintCertificate}
          className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 shadow-md hover:shadow-lg transition-all active:scale-95"
        >
          <Printer className="w-4 h-4" />
          <span>Cetak / Simpan Sertifikat (PDF)</span>
        </button>
      </div>
    </div>
  );
};
