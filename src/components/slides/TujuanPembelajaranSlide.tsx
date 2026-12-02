import React, { useState } from 'react';
import {
  Target,
  CheckSquare,
  Square,
  ArrowRight,
  Sparkles,
  BookOpen,
  Volume2,
} from 'lucide-react';
import { LEARNING_OBJECTIVES } from '../../data/learningContent';
import { soundFx, speakIndonesian } from '../../utils/audio';

interface TujuanPembelajaranSlideProps {
  onProceed: () => void;
}

export const TujuanPembelajaranSlide: React.FC<TujuanPembelajaranSlideProps> = ({
  onProceed,
}) => {
  const [checkedMissions, setCheckedMissions] = useState<Record<string, boolean>>({
    'TP-1': false,
    'TP-2': false,
    'TP-3': false,
    'TP-4': false,
  });

  const toggleCheck = (code: string) => {
    soundFx.playClick();
    setCheckedMissions((prev) => ({
      ...prev,
      [code]: !prev[code],
    }));
  };

  const handleSpeakAll = () => {
    soundFx.playClick();
    speakIndonesian(
      'Tujuan pembelajaran kita adalah: Satu, membaca bilangan cacah sampai seratus ribu. Dua, menulis dan menentukan nilai tempat serta dekomposisi bilangan. Tiga, membandingkan dua bilangan cacah. Dan empat, mengurutkan bilangan cacah dari yang terkecil maupun terbesar.'
    );
  };

  const allChecked = Object.values(checkedMissions).every(Boolean);

  return (
    <div className="max-w-5xl mx-auto py-4 sm:py-6 px-2 sm:px-4">
      {/* Header Banner */}
      <div className="bg-emerald-500/10 border border-emerald-200 rounded-2xl p-4 sm:p-5 mb-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-xs">
            <Target className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-bold text-emerald-800 uppercase tracking-wide">
              Alur Tujuan Pembelajaran (ATP) Fase C
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-display">
              Target Misi Juara Matematika
            </h2>
          </div>
        </div>

        <button
          onClick={handleSpeakAll}
          className="flex items-center gap-1.5 px-3 py-2 bg-white text-emerald-800 hover:bg-emerald-50 rounded-xl border border-emerald-200 text-xs font-bold transition-all shadow-xs shrink-0"
        >
          <Volume2 className="w-4 h-4 text-emerald-600" />
          <span>Dengarkan Target</span>
        </button>
      </div>

      <p className="text-sm sm:text-base text-slate-700 mb-6">
        Setelah menyelesaikan seluruh slide interaktif ini, kamu akan menguasai 4 kemampuan hebat berikut. Klik centang pada setiap misi yang siap kamu taklukkan!
      </p>

      {/* 4 Objective Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {LEARNING_OBJECTIVES.map((item, idx) => {
          const isDone = checkedMissions[item.code];
          return (
            <div
              key={item.code}
              onClick={() => toggleCheck(item.code)}
              className={`p-5 rounded-2xl border transition-all cursor-pointer select-none flex flex-col justify-between group ${
                isDone
                  ? 'bg-emerald-50/90 border-emerald-400 shadow-xs'
                  : 'bg-white border-slate-200 hover:border-emerald-300 hover:shadow-xs'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-lg bg-emerald-100 text-emerald-900">
                    Misi #{idx + 1} · {item.code}
                  </span>
                  <div className="text-emerald-700">
                    {isDone ? (
                      <CheckSquare className="w-5 h-5 text-emerald-600" />
                    ) : (
                      <Square className="w-5 h-5 text-slate-400 group-hover:text-emerald-500" />
                    )}
                  </div>
                </div>

                <h3 className="text-base font-bold text-slate-900 mb-2 font-display">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3">
                  {item.desc}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100/80 flex items-center gap-2 text-[11px] sm:text-xs text-emerald-800 font-medium">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Indikator: {item.indicator}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Commitment Box */}
      <div className="bg-amber-50 rounded-2xl border border-amber-200 p-4 sm:p-5 mb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="text-2xl">🎯</div>
          <div>
            <h4 className="font-bold text-slate-900 text-sm sm:text-base">
              Siap Memulai Petualangan Materi?
            </h4>
            <p className="text-xs text-slate-600">
              {allChecked
                ? 'Semua misi telah kamu centang! Semangat belajarmu luar biasa!'
                : 'Klik kartu di atas untuk menyatakan kesiapanmu pada tiap misi.'}
            </p>
          </div>
        </div>

        <button
          onClick={() => {
            soundFx.playClick();
            onProceed();
          }}
          className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 active:scale-95 shrink-0"
        >
          <BookOpen className="w-4 h-4" />
          <span>Buka Ruang Materi Pokok</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
