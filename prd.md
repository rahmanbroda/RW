# Product Requirements Document (PRD): Aplikasi Manajemen Terpadu RW & RT (Multi-RT)

**Versi Dokumen:** 1.1

**Status:** Draft Final — diselaraskan dengan prototipe Fase 0

**Arsitektur Utama:** Single-Tenant RW dengan Multi-Sub-Tenant RT (*1 RW menaungi banyak RT dalam satu basis data terisolasi per wilayah*).

**Riwayat Perubahan:**

* v1.0 — Draft awal.
* v1.1 — Tanda tangan surat diubah dari TTE/QR menjadi tanda tangan manual + arsip pindaian; cakupan data Admin RW dipertegas (agregat); ditambah §2.1 Matriks Portal & Rute, matriks kewenangan jenis surat, format nomor surat, dan §4.4 Status Implementasi & Batasan; fitur gateway/ekspor/OTP diberi penanda fase.

---

## 1. Ringkasan Eksekutif & Tujuan Produk

Aplikasi ini dirancang untuk mendigitalisasi tata kelola lingkungan tingkat Rukun Warga (RW) dan Rukun Tetangga (RT) secara terpusat namun tetap mempertahankan otonomi operasional masing-masing RT. Sistem ini menghubungkan pengurus RW, pengurus RT, dan warga dalam satu ekosistem transparan yang mencakup portal informasi publik, pendataan warga dan bantuan sosial (bansos), transparansi kas dan iuran, layanan surat pengantar digital berjenjang, serta koordinasi kegiatan.

### Metrik Keberhasilan (KPI)

* **Adopsi Warga:** Minimal 80% Kepala Keluarga (KK) terdaftar dan aktif dalam 3 bulan pertama implementasi.
* **Efisiensi Birokrasi:** Waktu penerbitan surat pengantar dari tingkat RT hingga pengesahan RW berkurang dari hitungan hari menjadi kurang dari 24 jam.
* **Transparansi Keuangan:** 100% transaksi kas RT dan RW tercatat digital dan dapat diaudit secara mandiri oleh warga secara *real-time*.

**Definisi pengukuran:**

* **"Terdaftar dan aktif"** = KK memiliki minimal 1 akun terverifikasi dan minimal 1 aktivitas (login, pengajuan surat, atau pembayaran) dalam 30 hari terakhir.
* **"Kurang dari 24 jam"** = selisih waktu dari pengajuan warga hingga status surat berubah menjadi "sah/disetujui RW".
* **"Real-time"** = data kas tampil paling lambat 5 menit setelah transaksi dibukukan pengurus.
* Seluruh KPI diukur pada sistem produksi, bukan pada prototipe statis (lihat §4.4).

---

## 2. Arsitektur Peran & Hak Akses (Multi-RT Hierarchy)

Sistem menggunakan isolasi data berbasis tingkat wilayah (**RBAC - Role-Based Access Control**):

| Peran Pengguna | Cakupan Akses Data | Wewenang Utama |
| --- | --- | --- |
| **Admin RW (Ketua/Sekretaris/Bendahara RW)** | Agregat seluruh RT + detail operasional tingkat RW (lihat §2.1 dan §4.1) | Mengelola master data RT, memverifikasi surat pengantar lanjutan, mengelola kas tingkat RW, mempublikasikan pengumuman tingkat RW, dan mengonsolidasi data bansos. |
| **Admin RT (Ketua/Sekretaris/Bendahara RT)** | Terisolasi hanya pada warga dan kas di RT masing-masing | Memverifikasi data warga/KK baru, menyetujui surat pengantar tingkat RT, mengelola penagihan iuran dan kas RT, serta mengajukan kandidat penerima bansos. |
| **Warga (Kepala Keluarga / Anggota Keluarga)** | Data pribadi/KK sendiri, laporan kas RT/RW (read-only), dan informasi publik | Mengajukan pembaruan data diri, mengunduh surat pengantar, membayar/mengunggah bukti iuran, melihat transparansi kas, dan menerima notifikasi kegiatan. |
| **Publik (Pengunjung Tanpa Login)** | Halaman *Landing Page* RW | Melihat profil RW, struktur pengurus, berita lingkungan, jadwal kegiatan umum, dan kontak darurat. |

