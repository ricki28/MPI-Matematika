import React, { useState } from 'react';
import {
  Award,
  CheckCircle,
  XCircle,
  ArrowRight,
  RotateCcw,
  Star,
  CheckCircle2,
  Volume2,
  ChevronRight,
  ChevronLeft,
  BookOpen,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { SUMMATIVE_QUESTIONS } from '../../data/learningContent';
import { soundFx, speakIndonesian } from '../../utils/audio';

interface AsesmenAkhirSlideProps {
  onProceed: () => void;
  onScoreCalculated?: (score: number) => void;
}

export const AsesmenAkhirSlide: React.FC<AsesmenAkhirSlideProps> = ({
  onProceed,
  onScoreCalculated,
}) => {
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const question = SUMMATIVE_QUESTIONS[currentIdx];
  const totalQuestions = SUMMATIVE_QUESTIONS.length;

  const handleSelectOption = (optId: string) => {
    if (isSubmitted) return;
    soundFx.playClick();
    setUserAnswers((prev) => ({
      ...prev,
      [question.id]: optId,
    }));
  };

  const handleNext = () => {
    soundFx.playClick();
    if (currentIdx < totalQuestions - 1) {
      setCurrentIdx(currentIdx + 1);
    }
  };

  const handlePrev = () => {
    soundFx.playClick();
    if (currentIdx > 0) {
      setCurrentIdx(currentIdx - 1);
    }
  };

  const handleSubmitEvaluation = () => {
    setIsSubmitted(true);
    const correctCount = SUMMATIVE_QUESTIONS.filter(
      (q) => userAnswers[q.id] === q.correctAnswer
    ).length;
    const finalScore = Math.round((correctCount / totalQuestions) * 100);

    if (onScoreCalculated) {
      onScoreCalculated(finalScore);
    }

    if (finalScore >= 70) {
      soundFx.playFanfare();
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 },
      });
    } else {
      soundFx.playCorrect();
    }
  };

  const handleRetake = () => {
    soundFx.playClick();
    setUserAnswers({});
    setIsSubmitted(false);
    setCurrentIdx(0);
  };

  // Calculations
  const answeredCount = Object.keys(userAnswers).length;
  const correctCount = SUMMATIVE_QUESTIONS.filter(
    (q) => userAnswers[q.id] === q.correctAnswer
  ).length;
  const score = Math.round((correctCount / totalQuestions) * 100);

  return (
    <div className="max-w-4xl mx-auto py-4 sm:py-6 px-2 sm:px-4">
      {/* Header Banner */}
      <div className="bg-amber-500/10 border border-amber-300 rounded-2xl p-4 sm:p-5 mb-5 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-amber-600 text-white flex items-center justify-center shrink-0 shadow-xs">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-bold text-amber-800 uppercase tracking-wide">
              Evaluasi Pembelajaran Akhir
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-display">
              Tantangan Asesmen Akhir Fase C
            </h2>
          </div>
        </div>

        {/* Question Selector Dots */}
        <div className="flex items-center gap-1.5">
          {SUMMATIVE_QUESTIONS.map((q, idx) => {
            const isAnswered = !!userAnswers[q.id];
            const isCorrect = userAnswers[q.id] === q.correctAnswer;
            return (
              <button
                key={q.id}
                onClick={() => {
                  soundFx.playClick();
                  setCurrentIdx(idx);
                }}
                className={`w-7 h-7 rounded-lg text-xs font-bold transition-all ${
                  idx === currentIdx ? 'ring-2 ring-amber-500 ring-offset-1' : ''
                } ${
                  isSubmitted
                    ? isCorrect
                      ? 'bg-emerald-500 text-white'
                      : 'bg-rose-500 text-white'
                    : isAnswered
                    ? 'bg-amber-500 text-white'
                    : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                }`}
                title={`Soal ${idx + 1}`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>

      {/* RESULT SCORE SUMMARY (If Submitted) */}
      {isSubmitted && (
        <div className="bg-white rounded-3xl border border-amber-300 p-6 sm:p-8 shadow-md mb-6 animate-in zoom-in-95 duration-200 text-center">
          <div className="inline-flex items-center gap-1 text-amber-500 mb-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`w-6 h-6 ${
                  score >= star * 20
                    ? 'fill-amber-400 text-amber-400'
                    : 'text-slate-300'
                }`}
              />
            ))}
          </div>

          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-1 font-display">
            {score === 100
              ? 'Sempurna! Nilai 100! Juara Sejati Matematika! 🏆'
              : score >= 80
              ? 'Hebat Sekali! Kamu Sudah Sangat Menguasai Materi! 🌟'
              : score >= 60
              ? 'Bagus! Pemahamanmu Sudah Cukup Baik, Terus Berlatih! 👍'
              : 'Tetap Semangat! Pelajari Ulang Pembahasan di Bawah Ini! 💪'}
          </h3>

          <p className="text-sm text-slate-600 mb-4">
            Kamu berhasil menjawab dengan benar <strong>{correctCount}</strong> dari{' '}
            <strong>{totalQuestions}</strong> soal tantangan.
          </p>

          <div className="inline-block px-6 py-2.5 bg-amber-50 border border-amber-200 rounded-2xl text-3xl font-extrabold text-amber-900 font-mono mb-4">
            Skor Akhir: {score} / 100
          </div>

          <div className="flex items-center justify-center gap-3">
            <button
              onClick={handleRetake}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl border border-slate-300 transition-colors flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Ulangi Asesmen</span>
            </button>
            <button
              onClick={() => {
                soundFx.playClick();
                onProceed();
              }}
              className="px-6 py-2.5 bg-linear-to-r from-emerald-600 to-teal-600 text-white text-xs sm:text-sm font-bold rounded-xl shadow-xs hover:shadow-md transition-all flex items-center gap-1.5"
            >
              <span>Lanjut ke Refleksi & Sertifikat Juara</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* QUESTION CARD */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 shadow-xs mb-5">
        <div className="flex items-center justify-between mb-3 text-xs text-slate-500">
          <span className="font-semibold text-amber-800 uppercase tracking-wide">
            Sub-Materi: {question.subMaterial.toUpperCase()}
          </span>
          <button
            onClick={() => {
              soundFx.playClick();
              speakIndonesian(question.question);
            }}
            className="flex items-center gap-1 text-slate-600 hover:text-amber-700 font-medium"
            title="Dengarkan Soal"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>Dengarkan Soal</span>
          </button>
        </div>

        <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-5 whitespace-pre-line leading-relaxed">
          {question.id}. {question.question}
        </h3>

        {/* Options */}
        <div className="space-y-2.5 mb-5">
          {question.options.map((opt) => {
            const isSelected = userAnswers[question.id] === opt.id;
            const isCorrect = opt.id === question.correctAnswer;

            let btnStyle =
              'border-slate-200 bg-slate-50/70 hover:bg-amber-50/60 hover:border-amber-300 text-slate-800';

            if (isSubmitted) {
              if (isCorrect) {
                btnStyle =
                  'border-emerald-500 bg-emerald-50 text-emerald-950 ring-1 ring-emerald-500 font-semibold';
              } else if (isSelected && !isCorrect) {
                btnStyle = 'border-rose-400 bg-rose-50 text-rose-950 ring-1 ring-rose-400';
              } else {
                btnStyle = 'border-slate-200 bg-slate-50 text-slate-400 opacity-60';
              }
            } else if (isSelected) {
              btnStyle =
                'border-amber-500 bg-amber-50/80 text-amber-950 ring-2 ring-amber-500/40 font-bold';
            }

            return (
              <button
                key={opt.id}
                onClick={() => handleSelectOption(opt.id)}
                disabled={isSubmitted}
                className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center justify-between gap-3 text-sm sm:text-base ${btnStyle}`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 ${
                      isSelected
                        ? 'bg-amber-500 text-white'
                        : 'bg-white border border-slate-300 text-slate-700'
                    }`}
                  >
                    {opt.id}
                  </span>
                  <span>{opt.text}</span>
                </div>

                {isSubmitted && (
                  <div>
                    {isCorrect && <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />}
                    {isSelected && !isCorrect && (
                      <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                    )}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Explanation Box (Visible When Submitted) */}
        {isSubmitted && (
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-700 leading-relaxed animate-in fade-in duration-200">
            <div className="flex items-center justify-between mb-1">
              <span className="font-bold text-amber-800 uppercase tracking-wider flex items-center gap-1.5">
                <BookOpen className="w-4 h-4" />
                Pembahasan Lengkap:
              </span>
              <button
                onClick={() => {
                  soundFx.playClick();
                  speakIndonesian(question.explanation);
                }}
                className="text-xs text-amber-700 hover:text-amber-900 font-semibold flex items-center gap-1"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Dengar Pembahasan</span>
              </button>
            </div>
            <p>{question.explanation}</p>
          </div>
        )}
      </div>

      {/* Navigation & Submit Toolbar */}
      <div className="flex items-center justify-between gap-3">
        <button
          onClick={handlePrev}
          disabled={currentIdx === 0}
          className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-xl border transition-all flex items-center gap-1 ${
            currentIdx === 0
              ? 'opacity-40 border-slate-200 text-slate-400 cursor-not-allowed'
              : 'border-slate-300 text-slate-700 hover:bg-slate-100'
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Sebelumnya</span>
        </button>

        <div className="flex items-center gap-2">
          {!isSubmitted && (
            <button
              onClick={handleSubmitEvaluation}
              disabled={answeredCount < totalQuestions}
              className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all shadow-xs flex items-center gap-1.5 ${
                answeredCount === totalQuestions
                  ? 'bg-amber-600 hover:bg-amber-700 text-white active:scale-95'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
              title={
                answeredCount < totalQuestions
                  ? `Jawab semua soal terlebih dahulu (${answeredCount}/${totalQuestions})`
                  : 'Kirim Jawaban'
              }
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Kirim Jawaban ({answeredCount}/{totalQuestions})</span>
            </button>
          )}

          {currentIdx < totalQuestions - 1 && (
            <button
              onClick={handleNext}
              className="px-4 py-2 text-xs sm:text-sm font-bold bg-slate-800 hover:bg-slate-900 text-white rounded-xl flex items-center gap-1 active:scale-95"
            >
              <span>Selanjutnya</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
