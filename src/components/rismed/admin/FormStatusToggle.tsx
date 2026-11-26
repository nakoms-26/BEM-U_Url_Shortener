"use client";

import { useEffect, useState, useTransition } from "react";
import { Power, Clock, CheckCircle2, AlertCircle, RefreshCw } from "lucide-react";
import { getFormStatus, updateFormStatus } from "@/lib/rismed/actions/form-status";
import type { FormStatusResult } from "@/lib/rismed/actions/form-status";
import { toast } from "sonner";

export function FormStatusToggle() {
  const [status, setStatus] = useState<FormStatusResult | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isPending, startTransition] = useTransition();

  const loadStatus = async () => {
    try {
      const res = await getFormStatus();
      setStatus(res);
    } catch (err) {
      console.error("Gagal mengambil status form:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadStatus();
  }, []);

  const handleToggle = (newMode: "auto" | "open" | "closed") => {
    startTransition(async () => {
      try {
        const res = await updateFormStatus(newMode);
        if (res.success) {
          toast.success(
            newMode === "open"
              ? "Form dipaksa DIBUKA (Override Aktif)"
              : newMode === "closed"
              ? "Form dipaksa DITUTUP (Override Aktif)"
              : "Form kembali ke mode OTOMATIS (Tutup 28 Nov 00.00 WIB)"
          );
          await loadStatus();
        } else {
          toast.error(res.error || "Gagal mengubah status formulir");
        }
      } catch (err) {
        toast.error("Terjadi kesalahan jaringan");
      }
    });
  };

  if (isLoading || !status) {
    return (
      <div className="h-10 w-full sm:w-auto bg-slate-100 dark:bg-zinc-800 animate-pulse rounded-2xl" />
    );
  }

  const isOpen = status.isOpen;
  const mode = status.manualOverride;

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-3 sm:p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 shadow-2xs mb-4">
      {/* Kiri: Status Indikator */}
      <div className="flex items-center gap-3">
        <div
          className={`p-2 rounded-xl flex items-center justify-center shrink-0 ${
            isOpen
              ? "bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400"
              : "bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400"
          }`}
        >
          <Power className="w-5 h-5 stroke-[2.2]" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-zinc-100">
              Status Form Rismed:{" "}
              <span
                className={`font-black uppercase tracking-wide ${
                  isOpen
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-rose-600 dark:text-rose-400"
                }`}
              >
                {isOpen ? "Terbuka (Menerima Order)" : "Tertutup (Order Ditutup)"}
              </span>
            </h4>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-zinc-400 mt-0.5 flex items-center gap-1.5 flex-wrap">
            <Clock className="w-3 h-3 text-slate-400" />
            <span>
              Otomatis tutup: <strong className="text-slate-700 dark:text-zinc-300">28 Nov 2026, 00.00 WIB</strong>
            </span>
            <span className="text-slate-300 dark:text-zinc-700">•</span>
            <span>
              Mode saat ini:{" "}
              <strong className="text-violet-600 dark:text-violet-400 uppercase font-semibold">
                {mode === "auto" ? "Otomatis (Jadwal)" : mode === "open" ? "Paksa Buka" : "Paksa Tutup"}
              </strong>
            </span>
          </p>
        </div>
      </div>

      {/* Kanan: Segmented Control Toggle */}
      <div className="flex items-center bg-slate-100 dark:bg-zinc-800 p-1 rounded-xl self-stretch sm:self-auto justify-between sm:justify-start gap-1">
        <button
          type="button"
          disabled={isPending}
          onClick={() => handleToggle("auto")}
          className={`flex-1 sm:flex-none px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
            mode === "auto"
              ? "bg-white dark:bg-zinc-900 text-slate-900 dark:text-zinc-100 shadow-2xs"
              : "text-slate-500 hover:text-slate-800 dark:hover:text-zinc-200"
          }`}
        >
          Otomatis
        </button>
        <button
          type="button"
          disabled={isPending}
          onClick={() => handleToggle("open")}
          className={`flex-1 sm:flex-none px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
            mode === "open"
              ? "bg-emerald-600 text-white shadow-2xs shadow-emerald-500/20"
              : "text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/40"
          }`}
        >
          Buka
        </button>
        <button
          type="button"
          disabled={isPending}
          onClick={() => handleToggle("closed")}
          className={`flex-1 sm:flex-none px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
            mode === "closed"
              ? "bg-rose-600 text-white shadow-2xs shadow-rose-500/20"
              : "text-rose-700 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40"
          }`}
        >
          Tutup
        </button>
      </div>
    </div>
  );
}
