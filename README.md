# Portal Digital & URL Shortener — BEM Unsoed 🚀

![Next.js](https://img.shields.io/badge/Next.js_16-000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white)

Platform internal **BEM Universitas Jenderal Soedirman (Kabinet Kausa Cipta 2026)** yang menggabungkan **URL Shortener (`unsoed.link`)**, **QR Code Generator**, **Manajemen Twibbon**, dan **Sistem Pemesanan & Monitoring Rismed** (termasuk fitur **Rismed Wrapped** saat formulir ditutup).

---

## ✨ Fitur Utama

- **🔗 URL Shortener (`/app/shortener` & `/{slug}`)**: Pemendek tautan kustom dengan pelacakan jumlah klik real-time dan proteksi anti-spam di `src/proxy.ts`.
- **📱 QR Code Generator (`/app/qrgenerator`)**: Pembuatan QR Code kustom (warna, logo, gaya) langsung dari browser.
- **🖼️ Manajemen Twibbon (`/app/twibbons`)**: Pengelolaan kampanye twibbon aktif dan statistik unduhan.
- **📋 Sistem Pemesanan Rismed (`/app/rismed`)**:
  - Formulir multi-langkah untuk **Desain & Publikasi**, **Website & Twibbon**, **Bantuan Teknis**, dan **Survey**.
  - **Monitoring (`/app/rismed/monitoring`)**, **Jadwal Publikasi (`/app/rismed/jadwal`)**, **Daftar PJ (`/app/rismed/pj`)**, dan **Statistik (`/app/rismed/statistik`)**.
  - **Admin Dashboard (`/app/rismed/admin`)**: Kelola status pesanan, mapping Penanggung Jawab (PJ), serta kontrol buka/tutup formulir.
- **🎉 Rismed Wrapped & Layanan Terbatas Saat Form Ditutup**:
  - Ketika formulir reguler ditutup (otomatis pada `28 November 2026 00.00 WIB` atau manual dari Admin Dashboard), halaman `/app/rismed` menampilkan portal pilihan: **Pesan Shorten Link**, **Pesan Repost Konten**, dan **Rismed Wrapped '26** (story interaktif bergaya Spotify Wrapped lengkap dengan **Wrapped per Kementerian** dan **Download Kartu PNG**).
- **📁 Otomatisasi Folder Google Drive**: Integrasi opsional ke Google Apps Script (`google-apps-script/Code.gs`) untuk membuat folder materi desain secara otomatis saat pesanan masuk.

---

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router) + React 19 + TypeScript
- **Styling & Animasi**: Tailwind CSS v4, Radix UI / shadcn, Motion (`motion/react`), Lucide Icons
- **Database**: MySQL (menggunakan **Prisma ORM** untuk tabel Rismed dan **`mysql2`** pool untuk tabel `links` & `twibbon`)
- **Validasi Form**: React Hook Form + Zod
- **Hosting Target**: Hostinger (hPanel + Node.js / SSH + PM2)

---

## 📁 Struktur Direktori Penting

```text
├── prisma/schema.prisma          # Skema database Rismed (orders, pj_contacts, pj_mappings)
├── google-apps-script/Code.gs    # Script Google Drive automation (opsional)
├── public/                       # Aset statis & logo kementerian (public/kementerian/)
├── src/
│   ├── app/
│   │   ├── [slug]/page.tsx       # Handler redirect shortlink
│   │   ├── api/                  # API routes (auth, links, twibbons)
│   │   └── app/                  # Halaman aplikasi (/app, /app/rismed, /app/shortener, dll.)
│   ├── components/               # Komponen UI & form
│   ├── lib/
│   │   ├── db.ts                 # Pool MySQL untuk Shortener & Twibbon
│   │   ├── prisma.ts             # Client Prisma untuk Rismed
│   │   └── rismed/               # Actions, skema, konstanta, & generator kartu PNG
│   └── proxy.ts                  # Middleware filter request spam/exploit
├── next.config.ts                # Konfigurasi Next.js (headers & allowedDevOrigins)
└── .github/workflows/deploy.yml  # Script auto-deploy ke Hostinger via SSH
```

---

## 🧰 Langkah 1: Persiapan Alat (Untuk Pemula)

Sebelum menjalankan proyek di komputer pribadi (laptop/PC), pastikan sudah menginstal:

