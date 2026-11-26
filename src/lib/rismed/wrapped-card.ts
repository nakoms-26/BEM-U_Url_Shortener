import type {
  MinistryWrappedDetail,
  WrappedStatsData,
} from "./actions/wrapped-stats";

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  fill: string,
  stroke = "#000000",
  lineWidth = 6,
  shadowOffset = 10
) {
  if (shadowOffset > 0) {
    ctx.fillStyle = "#000000";
    ctx.fillRect(x + shadowOffset, y + shadowOffset, w, h);
  }
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
  ctx.lineWidth = lineWidth;
  ctx.strokeStyle = stroke;
  ctx.strokeRect(x, y, w, h);
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
): number {
  const words = text.split(" ");
  let line = "";
  let currentY = y;

  for (let i = 0; i < words.length; i++) {
    const testLine = line + words[i] + " ";
    if (ctx.measureText(testLine).width > maxWidth && i > 0) {
      ctx.fillText(line.trim(), x, currentY);
      line = words[i] + " ";
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line.trim(), x, currentY);
  return currentY;
}

function triggerDownload(canvas: HTMLCanvasElement, filename: string) {
  const url = canvas.toDataURL("image/png");
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

export function downloadWrappedCard(
  stats: WrappedStatsData,
  ministry?: MinistryWrappedDetail | null
) {
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // Background
  ctx.fillStyle = ministry ? "#FF5C9D" : "#5000F0";
  ctx.fillRect(0, 0, 1080, 1350);

  // Decorative accent blobs
  ctx.fillStyle = ministry ? "#5000F0" : "#FF5C9D";
  ctx.beginPath();
  ctx.arc(960, 160, 220, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#FFE838";
  ctx.beginPath();
  ctx.arc(110, 1210, 190, 0, Math.PI * 2);
  ctx.fill();

  // Header badge
  drawRoundedRect(ctx, 72, 72, 420, 60, "#FFE838", "#000000", 5, 6);
  ctx.fillStyle = "#000000";
  ctx.font = "900 26px sans-serif";
  ctx.fillText("RISMED WRAPPED '26", 98, 111);

  if (ministry) {
    // Ministry Wrapped Card
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "900 58px sans-serif";
    const endY = wrapText(ctx, ministry.nama.toUpperCase(), 72, 220, 936, 68);

    // Persona Badge
    drawRoundedRect(ctx, 72, endY + 34, 936, 130, "#00E575", "#000000", 6, 10);
    ctx.fillStyle = "#000000";
    ctx.font = "900 22px sans-serif";
    ctx.fillText(`PERINGKAT #${ministry.rank} • PERSONA ORDER`, 104, endY + 78);
    ctx.font = "900 42px sans-serif";
    ctx.fillText(ministry.persona.title.toUpperCase(), 104, endY + 132);

    // Main Stats Card
    const cardTop = endY + 200;
    drawRoundedRect(ctx, 72, cardTop, 936, 560, "#FFFFFF", "#000000", 6, 12);

    const rows = [
      { label: "TOTAL PESANAN", value: `${ministry.totalOrders} Order`, color: "#5000F0" },
      { label: "ORDER SELESAI", value: `${ministry.totalCompleted} Order`, color: "#00994D" },
      { label: "LAYANAN FAVORIT", value: ministry.topService, color: "#000000" },
      { label: "HARI & JAM ANDALAN", value: `${ministry.busiestDay} • ${ministry.favoriteHour}`, color: "#000000" },
      { label: "KANAL TERAKTIF", value: ministry.topPlatform, color: "#000000" },
    ];

    rows.forEach((row, idx) => {
      const ry = cardTop + 72 + idx * 102;
      ctx.fillStyle = "#64748B";
      ctx.font = "900 22px sans-serif";
      ctx.fillText(row.label, 110, ry);
      ctx.fillStyle = row.color;
      ctx.font = "900 32px sans-serif";
      ctx.fillText(row.value, 110, ry + 38);

      if (idx < rows.length - 1) {
        ctx.strokeStyle = "#E2E8F0";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(110, ry + 58);
        ctx.lineTo(970, ry + 58);
        ctx.stroke();
      }
    });

    // Footer
    drawRoundedRect(ctx, 72, 1190, 936, 90, "#000000", "#000000", 4, 0);
    ctx.fillStyle = "#FFE838";
    ctx.font = "900 28px sans-serif";
    ctx.fillText("KABINET KAUSA CIPTA 2026 • BEM UNSOED", 110, 1245);

    const slug = ministry.nama.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    triggerDownload(canvas, `rismed-wrapped-2026-${slug}.png`);
    return;
  }

  // Global Wrapped Card
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "900 72px sans-serif";
  ctx.fillText("SATU TAHUN", 72, 235);
  ctx.fillStyle = "#FFE838";
  ctx.fillText("PENUH KARYA.", 72, 315);

  // Big Summary Card
  drawRoundedRect(ctx, 72, 370, 936, 740, "#FFFFFF", "#000000", 6, 12);

  const top1Name = stats.topMinistries[0]?.nama || "-";
  const globalRows = [
    { label: "TOTAL PESANAN MASUK", value: `${stats.totalOrders} Order (${stats.totalCompleted} Selesai)`, color: "#5000F0" },
    { label: "KEMENTERIAN TERAKTIF #1", value: top1Name, color: "#000000" },
    { label: "HARI & JAM TERSIBUK", value: `${stats.busiestDay.dayName} • ${stats.busiestHour.hourLabel}`, color: "#000000" },
    { label: "LAYANAN PALING LARIS", value: `${stats.topService.name} (${stats.topService.percent}%)`, color: "#00994D" },
    { label: "KANAL PALING EKSIS", value: `${stats.topPlatform.name} (${stats.topPlatform.count}x)`, color: "#000000" },
  ];

  globalRows.forEach((row, idx) => {
    const ry = 448 + idx * 132;
    ctx.fillStyle = "#64748B";
    ctx.font = "900 22px sans-serif";
    ctx.fillText(row.label, 110, ry);
    ctx.fillStyle = row.color;
    ctx.font = "900 32px sans-serif";
    wrapText(ctx, row.value, 110, ry + 42, 850, 38);

    if (idx < globalRows.length - 1) {
      ctx.strokeStyle = "#E2E8F0";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(110, ry + 82);
      ctx.lineTo(970, ry + 82);
      ctx.stroke();
    }
  });

  // Footer
  drawRoundedRect(ctx, 72, 1170, 936, 100, "#FFE838", "#000000", 6, 8);
  ctx.fillStyle = "#000000";
  ctx.font = "900 28px sans-serif";
  ctx.fillText("KABINET KAUSA CIPTA 2026 • unsoed.link/app/rismed", 104, 1230);

  triggerDownload(canvas, "rismed-wrapped-2026.png");
}
