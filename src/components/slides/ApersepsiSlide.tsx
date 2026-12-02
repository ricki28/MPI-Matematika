import React, { useState } from 'react';
import {
  HelpCircle,
  Lightbulb,
  Send,
  MessageCircleQuestion,
  Users,
  Compass,
  CheckCircle2,
  Volume2,
} from 'lucide-react';
import { APERSEPSI_CASES } from '../../data/learningContent';
import { soundFx, speakIndonesian } from '../../utils/audio';

interface ApersepsiSlideProps {
  onProceed: () => void;
}

export const ApersepsiSlide: React.FC<ApersepsiSlideProps> = ({ onProceed }) => {
  const [activeCase, setActiveCase] = useState<number>(0);
  const [selectedCuriosity, setSelectedCuriosity] = useState<string | null>(null);
  const [userQuestion, setUserQuestion] = useState<string>('');
  const [submittedFeedback, setSubmittedFeedback] = useState<string | null>(null);

  const curCase = APERSEPSI_CASES[activeCase];

  const handleCuriosityClick = (q: string) => {
    soundFx.playClick();
    setSelectedCuriosity(q);
    speakIndonesian(q);
  };

  const handleSendQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userQuestion.trim()) return;
    soundFx.playCorrect();
    setSubmittedFeedback(
      `“Pertanyaan luar biasa, Detektif Cilik! Rasa penasaranmu tentang '${userQuestion}' adalah tanda bahwa kamu memiliki rasa ingin tahu seorang matematikawan sejati. Simpan pertanyaan ini di tokomu, karena kita akan membongkar kuncinya di materi selanjutnya!”`
    );
  };

  return (
    <div className="max-w-5xl mx-auto py-4 sm:py-6 px-2 sm:px-4">
      {/* Slide Header Banner */}
      <div className="bg-amber-500/10 border border-amber-300/80 rounded-2xl p-4 sm:p-5 mb-5 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-xs">
            <MessageCircleQuestion className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-bold text-amber-800 uppercase tracking-wide">
              Apersepsi & Investigasi Awal
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-display">
              Pojok Detektif Angka: Misteri Bilangan Besar!
            </h2>
          </div>
        </div>
        <div className="text-right text-xs text-slate-600 bg-white/80 px-3 py-2 rounded-xl border border-amber-200">
          <span className="font-semibold text-amber-900">Misi Detektif:</span> Amati, pikirkan pertanyaan, dan jangan buru-buru mencari rumus!
        </div>
      </div>

      {/* Case Selector Tabs */}
      <div className="flex items-center gap-2 mb-4">
        {APERSEPSI_CASES.map((item, idx) => (
          <button
            key={item.id}
            onClick={() => {
              soundFx.playClick();
              setActiveCase(idx);
              setSelectedCuriosity(null);
              setSubmittedFeedback(null);
            }}
            className={`flex-1 py-3 px-4 rounded-xl font-bold text-xs sm:text-sm border transition-all flex items-center justify-center gap-2 ${
              activeCase === idx
                ? 'bg-amber-600 text-white border-amber-600 shadow-sm'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-amber-50/70 hover:border-amber-300'
            }`}
          >
            {idx === 0 ? <Users className="w-4 h-4" /> : <Compass className="w-4 h-4" />}
            <span>Kasus {idx + 1}: {idx === 0 ? 'Lautan Penonton Stadion' : 'Populasi Dua Cagar Alam'}</span>
          </button>
        ))}
      </div>

      {/* Case Content Box */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-6">
        {/* Left: Case Story & Visual Clue */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold px-2.5 py-1 bg-amber-100 text-amber-900 rounded-lg">
                Berkas Investigasi Kasus #{activeCase + 1}
              </span>
              <button
                onClick={() => {
                  soundFx.playClick();
                  speakIndonesian(curCase.story);
                }}
                className="flex items-center gap-1.5 text-xs text-amber-700 hover:text-amber-900 font-semibold"
                title="Dengarkan Cerita Kasus"
              >
                <Volume2 className="w-4 h-4" />
                <span>Bacakan Cerita</span>
              </button>
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2 font-display">
              {curCase.title}
            </h3>

            <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-5">
              {curCase.story}
            </p>

            {/* Visual Clue Graphic Box */}
            {activeCase === 0 ? (
              <div className="bg-linear-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-4 text-center">
                <div className="text-xs font-bold text-amber-800 uppercase tracking-wider mb-1">
                  Papan Skor Digital Stadion
                </div>
                <div className="text-4xl sm:text-5xl font-extrabold text-amber-900 tracking-wider font-mono my-2">
                  78.542
                </div>
                <p className="text-xs text-slate-600">
                  Ada 5 angka berjajar dengan satu titik pemisah misterius di tengah.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-center">
                  <div className="text-xs font-bold text-emerald-800 mb-1">
                    Cagar Alam Rimba Raya
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-emerald-900 font-mono">
                    75.400
                  </div>
                  <p className="text-[11px] text-emerald-700 mt-1">Ekor Burung Jalak</p>
                </div>
                <div className="bg-teal-50 border border-teal-200 rounded-2xl p-4 text-center">
                  <div className="text-xs font-bold text-teal-800 mb-1">
                    Cagar Alam Bukit Hijau
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-teal-900 font-mono">
                    75.040
                  </div>
                  <p className="text-[11px] text-teal-700 mt-1">Ekor Burung Jalak</p>
                </div>
              </div>
            )}
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2 text-xs text-amber-800 bg-amber-50/60 p-2.5 rounded-xl">
            <Lightbulb className="w-4 h-4 text-amber-600 shrink-0" />
            <span><strong>Petunjuk Detektif:</strong> {curCase.hint}</span>
          </div>
        </div>

        {/* Right: Curiosity Spark Prompts & Input */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-wide mb-3">
              <HelpCircle className="w-4 h-4 text-amber-600" />
              Pertanyaan yang Memancing Rasa Penasaran:
            </div>

            <div className="space-y-2">
              {curCase.curiosityQuestions.map((q, i) => (
                <button
                  key={i}
                  onClick={() => handleCuriosityClick(q)}
                  className={`w-full text-left p-3 rounded-xl border text-xs sm:text-sm font-medium transition-all flex items-start gap-2.5 ${
                    selectedCuriosity === q
                      ? 'bg-amber-500 text-white border-amber-500 shadow-xs'
                      : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-amber-300 hover:bg-amber-50/50'
                  }`}
                >
                  <span className="font-bold opacity-80 shrink-0">?</span>
                  <span>{q}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Student Curiosity Submission Box */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <form onSubmit={handleSendQuestion}>
              <label
                htmlFor="user-question-input"
                className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-2"
              >
                Punya Pertanyaan Penasaran Sendiri? Tulis di Sini:
              </label>
              <div className="flex gap-2">
                <input
                  id="user-question-input"
                  type="text"
                  value={userQuestion}
                  onChange={(e) => setUserQuestion(e.target.value)}
                  placeholder="Contoh: Kenapa angka 100.000 punya nol lima buah?"
                  className="flex-1 bg-slate-50 px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-800 focus:outline-hidden focus:ring-2 focus:ring-amber-500"
                />
                <button
                  type="submit"
                  className="px-3.5 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold flex items-center gap-1 transition-all shrink-0 active:scale-95"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Kirim</span>
                </button>
              </div>
            </form>

            {submittedFeedback && (
              <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-900 leading-relaxed flex items-start gap-2 animate-in fade-in duration-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{submittedFeedback}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom navigation prompt */}
      <div className="flex justify-end">
        <button
          onClick={() => {
            soundFx.playClick();
            onProceed();
          }}
          className="px-6 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center gap-2 active:scale-95"
        >
          <span>Lanjut ke Asesmen Awal</span>
          <span aria-hidden="true">&rarr;</span>
        </button>
      </div>
    </div>
  );
};
