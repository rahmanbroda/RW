# SIWARGA — Prototype Portal RW (Publik + Warga + Pengurus RT + Pengurus RW)

Prototipe aplikasi manajemen terpadu RW & RT sesuai `prd.md`:

- **Landing page publik** (Modul 1) — sudah ada sejak awal.
- **Portal Warga** — prototipe dasbor dan 9 halaman layanan warga (Modul 2–6).
- **Portal Pengurus RT** — dasbor dan 9 halaman kerja admin RT (Modul 2–6, sisi verifikasi & pengelolaan).
- **Portal Pengurus RW** — dasbor dan 10 halaman konsolidasi lintas RT (master RT, demografi multi-RT, pengesahan surat, iuran kolektif, kas RW, bansos, kegiatan, pengumuman, aduan, pengaturan) — total 11 rute.

Dibangun dengan **Laravel 11 + Inertia.js + React 19 + shadcn-style UI + Tailwind CSS v4 + vite-plugin-pwa**.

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

- `routes/web.php` → `LandingPageController` (route `/`), grup `warga.*` untuk portal warga, grup `admin.*` untuk portal pengurus RT, dan grup `admin-rw.*` untuk portal pengurus RW; fallback redirect ke landing.
- `app/Http/Controllers/WargaPageController.php` → 10 aksi Inertia untuk halaman warga (`BaseWargaController` menyediakan meta).
- `app/Http/Controllers/AdminPageController.php` → 10 aksi Inertia untuk portal pengurus RT (`BaseAdminController` menyediakan meta).
- `app/Http/Controllers/AdminRwPageController.php` → 10 aksi Inertia untuk portal pengurus RW (`BaseAdminRwController` menyediakan meta).
- `resources/js/Pages/Landing.jsx` → halaman utama (komponen Inertia).
- `resources/js/Pages/warga/*.jsx` → Dashboard, Keluarga, Surat, Iuran, Keuangan, Kegiatan, Pengumuman, Aduan, Bansos, Profil.
- `resources/js/Pages/admin/*.jsx` → Dashboard, Kependudukan, Surat, Iuran, Kas, Bansos, Kegiatan, Pengumuman, Aduan, Pengaturan.
- `resources/js/Pages/admin-rw/*.jsx` → Dashboard, MasterRt, Kependudukan, Surat, Iuran, Kas, Bansos, Kegiatan, Pengumuman, Aduan, Pengaturan.
- `resources/js/components/warga/layout/*` → shell portal warga: sidebar, topbar (breadcrumb, notifikasi, profil), bottom nav mobile, `nav-config.js`.
- `resources/js/components/admin/layout/*` → shell portal pengurus RT (pola sama dengan warga, teks & peran berbeda).
- `resources/js/components/admin-rw/layout/*` → shell portal pengurus RW (navigasi dikelompokkan per Konsolidasi / Layanan RW / Program / Organisasi).
- `resources/js/components/{warga,admin}/{dashboard,keluarga|kependudukan,surat,iuran,keuangan|kas,kegiatan,pengumuman,aduan,bansos,profil|pengaturan}/*` → komponen per halaman.
- `resources/js/components/admin-rw/{dashboard,rt,kependudukan,surat,iuran,kas,bansos,kegiatan,pengumuman,aduan,pengaturan}/*` → komponen per halaman RW.
- `resources/js/components/warga/ui/dashboard-widgets.jsx` → primitif bersama (`PageHeader`, `StatTile`, `Progress`, `StatusBadge`).
- `resources/js/components/admin/ui/admin-widgets.jsx` → primitif khusus admin (`AdminStatusPill`, `UrgencyPill`, `SectionCard`, `Timeline`, `BarMeter`, `InfoNote`, `EmptyState`).
- `resources/js/components/admin-rw/ui/rw-widgets.jsx` → primitif khusus RW (`RwStatusPill`, `RtTag`, `TargetScopeTag`, `KpiRow`).
- `resources/js/data/warga/*` → data contoh per domain (profil, keuangan, surat, kegiatan, bansos, komunikasi, ringkasan), diekspor lewat `data/warga/index.js`.
- `resources/js/data/admin/*` → data contoh portal pengurus RT (pengurus, kependudukan, surat, iuran, kas, bansos, kegiatan, komunikasi), diekspor lewat `data/admin/index.js`.
- `resources/js/data/admin-rw/*` → data contoh portal pengurus RW (pengurus, master-rt, kependudukan, surat, iuran, kas, bansos, kegiatan, komunikasi), diekspor lewat `data/admin-rw/index.js`.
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
- Gerbang masuk (NIK/Email + kata sandi) — prototipe; tombol masuk mengarah ke `/warga`, tombol "Pengurus RT" mengarah ke `/admin` (belum ada backend auth).
- Pengumuman terarah bertingkat urgensi (Info Umum / Penting / Darurat).
- Kalender kegiatan & RSVP, dukungan PWA (manifest, ikon, service worker).

