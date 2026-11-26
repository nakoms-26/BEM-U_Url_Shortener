"use client";

import * as React from "react";
import { ChevronLeft, Link2, Lock, Repeat, Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { OrderForm } from "./OrderForm";
import { RismedWrapped } from "./RismedWrapped";
import type { WrappedStatsData } from "@/lib/rismed/actions/wrapped-stats";

interface ClosedFormPortalProps {
  stats: WrappedStatsData;
}

type PortalView = "hub" | "shortlink" | "repost" | "wrapped";

export function ClosedFormPortal({ stats }: ClosedFormPortalProps) {
  const [view, setView] = React.useState<PortalView>("hub");

  if (view === "shortlink") {
    return (
      <div className="w-full max-w-2xl mx-auto">
        <OrderForm
          restrictedMode="shortlink"
          onBackToMenu={() => setView("hub")}
        />
      </div>
    );
  }

  if (view === "repost") {
    return (
      <div className="w-full max-w-2xl mx-auto">
        <OrderForm
          restrictedMode="repost"
          onBackToMenu={() => setView("hub")}
        />
      </div>
    );
  }

  if (view === "wrapped") {
    return (
      <div className="w-full flex flex-col items-center">
        <div className="w-full max-w-[420px] mb-3 flex justify-start px-1 sm:px-0">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setView("hub")}
            className="gap-1.5"
          >
            <ChevronLeft className="w-4 h-4" />
            Kembali ke Menu Layanan
          </Button>
        </div>
        <RismedWrapped
          stats={stats}
          onOrderShortlink={() => setView("shortlink")}
          onOrderRepost={() => setView("repost")}
        />
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center space-y-2.5">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-800 border border-amber-300 text-xs font-semibold">
          <Lock className="w-3.5 h-3.5" />
          <span>Formulir Reguler Ditutup</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          Layanan Terbatas &amp; Rismed Wrapped
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 max-w-lg mx-auto">
          Formulir pemesanan reguler telah resmi ditutup. Namun, Anda masih dapat
          mengajukan pesanan <strong>Shorten Link</strong> dan{" "}
          <strong>Repost Konten</strong>, atau melihat kilas balik{" "}
          <strong>Rismed Wrapped &apos;26</strong>.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <button
          type="button"
          onClick={() => setView("shortlink")}
          className="text-left w-full cursor-pointer rounded-xl border-2 border-black bg-white shadow-[4px_4px_0px_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_#000] active:translate-x-0 active:translate-y-0 transition-all group"
        >
          <div className="p-5 flex flex-col justify-between h-full space-y-4">
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-xl bg-[#00E575] text-black border-2 border-black flex items-center justify-center group-hover:rotate-3 transition-transform">
                <Link2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-black text-base text-slate-900">
                  Pesan Shorten Link
                </h3>
                <p className="text-xs text-slate-600 mt-1">
                  Butuh link singkat unsoed.link? Langsung gas buat di sini.
                </p>
              </div>
            </div>
            <div className="flex items-center text-xs font-black text-black">
              <span>Buat Shortlink</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setView("repost")}
          className="text-left w-full cursor-pointer rounded-xl border-2 border-black bg-[#FFE838] shadow-[4px_4px_0px_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_#000] active:translate-x-0 active:translate-y-0 transition-all group"
        >
          <div className="p-5 flex flex-col justify-between h-full space-y-4">
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-xl bg-[#FF5C9D] text-black border-2 border-black flex items-center justify-center group-hover:-rotate-3 transition-transform">
                <Repeat className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-black text-base text-slate-900">
                  Pesan Repost Konten
                </h3>
                <p className="text-xs text-slate-800 mt-1">
                  Mau nitip repost konten ke medsos BEM Unsoed? Masih bisa!
                </p>
              </div>
            </div>
            <div className="flex items-center text-xs font-black text-black">
              <span>Ajukan Repost</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </button>
      </div>

      <button
        type="button"
        onClick={() => setView("wrapped")}
        className="text-left w-full cursor-pointer rounded-xl border-2 border-black bg-[#5000F0] text-white shadow-[5px_5px_0px_#000] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[7px_7px_0px_#000] active:translate-x-0 active:translate-y-0 transition-all group"
      >
        <div className="p-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#FFE838] text-black border-2 border-black flex items-center justify-center shrink-0">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <span className="inline-block text-[10px] font-black uppercase tracking-wider px-2 py-0.5 bg-[#FFE838] text-black border border-black mb-1">
                Kilas Balik 2026
              </span>
              <h3 className="font-black text-lg text-white leading-tight">
                Buka Rismed Wrapped &apos;26
              </h3>
              <p className="text-xs text-white/80 mt-0.5">
                Lihat rangkuman {stats.totalOrders} pesanan dan statistik satu periode.
              </p>
            </div>
          </div>
          <ArrowRight className="w-5 h-5 text-[#FFE838] shrink-0 group-hover:translate-x-1 transition-transform" />
        </div>
      </button>
    </div>
  );
}
