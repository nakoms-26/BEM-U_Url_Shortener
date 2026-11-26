# Portal Digital & URL Shortener — BEM Unsoed 🚀

![Next.js](https://img.shields.io/badge/Next.js_16-000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white)

Platform internal **BEM Universitas Jenderal Soedirman** yang mencakup **URL Shortener**, **QR Code Generator**, **Manajemen Twibbon**, serta **Sistem Pemesanan, Monitoring, & Rismed Wrapped**.

---

## ✨ Fitur Utama

- **🔗 URL Shortener (`/app/shortener` & `/{slug}`)**: Pemendek tautan kustom dengan pelacakan jumlah klik real-time dan filter anti-spam (`src/proxy.ts`).
- **📱 QR Code Generator (`/app/qrgenerator`)**: Pembuatan QR Code kustom langsung di browser.
- **🖼️ Manajemen Twibbon (`/app/twibbons`)**: Pengelolaan kampanye twibbon dan statistik unduhan.
- **📋 Sistem Pemesanan Rismed (`/app/rismed`)**: Formulir multi-langkah untuk *Desain & Publikasi*, *Website & Twibbon*, *Bantuan Teknis*, dan *Survey*, lengkap dengan halaman Monitoring, Jadwal, Daftar PJ, Statistik, dan Admin Dashboard.
- **🎉 Rismed Wrapped & Mode Terbatas**: Saat formulir reguler ditutup, pemesan tetap bisa mengajukan **Shorten Link** dan **Repost Konten**, atau membuka kilas balik interaktif **Rismed Wrapped** (lengkap dengan Wrapped per Kementerian dan unduh kartu PNG).
- **📁 Otomatisasi Google Drive (Opsional)**: Membuat folder materi secara otomatis via Google Apps Script (`google-apps-script/Code.gs`).

---

## 📚 Dokumentasi Lengkap

Dokumentasi rinci dipisah per topik di folder `docs/`:

- **[Arsitektur Sistem](docs/ARSITEKTUR.md)** — Struktur folder, routing, skema database MySQL + Prisma, dan alur kerja sistem.
- **[Panduan Admin & Periode Baru](docs/PANDUAN_ADMIN.md)** — Cara mengelola order, status buka/tutup form, dan checklist penyesuaian untuk kepengurusan periode berikutnya.
- **[Panduan Setup & Deploy Hostinger (hPanel)](docs/DEPLOY_HOSTINGER.md)** — Panduan lengkap dari nol (database, SSH, PM2, Node.js App, GitHub Actions, dan troubleshooting).
- **[Panduan Validasi Slug](docs/PANDUAN_VALIDASI_SLUG_UNSOED_LINK.md)** — Aturan validasi slug shortlink.

---

## 🚀 Quick Start (Local Development)

### 1. Prasyarat
- **Node.js 20+** ([nodejs.org](https://nodejs.org/))
- **Git** ([git-scm.com](https://git-scm.com/))
- **MySQL** (XAMPP / Laragon / MySQL lokal)

### 2. Instalasi
```bash
git clone <URL_REPOSITORY_ANDA>
cd BEM-U_Url_Shortener
npm install
```

### 3. Konfigurasi Environment Variables
Buat file `.env.local` di root proyek (jangan pernah commit file `.env*` ke Git). Isi dengan kredensial lokal Anda:

```env
# Database Prisma (Rismed)
DATABASE_URL="mysql://<USER>:<PASSWORD>@127.0.0.1:3306/<DB_RISMED>"

# Database MySQL Shortener (tabel: links)
MYSQL_HOST="127.0.0.1"
MYSQL_PORT="3306"
MYSQL_USER="<USER>"
MYSQL_PASSWORD="<PASSWORD>"
MYSQL_DATABASE="<DB_SHORTENER>"

# Database MySQL Twibbon (tabel: twibbon)
TWIBBON_MYSQL_HOST="127.0.0.1"
TWIBBON_MYSQL_PORT="3306"
TWIBBON_MYSQL_USER="<USER>"
TWIBBON_MYSQL_PASSWORD="<PASSWORD>"
TWIBBON_MYSQL_DATABASE="<DB_TWIBBON>"

# Password & Keamanan Admin (buat baru untuk setiap periode)
ADMIN_USERNAME="admin"
ADMIN_PASSWORD="<PASSWORD_ADMIN_RISMED>"
ADMIN_EDIT_PASSWORD="<PASSWORD_EDIT_PORTAL>"
SUPER_ADMIN_EDIT_PASSWORD="<PASSWORD_SUPER_ADMIN>"
ADMIN_SESSION_SECRET="<RANDOM_SECRET_MIN_32_KARAKTER>"
UPLOAD_SECRET="<SECRET_UPLOAD_TWIBBON>"

# URL Publik & Webhook (Opsional)
NEXT_PUBLIC_SHORT_LINK_BASE_URL="https://unsoed.link"
NEXT_PUBLIC_TWIBBON_BASE_URL="https://twibbon.bem-unsoed.com"
NEXT_PUBLIC_UPLOAD_API_URL="https://assets.unsoed.link/upload.php"
GAS_DRIVE_WEBHOOK_URL=""
```

### 4. Sinkronkan Database & Jalankan
```bash
npx prisma db push
npx prisma generate
npm run dev
```
Buka `http://localhost:3000/app` atau `http://localhost:3000/app/rismed`.

> **Catatan Akses dari HP:** `next.config.ts` sudah mendukung `allowedDevOrigins` untuk IP lokal. Pastikan PC dan HP berada di jaringan Wi-Fi yang sama, lalu akses `http://<IP-PC>:3000/app/rismed`.
