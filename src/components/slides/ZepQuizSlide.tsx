import React, { useState } from 'react';
import {
  Gamepad2,
  ExternalLink,
  Copy,
  Check,
  Trophy,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Flame,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundFx } from '../../utils/audio';

interface ZepQuizSlideProps {
  onProceed: () => void;
}

const ZEP_QUIZ_URL = 'https://quiz.zep.us/id/play/lrp6kP';

export const ZepQuizSlide: React.FC<ZepQuizSlideProps> = ({ onProceed }) => {
  const [copied, setCopied] = useState(false);
  const [zepDone, setZepDone] = useState(false);
  const [zepScore, setZepScore] = useState('');

  const handleCopyLink = () => {
    soundFx.playClick();
    navigator.clipboard.writeText(ZEP_QUIZ_URL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleLaunchZep = () => {
    soundFx.playFanfare();
    window.open(ZEP_QUIZ_URL, '_blank', 'noopener,noreferrer');
  };

  const handleConfirmZep = () => {
    soundFx.playFanfare();
    setZepDone(true);
    confetti({
      particleCount: 70,
      spread: 70,
      origin: { y: 0.6 },
    });
  };

  return (
    <div className="max-w-5xl mx-auto py-4 sm:py-6 px-2 sm:px-4">
      {/* Header Banner */}
      <div className="bg-rose-500/10 border border-rose-200 rounded-2xl p-4 sm:p-5 mb-5 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-linear-to-tr from-rose-500 to-orange-500 text-white flex items-center justify-center shrink-0 shadow-md">
            <Gamepad2 className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-bold text-rose-800 uppercase tracking-wide">
              Zona Gamifikasi & Metaverse Kuis
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-display">
              Misi Virtual: ZEP Quiz Arena
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-rose-50 text-rose-800 border border-rose-200 rounded-xl text-xs font-bold">
          <Flame className="w-4 h-4 text-orange-500" />
          <span>Tantangan Kelas 5 SD</span>
        </div>
      </div>

      {/* Main Game Showcase Card */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm mb-6 relative overflow-hidden">
        {/* Background decorative glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-linear-to-bl from-rose-100/50 via-amber-100/30 to-transparent rounded-bl-full pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left Column: Mission Description & Launch Button */}
          <div className="lg:col-span-7">
            <span className="text-xs font-extrabold px-3 py-1 bg-amber-100 text-amber-900 rounded-lg inline-block mb-3">
              Kuis Eksternal Resmi di ZEP.US
            </span>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3 font-display">
              Masuki Dunia Virtual & Taklukkan Soal Bilangan Cacah!
            </h3>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
              Saatnya bermain sambil belajar di dunia virtual ZEP Quiz! Kamu akan mengendalikan karakter avatar, berlari ke kotak jawaban yang benar, dan bersaing mengumpulkan poin tertinggi bersama teman-teman sekelas.
            </p>

            {/* Launch Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-6">
              <button
                onClick={handleLaunchZep}
                className="px-6 py-3.5 bg-linear-to-r from-rose-500 via-orange-500 to-amber-500 hover:from-rose-600 hover:to-amber-600 text-white font-extrabold text-base rounded-2xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 active:scale-95 group"
              >
                <Gamepad2 className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                <span>Buka Arena ZEP Quiz Sekarang!</span>
                <ExternalLink className="w-4 h-4" />
              </button>

              <button
                onClick={handleCopyLink}
                className="px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs sm:text-sm rounded-2xl border border-slate-200 transition-colors flex items-center justify-center gap-1.5"
                title="Salin Link Kuis ZEP"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span className="text-emerald-700 font-semibold">Tersalin!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Salin Link</span>
                  </>
                )}
              </button>
            </div>

            {/* Direct URL text display */}
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-600 flex items-center justify-between gap-2 overflow-x-auto">
              <span className="font-mono text-slate-800 truncate">{ZEP_QUIZ_URL}</span>
              <span className="text-[10px] text-slate-400 shrink-0">Buka di tab baru browser</span>
            </div>
          </div>

          {/* Right Column: Step-by-step Game Guide */}
          <div className="lg:col-span-5 bg-linear-to-br from-amber-50 to-orange-50/50 border border-amber-200 rounded-2xl p-5 shadow-xs">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-900 uppercase tracking-wider mb-4">
              <Trophy className="w-4 h-4 text-amber-600" />
              Cara Bermain di ZEP Quiz:
            </div>

            <ol className="space-y-3 text-xs sm:text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <span className="w-6 h-6 rounded-full bg-amber-500 text-white font-bold text-xs flex items-center justify-center shrink-0">
                  1
                </span>
                <span>Klik tombol <strong className="text-slate-900">“Buka Arena ZEP Quiz”</strong> di atas.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-6 h-6 rounded-full bg-amber-500 text-white font-bold text-xs flex items-center justify-center shrink-0">
                  2
                </span>
                <span>Ketik <strong className="text-slate-900">Nama Lengkapmu</strong> dan pilih avatar karakter petualangmu.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-6 h-6 rounded-full bg-amber-500 text-white font-bold text-xs flex items-center justify-center shrink-0">
                  3
                </span>
                <span>Gunakan tombol panah atau geser layar untuk bergerak menuju zona jawaban kuis.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-6 h-6 rounded-full bg-amber-500 text-white font-bold text-xs flex items-center justify-center shrink-0">
                  4
                </span>
                <span>Setelah selesai, kembali ke slide ini untuk mencatat skor dan mengikuti asesmen akhir!</span>
              </li>
            </ol>
          </div>
        </div>
      </div>

      {/* Completion Log & Score Record */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs mb-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6 text-emerald-600" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                Sudah Menyelesaikan Permainan di ZEP Quiz?
              </h4>
              <p className="text-xs text-slate-500">
                Catat hasil bermainmu agar terekam dalam perjalanan belajar ini.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <input
              type="text"
              value={zepScore}
              onChange={(e) => setZepScore(e.target.value)}
              placeholder="Skor ZEP (misal: 100)"
              className="bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs sm:text-sm text-slate-800 w-36 font-semibold"
            />
            <button
              onClick={handleConfirmZep}
              disabled={zepDone}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all ${
                zepDone
                  ? 'bg-emerald-600 text-white cursor-default'
                  : 'bg-slate-800 hover:bg-slate-900 text-white active:scale-95'
              }`}
            >
              {zepDone ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Tercatat!</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>Simpan Skor</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Footer Proceed Button */}
      <div className="flex justify-end">
        <button
          onClick={() => {
            soundFx.playClick();
            onProceed();
          }}
          className="px-6 py-3 rounded-xl bg-linear-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center gap-2 active:scale-95"
        >
          <span>Lanjut ke Tantangan Asesmen Akhir</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