> **Batas akses data pribadi:** Admin RW tidak membuka NIK/KK warga secara langsung. Bila RW memerlukan detail individu (mis. verifikasi sengketa bansos), akses diberikan melalui permintaan tercatat ke pengurus RT terkait dan terekam pada jejak audit.

### 2.1 Matriks Portal & Rute

| Portal | Rute | Peran | Isi utama |
| --- | --- | --- | --- |
| Publik | `/` | Pengunjung tanpa login | Profil RW, berita, transparansi agregat, kontak darurat, gerbang masuk |
| Warga | `/warga/*` | Kepala/anggota keluarga | 10 halaman: dasbor, keluarga, surat, iuran, kas, kegiatan, pengumuman, aduan, bansos, profil |
| Pengurus RT | `/admin/*` | Admin RT (terisolasi 1 RT) | 10 halaman: dasbor, kependudukan, surat, iuran, kas, bansos, kegiatan, pengumuman, aduan, pengaturan |
| Pengurus RW | `/admin-rw/*` | Admin RW (konsolidasi seluruh RT) | 11 halaman: dasbor, master RT, demografi multi-RT, pengesahan surat, iuran kolektif, kas RW, bansos, kegiatan, pengumuman, aduan, pengaturan |

Ketiga portal berbagi satu basis data dengan isolasi berbasis kode RT (`rt_code`). Portal Pengurus RW wajib menampilkan penanda RT pada setiap baris data yang berasal dari RT tertentu.

---

## 3. Spesifikasi Fitur & Persyaratan Fungsional

### Modul 1: Landing Page & Portal Publik RW

Halaman muka yang dapat diakses tanpa *login* sebagai wajah digital lingkungan RW sekaligus pintu masuk (*portal login*) warga dan pengurus.

* **Profil & Struktur Organisasi:** Informasi sejarah singkat RW, visi-misi, peta wilayah pembagian RT (misal: RT 01 s.d. RT 10), serta direktori kontak pengurus RW dan masing-masing Ketua RT.
* **Portal Berita & Artikel Lingkungan:** Publikasi dokumentasi kegiatan kerja bakti, prestasi warga, atau edukasi lingkungan yang dikelola Admin RW.
* **Ringkasan Transparansi Publik (Opsional/Terbatas):** Grafik ringkas jumlah penduduk per RT dan rekapitulasi program kerja tanpa mengekspos data sensitif (NIK/alamat detail).
* **Direktori Nomor Darurat:** Tombol panggil cepat (*click-to-call* / WhatsApp) untuk Keamanan/Satpam RW, Puskesmas terdekat, Polsek, dan Pemadam Kebakaran.
* **Gerbang Masuk (SSO / Login):**
* **MVP (Fase 1):** autentikasi menggunakan NIK atau Email yang telah diverifikasi Admin RT beserta kata sandi.
* **Fase 2:** ditambah opsi Nomor HP + OTP WhatsApp/SMS sebagai alternatif masuk.

---

### Modul 2: Administrasi Kependudukan & Bantuan Sosial (Bansos)

Basis data induk kependudukan yang dikelola secara kolaboratif antara warga, RT, dan RW.

* **Manajemen Data Kartu Keluarga (KK) & Individu:**
* Pengelompokan data berdasarkan nomor KK dan kode RT (`RT-01`, `RT-02`, dst.).
* Atribut data: NIK, Nama Lengkap, Tempat/Tanggal Lahir, Jenis Kelamin, **Agama**, Pekerjaan, Status Perkawinan, Status Hubungan dalam Keluarga, Status Tempat Tinggal (Tetap/Kontrak/Kos), dan Status Keaktifan (Aktif/Pindah/Meninggal). Seluruh atribut bersifat wajib pada skema data.
* **Alur Pembaruan Mandiri:** Warga dapat mengajukan perubahan data (misal: kelahiran bayi, warga baru pindah masuk, atau perubahan pekerjaan) dengan melampirkan foto KTP/KK; perubahan aktif setelah disetujui Admin RT.


* **Dasbor Demografi Multi-RT:**
* Admin RW dapat melihat statistik gabungan maupun filter per RT (jumlah jiwa, rasio gender, kelompok usia produktif/lansia/balita, dan jumlah rumah kontrak).


