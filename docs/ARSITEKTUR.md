# Arsitektur Sistem

Dokumen ini menjelaskan struktur teknis, alur data, dan pembagian modul pada **Portal Digital & URL Shortener BEM Unsoed**.

---

## 1. Gambaran Umum & Tech Stack

- **Framework**: Next.js 16 (App Router) + React 19 + TypeScript
- **Styling & Animasi**: Tailwind CSS v4, Radix UI / shadcn, Motion (`motion/react`), Lucide Icons
- **Database**: MySQL dengan dua lapisan akses:
  - **Prisma ORM** (`src/lib/prisma.ts`, skema di `prisma/schema.prisma`) untuk modul **Rismed**.
  - **`mysql2/promise` Pool** (`src/lib/db.ts`) untuk modul **URL Shortener** (`pool`) dan **Twibbon** (`twibbonPool`).
- **Keamanan Request**: `src/proxy.ts` memfilter request mencurigakan (kata kunci spam/judi dan parameter exploit Next.js) dan langsung mengembalikan `403 Forbidden`.

---

## 2. Pembagian Modul & Routing

| Route | Fungsi | Sumber Data |
| :--- | :--- | :--- |
| `/` | Redirect ke website utama BEM Unsoed | Statis (`src/app/page.tsx`) |
| `/{slug}` | Redirect shortlink + increment `jumlah_klik` | MySQL (`links`) |
| `/app` | Dashboard utama (statistik shortlink, twibbon, navigasi) | MySQL (`links`, `twibbon`) |
| `/app/shortener` | Pembuatan & pengelolaan shortlink | MySQL (`links`) |
| `/app/qrgenerator` | Generator QR Code kustom (client-side) | Client-side |
| `/app/twibbons` | Manajemen kampanye twibbon | MySQL (`twibbon`) |
| `/app/database` | Pengelolaan tabel data shortlink | MySQL (`links`) |
| `/app/rismed` | Formulir pemesanan Rismed / Portal Tutup + Rismed Wrapped | MySQL via Prisma |
| `/app/rismed/monitoring` | Pemantauan progres seluruh pesanan | MySQL via Prisma |
| `/app/rismed/jadwal` | Kalender jadwal publikasi konten (`FullCalendar`) | MySQL via Prisma |
| `/app/rismed/pj` | Daftar kontak Penanggung Jawab (PJ) | MySQL via Prisma |
| `/app/rismed/statistik` | Statistik pesanan & grafik | MySQL via Prisma |
| `/app/rismed/admin` | Dashboard admin (kelola order, PJ, status buka/tutup form) | MySQL via Prisma |

---

## 3. Skema Database Prisma (`prisma/schema.prisma`)

1. **`Order` (`orders`)**
   - Menyimpan seluruh pesanan dari 4 menu (`desain_publikasi`, `website`, `bantuan_teknis`, `survey`).
   - Status pesanan: `new`, `in progress`, `under review`, `ready`, `pause`, `cancel`.
2. **`PJContact` (`pj_contacts`)**
   - Daftar kontak Penanggung Jawab (nama, nomor WhatsApp, role).
3. **`PJMapping` (`pj_mappings`)**
   - Memetakan kategori/kementerian/hari ke `PJContact`.
   - Juga menyimpan konfigurasi sistem (`category: "system_config"`, `lookupKey: "FORM_STATUS_OVERRIDE"`) untuk status buka/tutup formulir.

---

## 4. Alur Penutupan Form & Rismed Wrapped

1. **`getFormStatus()`** (`src/lib/rismed/actions/form-status.ts`):
   - Membaca `FORM_STATUS_OVERRIDE` (`"auto" | "open" | "closed"`) dari `pj_mappings`.
   - Pada mode `"auto"`, membandingkan waktu saat ini terhadap `DEFAULT_CLOSING_TIME_ISO`.
2. **Saat Form Ditutup (`!status.isOpen`)**:
   - `src/app/app/rismed/page.tsx` merender **`ClosedFormPortal`** (`src/components/rismed/form/ClosedFormPortal.tsx`) dengan 3 pilihan:
     - **Pesan Shorten Link**: membuka `OrderForm` dalam `restrictedMode="shortlink"` (langsung ke sub-tipe `shortlink`).
     - **Pesan Repost Konten**: membuka `OrderForm` dalam `restrictedMode="repost"` (skema `desain_publikasi` dengan checkbox platform hanya `Repost`).
     - **Rismed Wrapped**: menampilkan kilas balik interaktif 9 slide, rekap per kementerian, serta ekspor kartu PNG (`src/lib/rismed/wrapped-card.ts`).
3. **Validasi Server-Side (`createOrder`)**:
   - `src/lib/rismed/actions/orders.ts` memvalidasi ulang `getFormStatus()` di server. Jika form ditutup, hanya pesanan `shortlink` dan `desain_publikasi` dengan platform `["Repost"]` yang diterima.
