# Panduan Setup & Deploy di Hostinger (hPanel)

Panduan langkah demi langkah untuk men-setup database, server Node.js, dan auto-deploy di **Hostinger hPanel** (disusun untuk pemula).

---

## 1. Membuat Database MySQL di hPanel

1. Login ke **hPanel Hostinger**.
2. Buka **Databases** → **Management**.
3. Buat database dan user sesuai kebutuhan (Rismed, Shortener, Twibbon):
   - Isi **Database Name**, **Username**, dan **Password** yang kuat.
   - Klik **Create**.
4. Catat nama database, username, dan password tersebut untuk dimasukkan ke file `.env` di server.
   - Di dalam server Hostinger (lewat SSH), host MySQL biasanya adalah `127.0.0.1` (port `3306`).
5. Jika bermigrasi dari database lama, buka **phpMyAdmin** di hPanel dan **Import** file `.sql` untuk tabel `links` dan `twibbon`. Untuk tabel Rismed, cukup gunakan `npx prisma db push`.

---

## 2. Setup Server via SSH & PM2

1. Di hPanel, buka **Advanced** → **SSH Access** lalu aktifkan (**Enable**).
2. Catat **SSH IP/Host**, **Port** (umumnya `65002` di shared/cloud hosting, atau `22` di VPS), dan **Username**.
3. Login ke server dari terminal/PowerShell komputer Anda:
   ```bash
   ssh -p <PORT_SSH> <USER_SSH>@<HOST_SSH>
   ```
4. Masuk ke direktori Node.js domain Anda (atau buat jika belum ada), lalu clone repository:
   ```bash
   mkdir -p ~/domains/<DOMAIN_ANDA>/public_nodejs
   cd ~/domains/<DOMAIN_ANDA>/public_nodejs
   git clone <URL_REPOSITORY_GITHUB> .
   ```
5. Buat file `.env` di server:
   ```bash
   nano .env
   ```
   Isi dengan konfigurasi environment variables (lihat template di `README.md`), gunakan kredensial database Hostinger Anda. Simpan dengan `Ctrl + O` → `Enter` → `Ctrl + X`.

6. Install dependencies, siapkan database Prisma, build aplikasi, dan jalankan dengan **PM2**:
   ```bash
   npm ci
   npx prisma generate
   npx prisma db push
   npm run build
   pm2 start npm --name "<NAMA_APP_PM2>" -- start
   pm2 save
   ```
   > Perintah berguna PM2:
   > - `pm2 status` — melihat apakah aplikasi berjalan (`online`).
   > - `pm2 logs <NAMA_APP_PM2>` — melihat log error/server secara live.
   > - `pm2 restart <NAMA_APP_PM2>` — me-restart aplikasi setelah mengubah `.env` atau update kode.

---

## 3. Menghubungkan Domain ke Aplikasi Next.js

1. Di hPanel, buka **Websites** → pilih domain Anda → **Advanced** → **Node.js** (atau Web App Manager).
2. Pastikan:
   - **Node.js version**: `20.x`
   - **Application Root**: `domains/<DOMAIN_ANDA>/public_nodejs`
   - **Start Command**: `npm start`
3. Jika domain menggunakan reverse proxy / `.htaccess` ke port lokal Node.js (default `3000`), pastikan port tersebut sesuai dengan proses PM2 yang berjalan.

---

## 4. Setup Auto-Deploy via GitHub Actions

Repository ini memiliki workflow `.github/workflows/deploy.yml` untuk deploy otomatis setiap kali Anda melakukan `git push` ke branch `main` atau `master`.

1. Buka repository di GitHub → **Settings** → **Secrets and variables** → **Actions**.
2. Tambahkan **Repository Secrets** berikut:
   - `SSH_HOST`, `SSH_USER`, `SSH_PASSWORD`
   - `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`
   - `ADMIN_PASSWORD`
3. Pastikan path folder (`cd ~/domains/...`) dan nama proses PM2 di `.github/workflows/deploy.yml` cocok dengan setup di server Anda.

---

## 5. Troubleshooting Umum

| Masalah | Penyebab | Solusi |
| :--- | :--- | :--- |
| **`Can't reach database server`** | Host/port/password di `.env` salah | Gunakan `127.0.0.1` untuk host MySQL di dalam server Hostinger, dan pastikan karakter spesial pada password di `DATABASE_URL` sudah di-encode (`@` → `%40`). |
| **CSS/tampilan rusak setelah deploy** | Cache `.next` lama masih terbaca | Jalankan `rm -rf .next && npm run build && pm2 restart <NAMA_APP_PM2>`. |
| **Error Prisma saat build** | Client belum di-generate | Jalankan `npx prisma generate` sebelum `npm run build`. |
| **Perubahan `.env` tidak berlaku** | Proses Node.js belum di-restart | Jalankan `pm2 restart <NAMA_APP_PM2>`. |