* **Pengelolaan & Penyaluran Bansos:**
* **Pendataan Kelayakan:** Admin RT menandai KK yang masuk kategori rentan/kurang mampu beserta indikator pendukung (foto kondisi rumah, status pekerjaan, tanggungan).
* **Kuota & Alokasi RW:** Admin RW merekap usulan dari seluruh RT untuk disesuaikan dengan kuota program pemerintah (PKH, BPNT, BLT) maupun bantuan swadaya RW.
* **Log Distribusi Digital:** Pencatatan riwayat penerimaan bansos per KK (jenis bantuan, tanggal terima, foto bukti serah terima/tanda tangan digital) untuk mencegah distribusi ganda dan menjamin pemerataan.



---

### Modul 3: Iuran Warga & Pengelolaan Kas (Terpisah RT & RW)

Sistem akuntansi sederhana yang memisahkan pembukuan setiap RT dengan pembukuan tingkat RW, termasuk mekanisme setoran kontribusi dari RT ke RW.

* **Konfigurasi Jenis Iuran:**
* Pengurus RT dapat mengatur iuran wajib bulanan (misal: Iuran Kebersihan, Keamanan, Kas RT) dan iuran insidental (misal: Sumbangan 17 Agustus, Dana Kematian).
* Pengurus RW dapat mengatur iuran kolektif yang ditagihkan ke kas masing-masing RT (misal: Iuran Keamanan Terpadu RW atau Pengelolaan Sampah Tingkat RW).


* **Penagihan & Pembayaran:**
* Generasi tagihan otomatis setiap tanggal 1 per KK.
* **MVP (Fase 1–2):** pembayaran melalui unggah bukti transfer manual yang diverifikasi Bendahara RT.
* **Fase 3 (opsional, di luar cakupan MVP):** integrasi *Payment Gateway* (QRIS / Virtual Account) untuk verifikasi otomatis.
* Kuitansi digital diterbitkan setelah pembayaran terverifikasi (target Fase 2 — lihat §5).


* **Buku Kas Umum (Pemasukan & Pengeluaran):**
* Pencatatan arus kas masuk (dari iuran maupun donasi) dan arus kas keluar (operasional, perbaikan fasilitas) wajib disertai kategori dan unggahan foto nota/struk belanja.


* **Laporan Transparansi Real-Time:**
* Warga dapat melihat saldo kas RT mereka serta saldo kas RW kapan saja, lengkap dengan rincian mutasi bulanan dan persentase warga yang sudah membayar iuran (tanpa membuka aib detail nama penunggak secara publik jika diatur privat oleh RT).



---

### Modul 4: Layanan Surat Pengantar Digital (Alur Berjenjang RT → RW)

Digitalisasi birokrasi persuratan warga dengan validasi berjenjang sesuai tata kelola pemerintahan lokal.

* **Katalog Template Surat:** Pengurusan KTP/KK, Surat Keterangan Domisili, Surat Keterangan Tidak Mampu (SKTM), Surat Pengantar Nikah (N1–N4), Surat Keterangan Usaha (SKU), dan Surat Keterangan Kematian.
* **Alur Persetujuan (Approval Workflow):**
1. **Pengajuan Warga:** Warga memilih jenis surat, mengisi keperluan, dan melampirkan dokumen pendukung (jika diminta). Data diri otomatis terisi dari profil kependudukan.
2. **Verifikasi & Persetujuan RT:** Ketua RT menerima notifikasi, memeriksa keabsahan warga, dan memberi persetujuan pada sistem. Dokumen kemudian dicetak untuk ditandatangani basah.
3. **Pengesahan RW (Opsional/Sesuai Jenis Surat):** Jika surat memerlukan pengesahan RW (seperti SKTM atau Domisili untuk kelurahan), permohonan otomatis diteruskan ke antrean Ketua RW.
4. **Penerbitan Dokumen:** Sistem menyiapkan dokumen resmi berkop RT/RW dengan nomor surat otomatis. Pengurus mencetak dokumen, menandatanganinya secara **basah beserta cap resmi**, lalu mengunggah hasil pindaian (scan) sebagai arsip digital. Keaslian dokumen di Kelurahan/Desa diverifikasi melalui arsip pindaian dan pencocokan nomor surat pada buku register.

* **Matriks Kewenangan per Jenis Surat:**

