# Panduan Admin & Persiapan Periode Baru

Dokumen ini ditujukan untuk pengurus/admin yang mengelola operasional sistem atau melakukan penyesuaian saat pergantian periode kepengurusan.

---

## 1. Panel Admin yang Tersedia

- **Admin Rismed (`/app/rismed/admin`)**
  - Login menggunakan kredensial `ADMIN_USERNAME` dan `ADMIN_PASSWORD` yang diatur di file `.env` server.
  - Mengubah status pesanan (`new` → `in progress` → `under review` → `ready`, atau `pause` / `cancel`).
  - Mengatur status formulir (**Auto**, **Buka Paksa**, atau **Tutup Paksa**).
  - Mengelola daftar kontak PJ dan mapping PJ per kementerian/layanan.
- **Manajemen Shortlink & Twibbon (`/app/database` & `/app/twibbons`)**
  - Menggunakan verifikasi password dari variabel `ADMIN_EDIT_PASSWORD` dan `SUPER_ADMIN_EDIT_PASSWORD` di `.env`.

> **Penting:** Seluruh password dan kunci rahasia **hanya** disimpan di file `.env` server (atau GitHub Secrets), **jangan** pernah menuliskannya di kode atau dokumentasi repository.

---

## 2. Checklist Penyesuaian untuk Periode Baru

Saat pergantian kabinet/periode baru, periksa dan perbarui bagian berikut:

1. **Ganti Seluruh Password & Secret di `.env`**
   - Perbarui `ADMIN_PASSWORD`, `ADMIN_EDIT_PASSWORD`, `SUPER_ADMIN_EDIT_PASSWORD`, `ADMIN_SESSION_SECRET`, dan `UPLOAD_SECRET`.
2. **Perbarui Daftar Kementerian & Fallback PJ**
   - File: `src/lib/rismed/constants.ts`
   - Sesuaikan `KEMENTERIAN_OPTIONS`, `KEMENKO_GROUPS`, `KEMENTERIAN_TO_KEMENKO`, serta data fallback PJ jika ada perubahan struktur kabinet.
3. **Perbarui Logo Kementerian**
   - Simpan file logo baru di `public/kementerian/` dan sesuaikan pemetaannya di `LOGO_MAP` pada `src/lib/rismed/actions/wrapped-stats.ts`.
4. **Perbarui Jadwal Penutupan Otomatis & Teks Tahun**
   - File: `src/lib/rismed/actions/form-status.ts` → ubah `DEFAULT_CLOSING_TIME_ISO` sesuai tanggal penutupan periode baru.
   - File: `src/components/rismed/form/RismedWrapped.tsx` & `src/lib/rismed/wrapped-card.ts` → sesuaikan label tahun/nama kabinet dan informasi batas tayang publikasi.
5. **Setup Ulang Google Apps Script (Jika Pakai Akun Drive Baru)**
   - Deploy `google-apps-script/Code.gs` di akun Google Drive periode baru dan perbarui `GAS_DRIVE_WEBHOOK_URL` di `.env`.

---

## 3. Cara Menguji Mode Form Ditutup & Rismed Wrapped

1. Login ke `/app/rismed/admin`.
2. Pada panel **Status Formulir**, ubah mode menjadi **Tutup (Closed)**.
3. Buka `/app/rismed`: halaman akan otomatis menampilkan portal **Layanan Terbatas (Shorten Link & Repost)** serta tombol **Rismed Wrapped**.
4. Setelah selesai menguji, kembalikan status formulir ke **Auto** atau **Buka (Open)** melalui halaman admin yang sama.