1. **Node.js versi 20 atau lebih baru**
   - Unduh dari [nodejs.org](https://nodejs.org/) (pilih versi **LTS**).
   - Cek di terminal/PowerShell apakah sudah terpasang:
     ```bash
     node -v
     npm -v
     ```
2. **Git**
   - Unduh dari [git-scm.com](https://git-scm.com/).
3. **Database MySQL**
   - Untuk lokal: bisa memakai **XAMPP / Laragon** atau langsung menghubungkan ke database MySQL di Hostinger (jika remote MySQL diaktifkan).

---

## 💻 Langkah 2: Setup & Jalankan di Komputer Lokal

### 1. Clone Repository & Install Package

Buka terminal / PowerShell, lalu jalankan:

```bash
git clone <URL_REPOSITORY_ANDA>
cd BEM-U_Url_Shortener
npm install
```

> Catatan: Perintah `npm install` otomatis menjalankan `postinstall` (`prisma generate`).

### 2. Buat File `.env.local`

Di folder utama proyek (sejajar dengan `package.json`), buat file baru bernama `.env.local` (file ini tidak akan ikut ter-upload ke GitHub karena sudah masuk `.gitignore`).

Salin template di bawah ini dan isi sesuai data Anda:

```env
# ==========================================
# 1. DATABASE PRISMA (Sistem Order Rismed)
# ==========================================
# Format: mysql://USER:PASSWORD@HOST:3306/NAMA_DATABASE
DATABASE_URL="mysql://root:@localhost:3306/bem_rismed"

# ==========================================
# 2. DATABASE MYSQL SHORTENER (Tabel: links)
# ==========================================
MYSQL_HOST="127.0.0.1"
MYSQL_PORT="3306"
MYSQL_USER="root"
MYSQL_PASSWORD=""
MYSQL_DATABASE="bem_shortener"

# ==========================================
# 3. DATABASE MYSQL TWIBBON (Tabel: twibbon)
# ==========================================
# Jika database twibbon terpisah, isi sesuai kredensialnya.
# Jika sama dengan shortener, samakan saja nilainya.
TWIBBON_MYSQL_HOST="127.0.0.1"
TWIBBON_MYSQL_PORT="3306"
TWIBBON_MYSQL_USER="root"
TWIBBON_MYSQL_PASSWORD=""
TWIBBON_MYSQL_DATABASE="bem_twibbon"

# ==========================================
# 4. PASSWORD & KEAMANAN ADMIN
# ==========================================
# Login halaman /app/rismed/admin
ADMIN_USERNAME="admin"
ADMIN_PASSWORD="ganti_password_rismed_anda"

# Password akses halaman Database/Shortener/Twibbon
ADMIN_EDIT_PASSWORD="ganti_password_admin_anda"
SUPER_ADMIN_EDIT_PASSWORD="ganti_password_super_admin_anda"

# Kunci acak untuk enkripsi cookie sesi admin (isi teks acak panjang)
ADMIN_SESSION_SECRET="kunci-rahasia-panjang-acak-minimal-32-karakter"

# Secret upload aset twibbon (samakan dengan script upload server Anda)
UPLOAD_SECRET="ganti_upload_secret_anda"

# ==========================================
# 5. URL PUBLIK & INTEGRASI OPSIONAL
# ==========================================
NEXT_PUBLIC_SHORT_LINK_BASE_URL="https://unsoed.link"
NEXT_PUBLIC_TWIBBON_BASE_URL="https://twibbon.bem-unsoed.com"
NEXT_PUBLIC_UPLOAD_API_URL="https://assets.unsoed.link/upload.php"

# Webhook Google Apps Script untuk buat folder GDrive otomatis (opsional)
GAS_DRIVE_WEBHOOK_URL=""
```

> **Tips untuk Pemula:** Jika password database mengandung karakter khusus seperti `@`, `#`, atau `/`, ubah karakter tersebut menjadi URL-encoded pada `DATABASE_URL` (misalnya `@` menjadi `%40`, `#` menjadi `%23`).

### 3. Sinkronkan Tabel Database (Prisma)

Jalankan perintah berikut agar tabel `orders`, `pj_contacts`, dan `pj_mappings` otomatis dibuat di MySQL:

```bash
npx prisma db push
npx prisma generate
```

### 4. Jalankan Aplikasi Lokal

```bash
npm run dev
```

Buka browser dan kunjungi `http://localhost:3000/app` atau `http://localhost:3000/app/rismed`.

> **Membuka lewat HP di Wi-Fi yang sama:**
> `next.config.ts` sudah dikonfigurasi dengan `allowedDevOrigins` yang otomatis mendeteksi IP lokal PC Anda. Cukup jalankan `npm run dev`, cek IP PC (`ipconfig` di Windows), lalu buka `http://<IP-PC>:3000/app/rismed` dari browser HP. Pastikan Windows Firewall mengizinkan akses pada port `3000`.

---

## 🌐 Langkah 3: Setup & Hosting di hPanel Hostinger

Berikut panduan langkah demi langkah untuk men-deploy sistem ini ke **Hostinger (hPanel)**, mulai dari pembuatan database hingga aplikasi berjalan online.

### A. Membuat Database MySQL di hPanel Hostinger

1. Login ke **hPanel Hostinger**.
2. Buka menu **Databases** → **Management**.
3. Buat database baru (misalnya untuk Rismed, Shortener, dan Twibbon):
   - Masukkan **Database Name**, **Database Username**, dan **Password** yang kuat.
   - Klik **Create**.
4. Catat detail koneksi berikut (biasanya host di dalam server Hostinger adalah `127.0.0.1` atau `localhost`, port `3306`):
   - `Database Name` (contoh: `u123456789_rismed`)
   - `Username` (contoh: `u123456789_admin`)
   - `Password`
5. Jika Anda sudah punya data lama dari localhost, buka **phpMyAdmin** di hPanel untuk masing-masing database lalu **Import** file `.sql` Anda. Untuk tabel Rismed, Anda juga bisa membuatnya otomatis lewat perintah `npx prisma db push` di terminal SSH.

---

### B. Mengaktifkan SSH & Menyiapkan Server (Cara Paling Stabil)

Aplikasi Next.js dengan Server Actions & Prisma paling stabil dijalankan di paket Hostinger yang mendukung **Node.js / SSH + PM2** (Business Web Hosting, Cloud Hosting, atau VPS).

1. Di hPanel, buka menu **Advanced** → **SSH Access**.
2. Aktifkan (**Enable**) SSH Access, lalu catat:
   - **SSH IP / Host**
   - **SSH Port** (biasanya `65002` di shared/cloud hosting Hostinger, atau `22` di VPS)
   - **SSH Username** & **Password**
3. Buka terminal di PC Anda, lalu masuk ke server lewat SSH:
   ```bash
   ssh -p 65002 USERNAME@IP_HOSTINGER
   ```
4. Masuk ke direktori proyek Anda di Hostinger (sesuaikan dengan nama domain Anda):
   ```bash
   cd ~/domains/unsoed.link/public_nodejs
   ```
   *(Jika folder belum ada atau masih kosong, buat foldernya lalu clone repository Anda:)*
   ```bash
   mkdir -p ~/domains/unsoed.link/public_nodejs
   cd ~/domains/unsoed.link/public_nodejs
   git clone <URL_REPOSITORY_ANDA> .
   ```
5. Buat file `.env` di dalam folder tersebut:
   ```bash
   nano .env
   ```
   Paste isi `.env` (sama seperti format `.env.local` di atas, namun gunakan kredensial database Hostinger dengan host `127.0.0.1`).
   Simpan dengan menekan `Ctrl + O` → `Enter` → keluar dengan `Ctrl + X`.

6. Install dependency, generate Prisma, build aplikasi, dan jalankan dengan **PM2**:
   ```bash
   npm ci
   npx prisma generate
   npx prisma db push
   npm run build
   ```
   Jalankan aplikasi agar tetap hidup di background menggunakan PM2:
   ```bash
   pm2 start npm --name "unsoed-link" -- start
   pm2 save
   ```
   > Cek status aplikasi kapan saja dengan `pm2 status` atau lihat log error dengan `pm2 logs unsoed-link`.

---

### C. Menghubungkan Domain ke Aplikasi Next.js di hPanel

Agar domain (`https://unsoed.link`) menampilkan aplikasi Next.js yang berjalan:

1. Di hPanel, buka menu **Websites** → pilih domain Anda → **Advanced** → **Node.js** (jika menggunakan Web App Manager Hostinger), **atau** pastikan reverse proxy / `.htaccess` mengarah ke port aplikasi Next.js (default port `3000`).
2. Jika menggunakan menu **Node.js Web App** di hPanel:
   - Set **Node.js version** ke **20.x**.
   - Set **Application Root** ke folder proyek (misal `domains/unsoed.link/public_nodejs`).
   - Set **Start Command** ke `npm start` (atau biarkan PM2 yang mengelola jika menggunakan custom port/proxy).
   - Pastikan seluruh **Environment Variables** juga sudah terisi di file `.env` atau di panel Environment Variables hPanel.

---

### D. Auto-Deploy Setiap `git push` (GitHub Actions)

Repository ini sudah dilengkapi file [deploy.yml](file:///d:/Projects/BEM-U_Url_Shortener/.github/workflows/deploy.yml) sehingga setiap kali Anda melakukan `git push` ke branch `main` atau `master`, GitHub akan otomatis men-deploy ke Hostinger.

Untuk mengaktifkannya:
1. Buka repository GitHub Anda → **Settings** → **Secrets and variables** → **Actions**.
2. Klik **New repository secret** dan tambahkan secret berikut:
   - `SSH_HOST`: IP atau hostname SSH Hostinger
   - `SSH_USER`: Username SSH Hostinger
   - `SSH_PASSWORD`: Password SSH Hostinger
   - `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`: Kredensial MySQL
   - `ADMIN_PASSWORD`: Password admin
3. Pastikan folder tujuan di baris 42 file `deploy.yml` (`cd ~/domains/unsoed.link/public_nodejs`) dan nama PM2 di baris 51 (`unsoed-link`) sudah sesuai dengan setup di server Hostinger Anda.

---

## ☁️ Langkah 4: Setup Otomatisasi Google Drive (Opsional)

Jika ingin folder Google Drive otomatis dibuat setiap ada pesanan **Desain & Publikasi**:

1. Buka [script.google.com](https://script.google.com/) dan buat **New Project**.
2. Salin seluruh kode dari [google-apps-script/Code.gs](file:///d:/Projects/BEM-U_Url_Shortener/google-apps-script/Code.gs) ke editor Apps Script.
3. Ganti `ROOT_FOLDER_ID` dengan ID folder induk Google Drive Anda.
4. Klik **Deploy** → **New deployment** → pilih tipe **Web app**:
   - **Execute as**: `Me`
   - **Who has access**: `Anyone`
5. Salin **Web App URL** yang muncul dan masukkan ke variabel `GAS_DRIVE_WEBHOOK_URL` di `.env` / `.env.local`.

---

## ⚙️ Pengelolaan Penutupan Form & Rismed Wrapped

- **Jadwal Penutupan Otomatis**: Secara default, formulir reguler akan otomatis tertutup pada **28 November 2026 pukul 00.00 WIB** (diatur di `src/lib/rismed/actions/form-status.ts`).
- **Kontrol Manual Admin**: Admin bisa membuka, menutup, atau mengembalikan ke mode otomatis kapan saja melalui `/app/rismed/admin` pada panel kontrol status form.
- **Layanan Saat Form Ditutup**: Saat formulir reguler ditutup, pemesan masih dapat memilih:
  1. **Pesan Shorten Link** (menggunakan form standar khusus sub-tipe `shortlink`).
  2. **Pesan Repost Konten** (menggunakan form `desain_publikasi` dengan pilihan platform hanya `Repost`).
  3. **Rismed Wrapped '26** (kilas balik interaktif + rekap per kementerian + unduh kartu PNG).

---

## ❓ Troubleshooting (Masalah yang Sering Terjadi)

| Masalah | Penyebab Umum | Solusi |
| :--- | :--- | :--- |
| **`Can't reach database server`** | Host/port/password di `.env` salah atau MySQL belum nyala | Pastikan MySQL aktif. Di Hostinger gunakan `127.0.0.1` (bukan IP publik) jika dijalankan lewat SSH di server yang sama. |
| **Tampilan CSS berantakan setelah update** | Cache `.next` lama bentrok dengan build baru | Hapus folder `.next` (`rm -rf .next`), lalu jalankan `npm run build` dan `pm2 restart unsoed-link`. |
| **Error Prisma saat build / runtime** | Client Prisma belum di-generate | Jalankan `npx prisma generate` lalu `npm run build`. |
| **Tombol tidak bisa diklik saat dibuka dari HP (mode lokal)** | `next dev` memblokir origin IP lokal | Pastikan sudah menjalankan ulang `npm run dev` setelah update `next.config.ts`, dan HP berada di jaringan Wi-Fi yang sama dengan PC. |
| **Perubahan di `.env` tidak berefek** | Server belum di-restart | Jalankan `pm2 restart unsoed-link` (di server) atau restart `npm run dev` (di lokal). |
