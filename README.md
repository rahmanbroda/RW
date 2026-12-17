# SIWARGA — Prototype Landing Page RW

Prototipe landing page publik untuk aplikasi manajemen terpadu RW & RT sesuai `../prd.md` (Modul 1), dibangun dengan **Laravel 11 + Inertia.js + React + shadcn-style UI + Tailwind CSS v4 + vite-plugin-pwa**.

## Menjalankan

```bash
composer install
npm install
cp .env.example .env   # lalu isi APP_KEY
php artisan key:generate
php artisan migrate
npm run build          # atau `npm run dev` saat pengembangan
php artisan serve
```

Buka `http://127.0.0.1:8000`.

## Struktur

- `routes/web.php` → `LandingPageController` (route `/`, fallback redirect ke landing).
- `resources/js/Pages/Landing.jsx` → halaman utama (komponen Inertia).
- `resources/js/components/landing/*` → navbar, hero, profil & peta wilayah, daftar RT, transparansi kas, berita, pengumuman, kegiatan/RSVP, kontak darurat, gerbang login, footer.
- `resources/js/components/ui/*` → primitif UI bergaya shadcn (button, badge, card, tabs, accordion, input, avatar, separator).
- `resources/js/data/landing.js` → data contoh (profil RW, 8 RT, kas, berita, agenda, kontak darurat).
- `resources/js/app.jsx` → bootstrap Inertia React.
- `vite.config.js` → plugin PWA: manifest `SIWARGA`, service worker Workbox, ikon di `public/icons/`.

## Cakupan Modul 1 (PRD)

- Profil & diagram susunan pengurus berjenjang (RW, RT, seksi-seksi), direktori ketua RT + kontak cepat.
- Portal berita dengan filter kategori.
- Ringkasan transparansi publik (saldo kas, tren 6 bulan, saldo per RT, demografi per RT — data agregat).
- Direktori nomor darurat dengan tombol click-to-call & WhatsApp.
- Gerbang masuk (NIK/Email + kata sandi) — UI prototipe, belum terhubung backend auth.
- Pengumuman terarah bertingkat urgensi (Info Umum / Penting / Darurat).
- Kalender kegiatan & RSVP, dukungan PWA (manifest, ikon, service worker).

Datanya masih ilustratif; autentikasi, pembayaran, dan modul RT/RW lainnya belum diimplementasi.
