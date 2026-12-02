import React, { useState } from 'react';
import {
  Cpu,
  Layers,
  Scale,
  Train,
  Plus,
  Minus,
  RotateCcw,
  Volume2,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Shuffle,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundFx, speakIndonesian } from '../../utils/audio';
import { formatIndonesianNumber, numberToIndonesianWords } from '../../utils/numberToWords';

interface SimulasiSlideProps {
  onProceed: () => void;
}

type SimMode = 'kantong' | 'neraca' | 'kereta';

export const SimulasiSlide: React.FC<SimulasiSlideProps> = ({ onProceed }) => {
  const [activeSim, setActiveSim] = useState<SimMode>('kantong');

  // SIMULATOR 1 STATE: Kantong Nilai Tempat
  const [puluhRibuan, setPuluhRibuan] = useState<number>(5);
  const [ribuan, setRibuan] = useState<number>(3);
  const [ratusan, setRatusan] = useState<number>(4);
  const [puluhan, setPuluhan] = useState<number>(2);
  const [satuan, setSatuan] = useState<number>(8);

  const totalNumber =
    puluhRibuan * 10000 + ribuan * 1000 + ratusan * 100 + puluhan * 10 + satuan;

  const handleAdjust = (place: 'pr' | 'r' | 'rat' | 'pul' | 'sat', delta: number) => {
    soundFx.playClick();
    if (place === 'pr') setPuluhRibuan((v) => Math.max(0, Math.min(9, v + delta)));
    if (place === 'r') setRibuan((v) => Math.max(0, Math.min(9, v + delta)));
    if (place === 'rat') setRatusan((v) => Math.max(0, Math.min(9, v + delta)));
    if (place === 'pul') setPuluhan((v) => Math.max(0, Math.min(9, v + delta)));
    if (place === 'sat') setSatuan((v) => Math.max(0, Math.min(9, v + delta)));
  };

  const handleRandomizeKantong = () => {
    soundFx.playClick();
    setPuluhRibuan(Math.floor(Math.random() * 9) + 1);
    setRibuan(Math.floor(Math.random() * 10));
    setRatusan(Math.floor(Math.random() * 10));
    setPuluhan(Math.floor(Math.random() * 10));
    setSatuan(Math.floor(Math.random() * 10));
  };

  // SIMULATOR 2 STATE: Neraca Timbangan
  const [numberA, setNumberA] = useState<number>(64200);
  const [numberB, setNumberB] = useState<number>(64500);

  const getBalanceAngle = () => {
    if (numberA === numberB) return 0;
    if (numberA > numberB) return -12; // tilt down left
    return 12; // tilt down right
  };

  const getComparatorSymbol = () => {
    if (numberA > numberB) return '>';
    if (numberA < numberB) return '<';
    return '=';
  };

  // SIMULATOR 3 STATE: Kereta Bilangan
  const [trainWagons, setTrainWagons] = useState<number[]>([42150, 18900, 75300, 31200]);
  const [trainCheckResult, setTrainCheckResult] = useState<{ isCorrect: boolean; msg: string } | null>(
    null
  );

  const handleSwapWagons = (idxA: number, idxB: number) => {
    soundFx.playClick();
    setTrainCheckResult(null);
    const updated = [...trainWagons];
    const temp = updated[idxA];
    updated[idxA] = updated[idxB];
    updated[idxB] = temp;
    setTrainWagons(updated);
  };

  const handleCheckTrainOrder = () => {
    // Check if sorted ascending: terkecil ke terbesar
    const isSorted = trainWagons.every((val, i, arr) => !i || arr[i - 1] <= val);

    if (isSorted) {
      soundFx.playFanfare();
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.65 },
      });
      setTrainCheckResult({
        isCorrect: true,
        msg: 'Horeee! Luar biasa! Gerbong kereta sudah tersusun rapi dari bilangan TERKECIL ke TERBESAR!',
      });
    } else {
      soundFx.playWrong();
      setTrainCheckResult({
        isCorrect: false,
        msg: 'Ayo coba lagi! Periksa nilai ribuan tiap gerbong. Gerbong kiri harus bernilai lebih kecil dari gerbong kanan.',
      });
    }
  };

  const handleResetTrain = () => {
    soundFx.playClick();
    setTrainWagons([42150, 18900, 75300, 31200]);
    setTrainCheckResult(null);
  };

  return (
    <div className="max-w-5xl mx-auto py-4 sm:py-6 px-2 sm:px-4">
      {/* Slide Header */}
      <div className="bg-purple-500/10 border border-purple-200 rounded-2xl p-4 sm:p-5 mb-5 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-purple-600 text-white flex items-center justify-center shrink-0 shadow-xs">
            <Cpu className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-bold text-purple-800 uppercase tracking-wide">
              Laboratorium Eksperimen Siswa
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-display">
              Simulasi Interaktif Bilangan Cacah
            </h2>
          </div>
        </div>

        <div className="text-xs text-slate-600 bg-white/80 px-3 py-1.5 rounded-xl border border-purple-200">
          Ubah angka & amati perubahan secara langsung!
        </div>
      </div>

      {/* Simulator Switcher */}
      <div className="grid grid-cols-3 gap-2 mb-6">
        <button
          onClick={() => {
            soundFx.playClick();
            setActiveSim('kantong');
          }}
          className={`py-3 px-2 sm:px-4 rounded-xl font-bold text-xs sm:text-sm border transition-all flex items-center justify-center gap-2 ${
            activeSim === 'kantong'
              ? 'bg-purple-600 text-white border-purple-600 shadow-xs'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-purple-50 hover:border-purple-300'
          }`}
        >
          <Layers className="w-4 h-4 shrink-0" />
          <span>1. Kantong Nilai Tempat</span>
        </button>

        <button
          onClick={() => {
            soundFx.playClick();
            setActiveSim('neraca');
          }}
          className={`py-3 px-2 sm:px-4 rounded-xl font-bold text-xs sm:text-sm border transition-all flex items-center justify-center gap-2 ${
            activeSim === 'neraca'
              ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-emerald-50 hover:border-emerald-300'
          }`}
        >
          <Scale className="w-4 h-4 shrink-0" />
          <span>2. Neraca Timbangan</span>
        </button>

        <button
          onClick={() => {
            soundFx.playClick();
            setActiveSim('kereta');
          }}
          className={`py-3 px-2 sm:px-4 rounded-xl font-bold text-xs sm:text-sm border transition-all flex items-center justify-center gap-2 ${
            activeSim === 'kereta'
              ? 'bg-amber-500 text-white border-amber-500 shadow-xs'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-amber-50 hover:border-amber-300'
          }`}
        >
          <Train className="w-4 h-4 shrink-0" />
          <span>3. Susun Kereta Angka</span>
        </button>
      </div>

      {/* SIMULATOR 1: KANTONG NILAI TEMPAT */}
      {activeSim === 'kantong' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 shadow-xs">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6">
            <div>
              <h3 className="text-lg font-bold text-slate-900 font-display">
                Papan Kantong Nilai Tempat & Dekomposisi
              </h3>
              <p className="text-xs sm:text-sm text-slate-600">
                Klik tombol <strong className="text-purple-700">+</strong> atau <strong className="text-purple-700">-</strong> untuk memasukkan koin angka ke masing-masing kantong!
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleRandomizeKantong}
                className="px-3 py-1.5 bg-purple-50 text-purple-700 hover:bg-purple-100 rounded-xl border border-purple-200 text-xs font-bold flex items-center gap-1.5 transition-colors"
              >
                <Shuffle className="w-3.5 h-3.5" />
                <span>Acak Angka</span>
              </button>
              <button
                onClick={() => {
                  soundFx.playClick();
                  setPuluhRibuan(0);
                  setRibuan(0);
                  setRatusan(0);
                  setPuluhan(0);
                  setSatuan(0);
                }}
                className="p-1.5 text-slate-500 hover:text-slate-800 bg-slate-100 rounded-xl border border-slate-200 transition-colors"
                title="Reset Nol"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 5 Column Place Value Counters */}
          <div className="grid grid-cols-5 gap-2 sm:gap-3 mb-6">
            {[
              {
                label: 'Puluh Ribuan',
                val: puluhRibuan,
                color: 'bg-purple-100 text-purple-900 border-purple-300',
                btnColor: 'bg-purple-600 hover:bg-purple-700',
                multiplier: 10000,
                key: 'pr' as const,
              },
              {
                label: 'Ribuan',
                val: ribuan,
                color: 'bg-blue-100 text-blue-900 border-blue-300',
                btnColor: 'bg-blue-600 hover:bg-blue-700',
                multiplier: 1000,
                key: 'r' as const,
              },
              {
                label: 'Ratusan',
                val: ratusan,
                color: 'bg-emerald-100 text-emerald-900 border-emerald-300',
                btnColor: 'bg-emerald-600 hover:bg-emerald-700',
                multiplier: 100,
                key: 'rat' as const,
              },
              {
                label: 'Puluhan',
                val: puluhan,
                color: 'bg-amber-100 text-amber-900 border-amber-300',
                btnColor: 'bg-amber-600 hover:bg-amber-700',
                multiplier: 10,
                key: 'pul' as const,
              },
              {
                label: 'Satuan',
                val: satuan,
                color: 'bg-rose-100 text-rose-900 border-rose-300',
                btnColor: 'bg-rose-600 hover:bg-rose-700',
                multiplier: 1,
                key: 'sat' as const,
              },
            ].map((col) => (
              <div
                key={col.label}
                className={`p-3 rounded-2xl border text-center flex flex-col justify-between ${col.color}`}
              >
                <div>
                  <div className="text-[10px] sm:text-xs font-bold uppercase truncate mb-1">
                    {col.label}
                  </div>
                  <div className="text-3xl sm:text-4xl font-extrabold font-mono my-1">
                    {col.val}
                  </div>
                  <div className="text-[11px] font-bold opacity-80 mb-3 font-mono">
                    = {formatIndonesianNumber(col.val * col.multiplier)}
                  </div>
                </div>

                <div className="flex items-center justify-center gap-1.5">
                  <button
                    onClick={() => handleAdjust(col.key, -1)}
                    disabled={col.val <= 0}
                    className="w-7 h-7 rounded-lg bg-white/80 hover:bg-white text-slate-800 flex items-center justify-center border border-slate-300 shadow-xs active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed"
                    title="Kurangi 1"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleAdjust(col.key, 1)}
                    disabled={col.val >= 9}
                    className={`w-7 h-7 rounded-lg text-white flex items-center justify-center shadow-xs active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed ${col.btnColor}`}
                    title="Tambah 1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Dynamic Result Banner */}
          <div className="bg-slate-50 border border-purple-200 rounded-2xl p-5 text-center">
            <span className="text-xs font-bold text-purple-800 uppercase tracking-wider block mb-1">
              Bilangan yang Terbentuk:
            </span>
            <div className="text-4xl sm:text-5xl font-extrabold text-slate-900 font-mono tracking-wider mb-2">
              {formatIndonesianNumber(totalNumber)}
            </div>

            <div className="flex items-center justify-center gap-2 mb-3">
              <span className="text-sm sm:text-base font-semibold text-purple-900 capitalize italic">
                “{numberToIndonesianWords(totalNumber)}”
              </span>
              <button
                onClick={() => {
                  soundFx.playClick();
                  speakIndonesian(numberToIndonesianWords(totalNumber));
                }}
                className="p-1.5 text-purple-700 hover:text-purple-900 bg-purple-100 hover:bg-purple-200 rounded-lg transition-colors"
                title="Dengarkan Pengucapan"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>

            {/* Live Decomposition formula */}
            <div className="p-3 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm font-bold text-slate-700 font-mono inline-block">
              Bentuk Panjang: {formatIndonesianNumber(puluhRibuan * 10000)} + {formatIndonesianNumber(ribuan * 1000)} + {formatIndonesianNumber(ratusan * 100)} + {formatIndonesianNumber(puluhan * 10)} + {satuan}
            </div>
          </div>
        </div>
      )}

      {/* SIMULATOR 2: NERACA TIMBANGAN KOMPARASI */}
      {activeSim === 'neraca' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 shadow-xs">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-slate-900 font-display">
              Simulator Neraca Timbangan Bilangan
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              Ubah nilai bilangan A dan B, lalu amati neraca timbangan fisik yang miring ke arah bilangan lebih besar!
            </p>
          </div>

          {/* Quick preset buttons */}
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className="text-xs font-bold text-slate-500">Preset Tantangan:</span>
            {[
              { a: 75400, b: 75040, label: '75.400 vs 75.040' },
              { a: 64250, b: 64250, label: 'Sama Dengan (=)' },
              { a: 39999, b: 40000, label: '39.999 vs 40.000' },
              { a: 98120, b: 89990, label: '98.120 vs 89.990' },
            ].map((p) => (
              <button
                key={p.label}
                onClick={() => {
                  soundFx.playClick();
                  setNumberA(p.a);
                  setNumberB(p.b);
                }}
                className="px-2.5 py-1 text-xs font-semibold bg-emerald-50 text-emerald-800 hover:bg-emerald-100 rounded-lg border border-emerald-200 transition-colors"
              >
                {p.label}
              </button>
            ))}
          </div>

          {/* Visual Interactive Scale */}
          <div className="bg-linear-to-b from-slate-50 to-emerald-50/40 border border-emerald-200 rounded-2xl p-6 sm:p-8 mb-6 relative overflow-hidden flex flex-col items-center">
            {/* SVG Balance Scale */}
            <div className="w-full max-w-md h-52 relative flex items-center justify-center">
              {/* Scale Stand / Base */}
              <div className="absolute bottom-4 w-28 h-6 bg-slate-700 rounded-t-lg shadow-sm" />
              <div className="absolute bottom-10 w-4 h-32 bg-slate-600 rounded-t-sm" />

              {/* Fulcrum Pivot */}
              <div className="absolute top-14 w-8 h-8 rounded-full bg-amber-500 border-2 border-white shadow-md flex items-center justify-center z-20">
                <span className="text-sm font-black text-white">{getComparatorSymbol()}</span>
              </div>

              {/* Tilting Beam */}
              <div
                className="w-80 h-3 bg-slate-700 rounded-full transition-transform duration-500 ease-out flex items-center justify-between px-2 relative z-10"
                style={{
                  transform: `rotate(${getBalanceAngle()}deg)`,
                }}
              >
                {/* Left Pan (Bilangan A) */}
                <div
                  className="absolute -left-4 top-2 flex flex-col items-center transition-transform duration-500"
                  style={{
                    transform: `rotate(${-getBalanceAngle()}deg)`,
                  }}
                >
                  <div className="w-0.5 h-16 bg-slate-400" />
                  <div className="w-28 p-2.5 bg-emerald-500 text-white rounded-xl shadow-lg border border-emerald-400 text-center">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-100">
                      Bilangan A
                    </div>
                    <div className="text-base font-extrabold font-mono">
                      {formatIndonesianNumber(numberA)}
                    </div>
                  </div>
                </div>

                {/* Right Pan (Bilangan B) */}
                <div
                  className="absolute -right-4 top-2 flex flex-col items-center transition-transform duration-500"
                  style={{
                    transform: `rotate(${-getBalanceAngle()}deg)`,
                  }}
                >
                  <div className="w-0.5 h-16 bg-slate-400" />
                  <div className="w-28 p-2.5 bg-blue-500 text-white rounded-xl shadow-lg border border-blue-400 text-center">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-blue-100">
                      Bilangan B
                    </div>
                    <div className="text-base font-extrabold font-mono">
                      {formatIndonesianNumber(numberB)}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Verdict Conclusion Box */}
            <div className="mt-4 p-4 bg-white border border-emerald-200 rounded-xl text-center shadow-xs max-w-lg w-full">
              <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">
                Kesimpulan Perbandingan:
              </span>
              <div className="text-xl sm:text-2xl font-extrabold text-slate-900 font-mono my-1">
                {formatIndonesianNumber(numberA)} <span className="text-emerald-700 mx-2">{getComparatorSymbol()}</span> {formatIndonesianNumber(numberB)}
              </div>
              <p className="text-xs text-slate-600">
                {numberA > numberB
                  ? `Karena ${formatIndonesianNumber(numberA)} lebih besar daripada ${formatIndonesianNumber(numberB)}, neraca timbangan miring ke sisi kiri (A lebih berat).`
                  : numberA < numberB
                  ? `Karena ${formatIndonesianNumber(numberA)} lebih kecil daripada ${formatIndonesianNumber(numberB)}, neraca timbangan miring ke sisi kanan (B lebih berat).`
                  : `Kedua bilangan memiliki nilai yang persis sama, sehingga neraca timbangan dalam posisi seimbang.`}
              </p>
            </div>
          </div>

          {/* Steppers / Input Controls */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-xl">
              <label className="block text-xs font-bold text-emerald-900 uppercase mb-2">
                Atur Nilai Bilangan A:
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min={0}
                  max={100000}
                  value={numberA}
                  onChange={(e) => setNumberA(Number(e.target.value))}
                  className="flex-1 bg-white px-3 py-2 rounded-lg border border-emerald-300 font-mono text-base font-bold text-slate-800"
                />
                <button
                  onClick={() => {
                    soundFx.playClick();
                    setNumberA((v) => Math.min(100000, v + 500));
                  }}
                  className="px-2.5 py-2 bg-emerald-600 text-white rounded-lg text-xs font-bold"
                >
                  +500
                </button>
                <button
                  onClick={() => {
                    soundFx.playClick();
                    setNumberA((v) => Math.max(0, v - 500));
                  }}
                  className="px-2.5 py-2 bg-white text-emerald-800 border border-emerald-300 rounded-lg text-xs font-bold"
                >
                  -500
                </button>
              </div>
            </div>

            <div className="p-4 bg-blue-50/70 border border-blue-200 rounded-xl">
              <label className="block text-xs font-bold text-blue-900 uppercase mb-2">
                Atur Nilai Bilangan B:
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min={0}
                  max={100000}
                  value={numberB}
                  onChange={(e) => setNumberB(Number(e.target.value))}
                  className="flex-1 bg-white px-3 py-2 rounded-lg border border-blue-300 font-mono text-base font-bold text-slate-800"
                />
                <button
                  onClick={() => {
                    soundFx.playClick();
                    setNumberB((v) => Math.min(100000, v + 500));
                  }}
                  className="px-2.5 py-2 bg-blue-600 text-white rounded-lg text-xs font-bold"
                >
                  +500
                </button>
                <button
                  onClick={() => {
                    soundFx.playClick();
                    setNumberB((v) => Math.max(0, v - 500));
                  }}
                  className="px-2.5 py-2 bg-white text-blue-800 border border-blue-300 rounded-lg text-xs font-bold"
                >
                  -500
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SIMULATOR 3: KERETA BILANGAN */}
      {activeSim === 'kereta' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 shadow-xs">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-5">
            <div>
              <h3 className="text-lg font-bold text-slate-900 font-display">
                Tantangan Gerbong Kereta: Urutkan dari Terkecil ke Terbesar
              </h3>
              <p className="text-xs sm:text-sm text-slate-600">
                Gunakan tombol panah di bawah tiap gerbong untuk menukar posisinya hingga tersusun rapi!
              </p>
            </div>
            <button
              onClick={handleResetTrain}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 bg-slate-100 rounded-xl border border-slate-200 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Susun Ulang Soal</span>
            </button>
          </div>

          {/* Train Visualization */}
          <div className="bg-amber-50/60 border border-amber-200 rounded-2xl p-4 sm:p-6 mb-6">
            <div className="flex items-center gap-2 overflow-x-auto pb-2">
              {/* Locomotive Head */}
              <div className="w-24 h-28 bg-linear-to-b from-amber-600 to-amber-700 text-white rounded-2xl flex flex-col items-center justify-center shrink-0 shadow-md">
                <Train className="w-8 h-8 mb-1" />
                <span className="text-[10px] font-black uppercase">Lokomotif</span>
                <span className="text-[9px] opacity-80">&rarr; Maju</span>
              </div>

              {/* Wagons */}
              {trainWagons.map((val, idx) => (
                <div
                  key={idx}
                  className="flex-1 min-w-[130px] h-28 bg-white border-2 border-amber-300 rounded-2xl p-2.5 flex flex-col justify-between shadow-xs relative"
                >
                  <div className="flex items-center justify-between text-[10px] font-bold text-slate-500">
                    <span>Gerbong #{idx + 1}</span>
                    <span className="w-4 h-4 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
                      {idx + 1}
                    </span>
                  </div>

                  <div className="text-center">
                    <div className="text-lg sm:text-xl font-extrabold font-mono text-slate-900">
                      {formatIndonesianNumber(val)}
                    </div>
                  </div>

                  {/* Swap buttons */}
                  <div className="flex items-center justify-between pt-1 border-t border-slate-100">
                    <button
                      onClick={() => handleSwapWagons(idx, idx - 1)}
                      disabled={idx === 0}
                      className="p-1 rounded bg-slate-100 hover:bg-amber-100 text-slate-700 disabled:opacity-20 disabled:cursor-not-allowed"
                      title="Geser ke Kiri"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-[10px] text-slate-400">Tukar</span>
                    <button
                      onClick={() => handleSwapWagons(idx, idx + 1)}
                      disabled={idx === trainWagons.length - 1}
                      className="p-1 rounded bg-slate-100 hover:bg-amber-100 text-slate-700 disabled:opacity-20 disabled:cursor-not-allowed"
                      title="Geser ke Kanan"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Railroad Track Visual */}
            <div className="w-full h-3 bg-slate-400 rounded-full mt-2 relative overflow-hidden">
              <div className="absolute inset-0 bg-repeat-x bg-[linear-gradient(90deg,#334155_6px,transparent_6px)] bg-[size:16px_100%]" />
            </div>
          </div>

          {/* Action Check Order Button */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              onClick={handleCheckTrainOrder}
              className="w-full sm:w-auto px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 active:scale-95"
            >
              <CheckCircle2 className="w-5 h-5" />
              <span>Periksa Susunan Kereta Api!</span>
            </button>

            {trainCheckResult && (
              <div
                className={`flex-1 p-3 rounded-xl border text-xs sm:text-sm font-medium flex items-center gap-2 ${
                  trainCheckResult.isCorrect
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                    : 'bg-rose-50 border-rose-300 text-rose-900'
                }`}
              >
                {trainCheckResult.isCorrect ? (
                  <Sparkles className="w-5 h-5 text-emerald-600 shrink-0" />
                ) : (
                  <RotateCcw className="w-5 h-5 text-rose-600 shrink-0" />
                )}
                <span>{trainCheckResult.msg}</span>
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
          <span>Lanjut ke Misi Virtual ZEP Quiz</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
