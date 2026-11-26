"use server";

import { prisma } from "@/lib/prisma";
import pool, { twibbonPool } from "@/lib/db";
import type { RowDataPacket } from "mysql2";

export interface MinistryStats {
  nama: string;
  count: number;
  logo: string;
}

export interface MinistryWrappedDetail {
  nama: string;
  logo: string;
  rank: number;
  totalOrders: number;
  totalCompleted: number;
  topService: string;
  busiestDay: string;
  favoriteHour: string;
  topPlatform: string;
  persona: {
    title: string;
    subtitle: string;
  };
}

export interface WrappedStatsData {
  totalOrders: number;
  totalCompleted: number;
  topMinistries: MinistryStats[]; // Juara 1 s.d. 5
  leastMinistry: MinistryStats | null; // Paling hemat order
  busiestDay: {
    dayName: string;
    count: number;
  };
  busiestHour: {
    hourLabel: string;
    count: number;
  };
  topService: {
    name: string;
    count: number;
    percent: number;
  };
  topPlatform: {
    name: string;
    count: number;
  };
  busiestUploadDate: {
    dateLabel: string;
    count: number;
  };
  fastestDeadline: {
    kementerian: string;
    judul: string;
    hoursDiff: number;
  } | null;
  ecosystem: {
    totalLinks: number;
    totalClicks: number;
    totalTwibbons: number;
    totalTwibbonDownloads: number;
  };
  ministryBreakdown: Record<string, MinistryWrappedDetail>;
}

const LOGO_MAP: Record<string, string> = {
  "Biro Keuangan": "/kementerian/Keu.png",
  "Biro Kesekretariatan": "/kementerian/Kestari.png",
  "Biro Pengembangan Sumber Daya Anggota": "/kementerian/PSDA.png",
  "Biro Pengendali & Penjamin Mutu": "/kementerian/PPM.png",
  "Lingkar Presiden": "/KabinetKausaCipta.webp",
  "Kementerian Seni dan Olahraga": "/kementerian/Seniora.png",
  "Kementerian Pengembangan Sumber Daya Mahasiswa": "/kementerian/PSDM.png",
  "Kementerian Prestasi dan Inovasi": "/kementerian/PI.png",
  "Kementerian Dalam Negeri": "/kementerian/Dagri.png",
  "Kementerian Luar Negeri": "/kementerian/Lugri.png",
  "Kementerian Pengabdian Masyarakat": "/kementerian/Pengmas.png",
  "Kementerian Advokasi Kesejahteraan Mahasiswa": "/kementerian/adkesma.png",
  "Kementerian Aksi dan Propaganda": "/kementerian/Akspro.png",
  "Kementerian Analisis Isu Strategis": "/kementerian/Anstrat.png",
  "Kementerian Pemberdayaan Perempuan": "/kementerian/Pempu.png",
  "Kementerian Media Kreatif dan Aplikatif": "/kementerian/Medkraf.png",
  "Kementerian Media Komunikasi dan Informasi": "/kementerian/Medkom.png",
  "Kementerian Riset dan Data": "/kementerian/Risdat.png",
};

function getMinistryLogo(name: string): string {
  return LOGO_MAP[name] || "/KabinetKausaCipta.webp";
}

const DAY_NAMES = [
  "Minggu",
  "Senin",
  "Selasa",
  "Rabu",
  "Kamis",
  "Jum'at",
  "Sabtu",
];

const SERVICE_NAME_MAP: Record<string, string> = {
  desain_publikasi: "Desain Grafis & Publikasi",
  website: "Website & Twibbon",
  bantuan_teknis: "Bantuan Teknis",
  survey: "Kajian & Survey",
};

function getMinistryPersona(
  rank: number,
  totalOrders: number,
  favoriteHourNum: number
): { title: string; subtitle: string } {
  if (rank === 1) {
    return {
      title: "Penguasa Antrean #1",
      subtitle: "Paling aktif kirim orderan sepanjang periode!",
    };
  }
  if (rank <= 3) {
    return {
      title: "Langganan VIP Rismed",
      subtitle: "Hampir tiap minggu selalu hadir di daftar antrean.",
    };
  }
  if (favoriteHourNum >= 20 || favoriteHourNum <= 4) {
    return {
      title: "Pejuang Lembur Malam",
      subtitle: "Sering submit order di jam-jam sunyi penuh inspirasi.",
    };
  }
  if (totalOrders <= 3) {
    return {
      title: "Tim Santai Tapi Pasti",
      subtitle: "Jarang muncul, tapi sekalinya order langsung sat-set.",
    };
  }
  return {
    title: "Kolaborator Solid",
    subtitle: "Ritme ordernya stabil dan selalu terstruktur.",
  };
}