| Jenis Surat | Kode | Perlu Pengesahan RW | SLA Internal |
| --- | --- | --- | --- |
| Surat Keterangan Domisili | SKD | Ya | 1 hari kerja |
| Surat Keterangan Tidak Mampu (SKTM) | SKTM | Ya | 1 hari kerja |
| Pengantar Nikah (N1–N4) | N1-N4 | Ya | 2 hari kerja |
| Surat Keterangan Usaha (SKU) | SKU | Tidak | 1 hari kerja |
| Surat Keterangan Kematian | SKM | Tidak | < 6 jam |
| Pengantar KTP / KK | PKK | Tidak | 1 hari kerja |

* **Format Nomor Surat:** `{urut}/{kode}/{lingkup}/{bulan-romawi}/{tahun}` — contoh `0142/SKD/RW05/XII/2026` dan `0117/SKM/RT03/XI/2026`.
* Nomor urut direset setiap awal tahun dan tidak dapat dipakai ulang.
* Surat **cukup RT** memakai kode lingkup RT; surat **berjenjang** memakai kode lingkup RW.



---

### Modul 5: Jadwal & Kegiatan Lingkungan

Manajemen agenda bersama untuk meningkatkan partisipasi sosial warga di tingkat RT maupun lintas-RT.

* **Kalender Kegiatan Terpadu:** Menampilkan agenda tingkat RT (misal: Arisan RT, Ronda Malam RT 03) dan agenda tingkat RW (misal: Kerja Bakti Massal, Posyandu Balita & Lansia, Rapat Pleno RW).
* **Jadwal Ronda / Siskamling:** Pengaturan pembagian regu ronda per blok/gang oleh koordinator keamanan RT, lengkap dengan pengingat otomatis (*reminder*) H-1 kepada warga yang bertugas.
* **Konfirmasi Kehadiran (RSVP) & Absensi:** Warga dapat mengonfirmasi kehadiran pada acara tertentu (misal: rapat warga atau kegiatan Posyandu) untuk membantu panitia menghitung kebutuhan logistik.

---

### Modul 6: Informasi, Pengumuman & Aduan Warga

Kanal komunikasi resmi satu pintu untuk menggantikan informasi yang sering tenggelam di grup percakapan.

* **Siaran Pengumuman Terarah (Targeted Broadcast):**
* Admin RW dapat mengirim pengumuman ke (a) seluruh warga di semua RT, (b) hanya para Ketua RT, atau (c) hanya pengurus RW.
* Admin RT hanya dapat mengirim pengumuman ke warga di RT-nya sendiri.
* Kategori urgensi: **Info Umum**, **Penting**, dan **Darurat** (memicu *push notification* berprioritas tinggi).


* **Integrasi Notifikasi WhatsApp:**
* **MVP:** tautan `wa.me` yang dihasilkan sistem untuk pengingat manual.
* **Fase 2:** WhatsApp Gateway otomatis untuk pengumuman penting, tagihan iuran bulanan, dan status surat pengantar selesai.
* **Kotak Aspirasi & Laporan Lingkungan:** Warga dapat melaporkan masalah fasilitas (lampu jalan mati, saluran air tersumbat, sampah menumpuk) lengkap dengan foto dan titik lokasi, yang diteruskan ke pengurus RT atau RW sesuai kewenangan wilayah.

---

## 4. Persyaratan Non-Fungsional & Teknis

#### 4.1 Keamanan & Perlindungan Data Pribadi (UU PDP)

* Enkripsi data sensitif (NIK, Nomor KK) pada tingkat basis data (*encryption at rest* dan *in transit* via HTTPS/TLS).
* Pembatasan ketat agar Admin RT A tidak dapat mengakses data kependudukan maupun kas milik RT B.

#### 4.2 Kinerja & Aksesibilitas

* Antarmuka responsif (*Mobile-First Web App / PWA*) sehingga ringan diakses melalui peramban ponsel tanpa wajib mengunduh aplikasi berukuran besar, sangat ramah bagi pengurus atau warga lanjut usia (ukuran huruf jelas, alur maksimal 3 klik).
* **Skala tipografi baku:** minimum 12 px untuk metadata, 13 px untuk teks sekunder, dan 14 px untuk teks isi. Ukuran di bawah 12 px tidak diizinkan pada seluruh portal.

