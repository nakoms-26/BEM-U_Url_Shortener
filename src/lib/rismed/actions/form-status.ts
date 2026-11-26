"use server";

import { prisma } from "@/lib/prisma";
import { checkAdminAuth } from "./auth";
import { revalidatePath } from "next/cache";

// Batas default penutupan otomatis: 28 November 2026 pukul 00.00 WIB (27 Nov 2026 17:00:00 UTC)
const DEFAULT_CLOSING_TIME_ISO = "2026-11-27T17:00:00.000Z";

export interface FormStatusResult {
  isOpen: boolean;
  manualOverride: "auto" | "open" | "closed";
  autoCloseAt: string;
  isPastDeadline: boolean;
}

const SETTING_KEY = "FORM_STATUS_OVERRIDE";

/**
 * Mendapatkan status pembukaan formulir pemesanan Rismed
 */
export async function getFormStatus(): Promise<FormStatusResult> {
  let manualOverride: "auto" | "open" | "closed" = "auto";

  try {
    const config = await prisma.pJMapping.findUnique({
      where: {
        category_lookupKey: {
          category: "system_config",
          lookupKey: SETTING_KEY,
        },
      },
    });

    if (config?.platforms && Array.isArray(config.platforms) && config.platforms.length > 0) {
      const val = config.platforms[0];
      if (val === "open" || val === "closed" || val === "auto") {
        manualOverride = val;
      }
    }
  } catch (err) {
    console.warn("Gagal membaca status form dari DB, menggunakan fallback auto:", err);
  }

  const now = new Date();
  const deadline = new Date(DEFAULT_CLOSING_TIME_ISO);
  const isPastDeadline = now.getTime() >= deadline.getTime();

  let isOpen = true;
  if (manualOverride === "closed") {
    isOpen = false;
  } else if (manualOverride === "open") {
    isOpen = true;
  } else {
    // "auto": tutup jika sudah lewat deadline 28 Nov 00.00 WIB
    isOpen = !isPastDeadline;
  }

  return {
    isOpen,
    manualOverride,
    autoCloseAt: DEFAULT_CLOSING_TIME_ISO,
    isPastDeadline,
  };
}

/**
 * Mengubah status override form dari halaman admin (hanya untuk admin yang terautentikasi)
 */
export async function updateFormStatus(
  mode: "auto" | "open" | "closed"
): Promise<{ success: boolean; error?: string }> {
  try {
    const isAuthed = await checkAdminAuth();
    if (!isAuthed) {
      return { success: false, error: "Akses ditolak. Silakan login sebagai admin." };
    }

    await prisma.pJMapping.upsert({
      where: {
        category_lookupKey: {
          category: "system_config",
          lookupKey: SETTING_KEY,
        },
      },
      update: {
        platforms: [mode],
        updatedAt: new Date(),
      },
      create: {
        category: "system_config",
        lookupKey: SETTING_KEY,
        platforms: [mode],
      },
    });

    revalidatePath("/app/rismed");
    revalidatePath("/app/rismed/admin");
    return { success: true };
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error);
    console.error("Gagal memperbarui status form:", msg);
    return { success: false, error: msg };
  }
}