export async function getRismedWrappedStats(): Promise<WrappedStatsData> {
  try {
    const orders = await prisma.order.findMany({
      where: {
        status: { notIn: ["cancel", "pause"] },
      },
      select: {
        createdAt: true,
        kementerian: true,
        menuType: true,
        status: true,
        platformPublikasi: true,
        tanggalPublikasi: true,
        waktuPublikasi: true,
        judulDesain: true,
        judulKampanye: true,
        namaKegiatan: true,
        judulSurvey: true,
      },
    });

    const totalOrders = orders.length;
    const totalCompleted = orders.filter((o) => o.status === "ready").length;

    // Agregasi global & per-kementerian
    const ministryCounts: Record<string, number> = {};
    const dayCounts: Record<number, number> = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };
    const hourCounts: Record<number, number> = {};
    const serviceCounts: Record<string, number> = {};
    const platformCounts: Record<string, number> = {};
    const pubDateCounts: Record<string, number> = {};

    const perMinistryRaw: Record<
      string,
      {
        total: number;
        completed: number;
        services: Record<string, number>;
        days: Record<number, number>;
        hours: Record<number, number>;
        platforms: Record<string, number>;
      }
    > = {};

    let fastest: { kementerian: string; judul: string; hoursDiff: number } | null = null;

    for (const order of orders) {
      // Kementerian
      const kem = order.kementerian?.trim() || "Lainnya";
      ministryCounts[kem] = (ministryCounts[kem] || 0) + 1;

      if (!perMinistryRaw[kem]) {
        perMinistryRaw[kem] = {
          total: 0,
          completed: 0,
          services: {},
          days: {},
          hours: {},
          platforms: {},
        };
      }
      const mRaw = perMinistryRaw[kem];
      mRaw.total += 1;
      if (order.status === "ready") mRaw.completed += 1;

      // Menu Type
      const sType = order.menuType || "desain_publikasi";
      serviceCounts[sType] = (serviceCounts[sType] || 0) + 1;
      mRaw.services[sType] = (mRaw.services[sType] || 0) + 1;

      // Platform
      if (Array.isArray(order.platformPublikasi)) {
        for (const p of order.platformPublikasi) {
          if (typeof p === "string" && p !== "Feed") {
            platformCounts[p] = (platformCounts[p] || 0) + 1;
            mRaw.platforms[p] = (mRaw.platforms[p] || 0) + 1;
          }
        }
      }

      // Waktu Order (WIB = UTC+7)
      if (order.createdAt) {
        const d = new Date(order.createdAt);
        // Shift to WIB (+7)
        const utcHours = d.getUTCHours();
        const wibHours = (utcHours + 7) % 24;
        const wibDay = (d.getUTCDay() + (utcHours + 7 >= 24 ? 1 : 0)) % 7;

        dayCounts[wibDay] = (dayCounts[wibDay] || 0) + 1;
        hourCounts[wibHours] = (hourCounts[wibHours] || 0) + 1;
        mRaw.days[wibDay] = (mRaw.days[wibDay] || 0) + 1;
        mRaw.hours[wibHours] = (mRaw.hours[wibHours] || 0) + 1;

        // Fastest deadline check: khusus menuType === 'desain_publikasi' & bukan repost
        if (order.tanggalPublikasi) {
          const pub = new Date(order.tanggalPublikasi);
          const dateKey = pub.toISOString().slice(0, 10);
          pubDateCounts[dateKey] = (pubDateCounts[dateKey] || 0) + 1;
        }

        const isDesainPublikasi = (order.menuType || "desain_publikasi") === "desain_publikasi";
        const isRepost =
          (Array.isArray(order.platformPublikasi) &&
            order.platformPublikasi.some(
              (p) => typeof p === "string" && p.toLowerCase().includes("repost")
            )) ||
          (order.judulDesain && order.judulDesain.toLowerCase().includes("repost")) ||
          (order.judulDesain && order.judulDesain.toLowerCase().includes("live report"));

        if (isDesainPublikasi && !isRepost && order.tanggalPublikasi) {
          let pubHour = 12;
          let pubMinute = 0;
          if (order.waktuPublikasi) {
            const match = order.waktuPublikasi.match(/(\d{1,2})[.:](\d{2})/);
            if (match) {
              pubHour = parseInt(match[1], 10);
              pubMinute = parseInt(match[2], 10);
            }
          }
          const pub = new Date(order.tanggalPublikasi);
          // tanggalPublikasi disimpan sebagai UTC midnight tanggal tersebut (WIB = UTC+7)
          const targetPubMs = Date.UTC(
            pub.getUTCFullYear(),
            pub.getUTCMonth(),
            pub.getUTCDate(),
            pubHour - 7,
            pubMinute
          );
          const diffMs = targetPubMs - d.getTime();
          const diffHours = Math.round(diffMs / (1000 * 60 * 60));

          if (diffHours >= 1 && (fastest === null || diffHours < fastest.hoursDiff)) {
            fastest = {
              kementerian: kem,
              judul: order.judulDesain || "Desain Publikasi",
              hoursDiff: diffHours,
            };
          }
        }
      }
    }

    // Sort Kementerian
    const sortedMinistries = Object.entries(ministryCounts)
      .map(([nama, count]) => ({
        nama,
        count,
        logo: getMinistryLogo(nama),
      }))
      .sort((a, b) => b.count - a.count);

    const topMinistries = sortedMinistries.slice(0, 5);
    const leastMinistry =
      sortedMinistries.length > 5
        ? sortedMinistries[sortedMinistries.length - 1]
        : null;

    // Busiest Day
    let busiestDayIdx = 1;
    let maxDayCount = -1;
    for (const [dayStr, count] of Object.entries(dayCounts)) {
      if (count > maxDayCount) {
        maxDayCount = count;
        busiestDayIdx = Number(dayStr);
      }
    }

    // Busiest Hour
    let busiestHourNum = 14;
    let maxHourCount = -1;
    for (const [hourStr, count] of Object.entries(hourCounts)) {
      if (count > maxHourCount) {
        maxHourCount = count;
        busiestHourNum = Number(hourStr);
      }
    }

    // Top Service
    let topServiceKey = "desain_publikasi";
    let maxServiceCount = 0;
    for (const [sKey, count] of Object.entries(serviceCounts)) {
      if (count > maxServiceCount) {
        maxServiceCount = count;
        topServiceKey = sKey;
      }
    }

    // Build Per-Ministry Breakdown
    const ministryBreakdown: Record<string, MinistryWrappedDetail> = {};
    sortedMinistries.forEach((m, index) => {
      const raw = perMinistryRaw[m.nama];
      if (!raw) return;

      const topSKey =
        Object.entries(raw.services).sort((a, b) => b[1] - a[1])[0]?.[0] ||
        "desain_publikasi";
      const topDayEntry = Object.entries(raw.days).sort((a, b) => b[1] - a[1])[0];
      const topDayIdx = topDayEntry ? Number(topDayEntry[0]) : 1;
      const topHourEntry = Object.entries(raw.hours).sort((a, b) => b[1] - a[1])[0];
      const topHourNum = topHourEntry ? Number(topHourEntry[0]) : 14;
      const topPlat =
        Object.entries(raw.platforms).sort((a, b) => b[1] - a[1])[0]?.[0] || "-";

      const rank = index + 1;
      ministryBreakdown[m.nama] = {
        nama: m.nama,
        logo: m.logo,
        rank,
        totalOrders: raw.total,
        totalCompleted: raw.completed,
        topService: SERVICE_NAME_MAP[topSKey] || "Desain Grafis",
        busiestDay: DAY_NAMES[topDayIdx] || "Senin",
        favoriteHour: `${String(topHourNum).padStart(2, "0")}.00 - ${String(
          (topHourNum + 2) % 24
        ).padStart(2, "0")}.00 WIB`,
        topPlatform: topPlat,
        persona: getMinistryPersona(rank, raw.total, topHourNum),
      };
    });

    // Ecosystem stats (Shortlink & Twibbon)
    const ecosystem = {
      totalLinks: 0,
      totalClicks: 0,
      totalTwibbons: 0,
      totalTwibbonDownloads: 0,
    };

    try {
      interface CountRow extends RowDataPacket {
        total: number;
      }
      interface ClickRow extends RowDataPacket {
        totalClicks: number;
      }
      const [lCount] = await pool.query<CountRow[]>("SELECT COUNT(*) as total FROM links");
      const [lClicks] = await pool.query<ClickRow[]>("SELECT SUM(jumlah_klik) as totalClicks FROM links");
      ecosystem.totalLinks = Number(lCount[0]?.total || 0);
      ecosystem.totalClicks = Number(lClicks[0]?.totalClicks || 0);
    } catch {
      // Ignore if MySQL shortlink pool unreachable
    }

    try {
      interface CountRow extends RowDataPacket {
        total: number;
      }
      interface ClickRow extends RowDataPacket {
        totalClicks: number;
      }
      const [tCount] = await twibbonPool.query<CountRow[]>(
        "SELECT COUNT(*) as total FROM twibbon WHERE isActive = 1"
      );
      const [tDownloads] = await twibbonPool.query<ClickRow[]>(
        "SELECT SUM(downloadsCount) as totalClicks FROM twibbon"
      );
      ecosystem.totalTwibbons = Number(tCount[0]?.total || 0);
      ecosystem.totalTwibbonDownloads = Number(tDownloads[0]?.totalClicks || 0);
    } catch {
      // Ignore if MySQL twibbon pool unreachable
    }

    // Top Platform
    let topPlatformName = "Instagram Feed";
    let maxPlatformCount = 0;
    for (const [pName, count] of Object.entries(platformCounts)) {
      if (count > maxPlatformCount) {
        maxPlatformCount = count;
        topPlatformName = pName;
      }
    }

    // Busiest Upload Date
    let busiestUploadDate = { dateLabel: "-", count: 0 };
    const sortedPubDates = Object.entries(pubDateCounts).sort((a, b) => b[1] - a[1]);
    if (sortedPubDates.length > 0) {
      const [topDateStr, topCount] = sortedPubDates[0];
      const d = new Date(topDateStr);
      const months = [
        "Januari",
        "Februari",
        "Maret",
        "April",
        "Mei",
        "Juni",
        "Juli",
        "Agustus",
        "September",
        "Oktober",
        "November",
        "Desember",
      ];
      busiestUploadDate = {
        dateLabel: `${d.getUTCDate()} ${months[d.getUTCMonth()]} ${d.getUTCFullYear()}`,
        count: topCount,
      };
    }

    return {
      totalOrders,
      totalCompleted,
      topMinistries,
      leastMinistry,
      busiestDay: {
        dayName: DAY_NAMES[busiestDayIdx] || "Senin",
        count: maxDayCount > 0 ? maxDayCount : 0,
      },
      busiestHour: {
        hourLabel: `${String(busiestHourNum).padStart(2, "0")}.00 - ${String(
          (busiestHourNum + 2) % 24
        ).padStart(2, "0")}.00 WIB`,
        count: maxHourCount > 0 ? maxHourCount : 0,
      },
      topService: {
        name: SERVICE_NAME_MAP[topServiceKey] || "Desain Grafis",
        count: maxServiceCount,
        percent: totalOrders > 0 ? Math.round((maxServiceCount / totalOrders) * 100) : 0,
      },
      topPlatform: {
        name: topPlatformName,
        count: maxPlatformCount,
      },
      busiestUploadDate,
      fastestDeadline: fastest,
      ecosystem,
      ministryBreakdown,
    };
  } catch (error) {
    console.error("Gagal mengambil statistik wrapped:", error);
    return {
      totalOrders: 0,
      totalCompleted: 0,
      topMinistries: [],
      leastMinistry: null,
      busiestDay: { dayName: "Senin", count: 0 },
      busiestHour: { hourLabel: "13.00 - 15.00 WIB", count: 0 },
      topService: { name: "Desain Grafis & Publikasi", count: 0, percent: 0 },
      topPlatform: { name: "Instagram Feed", count: 0 },
      busiestUploadDate: { dateLabel: "-", count: 0 },
      fastestDeadline: null,
      ecosystem: {
        totalLinks: 0,
        totalClicks: 0,
        totalTwibbons: 0,
        totalTwibbonDownloads: 0,
      },
      ministryBreakdown: {},
    };
  }
}
