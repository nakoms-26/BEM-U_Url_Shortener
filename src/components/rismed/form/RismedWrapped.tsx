"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  ChevronRight,
  ChevronLeft,
  Lock,
  ArrowRight,
  Share2,
  Check,
  Pause,
  Play,
  RotateCcw,
  Download,
  Sparkles,
  X,
  Link2,
  Repeat,
  Maximize2,
  Minimize2,
} from "lucide-react";
import type { WrappedStatsData } from "@/lib/rismed/actions/wrapped-stats";
import { KEMENTERIAN_OPTIONS } from "@/lib/rismed/constants";
import { downloadWrappedCard } from "@/lib/rismed/wrapped-card";

interface RismedWrappedProps {
  stats: WrappedStatsData;
  onOrderShortlink?: () => void;
  onOrderRepost?: () => void;
}

const SLIDE_DURATION_MS = 6000;
const TICK_MS = 50;
const TOTAL_SLIDES = 9;

interface BackdropTheme {
  glowA: string;
  glowB: string;
  shapeBg: string;
  glowAPos: string;
  glowBPos: string;
  shapePos: string;
}

const SLIDE_THEMES: BackdropTheme[] = [
  // 0: Intro (#5000F0 ungu)
  {
    glowA: "bg-[#FFE838]",
    glowB: "bg-[#FF5C9D]",
    shapeBg: "bg-[#FFE838]/15",
    glowAPos: "-top-16 -right-16 w-64 h-64",
    glowBPos: "-bottom-16 -left-16 w-64 h-64",
    shapePos: "top-28 -left-10 w-32 h-32 rounded-3xl rotate-12",
  },
  // 1: Hook 01 Dominasi (#FF5C9D pink)
  {
    glowA: "bg-[#FFE838]",
    glowB: "bg-[#5000F0]",
    shapeBg: "bg-white/20",
    glowAPos: "-top-16 -left-16 w-64 h-64",
    glowBPos: "-bottom-16 -right-16 w-64 h-64",
    shapePos: "bottom-24 -left-8 w-28 h-28 rounded-full",
  },
  // 2: Top Kementerian (#5000F0 ungu)
  {
    glowA: "bg-[#00E575]",
    glowB: "bg-[#FFE838]",
    shapeBg: "bg-[#00E575]/15",
    glowAPos: "-bottom-16 -right-16 w-64 h-64",
    glowBPos: "-top-16 -left-16 w-60 h-60",
    shapePos: "bottom-28 -left-10 w-32 h-32 rounded-3xl -rotate-12",
  },
  // 3: Hook 02 Ritme & Tempo (#00E575 hijau)
  {
    glowA: "bg-[#FFE838]",
    glowB: "bg-[#5000F0]",
    shapeBg: "bg-black/10",
    glowAPos: "-top-16 -right-16 w-64 h-64",
    glowBPos: "-bottom-16 -left-16 w-64 h-64",
    shapePos: "top-24 -left-8 w-28 h-28 rounded-full",
  },
  // 4: Chill vs Chaos (#FF6633 oranye)
  {
    glowA: "bg-[#FFE838]",
    glowB: "bg-[#FF5C9D]",
    shapeBg: "bg-white/15",
    glowAPos: "-bottom-16 -left-16 w-64 h-64",
    glowBPos: "-top-16 -right-16 w-60 h-60",
    shapePos: "bottom-24 -right-10 w-32 h-32 rounded-3xl rotate-12",
  },
  // 5: Hook 03 Jam Sibuk (#FFE838 kuning)
  {
    glowA: "bg-[#FF5C9D]",
    glowB: "bg-[#00E575]",
    shapeBg: "bg-[#5000F0]/10",
    glowAPos: "-top-16 -right-16 w-64 h-64",
    glowBPos: "-bottom-16 -left-16 w-64 h-64",
    shapePos: "top-28 -right-8 w-28 h-28 rounded-full",
  },
  // 6: Jam Keramat (#5000F0 ungu)
  {
    glowA: "bg-[#00E575]",
    glowB: "bg-[#FF5C9D]",
    shapeBg: "bg-[#FF5C9D]/15",
    glowAPos: "-top-16 -left-16 w-64 h-64",
    glowBPos: "-bottom-16 -right-16 w-64 h-64",
    shapePos: "bottom-28 -left-10 w-32 h-32 rounded-3xl -rotate-12",
  },
  // 7: Konten Juara (#FF5C9D pink)
  {
    glowA: "bg-[#FFE838]",
    glowB: "bg-[#00E575]",
    shapeBg: "bg-[#5000F0]/15",
    glowAPos: "-bottom-16 -right-16 w-64 h-64",
    glowBPos: "-top-16 -left-16 w-60 h-60",
    shapePos: "top-24 -right-8 w-28 h-28 rounded-full",
  },
  // 8: Outro / Selebrasi (#5000F0 ungu)
  {
    glowA: "bg-[#FFE838]",
    glowB: "bg-[#00E575]",
    shapeBg: "bg-[#FF5C9D]/15",
    glowAPos: "-top-16 -right-16 w-64 h-64",
    glowBPos: "-bottom-16 -left-16 w-64 h-64",
    shapePos: "top-28 -left-10 w-32 h-32 rounded-3xl rotate-12",
  },
];