#### 4.3 Ekspor & Pencadangan Data

* **Target (Fase 2):** ekspor laporan kependudukan, rekap bansos, dan laporan keuangan ke format **Excel (.xlsx)** dan **PDF** untuk kebutuhan pelaporan fisik ke pihak Kelurahan/Desa.
* **Fase 0 (prototipe):** tombol ekspor tersedia sebagai penanda antarmuka dan belum menghasilkan berkas nyata.

### 4.4 Status Implementasi & Batasan Prototipe

Versi saat ini adalah **prototipe antarmuka (Fase 0)**:

* Seluruh data bersifat statis pada `resources/js/data/*`; belum ada basis data maupun migrasi.
* Belum ada autentikasi dan RBAC yang ditegakkan *server-side*. Isolasi data ditampilkan secara struktural (penanda RT/RW pada setiap baris, matriks akses), bukan pembatasan kueri.
* Aksi verifikasi, pengesahan, pembayaran, ekspor, dan unggah berkas disimulasikan di sisi klien.
* Belum ada *payment gateway*, WhatsApp Gateway, generator PDF, maupun arsip pindaian nyata.
* Ketentuan ukuran huruf minimum **sudah dipenuhi**: seluruh portal memakai tiga tingkat tetap — metadata **12 px** (`text-[0.75rem]`), teks sekunder **13 px** (`text-[0.8125rem]`), dan teks isi **14 px** (`text-[0.875rem]`). Tidak ada lagi ukuran di bawah 12 px.



---

## 5. Peta Jalan Pengembangan (Phasing)

0. **Fase 0 (Prototipe - selesai):** Landing page publik, portal warga (10 halaman), portal pengurus RT (10 halaman), dan portal pengurus RW (11 halaman) — seluruhnya memakai data statis.
1. **Fase 1 (MVP - Bulan 1–2):** Basis data + autentikasi NIK/Email & kata sandi, RBAC per `rt_code`, landing page dinamis, manajemen master data multi-RT, pendataan KK/warga, serta alur surat pengantar berjenjang dengan penerbitan dokumen siap cetak dan arsip pindaian bertanda tangan.
2. **Fase 2 (Bulan 3):** Modul iuran warga, buku kas RT/RW, transparansi keuangan, kuitansi digital, ekspor Excel/PDF, integrasi notifikasi WhatsApp Gateway, serta OTP WhatsApp sebagai alternatif login.
3. **Fase 3 (Bulan 4):** Modul pendataan & distribusi bansos, kalender kegiatan/ronda, kotak aspirasi warga, dan (opsional) *payment gateway* QRIS/Virtual Account.

---

## Lampiran A: Peta Rute ↔ Modul PRD

| Rute | Modul | Portal |
| --- | --- | --- |
| `/` | Modul 1 | Publik |
| `/warga`, `/warga/keluarga`, `/warga/bansos` | Modul 2 | Warga |
| `/warga/iuran`, `/warga/keuangan` | Modul 3 | Warga |
| `/warga/surat` | Modul 4 | Warga |
| `/warga/kegiatan` | Modul 5 | Warga |
| `/warga/pengumuman`, `/warga/aduan`, `/warga/profil` | Modul 6 | Warga |
| `/admin/kependudukan`, `/admin/bansos` | Modul 2 | Pengurus RT |
| `/admin/iuran`, `/admin/kas` | Modul 3 | Pengurus RT |
| `/admin/surat` | Modul 4 | Pengurus RT |
| `/admin/kegiatan` | Modul 5 | Pengurus RT |
| `/admin`, `/admin/pengumuman`, `/admin/aduan`, `/admin/pengaturan` | Modul 6 / dasbor | Pengurus RT |
| `/admin-rw/rt`, `/admin-rw/kependudukan`, `/admin-rw/bansos` | Modul 2 | Pengurus RW |
| `/admin-rw/iuran`, `/admin-rw/kas` | Modul 3 | Pengurus RW |
| `/admin-rw/surat` | Modul 4 | Pengurus RW |
| `/admin-rw/kegiatan` | Modul 5 | Pengurus RW |
| `/admin-rw`, `/admin-rw/pengumuman`, `/admin-rw/aduan`, `/admin-rw/pengaturan` | Modul 6 / dasbor | Pengurus RW |