## Cakupan Portal Warga (PRD Modul 2–6)

Rute: `/warga` (dasbor) serta `/warga/keluarga`, `surat`, `iuran`, `keuangan`, `kegiatan`, `pengumuman`, `aduan`, `bansos`, `profil`.

- **Dasbor** — kartu selamat datang, ringkasan surat/tagihan/kegiatan/aduan, progres surat berjenjang, agenda, pengumuman, dan aduan.
- **Modul 2 — Kependudukan & Bansos** — kartu keluarga (NIK tersamar), tabel anggota, form pengajuan pembaruan data + unggah lampiran, riwayat pengajuan; halaman Bansos dengan status usulan, kuota program (PKH/BPNT/BLT), dan log distribusi.
- **Modul 3 — Iuran & Kas** — tagihan bulanan berincian RT+RW, pembayaran via transfer bank ke rekening kas RT + unggah bukti untuk verifikasi bendahara (tanpa payment gateway), kuitansi digital, riwayat + unduh, jenis iuran aktif; halaman Transparansi Kas dengan buku kas RT, saldo seluruh RT, struktur pengeluaran RW, dan persentase iuran.
- **Modul 4 — Surat Pengantar** — katalog 6 jenis surat, wizard 3 langkah (data permohonan → lampiran → konfirmasi) dengan data pemohon otomatis, serta daftar pengajuan dengan timeline RT → RW dan tombol unduh PDF/cetak surat untuk tanda tangan manual.
- **Modul 5 — Kegiatan & Ronda** — kalender agenda RT/RW dengan RSVP interaktif, jadwal ronda per hari + giliran pengguna, pengingat H-1.
- **Modul 6 — Pengumuman & Aduan** — feed pengumuman dengan filter urgensi/wilayah dan penanda "Baru", preferensi notifikasi WhatsApp; form aduan (kategori, lokasi, foto) dan daftar laporan dengan timeline tindak lanjut.

Seluruh data halaman warga bersifat ilustratif (statis di `resources/js/data/warga/`). Belum ada autentikasi, penyimpanan basis data, payment gateway, atau WhatsApp gateway — aksi form hanya mensimulasikan respons di sisi klien.

## Cakupan Portal Pengurus RT (PRD Modul 2–6, sisi admin)

Rute: `/admin` (dasbor) serta `/admin/kependudukan`, `surat`, `iuran`, `kas`, `bansos`, `kegiatan`, `pengumuman`, `aduan`, `pengaturan`. Wilayah contoh: **RT-03** dari RW 05 Sukamaju (menunjukkan isolasi data per RT).

- **Dasbor** — kartu sapaan pengurus, statistik antrean (surat, bukti transfer, pembaruan kependudukan, kandidat bansos), kesehatan iuran, saldo kas, agenda, antrean verifikasi surat dengan aksi *Verifikasi & TTD* / *Minta revisi*, bukti transfer masuk, demografi, pengumuman, dan aduan.
- **Modul 2 — Kependudukan** — tabel KK dengan pencarian + filter (belum bayar, penerima bansos, kontrak/kos), NIK tersamar, panel detail KK terpilih, pengajuan pembaruan data warga (setujui/tolak + timeline + lampiran), dan panel demografi (gender, usia, sebaran per gang, status tempat tinggal).
- **Modul 2 — Bansos** — kuota & alokasi program (PKH/BPNT/BLT) dari RW, daftar kandidat dengan skor & indikator kelayakan (setujui/tolak), log distribusi digital, dan daftar kriteria pendataan.
- **Modul 3 — Iuran** — tren realisasi vs target 6 bulan, verifikasi bukti transfer (terima/tolak), daftar tunggakan dengan pengingat WhatsApp, dan konfigurasi jenis iuran (wajib/kolektif/insidental).
- **Modul 3 — Kas** — buku kas RT dengan filter masuk/keluar, form catat transaksi (kategori + unggah nota), ringkasan saldo, struktur pengeluaran, dan arus kas 6 bulan.
- **Modul 4 — Surat** — antrean berjenjang (perlu verifikasi RT → menunggu RW → selesai → ditolak), detail pemohon + lampiran, catatan verifikasi, aksi verifikasi/siapkan TTD (tanda tangan manual) / minta revisi, katalog template, cetak & unggah scan bertanda tangan.
- **Modul 5 — Kegiatan & Ronda** — kalender agenda RT/RW dengan progres RSVP, form agenda baru, regu ronda per wilayah, jadwal mingguan, dan tombol pengingat H-1.
- **Modul 6 — Pengumuman** — form siaran (urgensi, target, WhatsApp), riwayat siaran dengan rasio baca, filter urgensi/draft, dan statistik penerima.
- **Modul 6 — Aduan** — papan aduan dengan filter status, prioritas, detail laporan, timeline tindak lanjut, dan aksi verifikasi/selesai/buka kembali.
- **Pengaturan RT** — profil wilayah, susunan pengurus + kontak WhatsApp, akun pengurus, preferensi notifikasi WhatsApp pengurus, dan tombol ekspor (kependudukan/bansos/keuangan).

