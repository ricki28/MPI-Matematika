import React from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Volume2,
  VolumeX,
  Grid,
  Maximize2,
  Minimize2,
  GraduationCap,
} from 'lucide-react';
import { SLIDES_LIST } from '../data/learningContent';
import { SlideId } from '../types';
import { soundFx } from '../utils/audio';

interface HeaderProps {
  currentSlideIndex: number;
  onSelectSlide: (index: number) => void;
  onOpenDrawer: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentSlideIndex,
  onSelectSlide,
  onOpenDrawer,
  soundEnabled,
  onToggleSound,
  isFullscreen,
  onToggleFullscreen,
}) => {
  const currentSlide = SLIDES_LIST[currentSlideIndex];
  const totalSlides = SLIDES_LIST.length;
  const progressPercent = Math.round(((currentSlideIndex + 1) / totalSlides) * 100);

  const handlePrev = () => {
    if (currentSlideIndex > 0) {
      soundFx.playClick();
      onSelectSlide(currentSlideIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentSlideIndex < totalSlides - 1) {
      soundFx.playClick();
      onSelectSlide(currentSlideIndex + 1);
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-amber-200/70 shadow-xs select-none">
      {/* Top progress line */}
      <div className="w-full bg-amber-100 h-1.5 overflow-hidden">
        <div
          className="bg-linear-to-r from-amber-500 via-orange-500 to-emerald-500 h-full transition-all duration-300 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 flex items-center justify-between gap-2 sm:gap-4">
        {/* Left: App Identity & Current Slide Title */}
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <button
            onClick={() => {
              soundFx.playClick();
              onSelectSlide(0);
            }}
            className="flex items-center gap-2 text-left group focus:outline-hidden"
            title="Kembali ke Beranda"
          >
            <div className="w-9 h-9 rounded-xl bg-amber-500 text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div className="hidden md:block">
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-700">
                Matematika Kelas 5 · Fase C
              </span>
              <p className="text-sm font-bold text-slate-900 truncate">
                Bilangan Cacah s.d. 100.000
              </p>
            </div>
          </button>

          <span className="hidden md:inline text-slate-300">/</span>

          <div className="min-w-0">
            <span className="text-[11px] text-slate-500 font-medium hidden sm:inline">
              Slide {currentSlideIndex + 1} dari {totalSlides} · {currentSlide.badge}
            </span>
            <h2 className="text-sm sm:text-base font-bold text-slate-800 truncate">
              {currentSlide.title}
            </h2>
          </div>
        </div>

        {/* Center / Right: Slide Navigation Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Slide List / Drawer Button */}
          <button
            onClick={() => {
              soundFx.playClick();
              onOpenDrawer();
            }}
            className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs sm:text-sm font-semibold text-slate-700 bg-amber-50 hover:bg-amber-100/80 active:bg-amber-200 rounded-lg border border-amber-200 transition-colors"
            title="Lihat Daftar Slide PPT"
          >
            <Grid className="w-4 h-4 text-amber-600" />
            <span className="hidden sm:inline">Daftar Slide</span>
            <span className="sm:hidden text-xs font-bold text-amber-700">
              {currentSlideIndex + 1}/{totalSlides}
            </span>
          </button>

          {/* Previous Slide Button */}
          <button
            onClick={handlePrev}
            disabled={currentSlideIndex === 0}
            className={`p-1.5 sm:px-3 sm:py-1.5 rounded-lg text-xs sm:text-sm font-medium flex items-center gap-1 border transition-all ${
              currentSlideIndex === 0
                ? 'opacity-40 border-slate-200 text-slate-400 cursor-not-allowed'
                : 'border-slate-300 text-slate-700 hover:bg-slate-100 hover:border-slate-400 active:bg-slate-200'
            }`}
            title="Slide Sebelumnya (Panah Kiri)"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Sebelumnya</span>
          </button>

          {/* Next Slide Button */}
          <button
            onClick={handleNext}
            disabled={currentSlideIndex === totalSlides - 1}
            className={`p-1.5 sm:px-3.5 sm:py-1.5 rounded-lg text-xs sm:text-sm font-semibold flex items-center gap-1 text-white shadow-xs transition-all ${
              currentSlideIndex === totalSlides - 1
                ? 'opacity-40 bg-slate-400 cursor-not-allowed'
                : 'bg-amber-600 hover:bg-amber-700 active:scale-95'
            }`}
            title="Slide Selanjutnya (Panah Kanan / Spasi)"
          >
            <span className="hidden sm:inline">Selanjutnya</span>
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* Sound FX Toggle */}
          <button
            onClick={() => {
              onToggleSound();
              soundFx.playClick();
            }}
            className="p-2 text-slate-600 hover:text-amber-700 hover:bg-amber-50 rounded-lg transition-colors border border-transparent hover:border-amber-200"
            title={soundEnabled ? 'Matikan Suara Efek' : 'Nyalakan Suara Efek'}
            aria-label="Toggle Sound"
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4 text-emerald-600" />
            ) : (
              <VolumeX className="w-4 h-4 text-slate-400" />
            )}
          </button>

          {/* Fullscreen Toggle */}
          <button
            onClick={() => {
              soundFx.playClick();
              onToggleFullscreen();
            }}
            className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors hidden sm:flex"
            title={isFullscreen ? 'Keluar Layar Penuh' : 'Mode Layar Penuh (F11)'}
            aria-label="Toggle Fullscreen"
          >
            {isFullscreen ? (
              <Minimize2 className="w-4 h-4 text-amber-700" />
            ) : (
              <Maximize2 className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
