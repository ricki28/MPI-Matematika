/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { SLIDES_LIST } from './data/learningContent';
import { Header } from './components/Header';
import { SlideDrawer } from './components/SlideDrawer';
import { CoverSlide } from './components/slides/CoverSlide';
import { ApersepsiSlide } from './components/slides/ApersepsiSlide';
import { AsesmenAwalSlide } from './components/slides/AsesmenAwalSlide';
import { TujuanPembelajaranSlide } from './components/slides/TujuanPembelajaranSlide';
import { MateriPokokSlide } from './components/slides/MateriPokokSlide';
import { SimulasiSlide } from './components/slides/SimulasiSlide';
import { ZepQuizSlide } from './components/slides/ZepQuizSlide';
import { AsesmenAkhirSlide } from './components/slides/AsesmenAkhirSlide';
import { RefleksiKesimpulanSlide } from './components/slides/RefleksiKesimpulanSlide';
import { soundFx } from './utils/audio';
import { ChevronLeft, ChevronRight, Grid } from 'lucide-react';

export default function App() {
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0);
  const [studentName, setStudentName] = useState<string>('');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [finalScore, setFinalScore] = useState<number>(0);

  // Toggle Sound FX
  const handleToggleSound = () => {
    const newState = !soundEnabled;
    setSoundEnabled(newState);
    soundFx.soundEnabled = newState;
  };

  // Toggle Fullscreen
  const handleToggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => {
        setIsFullscreen(true);
      }).catch(() => {
        // Fullscreen request may be blocked in some iframe contexts
      });
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().then(() => {
          setIsFullscreen(false);
        }).catch(() => {});
      }
    }
  };

  // Keyboard navigation handler
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      // Don't intercept if focused on input or textarea
      const target = e.target as HTMLElement;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        if (currentSlideIndex < SLIDES_LIST.length - 1) {
          soundFx.playClick();
          setCurrentSlideIndex((prev) => prev + 1);
        }
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        if (currentSlideIndex > 0) {
          soundFx.playClick();
          setCurrentSlideIndex((prev) => prev - 1);
        }
      } else if (e.key === 'Escape') {
        setIsDrawerOpen(false);
      }
    },
    [currentSlideIndex]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const currentSlide = SLIDES_LIST[currentSlideIndex];

  return (
    <div className="min-h-screen bg-slate-50/60 flex flex-col text-slate-800 antialiased">
      {/* Top Slide Presentation Toolbar */}
      <Header
        currentSlideIndex={currentSlideIndex}
        onSelectSlide={(idx) => setCurrentSlideIndex(idx)}
        onOpenDrawer={() => setIsDrawerOpen(true)}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        isFullscreen={isFullscreen}
        onToggleFullscreen={handleToggleFullscreen}
      />

      {/* Main Slide Presentation Viewport */}
      <main className="flex-1 w-full px-2 sm:px-4 py-3 sm:py-6 overflow-x-hidden">
        {currentSlide.id === 'cover' && (
          <CoverSlide
            studentName={studentName}
            setStudentName={setStudentName}
            onStart={() => setCurrentSlideIndex(1)}
          />
        )}

        {currentSlide.id === 'apersepsi' && (
          <ApersepsiSlide
            onProceed={() => setCurrentSlideIndex(2)}
          />
        )}

        {currentSlide.id === 'asesmen-awal' && (
          <AsesmenAwalSlide
            onProceed={() => setCurrentSlideIndex(3)}
          />
        )}

        {currentSlide.id === 'tujuan' && (
          <TujuanPembelajaranSlide
            onProceed={() => setCurrentSlideIndex(4)}
          />
        )}

        {currentSlide.id === 'materi' && (
          <MateriPokokSlide
            onProceed={() => setCurrentSlideIndex(5)}
          />
        )}

        {currentSlide.id === 'simulasi' && (
          <SimulasiSlide
            onProceed={() => setCurrentSlideIndex(6)}
          />
        )}

        {currentSlide.id === 'zep-quiz' && (
          <ZepQuizSlide
            onProceed={() => setCurrentSlideIndex(7)}
          />
        )}

        {currentSlide.id === 'asesmen-akhir' && (
          <AsesmenAkhirSlide
            onProceed={() => setCurrentSlideIndex(8)}
            onScoreCalculated={(score) => setFinalScore(score)}
          />
        )}

        {currentSlide.id === 'refleksi' && (
          <RefleksiKesimpulanSlide
            studentName={studentName}
            setStudentName={setStudentName}
            finalScore={finalScore}
          />
        )}
      </main>

      {/* Slide Navigation Drawer (PowerPoint style) */}
      <SlideDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        currentSlideIndex={currentSlideIndex}
        onSelectSlide={(idx) => setCurrentSlideIndex(idx)}
      />

      {/* Bottom Presenter Toolbar / Quick Dots */}
      <footer className="sticky bottom-0 z-20 bg-white/90 backdrop-blur-md border-t border-slate-200/80 py-2 px-3 sm:px-6 shadow-xs select-none">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          {/* Slide Indicator & Drawer Trigger */}
          <button
            onClick={() => {
              soundFx.playClick();
              setIsDrawerOpen(true);
            }}
            className="flex items-center gap-2 text-xs font-bold text-slate-700 hover:text-amber-800 transition-colors"
          >
            <Grid className="w-3.5 h-3.5 text-amber-600" />
            <span>Slide {currentSlideIndex + 1} / {SLIDES_LIST.length}</span>
            <span className="hidden sm:inline text-slate-400 font-normal">
              · {currentSlide.title}
            </span>
          </button>

          {/* Quick Dots on Desktop */}
          <div className="hidden md:flex items-center gap-1.5">
            {SLIDES_LIST.map((slide, idx) => (
              <button
                key={slide.id}
                onClick={() => {
                  soundFx.playClick();
                  setCurrentSlideIndex(idx);
                }}
                className={`h-2 rounded-full transition-all ${
                  idx === currentSlideIndex
                    ? 'w-7 bg-amber-500'
                    : 'w-2 bg-slate-300 hover:bg-amber-300'
                }`}
                title={`Pindah ke Slide ${idx + 1}: ${slide.title}`}
              />
            ))}
          </div>

          {/* Previous / Next buttons */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => {
                if (currentSlideIndex > 0) {
                  soundFx.playClick();
                  setCurrentSlideIndex(currentSlideIndex - 1);
                }
              }}
              disabled={currentSlideIndex === 0}
              className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              title="Slide Sebelumnya"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                if (currentSlideIndex < SLIDES_LIST.length - 1) {
                  soundFx.playClick();
                  setCurrentSlideIndex(currentSlideIndex + 1);
                }
              }}
              disabled={currentSlideIndex === SLIDES_LIST.length - 1}
              className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              title="Slide Selanjutnya"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