Data portal admin bersifat ilustratif (statis di `resources/js/data/admin/`); aksi tombol hanya mensimulasikan perubahan status di sisi klien.

## Cakupan Portal Pengurus RW (PRD Modul 2–6, konsolidasi lintas RT)

Rute: `/admin-rw` (dasbor) serta `/admin-rw/rt`, `kependudukan`, `surat`, `iuran`, `kas`, `bansos`, `kegiatan`, `pengumuman`, `aduan`, `pengaturan`. Wilayah contoh: **RW 05 Sukamaju** dengan 8 RT (1.284 KK).

Akses cepat dari landing page: tombol **Portal RW** di navbar, tombol **Pengurus RW** pada kartu gerbang masuk, dan tautan "Portal Pengurus RW" di footer.

- **Dasbor RW** — kartu sapaan lintas RT, statistik antrean (surat menunggu pengesahan, RT belum setor, usulan bansos, agenda), kepatuhan setoran RT, saldo kas RW, agenda lintas RT, antrean pengesahan surat dengan aksi *Sahkan & siapkan tanda tangan* / *Kembalikan ke RT*, konsolidasi bansos, aduan, dan siaran terakhir.
- **Modul 2 — Master Data RT** — tabel 8 RT (Ketua, KK/jiwa, kolektibilitas iuran, usulan bansos, status setoran, status layanan) dengan pencarian & filter, panel detail RT (kontak WhatsApp, wilayah cakupan, kelola admin RT), dan usulan perubahan wilayah (pemekaran/kode RT/pengurus).
- **Modul 2 — Demografi Multi-RT** — agregat gender & kelompok usia, rumah kontrak/kos, filter per RT (klik RT untuk rincian), dan catatan batas akses Admin RW (agregat, bukan NIK).
- **Modul 2 — Konsolidasi Bansos** — kuota & anggaran program (PKH/BPNT/BLT), rekap usulan per RT dengan penyelesaian selisih kuota, peringatan duplikasi/dokumen tidak lengkap, dan log distribusi lintas RT.
- **Modul 3 — Iuran Kolektif RW** — tren realisasi setoran 6 bulan, ringkasan terutang/diterima, verifikasi setoran per RT (+ pengingat WhatsApp, kuitansi), dan konfigurasi iuran kolektif (keamanan terpadu, sampah, posyandu, dana sosial).
- **Modul 3 — Buku Kas RW** — mutasi kas RW dengan filter/filter form (kategori + unggah nota), ringkasan saldo, struktur pengeluaran, arus kas 6 bulan, dan perbandingan kas RT vs setoran ke RW.
- **Modul 4 — Pengesahan Surat** — antrean surat berjenjang RT → RW (tab Perlu pengesahan / Selesai / Dikembalikan), detail pemohon + lampiran RT, catatan pengesahan, penerbitan nomor surat RW + cetak/unggah scan bertanda tangan manual, distribusi surat per RT, dan alur pengesahan.
- **Modul 5 — Kegiatan Lintas RT** — kalender agenda RW (rapat pleno, posyandu terpadu, kerja bakti massal, pelatihan kader) dengan progres peserta, serta rekap partisipasi tiap RT.
- **Modul 6 — Pengumuman RW** — form siaran dengan urgensi + target (seluruh warga 8 RT / khusus Ketua RT / pengurus RW) + WhatsApp, riwayat siaran dengan keterbacaan per RT.
- **Modul 6 — Aduan Lintas RT** — papan aduan kewenangan RW (lampu jalan utama, TPS terpadu, saluran penghubung, pos keamanan) dengan prioritas, timeline tindak lanjut, dan opsi melimpahkan kembali ke RT asal.
- **Pengaturan RW** — profil wilayah + rekening kas RW, susunan pengurus inti & seksi, akun pengurus, preferensi notifikasi WhatsApp, dan ekspor agregat (demografi/bansos/kas).

Data portal RW bersifat ilustratif (statis di `resources/js/data/admin-rw/`).

