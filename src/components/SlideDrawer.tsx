import React from 'react';
import {
  X,
  Compass,
  Search,
  HelpCircle,
  Target,
  BookOpen,
  Cpu,
  Gamepad2,
  Award,
  HeartHandshake,
} from 'lucide-react';
import { SLIDES_LIST } from '../data/learningContent';
import { soundFx } from '../utils/audio';

interface SlideDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  currentSlideIndex: number;
  onSelectSlide: (index: number) => void;
}

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  Compass,
  Search,
  HelpCircle,
  Target,
  BookOpen,
  Cpu,
  Gamepad2,
  Award,
  HeartHandshake,
};

export const SlideDrawer: React.FC<SlideDrawerProps> = ({
  isOpen,
  onClose,
  currentSlideIndex,
  onSelectSlide,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-slate-900/40 backdrop-blur-xs">
      <div
        className="w-full max-w-md h-full bg-white shadow-2xl flex flex-col border-l border-amber-200 animate-in slide-in-from-right duration-200"
      >
        {/* Drawer Header */}
        <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-amber-50/70">
          <div>
            <h3 className="font-bold text-slate-800 text-base">
              Navigasi Slide Presentasi
            </h3>
            <p className="text-xs text-slate-500">
              Pilih slide untuk langsung berpindah materi
            </p>
          </div>
          <button
            onClick={() => {
              soundFx.playClick();
              onClose();
            }}
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-200/60 transition-colors"
            title="Tutup Navigasi"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Slide List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
          {SLIDES_LIST.map((slide, idx) => {
            const IconComponent = iconMap[slide.iconName] || BookOpen;
            const isActive = idx === currentSlideIndex;

            return (
              <button
                key={slide.id}
                onClick={() => {
                  soundFx.playClick();
                  onSelectSlide(idx);
                  onClose();
                }}
                className={`w-full text-left p-3 rounded-xl border transition-all flex items-start gap-3 group ${
                  isActive
                    ? 'bg-amber-50 border-amber-400 ring-2 ring-amber-400/30 shadow-xs'
                    : 'bg-white border-slate-200 hover:border-amber-300 hover:bg-slate-50'
                }`}
              >
                {/* Slide Number & Icon */}
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 font-bold text-sm transition-colors ${
                    isActive
                      ? 'bg-amber-500 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 group-hover:bg-amber-100 group-hover:text-amber-700'
                  }`}
                >
                  <IconComponent className="w-5 h-5" />
                </div>

                {/* Slide Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1 mb-0.5">
                    <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">
                      Slide {idx + 1} · {slide.badge}
                    </span>
                    {isActive && (
                      <span className="text-[10px] font-bold px-1.5 py-0.5 bg-amber-200 text-amber-900 rounded">
                        Aktif
                      </span>
                    )}
                  </div>
                  <h4
                    className={`text-sm font-bold truncate ${
                      isActive ? 'text-amber-900' : 'text-slate-800'
                    }`}
                  >
                    {slide.title}
                  </h4>
                  <p className="text-xs text-slate-500 truncate">
                    {slide.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Drawer Footer */}
        <div className="p-3 border-t border-slate-100 bg-slate-50 text-center text-xs text-slate-500">
          Tekan tombol <span className="font-semibold text-slate-700">ESC</span> atau klik di luar untuk menutup
        </div>
      </div>
    </div>
  );
};