function SlideAbstractLayer({ slide }: { slide: number }) {
  const t = SLIDE_THEMES[slide] || SLIDE_THEMES[0];
  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Soft Ambient Glow A */}
      <motion.div
        animate={{
          scale: [1, 1.18, 1],
          x: [0, -14, 0],
          y: [0, 14, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className={`absolute ${t.glowAPos} rounded-full ${t.glowA} blur-3xl opacity-25`}
      />

      {/* Soft Ambient Glow B */}
      <motion.div
        animate={{
          scale: [1.1, 0.95, 1.1],
          x: [0, 14, 0],
          y: [0, -12, 0],
        }}
        transition={{
          duration: 9.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className={`absolute ${t.glowBPos} rounded-full ${t.glowB} blur-3xl opacity-20`}
      />

      {/* Clean Floating Geometric Accent */}
      <motion.div
        animate={{
          y: [0, -16, 0],
          rotate: [0, 8, -4, 0],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className={`absolute ${t.shapePos} ${t.shapeBg}`}
      />
    </div>
  );
}

export function RismedWrapped({
  stats,
  onOrderShortlink,
  onOrderRepost,
}: RismedWrappedProps) {
  const [currentSlide, setCurrentSlide] = React.useState(0);
  const [isManualPaused, setIsManualPaused] = React.useState(false);
  const [isHolding, setIsHolding] = React.useState(false);
  const [copied, setCopied] = React.useState(false);
  const [progress, setProgress] = React.useState(0);
  const [showMinistryModal, setShowMinistryModal] = React.useState(false);
  const [selectedMinistry, setSelectedMinistry] = React.useState<string>("");
  const [isFullscreen, setIsFullscreen] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const wasNativeFsRef = React.useRef(false);

  const isPaused = isManualPaused || isHolding || showMinistryModal;

  const toggleFullscreen = React.useCallback(async (e?: React.MouseEvent) => {
    e?.stopPropagation();
    const nextState = !isFullscreen;
    setIsFullscreen(nextState);

    try {
      if (nextState) {
        if (containerRef.current?.requestFullscreen) {
          await containerRef.current.requestFullscreen();
          wasNativeFsRef.current = true;
        }
      } else if (document.fullscreenElement) {
        wasNativeFsRef.current = false;
        await document.exitFullscreen();
      }
    } catch {
      wasNativeFsRef.current = false;
      // Fallback ke CSS fullscreen (misal iOS Safari) tetap berjalan lancar
    }
  }, [isFullscreen]);

  React.useEffect(() => {
    const handleFsChange = () => {
      if (!document.fullscreenElement && wasNativeFsRef.current) {
        wasNativeFsRef.current = false;
        setIsFullscreen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isFullscreen) {
        setIsFullscreen(false);
      }
    };
    document.addEventListener("fullscreenchange", handleFsChange);
    window.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("fullscreenchange", handleFsChange);
      window.removeEventListener("keydown", handleEsc);
    };
  }, [isFullscreen]);

  React.useEffect(() => {
    if (isFullscreen) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }
  }, [isFullscreen]);

  const replayWrapped = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCurrentSlide(0);
    setProgress(0);
    setIsManualPaused(false);
  };

  const nextSlide = React.useCallback(() => {
    setCurrentSlide((prev) => {
      if (prev < TOTAL_SLIDES - 1) {
        setProgress(0);
        return prev + 1;
      }
      return prev;
    });
  }, []);

  const prevSlide = React.useCallback(() => {
    setCurrentSlide((prev) => {
      setProgress(0);
      return prev > 0 ? prev - 1 : prev;
    });
  }, []);

  // Story auto-timer per slide
  React.useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + (TICK_MS / SLIDE_DURATION_MS) * 100;
        if (next >= 100) {
          if (currentSlide < TOTAL_SLIDES - 1) {
            setCurrentSlide((s) => s + 1);
            return 0;
          }
          return 100;
        }
        return next;
      });
    }, TICK_MS);

    return () => clearInterval(timer);
  }, [isPaused, currentSlide]);

  // Keyboard navigation
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "Space") {
        e.preventDefault();
        nextSlide();
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        prevSlide();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide]);

  // Touch / Tap Navigation: tap kiri = prev, tap kanan = next
  const handleTap = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    if (x < rect.width * 0.3) {
      prevSlide();
    } else {
      nextSlide();
    }
  };

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (navigator.share) {
      navigator
        .share({
          title: "Rismed Wrapped 2026",
          text: `Kilas Balik Rismed 2026: ${stats.totalOrders} total pesanan terlayani!`,
          url: window.location.href,
        })
        .catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const top1 = stats.topMinistries[0];
  const topList = stats.topMinistries.slice(0, 5);
  const least = stats.leastMinistry;

  // Neo-Brutalist Spotify Wrapped Bar Colors
  const rankColors = [
    { bg: "bg-[#FF5C9D]", text: "text-black", border: "border-black" },
    { bg: "bg-[#00E575]", text: "text-black", border: "border-black" },
    { bg: "bg-[#FF6633]", text: "text-black", border: "border-black" },
    { bg: "bg-[#FFE838]", text: "text-black", border: "border-black" },
    { bg: "bg-[#FFFFFF]", text: "text-black", border: "border-black" },
  ];

  return (
    <div
      ref={containerRef}
      className={
        isFullscreen
          ? "fixed inset-0 z-50 bg-black flex items-center justify-center p-0 sm:p-4"
          : "w-full flex justify-center py-2 sm:py-6 px-1 sm:px-4"
      }
    >
      {/* Frame Mobile Spotify Wrapped */}
      <div
        className={`relative overflow-hidden bg-black shadow-2xl select-none flex flex-col justify-between font-sans text-white ${
          isFullscreen
            ? "w-full h-[100dvh] sm:max-w-[440px] sm:h-[90dvh] rounded-none sm:rounded-[2.5rem] border-0 sm:border-[5px] border-black"
            : "w-full max-w-[420px] h-[720px] max-h-[85dvh] rounded-[2.5rem] border-[5px] border-black"
        }`}
        onMouseDown={() => setIsHolding(true)}
        onMouseUp={() => setIsHolding(false)}
        onMouseLeave={() => setIsHolding(false)}
        onTouchStart={() => setIsHolding(true)}
        onTouchEnd={() => setIsHolding(false)}
        onTouchCancel={() => setIsHolding(false)}
      >
        {/* Story Progress Bar (Clickable to jump slides) */}
        <div className="absolute top-2.5 left-0 right-0 z-30 px-3.5 flex items-center gap-1.5">
          {Array.from({ length: TOTAL_SLIDES }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              aria-label={`Ke slide ${idx + 1}`}
              onClick={(e) => {
                e.stopPropagation();
                setCurrentSlide(idx);
                setProgress(0);
              }}
              className="flex-1 py-1 cursor-pointer group"
            >
              <div className="h-[3.5px] rounded-full bg-white/30 group-hover:bg-white/50 overflow-hidden transition-colors">
                <div
                  className="h-full bg-white"
                  style={{
                    width:
                      idx < currentSlide
                        ? "100%"
                        : idx === currentSlide
                        ? `${progress}%`
                        : "0%",
                    transition: idx === currentSlide ? "none" : "width 0.2s ease",
                  }}
                />
              </div>
            </button>
          ))}
        </div>

        {/* Minimal Header */}
        <div className="absolute top-6 left-0 right-0 z-30 px-4 flex items-center justify-between pointer-events-none">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-black uppercase tracking-widest text-[#FFE838]">
              RISMED WRAPPED &apos;26
            </span>
          </div>
          <div className="flex items-center gap-2">
            {/* Tombol Pause/Play */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsManualPaused((prev) => !prev);
              }}
              className="pointer-events-auto p-1.5 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur-md border border-white/20 text-white flex items-center justify-center transition-all cursor-pointer shadow-[2px_2px_0px_#000] active:scale-90"
              title={isManualPaused ? "Lanjutkan (Play)" : "Jeda (Pause)"}
              aria-label={isManualPaused ? "Play" : "Pause"}
            >
              {isManualPaused ? (
                <Play className="w-3 h-3 text-[#00E575] fill-[#00E575]" />
              ) : (
                <Pause className="w-3 h-3 text-[#FFE838] fill-[#FFE838]" />
              )}
            </button>

            {/* Tombol Fullscreen */}
            <button
              type="button"
              onClick={toggleFullscreen}
              className="pointer-events-auto p-1.5 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur-md border border-white/20 text-white flex items-center justify-center transition-all cursor-pointer shadow-[2px_2px_0px_#000] active:scale-90"
              title={isFullscreen ? "Keluar Layar Penuh" : "Layar Penuh"}
              aria-label={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
            >
              {isFullscreen ? (
                <Minimize2 className="w-3 h-3 text-[#FF5C9D]" />
              ) : (
                <Maximize2 className="w-3 h-3 text-white" />
              )}
            </button>

            <div className="hidden sm:flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-[10px] font-bold text-white/90">
              <Lock className="w-2.5 h-2.5 text-[#FFE838]" />
              <span>Form Ditutup</span>
            </div>
          </div>
        </div>

        {/* Story Screen Viewport */}
        <div
          className="relative w-full h-full cursor-pointer overflow-hidden"
          onClick={handleTap}
        >
          <AnimatePresence mode="wait">
            {/* SLIDE 1: COVER / INTRO */}
            {currentSlide === 0 && (
              <motion.div
                key="s0"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.04 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 bg-[#5000F0] text-white flex flex-col justify-between p-6 pt-16 pb-12 overflow-hidden"
              >
                <SlideAbstractLayer slide={0} />

                <div className="relative z-10 space-y-3">
                  <motion.div
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="inline-block px-3 py-1 bg-[#FFE838] text-black font-black text-[11px] uppercase tracking-wider -rotate-2 border-2 border-black shadow-[2px_2px_0px_#000]"
                  >
                    Kilas Balik Satu Periode
                  </motion.div>
                  <motion.h1
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-4xl sm:text-5xl font-black uppercase tracking-tighter leading-[0.95] text-white drop-shadow-[2px_2px_0px_#000]"
                  >
                    SATU TAHUN <br />
                    <span className="text-[#FFE838]">PENUH KARYA</span> <br />
                    &amp; DEADLINE.
                  </motion.h1>
                </div>

                {/* Big Stat Box Neo-Brutalist */}
                <motion.div
                  initial={{ scale: 0.8, rotate: -4, opacity: 0 }}
                  animate={{ scale: 1, rotate: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.25 }}
                  className="relative z-10 my-auto"
                >
                  <div className="bg-[#FFE838] text-black border-4 border-black p-5 shadow-[6px_6px_0px_#000]">
                    <p className="text-xs font-black uppercase tracking-wider text-black/70">
                      Total Pesanan Masuk
                    </p>
                    <p className="text-6xl sm:text-7xl font-black tracking-tighter leading-none my-1">
                      {stats.totalOrders}
                    </p>
                    <p className="text-xs font-bold text-black/80 mt-1 border-t-2 border-black/20 pt-2">
                      {stats.totalCompleted}{" "}
                      pesanan dari berbagai layanan sukses dikerjakan bersama kementerian &amp; biro.
                    </p>
                  </div>
                </motion.div>

                <div className="relative z-10 text-center">
                  <span className="text-xs font-bold text-white/80 bg-black/40 px-3 py-1.5 rounded-full inline-flex items-center gap-1.5">
                    Ketuk untuk mulai kilas balik <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </motion.div>
            )}

            {/* SLIDE 2: BRIDGING HOOK TO TOP MINISTRIES */}
            {currentSlide === 1 && (
              <motion.div
                key="s1"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.04 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 bg-[#FF5C9D] text-black flex flex-col justify-between p-6 pt-16 pb-12 overflow-hidden"
              >
                <SlideAbstractLayer slide={1} />
                {/* Diagonal Stripes Accent */}
                <div className="absolute inset-0 opacity-15 pointer-events-none flex flex-col gap-3 p-4">
                  {Array.from({ length: 14 }).map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ delay: i * 0.03, duration: 0.3 }}
                      className="h-3 bg-black origin-left"
                      style={{ width: `${((i % 6) + 2) * 16}%` }}
                    />
                  ))}
                </div>

                <div className="relative z-10">
                  <span className="text-[11px] font-black uppercase tracking-widest text-black/80">
                    Bab 01 • Dominasi Order
                  </span>
                </div>

                {/* Central Card with Hook Text */}
                <div className="relative z-10 my-auto text-center px-2">
                  <motion.div
                    initial={{ scale: 0.85, rotate: -6, opacity: 0 }}
                    animate={{ scale: 1, rotate: -2, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 240, damping: 18, delay: 0.2 }}
                    className="relative mx-auto w-full max-w-[310px] bg-[#5000F0] border-4 border-black p-6 shadow-[8px_8px_0px_#000]"
                  >
                    <p className="text-xl sm:text-2xl font-black text-[#FFE838] leading-tight uppercase">
                      &quot;Dari ribuan permintaan, satu nama paling menguasai
                      antrean.&quot;
                    </p>
                    <p className="text-xs font-bold text-white/90 mt-3">
                      Kementerian mana yang paling mendominasi orderan tahun ini?
                    </p>
                  </motion.div>
                </div>

                <div className="relative z-10 text-center">
                  <span className="text-xs font-black uppercase tracking-wider text-black bg-white border-2 border-black px-3.5 py-1.5 shadow-[3px_3px_0px_#000] inline-flex items-center gap-1.5">
                    Lihat Peringkat <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </motion.div>
            )}

            {/* SLIDE 3: REVEAL TOP MINISTRIES (Spotify Wrapped Top 5 List) */}
            {currentSlide === 2 && (
              <motion.div
                key="s2"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.04 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 bg-[#5000F0] text-white flex flex-col justify-between p-5 pt-14 pb-8 overflow-hidden"
              >
                <SlideAbstractLayer slide={2} />
                {/* Title */}
                <div className="relative z-10">
                  <motion.h2
                    initial={{ y: -15, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="text-3xl sm:text-4xl font-black uppercase tracking-tighter text-[#FFE838] leading-none drop-shadow-[2px_2px_0px_#000]"
                  >
                    TOP KEMENTERIAN
                  </motion.h2>
                  <p className="text-xs font-bold text-white/80 mt-1">
                    Kementerian paling aktif sepanjang periode 2026.
                  </p>
                </div>

                {/* Middle Content: Hero #1 Card & 5 Bars List */}
                <div className="relative z-10 flex flex-col justify-center gap-3.5 my-auto">
                  {/* Hero #1 Magazine Card */}
                  {top1 && (
                    <motion.div
                      initial={{ scale: 0.88, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: "spring", stiffness: 240, damping: 20, delay: 0.2 }}
                      className="w-full bg-white border-4 border-black p-3.5 shadow-[5px_5px_0px_#FFE838] flex items-center gap-3.5"
                    >
                      <div className="w-16 h-16 relative shrink-0 bg-white border-2 border-black p-1 flex items-center justify-center shadow-[2px_2px_0px_#000]">
                        <Image
                          src={top1.logo}
                          alt={top1.nama}
                          width={60}
                          height={60}
                          className="object-contain max-h-14"
                          onError={(e) => {
                            (e.target as HTMLElement).style.display = "none";
                          }}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="inline-block bg-[#FF5C9D] text-black font-black text-[9px] px-2 py-0.5 border border-black uppercase mb-1 shadow-[1.5px_1.5px_0px_#000]">
                          #1 Terbanyak
                        </div>
                        <p className="text-xs font-black text-black leading-snug line-clamp-2">
                          {top1.nama}
                        </p>
                        <p className="text-xl font-black text-black leading-none mt-1">
                          {top1.count}{" "}
                          <span className="text-[11px] font-black text-[#5000F0]">ORDER</span>
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {/* Stacked Horizontal Bars List (Spotify Wrapped Staggered Animation) */}
                  <div className="space-y-2">
                    {topList.map((m, idx) => {
                      const c = rankColors[idx] || rankColors[4];
                      return (
                        <motion.div
                          key={m.nama}
                          initial={{ x: -80, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{
                            delay: 0.3 + idx * 0.08,
                            type: "spring",
                            stiffness: 260,
                            damping: 22,
                          }}
                          className={`h-10 px-3 flex items-center justify-between border-2 ${c.border} ${c.bg} ${c.text} shadow-[3.5px_3.5px_0px_#000] font-black text-xs`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0 pr-2">
                            <span className="text-xs font-black w-4 text-center shrink-0">
                              {idx + 1}
                            </span>
                            <span className="truncate text-xs font-black tracking-tight">{m.nama}</span>
                          </div>
                          <span className="text-xs font-black shrink-0 bg-white border border-black text-black px-2 py-0.5 shadow-[1.5px_1.5px_0px_#000]">
                            {m.count}
                          </span>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>

                <div className="relative z-10 text-center mb-1">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowMinistryModal(true);
                    }}
                    className="text-[11px] font-black uppercase text-black bg-[#FFE838] hover:bg-yellow-300 border-2 border-black px-3.5 py-1.5 shadow-[3px_3px_0px_#000] inline-flex items-center gap-1.5 cursor-pointer active:scale-95 transition-all"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-black" />
                    <span>Cek Wrapped Kementerianmu</span>
                  </button>
                </div>
              </motion.div>
            )}

            {/* SLIDE 4: BRIDGING HOOK TO SPEEDRUN / CHILL */}
            {currentSlide === 3 && (
              <motion.div
                key="s3"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.04 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 bg-[#00E575] text-black flex flex-col justify-between p-6 pt-16 pb-12 overflow-hidden"
              >
                <SlideAbstractLayer slide={3} />
                <div className="relative z-10">
                  <span className="text-[11px] font-black uppercase tracking-widest text-black/80">
                    Bab 02 • Ritme &amp; Tempo
                  </span>
                </div>

                <div className="relative z-10 my-auto text-center px-2">
                  <motion.div
                    initial={{ scale: 0.85, rotate: 6, opacity: 0 }}
                    animate={{ scale: 1, rotate: 2, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 240, damping: 18, delay: 0.2 }}
                    className="bg-black text-[#00E575] border-4 border-black p-6 shadow-[8px_8px_0px_#FFE838]"
                  >
                    <p className="text-2xl sm:text-3xl font-black uppercase leading-tight text-[#FFE838]">
                      &quot;Ada yang hidupnya tenang... Tapi ada juga yang bikin PJ
                      senam jantung.&quot;
                    </p>
                    <p className="text-xs font-bold text-white mt-3">
                      Dari kementerian paling hemat pesanan, sampai order kilat
                      yang minta tayang beberapa jam kemudian.
                    </p>
                  </motion.div>
                </div>

                <div className="relative z-10 text-center">
                  <span className="text-xs font-black uppercase tracking-wider text-white bg-black border-2 border-black px-3.5 py-1.5 shadow-[3px_3px_0px_#FFF] inline-flex items-center gap-1.5">
                    Bongkar Datanya <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </motion.div>
            )}

            {/* SLIDE 5: REVEAL CHILL VS SPEEDRUN */}
            {currentSlide === 4 && (
              <motion.div
                key="s4"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.04 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 bg-[#FF6633] text-black flex flex-col justify-between p-5 pt-14 pb-8 overflow-hidden"
              >
                <SlideAbstractLayer slide={4} />
                <div className="relative z-10">
                  <motion.h2
                    initial={{ y: -15, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="text-3xl sm:text-4xl font-black uppercase tracking-tighter text-black leading-none"
                  >
                    CHILL VS CHAOS
                  </motion.h2>
                  <p className="text-xs font-bold text-black/80 mt-1">
                    Dua spektrum ritme order di Rismed.
                  </p>
                </div>

                <div className="relative z-10 my-auto space-y-4">
                  {/* Card Paling Santai */}
                  {least ? (
                    <motion.div
                      initial={{ x: -50, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ type: "spring", stiffness: 240, damping: 20, delay: 0.2 }}
                      className="bg-white border-4 border-black p-4 shadow-[5px_5px_0px_#000] -rotate-1"
                    >
                      <div className="inline-block bg-[#00E575] text-black font-black text-[10px] px-2 py-0.5 border border-black uppercase mb-2">
                        Si Paling Santai
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 relative shrink-0 border-2 border-black p-1 bg-white">
                          <Image
                            src={least.logo}
                            alt={least.nama}
                            width={42}
                            height={42}
                            className="object-contain max-h-10"
                            onError={(e) => {
                              (e.target as HTMLElement).style.display = "none";
                            }}
                          />
                        </div>
                        <div className="truncate">
                          <p className="font-black text-sm text-black truncate leading-tight">
                            {least.nama}
                          </p>
                          <p className="text-xs text-black/70 font-bold mt-0.5">
                            Cuma order{" "}
                            <strong className="text-black font-black">
                              {least.count} kali
                            </strong>{" "}
                            satu periode. Santai tapi aman.
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      initial={{ x: -50, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ type: "spring", stiffness: 240, damping: 20, delay: 0.2 }}
                      className="bg-white border-4 border-black p-4 shadow-[5px_5px_0px_#000] -rotate-1"
                    >
                      <div className="inline-block bg-[#00E575] text-black font-black text-[10px] px-2 py-0.5 border border-black uppercase mb-2">
                        Tim Kompak
                      </div>
                      <p className="font-black text-sm text-black leading-tight">
                        Semua Aktif Berkarya!
                      </p>
                      <p className="text-xs text-black/70 font-bold mt-1">
                        Tidak ada yang ketinggalan—antrean Rismed selalu ramai diisi ide-ide seru.
                      </p>
                    </motion.div>
                  )}

                  {/* Card Order Paling Kilat */}
                  {stats.fastestDeadline ? (
                    <motion.div
                      initial={{ x: 50, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ type: "spring", stiffness: 240, damping: 20, delay: 0.35 }}
                      className="bg-[#FFE838] border-4 border-black p-4 shadow-[5px_5px_0px_#000] rotate-1"
                    >
                      <div className="inline-block bg-[#FF5C9D] text-white font-black text-[10px] px-2 py-0.5 border border-black uppercase mb-2">
                        Raja Speedrun
                      </div>
                      <p className="font-black text-sm text-black leading-tight">
                        {stats.fastestDeadline.kementerian}
                      </p>
                      <p className="text-xs text-black/80 font-bold mt-1 leading-snug">
                        Pesanan &quot;{stats.fastestDeadline.judul}&quot; minta
                        tayang dalam{" "}
                        <span className="bg-black text-[#FFE838] px-1.5 py-0.5 font-black">
                          {stats.fastestDeadline.hoursDiff} JAM
                        </span>
                        . PJ langsung pasang mode turbo.
                      </p>
                    </motion.div>
                  ) : (
                    <motion.div
                      initial={{ x: 50, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ type: "spring", stiffness: 240, damping: 20, delay: 0.35 }}
                      className="bg-[#FFE838] border-4 border-black p-4 shadow-[5px_5px_0px_#000] rotate-1"
                    >
                      <div className="inline-block bg-[#FF5C9D] text-white font-black text-[10px] px-2 py-0.5 border border-black uppercase mb-2">
                        Anti Mepet Club
                      </div>
                      <p className="font-black text-sm text-black leading-tight">
                        Semua Aman Sesuai SOP!
                      </p>
                      <p className="text-xs text-black/80 font-bold mt-1 leading-snug">
                        Belum ada rekor deadline kilat tercatat—PJ bisa bernapas lega tahun ini.
                      </p>
                    </motion.div>
                  )}
                </div>

                <div className="relative z-10 text-center">
                  <span className="text-xs font-bold text-black bg-white/70 px-3 py-1 rounded-full">
                    Kapan waktu paling ramai? Lanjut 👉
                  </span>
                </div>
              </motion.div>
            )}

            {/* SLIDE 6: BRIDGING HOOK TO PEAK HOURS */}
            {currentSlide === 5 && (
              <motion.div
                key="s5"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.04 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 bg-[#FFE838] text-black flex flex-col justify-between p-6 pt-16 pb-12 overflow-hidden"
              >
                <SlideAbstractLayer slide={5} />
                <div className="relative z-10">
                  <span className="text-[11px] font-black uppercase tracking-widest text-black/80">
                    Bab 03 • Jam Sibuk
                  </span>
                </div>

                <div className="relative z-10 my-auto text-center px-2">
                  <motion.div
                    initial={{ scale: 0.85, rotate: -4, opacity: 0 }}
                    animate={{ scale: 1, rotate: -2, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 240, damping: 18, delay: 0.2 }}
                    className="bg-[#5000F0] text-white border-4 border-black p-6 shadow-[8px_8px_0px_#000]"
                  >
                    <p className="text-2xl sm:text-3xl font-black uppercase leading-tight text-[#FFE838]">
                      &quot;Pernah submit order jam 11 malam sambil berdoa langsung
                      di-acc?&quot;
                    </p>
                    <p className="text-xs font-bold text-white/90 mt-3">
                      Ternyata kalian punya waktu favorit yang serempak untuk
                      memenuhi antrean orderan Rismed.
                    </p>
                  </motion.div>
                </div>

                <div className="relative z-10 text-center">
                  <span className="text-xs font-black uppercase tracking-wider text-black bg-white border-2 border-black px-3.5 py-1.5 shadow-[3px_3px_0px_#000] inline-flex items-center gap-1.5">
                    Cek Jam Keramat <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </motion.div>
            )}

            {/* SLIDE 7: REVEAL BUSIEST DAY & HOUR */}
            {currentSlide === 6 && (
              <motion.div
                key="s6"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.04 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 bg-[#5000F0] text-white flex flex-col justify-between p-5 pt-14 pb-8 overflow-hidden"
              >
                <SlideAbstractLayer slide={6} />
                <div className="relative z-10">
                  <motion.h2
                    initial={{ y: -15, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="text-3xl sm:text-4xl font-black uppercase tracking-tighter text-[#00E575] leading-none drop-shadow-[2px_2px_0px_#000]"
                  >
                    JAM KERAMAT
                  </motion.h2>
                  <p className="text-xs font-bold text-white/80 mt-1">
                    Waktu ketika antrean form Rismed meledak.
                  </p>
                </div>

                <div className="relative z-10 my-auto space-y-3">
                  {/* Grid 2 Kolom: Hari Tersibuk & Jam Submit */}
                  <div className="grid grid-cols-2 gap-2.5">
                    {/* Hari Paling Sibuk */}
                    <motion.div
                      initial={{ scale: 0.85, x: -30, opacity: 0 }}
                      animate={{ scale: 1, x: 0, opacity: 1 }}
                      transition={{ type: "spring", stiffness: 240, damping: 20, delay: 0.2 }}
                      className="bg-[#00E575] text-black border-4 border-black p-3.5 shadow-[4px_4px_0px_#000] -rotate-1 flex flex-col justify-between"
                    >
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-wider text-black/70">
                          Hari Tersibuk
                        </p>
                        <p className="text-2xl sm:text-3xl font-black tracking-tighter leading-tight my-1 uppercase">
                          {stats.busiestDay.dayName}
                        </p>
                      </div>
                      <p className="text-[10px] font-black text-black/80 mt-1">
                        {stats.busiestDay.count} orderan masuk
                      </p>
                    </motion.div>

                    {/* Jam Paling Sibuk */}
                    <motion.div
                      initial={{ scale: 0.85, x: 30, opacity: 0 }}
                      animate={{ scale: 1, x: 0, opacity: 1 }}
                      transition={{ type: "spring", stiffness: 240, damping: 20, delay: 0.28 }}
                      className="bg-[#FFE838] text-black border-4 border-black p-3.5 shadow-[4px_4px_0px_#000] rotate-1 flex flex-col justify-between"
                    >
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-wider text-black/70">
                          Jam Submit
                        </p>
                        <p className="text-lg sm:text-xl font-black tracking-tighter leading-tight my-1 uppercase">
                          {stats.busiestHour.hourLabel}
                        </p>
                      </div>
                      <p className="text-[10px] font-black text-black/80 mt-1">
                        Puncak notifikasi PJ
                      </p>
                    </motion.div>
                  </div>

                  {/* Tanggal Upload Terbanyak */}
                  {stats.busiestUploadDate && (
                    <motion.div
                      initial={{ scale: 0.85, y: 30, opacity: 0 }}
                      animate={{ scale: 1, y: 0, opacity: 1 }}
                      transition={{ type: "spring", stiffness: 240, damping: 20, delay: 0.36 }}
                      className="bg-[#FF5C9D] text-black border-4 border-black p-4 shadow-[6px_6px_0px_#000] rotate-0.5"
                    >
                      <div className="inline-block bg-white text-black font-black text-[9px] px-2 py-0.5 border border-black uppercase mb-1">
                        Puncak Upload Medsos
                      </div>
                      <p className="text-[11px] font-black uppercase tracking-wider text-black/70">
                        Tanggal Upload Terbanyak
                      </p>
                      <p className="text-2xl sm:text-3xl font-black tracking-tighter leading-none my-1 text-white drop-shadow-[2px_2px_0px_#000]">
                        {stats.busiestUploadDate.dateLabel}
                      </p>
                      <p className="text-xs font-black text-black mt-1.5">
                        {stats.busiestUploadDate.count} konten dipublikasikan serentak di hari ini.
                      </p>
                    </motion.div>
                  )}
                </div>

                <div className="relative z-10 text-center">
                  <span className="text-xs font-bold text-white/80 bg-black/40 px-3 py-1 rounded-full">
                    Platform apa yang paling ramai? Lanjut 👉
                  </span>
                </div>
              </motion.div>
            )}

            {/* SLIDE 8: PLATFORM & LAYANAN TERFAVORIT */}
            {currentSlide === 7 && (
              <motion.div
                key="s7"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.04 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 bg-[#FF5C9D] text-black flex flex-col justify-between p-5 pt-14 pb-8 overflow-hidden"
              >
                <SlideAbstractLayer slide={7} />
                <div className="relative z-10">
                  <motion.h2
                    initial={{ y: -15, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="text-3xl sm:text-4xl font-black uppercase tracking-tighter text-white leading-none drop-shadow-[2px_2px_0px_#000]"
                  >
                    KONTEN JUARA
                  </motion.h2>
                  <p className="text-xs font-black text-black/80 mt-1">
                    Layanan &amp; media yang paling mendominasi.
                  </p>
                </div>

                <div className="relative z-10 my-auto space-y-3">
                  {/* Layanan Terbanyak */}
                  <motion.div
                    initial={{ scale: 0.9, y: 20, opacity: 0 }}
                    animate={{ scale: 1, y: 0, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 240, damping: 20, delay: 0.2 }}
                    className="bg-white border-4 border-black p-4 shadow-[5px_5px_0px_#000] rotate-1"
                  >
                    <div className="inline-block bg-[#5000F0] text-[#FFE838] font-black text-[10px] px-2 py-0.5 border border-black uppercase mb-1">
                      Layanan #1
                    </div>
                    <p className="text-xl font-black text-black leading-tight">
                      {stats.topService.name}
                    </p>
                    <p className="text-xs font-bold text-black/70 mt-1">
                      Menyumbang{" "}
                      <span className="font-black text-black">
                        {stats.topService.percent}%
                      </span>{" "}
                      dari seluruh total kebutuhan kementerian.
                    </p>
                  </motion.div>

                  {/* Platform Favorit */}
                  <motion.div
                    initial={{ scale: 0.9, y: 20, opacity: 0 }}
                    animate={{ scale: 1, y: 0, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 240, damping: 20, delay: 0.35 }}
                    className="bg-[#FFE838] border-4 border-black p-4 shadow-[5px_5px_0px_#000] -rotate-1"
                  >
                    <div className="inline-block bg-[#00E575] text-black font-black text-[10px] px-2 py-0.5 border border-black uppercase mb-1">
                      Kanal Paling Eksis
                    </div>
                    <p className="text-xl font-black text-black leading-tight">
                      {stats.topPlatform.name}
                    </p>
                    <p className="text-xs font-bold text-black/70 mt-1">
                      Diterbitkan lebih dari{" "}
                      <span className="font-black text-black">
                        {stats.topPlatform.count} kali
                      </span>{" "}
                      di linimasa.
                    </p>
                  </motion.div>

                  {/* Ekosistem Digital: Shortlink & Twibbon */}
                  {(stats.ecosystem.totalLinks > 0 || stats.ecosystem.totalTwibbons > 0) && (
                    <motion.div
                      initial={{ scale: 0.9, y: 20, opacity: 0 }}
                      animate={{ scale: 1, y: 0, opacity: 1 }}
                      transition={{ type: "spring", stiffness: 240, damping: 20, delay: 0.45 }}
                      className="grid grid-cols-2 gap-2.5"
                    >
                      <div className="bg-black text-white border-2 border-black p-3 shadow-[3px_3px_0px_#FFF]">
                        <p className="text-[9px] font-black uppercase text-[#FFE838]">
                          unsoed.link
                        </p>
                        <p className="text-lg font-black leading-tight mt-0.5">
                          {stats.ecosystem.totalLinks} Link
                        </p>
                        <p className="text-[10px] text-white/80 font-bold">
                          {stats.ecosystem.totalClicks.toLocaleString("id-ID")} total klik
                        </p>
                      </div>
                      <div className="bg-black text-white border-2 border-black p-3 shadow-[3px_3px_0px_#FFF]">
                        <p className="text-[9px] font-black uppercase text-[#00E575]">
                          Twibbon BEM
                        </p>
                        <p className="text-lg font-black leading-tight mt-0.5">
                          {stats.ecosystem.totalTwibbons} Aktif
                        </p>
                        <p className="text-[10px] text-white/80 font-bold">
                          {stats.ecosystem.totalTwibbonDownloads.toLocaleString("id-ID")} unduhan
                        </p>
                      </div>
                    </motion.div>
                  )}
                </div>

                <div className="relative z-10 text-center">
                  <span className="text-xs font-black uppercase tracking-wider text-black bg-white border-2 border-black px-3.5 py-1.5 shadow-[3px_3px_0px_#000] inline-flex items-center gap-1.5">
                    Kartu Penutup <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </motion.div>
            )}

            {/* SLIDE 9: SUMMARY CARD / OUTRO / SHARE */}
            {currentSlide === 8 && (
              <motion.div
                key="s8"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.04 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 bg-[#5000F0] text-white flex flex-col justify-between p-5 pt-12 pb-12 overflow-y-auto"
              >
                <SlideAbstractLayer slide={8} />
                {/* Neo-Brutalist Celebration Confetti */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                  {[
                    { x: "8%", y: "14%", color: "bg-[#FFE838]", rot: 18, delay: 0.05 },
                    { x: "86%", y: "12%", color: "bg-[#00E575]", rot: -22, delay: 0.1 },
                    { x: "14%", y: "42%", color: "bg-[#FF5C9D]", rot: 35, delay: 0.15 },
                    { x: "90%", y: "38%", color: "bg-[#FFE838]", rot: -15, delay: 0.2 },
                    { x: "6%", y: "74%", color: "bg-[#00E575]", rot: -30, delay: 0.25 },
                    { x: "88%", y: "70%", color: "bg-[#FF5C9D]", rot: 25, delay: 0.3 },
                  ].map((c, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ scale: 0, y: -20, opacity: 0 }}
                      animate={{
                        scale: [0, 1.2, 1],
                        y: [0, -6, 0],
                        opacity: 0.85,
                      }}
                      transition={{
                        delay: c.delay,
                        duration: 0.6,
                        ease: "easeOut",
                      }}
                      style={{ left: c.x, top: c.y, rotate: `${c.rot}deg` }}
                      className={`absolute w-3 h-3 ${c.color} border border-black shadow-[1.5px_1.5px_0px_#000]`}
                    />
                  ))}
                </div>

                {/* Branding Top */}
                <div className="relative z-10 text-center">
                  <div className="inline-block px-3 py-0.5 bg-[#FFE838] text-black font-black text-[10px] uppercase border border-black -rotate-1 shadow-[2px_2px_0px_#000]">
                    KABINET KAUSA CIPTA 2026
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white mt-2 leading-none">
                    TERIMA KASIH!
                  </h2>
                  <p className="text-[11px] font-bold text-[#FFE838] mt-1">
                    Apresiasi untuk seluruh PJ &amp; Tim Rismed serta kementerian!
                  </p>
                </div>

                {/* Recap Badge Neo-Brutalist */}
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 240, damping: 20, delay: 0.15 }}
                  className="relative z-10 my-auto bg-white text-black border-4 border-black p-3.5 shadow-[6px_6px_0px_#000] space-y-2"
                >
                  <div className="flex items-center justify-between border-b-2 border-black pb-1.5">
                    <span className="text-xs font-black text-black/70">
                      TOTAL PESANAN
                    </span>
                    <span className="text-lg font-black text-[#5000F0]">
                      {stats.totalOrders} Order
                    </span>
                  </div>
                  <div className="flex items-start justify-between border-b-2 border-black pb-1.5 gap-2">
                    <span className="text-xs font-black text-black/70 shrink-0">
                      JUARA 1 TERAKTIF
                    </span>
                    <span className="text-xs font-black text-right leading-tight">
                      {top1?.nama || "-"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-b-2 border-black pb-1.5">
                    <span className="text-xs font-black text-black/70">
                      HARI SIBUK
                    </span>
                    <span className="text-xs font-black">
                      {stats.busiestDay.dayName}
                    </span>
                  </div>
                  <div className="text-[10px] font-bold text-black/80 bg-[#FFE838] border border-black p-2">
                    <p className="font-black text-black">
                      📌 Batas Tayang Publikasi Terakhir:
                    </p>
                    <p>• Feeds, Reels, TikTok: Max 2 Des 19.00 WIB</p>
                    <p>• Media lainnya: Max 13 Des 19.00 WIB</p>
                  </div>
                </motion.div>

                {/* Action Buttons */}
                <div className="relative z-10 space-y-2 mt-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowMinistryModal(true);
                    }}
                    className="w-full py-2.5 px-3 bg-[#00E575] hover:bg-emerald-300 active:scale-95 text-black border-[3px] border-black font-black text-xs uppercase shadow-[4px_4px_0px_#000] flex items-center justify-between gap-2 transition-all cursor-pointer ring-2 ring-[#FFE838]"
                  >
                    <span className="flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-black fill-[#FFE838]" />
                      <span>Cek Wrapped Kementerianmu</span>
                    </span>
                    <span className="px-1.5 py-0.5 bg-black text-[#FFE838] text-[9px] font-black rounded-sm">
                      LIHAT
                    </span>
                  </button>

                  {(onOrderShortlink || onOrderRepost) && (
                    <div className="grid grid-cols-2 gap-2">
                      {onOrderShortlink && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOrderShortlink();
                          }}
                          className="py-2 px-2 bg-[#FF5C9D] hover:bg-pink-400 active:scale-95 text-black border-2 border-black font-black text-[10px] uppercase shadow-[2.5px_2.5px_0px_#000] flex items-center justify-center gap-1 transition-all cursor-pointer"
                        >
                          <Link2 className="w-3.5 h-3.5 text-black" />
                          <span>Order Shortlink</span>
                        </button>
                      )}
                      {onOrderRepost && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOrderRepost();
                          }}
                          className="py-2 px-2 bg-[#FFE838] hover:bg-yellow-300 active:scale-95 text-black border-2 border-black font-black text-[10px] uppercase shadow-[2.5px_2.5px_0px_#000] flex items-center justify-center gap-1 transition-all cursor-pointer"
                        >
                          <Repeat className="w-3.5 h-3.5 text-black" />
                          <span>Order Repost</span>
                        </button>
                      )}
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        downloadWrappedCard(stats);
                      }}
                      className="py-2 px-2 bg-[#FFE838] hover:bg-yellow-300 active:scale-95 text-black border-2 border-black font-black text-[11px] uppercase shadow-[2.5px_2.5px_0px_#000] flex items-center justify-center gap-1 transition-all cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5 text-black" />
                      <span>Simpan PNG</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleShare}
                      className="py-2 px-2 bg-white hover:bg-slate-100 active:scale-95 text-black border-2 border-black font-black text-[11px] uppercase shadow-[2.5px_2.5px_0px_#000] flex items-center justify-center gap-1 transition-all cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-black" />
                          <span>Tersalin!</span>
                        </>
                      ) : (
                        <>
                          <Share2 className="w-3.5 h-3.5 text-black" />
                          <span>Bagikan</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="grid grid-cols-4 gap-1.5">
                    <button
                      type="button"
                      onClick={replayWrapped}
                      className="py-1.5 px-1.5 bg-black hover:bg-zinc-800 text-white border-2 border-white/40 font-black text-[10px] uppercase flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Ulang</span>
                    </button>
                    <Link
                      href="/app/rismed/monitoring"
                      onClick={(e) => e.stopPropagation()}
                      className="py-1.5 px-1.5 bg-white hover:bg-slate-100 text-black border-2 border-black font-black text-[10px] uppercase shadow-[2px_2px_0px_#000] text-center truncate cursor-pointer"
                    >
                      Monitor
                    </Link>
                    <Link
                      href="/app/rismed/statistik"
                      onClick={(e) => e.stopPropagation()}
                      className="py-1.5 px-1.5 bg-[#00E575] hover:bg-emerald-400 text-black border-2 border-black font-black text-[10px] uppercase shadow-[2px_2px_0px_#000] text-center truncate cursor-pointer"
                    >
                      Stats
                    </Link>
                    <Link
                      href="/app/rismed/pj"
                      onClick={(e) => e.stopPropagation()}
                      className="py-1.5 px-1.5 bg-[#FFE838] hover:bg-yellow-300 text-black border-2 border-black font-black text-[10px] uppercase shadow-[2px_2px_0px_#000] text-center truncate cursor-pointer"
                    >
                      Daftar PJ
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Overlay Modal: Wrapped Kementerianmu */}
        <AnimatePresence>
          {showMinistryModal && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="absolute inset-0 z-40 bg-[#FFE838] text-black p-5 pt-10 pb-6 flex flex-col justify-between overflow-y-auto"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 bg-black text-[#FFE838] font-black text-[10px] uppercase">
                    Wrapped Kementerian &amp; Biro
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowMinistryModal(false)}
                    className="p-1.5 bg-white border-2 border-black shadow-[2px_2px_0px_#000] cursor-pointer active:scale-90"
                    aria-label="Tutup"
                  >
                    <X className="w-4 h-4 text-black" />
                  </button>
                </div>

                <div>
                  <label className="block text-[11px] font-black uppercase mb-1">
                    Pilih Kementerian / Biro Kamu:
                  </label>
                  <select
                    value={selectedMinistry}
                    onChange={(e) => setSelectedMinistry(e.target.value)}
                    className="w-full p-2.5 bg-white border-2 border-black font-bold text-xs shadow-[3px_3px_0px_#000] focus:outline-none"
                  >
                    <option value="">-- Pilih Kementerian / Biro --</option>
                    {KEMENTERIAN_OPTIONS.map((kem) => (
                      <option key={kem} value={kem}>
                        {kem}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {selectedMinistry && stats.ministryBreakdown[selectedMinistry] ? (
                (() => {
                  const detail = stats.ministryBreakdown[selectedMinistry];
                  return (
                    <div className="my-auto space-y-3 py-3">
                      <div className="bg-[#5000F0] text-white border-4 border-black p-3.5 shadow-[5px_5px_0px_#000] -rotate-1">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-white border-2 border-black p-1 shrink-0 flex items-center justify-center">
                            <Image
                              src={detail.logo}
                              alt={detail.nama}
                              width={42}
                              height={42}
                              className="object-contain max-h-10"
                            />
                          </div>
                          <div className="min-w-0">
                            <span className="inline-block bg-[#00E575] text-black text-[9px] font-black px-1.5 py-0.5 border border-black uppercase">
                              Peringkat #{detail.rank} • {detail.persona.title}
                            </span>
                            <p className="text-xs font-black leading-tight mt-1">
                              {detail.persona.subtitle}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="bg-white border-4 border-black p-3.5 shadow-[5px_5px_0px_#000] space-y-2 text-xs">
                        <div className="flex justify-between border-b border-black/15 pb-1.5">
                          <span className="font-bold text-black/70">Total Order</span>
                          <span className="font-black text-[#5000F0]">
                            {detail.totalOrders} ({detail.totalCompleted} Selesai)
                          </span>
                        </div>
                        <div className="flex justify-between border-b border-black/15 pb-1.5">
                          <span className="font-bold text-black/70">Layanan Favorit</span>
                          <span className="font-black text-right">{detail.topService}</span>
                        </div>
                        <div className="flex justify-between border-b border-black/15 pb-1.5">
                          <span className="font-bold text-black/70">Waktu Andalan</span>
                          <span className="font-black text-right">
                            {detail.busiestDay}, {detail.favoriteHour}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-bold text-black/70">Kanal Teraktif</span>
                          <span className="font-black">{detail.topPlatform}</span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => downloadWrappedCard(stats, detail)}
                        className="w-full py-2.5 px-3 bg-[#00E575] hover:bg-emerald-400 active:scale-95 text-black border-2 border-black font-black text-xs uppercase shadow-[3px_3px_0px_#000] flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Download className="w-4 h-4" />
                        <span>Simpan Wrapped {detail.nama.split(" ")[0]} (PNG)</span>
                      </button>
                    </div>
                  );
                })()
              ) : (
                <div className="my-auto bg-white/80 border-2 border-dashed border-black p-5 text-center space-y-1.5">
                  <Sparkles className="w-7 h-7 mx-auto text-[#5000F0]" />
                  <p className="font-black text-sm">
                    {selectedMinistry
                      ? "Belum ada orderan tercatat di periode ini."
                      : "Pilih kementerianmu di atas untuk melihat kilas balik & persona uniknya!"}
                  </p>
                </div>
              )}

              <button
                type="button"
                onClick={() => setShowMinistryModal(false)}
                className="w-full py-2 bg-black text-white font-black text-xs uppercase cursor-pointer"
              >
                Kembali ke Slide
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer Navigation Bar with Pause/Play Indicator */}
        <div className="absolute bottom-2.5 left-0 right-0 z-20 px-5 flex items-center justify-between pointer-events-none text-white/70 text-[10px] font-black">
          <span className="flex items-center gap-0.5">
            <ChevronLeft className="w-3 h-3" />
            <span>KIRI</span>
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsManualPaused((prev) => !prev);
            }}
            className="pointer-events-auto flex items-center gap-1.5 bg-black/70 hover:bg-black/90 px-2.5 py-1 rounded-full border border-white/30 text-white font-mono transition-all cursor-pointer active:scale-95 shadow-[1.5px_1.5px_0px_#000]"
            title={isPaused ? "Lanjutkan (Play)" : "Jeda (Pause)"}
          >
            {isPaused ? (
              <Play className="w-2.5 h-2.5 text-[#00E575] fill-[#00E575]" />
            ) : (
              <Pause className="w-2.5 h-2.5 text-[#FFE838] fill-[#FFE838]" />
            )}
            <span>
              {currentSlide + 1}/{TOTAL_SLIDES}
            </span>
          </button>
          <span className="flex items-center gap-0.5">
            <span>KANAN</span>
            <ChevronRight className="w-3 h-3" />
          </span>
        </div>
      </div>
    </div>
  );
}
