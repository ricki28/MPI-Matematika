import React, { useState } from 'react';
import {
  HelpCircle,
  CheckCircle,
  XCircle,
  ArrowRight,
  RotateCcw,
  Sparkles,
  BookOpenCheck,
  Volume2,
} from 'lucide-react';
import { DIAGNOSTIC_QUESTIONS } from '../../data/learningContent';
import { soundFx, speakIndonesian } from '../../utils/audio';

interface AsesmenAwalSlideProps {
  onProceed: () => void;
}

export const AsesmenAwalSlide: React.FC<AsesmenAwalSlideProps> = ({ onProceed }) => {
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedOptions, setSelectedOptions] = useState<Record<number, string>>({});
  const [hasFinishedAll, setHasFinishedAll] = useState<boolean>(false);

  const question = DIAGNOSTIC_QUESTIONS[currentIdx];
  const selectedOptId = selectedOptions[question.id];
  const selectedOptionObj = question.options.find((opt) => opt.id === selectedOptId);

  const handleSelectOption = (optId: string) => {
    // If already selected, do nothing
    if (selectedOptions[question.id]) return;

    const optObj = question.options.find((o) => o.id === optId);
    if (!optObj) return;

    if (optObj.isCorrect) {
      soundFx.playCorrect();
    } else {
      soundFx.playWrong();
    }

    const updated = { ...selectedOptions, [question.id]: optId };
    setSelectedOptions(updated);

    // If finished all questions
    if (Object.keys(updated).length === DIAGNOSTIC_QUESTIONS.length) {
      setHasFinishedAll(true);
    }
  };

  const handleNext = () => {
    soundFx.playClick();
    if (currentIdx < DIAGNOSTIC_QUESTIONS.length - 1) {
      setCurrentIdx(currentIdx + 1);
    }
  };

  const handlePrev = () => {
    soundFx.playClick();
    if (currentIdx > 0) {
      setCurrentIdx(currentIdx - 1);
    }
  };

  const handleReset = () => {
    soundFx.playClick();
    setSelectedOptions({});
    setCurrentIdx(0);
    setHasFinishedAll(false);
  };

  // Calculate score
  const correctCount = DIAGNOSTIC_QUESTIONS.filter((q) => {
    const chosen = selectedOptions[q.id];
    const opt = q.options.find((o) => o.id === chosen);
    return opt?.isCorrect;
  }).length;

  return (
    <div className="max-w-4xl mx-auto py-4 sm:py-6 px-2 sm:px-4">
      {/* Slide Header */}
      <div className="bg-blue-500/10 border border-blue-200 rounded-2xl p-4 sm:p-5 mb-5 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-xs">
            <BookOpenCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-bold text-blue-800 uppercase tracking-wide">
              Asesmen Diagnostik Awal
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-display">
              Cek Pemahaman Awal & Alasan Jawaban
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-600 font-medium">
            Soal {currentIdx + 1} dari {DIAGNOSTIC_QUESTIONS.length}
          </span>
          <div className="flex gap-1">
            {DIAGNOSTIC_QUESTIONS.map((q, idx) => {
              const answered = selectedOptions[q.id];
              const isCorrect = q.options.find((o) => o.id === answered)?.isCorrect;
              return (
                <button
                  key={q.id}
                  onClick={() => {
                    soundFx.playClick();
                    setCurrentIdx(idx);
                  }}
                  className={`w-7 h-7 rounded-lg text-xs font-bold transition-all ${
                    idx === currentIdx
                      ? 'ring-2 ring-blue-500 ring-offset-1'
                      : ''
                  } ${
                    answered
                      ? isCorrect
                        ? 'bg-emerald-500 text-white'
                        : 'bg-rose-500 text-white'
                      : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
                  }`}
                  title={`Buka Soal ${idx + 1}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Question Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 shadow-sm mb-5">
        <div className="flex items-center justify-between mb-3 text-xs text-slate-500">
          <span className="font-semibold text-blue-700">
            {question.context}
          </span>
          <button
            onClick={() => {
              soundFx.playClick();
              speakIndonesian(question.question);
            }}
            className="flex items-center gap-1 text-slate-600 hover:text-blue-700 font-medium"
            title="Dengarkan Soal"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>Dengarkan Soal</span>
          </button>
        </div>

        <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-5 whitespace-pre-line leading-snug">
          {question.question}
        </h3>

        {/* Options Grid */}
        <div className="space-y-2.5 mb-5">
          {question.options.map((opt) => {
            const isSelected = selectedOptId === opt.id;
            const hasAnswered = !!selectedOptId;

            let btnStyle =
              'border-slate-200 bg-slate-50/70 hover:bg-blue-50/50 hover:border-blue-300 text-slate-800';
            if (hasAnswered) {
              if (opt.isCorrect) {
                btnStyle =
                  'border-emerald-500 bg-emerald-50 text-emerald-950 ring-1 ring-emerald-500 font-semibold';
              } else if (isSelected && !opt.isCorrect) {
                btnStyle =
                  'border-rose-400 bg-rose-50 text-rose-950 ring-1 ring-rose-400';
              } else {
                btnStyle = 'border-slate-200 bg-slate-50 text-slate-400 opacity-60';
              }
            }

            return (
              <button
                key={opt.id}
                onClick={() => handleSelectOption(opt.id)}
                disabled={hasAnswered}
                className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center justify-between gap-3 text-sm sm:text-base ${btnStyle}`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 ${
                      isSelected
                        ? opt.isCorrect
                          ? 'bg-emerald-600 text-white'
                          : 'bg-rose-500 text-white'
                        : hasAnswered && opt.isCorrect
                        ? 'bg-emerald-600 text-white'
                        : 'bg-white border border-slate-300 text-slate-700'
                    }`}
                  >
                    {opt.id}
                  </span>
                  <span>{opt.text}</span>
                </div>

                {hasAnswered && (
                  <div>
                    {opt.isCorrect && (
                      <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                    )}
                    {isSelected && !opt.isCorrect && (
                      <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                    )}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* FEEDBACK EXPLANATION BOX (CRITICAL REQUIREMENT: Tampilkan dengan alasannya jika salah!) */}
        {selectedOptionObj && (
          <div
            className={`p-4 rounded-xl border leading-relaxed text-sm animate-in fade-in duration-200 ${
              selectedOptionObj.isCorrect
                ? 'bg-emerald-50/90 border-emerald-300 text-emerald-950'
                : 'bg-amber-50/90 border-amber-300 text-amber-950'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {selectedOptionObj.isCorrect ? (
                <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <HelpCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
              )}
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-xs uppercase tracking-wider">
                    {selectedOptionObj.isCorrect
                      ? 'Penjelasan Jawaban Benar:'
                      : 'Mari Pahami: Mengapa Pilihan Ini Belum Tepat?'}
                  </span>
                  <button
                    onClick={() => {
                      soundFx.playClick();
                      speakIndonesian(selectedOptionObj.explanation);
                    }}
                    className="flex items-center gap-1 text-xs opacity-80 hover:opacity-100 font-semibold"
                    title="Dengarkan Penjelasan Guru"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>Dengarkan</span>
                  </button>
                </div>
                <p className="text-xs sm:text-sm">
                  {selectedOptionObj.explanation}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Completion Diagnostic Summary Banner */}
      {hasFinishedAll && (
        <div className="bg-linear-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-5 mb-5 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4 animate-in zoom-in-95 duration-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center font-extrabold text-lg shadow-xs">
              {correctCount}/{DIAGNOSTIC_QUESTIONS.length}
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-base">
                {correctCount === 4
                  ? 'Luar Biasa! Pondasi Matematikamu Sangat Kuat! 🌟'
                  : correctCount >= 2
                  ? 'Bagus Sekali! Kamu Sudah Siap Belajar Lebih Jauh! 👍'
                  : 'Tetap Semangat! Di Slide Berikutnya Kita Akan Kupas Tuntas! 💪'}
              </h4>
              <p className="text-xs sm:text-sm text-slate-600">
                Kamu menjawab benar {correctCount} dari 4 soal prasyarat. Semua materi akan dipelajari dengan mudah di slide selanjutnya!
              </p>
            </div>
          </div>
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 bg-white border border-slate-200 rounded-xl hover:bg-slate-100 transition-colors shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Coba Lagi</span>
          </button>
        </div>
      )}

      {/* Navigation Footer */}
      <div className="flex items-center justify-between">
        <button
          onClick={handlePrev}
          disabled={currentIdx === 0}
          className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl border transition-all ${
            currentIdx === 0
              ? 'opacity-40 border-slate-200 text-slate-400 cursor-not-allowed'
              : 'border-slate-300 text-slate-700 hover:bg-slate-100'
          }`}
        >
          &larr; Soal Sebelumnya
        </button>

        {currentIdx < DIAGNOSTIC_QUESTIONS.length - 1 ? (
          <button
            onClick={handleNext}
            className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm transition-all shadow-xs flex items-center gap-1.5 active:scale-95"
          >
            <span>Soal Selanjutnya</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            onClick={() => {
              soundFx.playClick();
              onProceed();
            }}
            className="px-6 py-2.5 rounded-xl bg-linear-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold text-xs sm:text-sm transition-all shadow-md flex items-center gap-2 active:scale-95"
          >
            <Sparkles className="w-4 h-4" />
            <span>Lihat Tujuan Pembelajaran</span>
          </button>
        )}
      </div>
    </div>
  );
};
