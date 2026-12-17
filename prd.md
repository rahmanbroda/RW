# Product Requirements Document (PRD): Aplikasi Manajemen Terpadu RW & RT (Multi-RT)

**Versi Dokumen:** 1.0

**Status:** Draft Final

**Arsitektur Utama:** Single-Tenant RW dengan Multi-Sub-Tenant RT (*1 RW menaungi banyak RT dalam satu basis data terisolasi per wilayah*).

---

## 1. Ringkasan Eksekutif & Tujuan Produk

Aplikasi ini dirancang untuk mendigitalisasi tata kelola lingkungan tingkat Rukun Warga (RW) dan Rukun Tetangga (RT) secara terpusat namun tetap mempertahankan otonomi operasional masing-masing RT. Sistem ini menghubungkan pengurus RW, pengurus RT, dan warga dalam satu ekosistem transparan yang mencakup portal informasi publik, pendataan warga dan bantuan sosial (bansos), transparansi kas dan iuran, layanan surat pengantar digital berjenjang, serta koordinasi kegiatan.

### Metrik Keberhasilan (KPI)

* **Adopsi Warga:** Minimal 80% Kepala Keluarga (KK) terdaftar dan aktif dalam 3 bulan pertama implementasi.
* **Efisiensi Birokrasi:** Waktu penerbitan surat pengantar dari tingkat RT hingga pengesahan RW berkurang dari hitungan hari menjadi kurang dari 24 jam.
* **Transparansi Keuangan:** 100% transaksi kas RT dan RW tercatat digital dan dapat diaudit secara mandiri oleh warga secara *real-time*.

---

## 2. Arsitektur Peran & Hak Akses (Multi-RT Hierarchy)

Sistem menggunakan isolasi data berbasis tingkat wilayah (**RBAC - Role-Based Access Control**):

| Peran Pengguna | Cakupan Akses Data | Wewenang Utama |
| --- | --- | --- |
| **Admin RW (Ketua/Sekretaris/Bendahara RW)** | Seluruh RT di bawah naungan RW tersebut (Agregat & Detail) | Mengelola master data RT, memverifikasi surat pengantar lanjutan, mengelola kas tingkat RW, mempublikasikan pengumuman tingkat RW, dan mengonsolidasi data bansos. |
| **Admin RT (Ketua/Sekretaris/Bendahara RT)** | Terisolasi hanya pada warga dan kas di RT masing-masing | Memverifikasi data warga/KK baru, menyetujui surat pengantar tingkat RT, mengelola penagihan iuran dan kas RT, serta mengajukan kandidat penerima bansos. |
| **Warga (Kepala Keluarga / Anggota Keluarga)** | Data pribadi/KK sendiri, laporan kas RT/RW (read-only), dan informasi publik | Mengajukan pembaruan data diri, mengunduh surat pengantar, membayar/mengunggah bukti iuran, melihat transparansi kas, dan menerima notifikasi kegiatan. |
| **Publik (Pengunjung Tanpa Login)** | Halaman *Landing Page* RW | Melihat profil RW, struktur pengurus, berita lingkungan, jadwal kegiatan umum, dan kontak darurat. |

---

## 3. Spesifikasi Fitur & Persyaratan Fungsional

### Modul 1: Landing Page & Portal Publik RW

Halaman muka yang dapat diakses tanpa *login* sebagai wajah digital lingkungan RW sekaligus pintu masuk (*portal login*) warga dan pengurus.

* **Profil & Struktur Organisasi:** Informasi sejarah singkat RW, visi-misi, peta wilayah pembagian RT (misal: RT 01 s.d. RT 10), serta direktori kontak pengurus RW dan masing-masing Ketua RT.
* **Portal Berita & Artikel Lingkungan:** Publikasi dokumentasi kegiatan kerja bakti, prestasi warga, atau edukasi lingkungan yang dikelola Admin RW.
* **Ringkasan Transparansi Publik (Opsional/Terbatas):** Grafik ringkas jumlah penduduk per RT dan rekapitulasi program kerja tanpa mengekspos data sensitif (NIK/alamat detail).
* **Direktori Nomor Darurat:** Tombol panggil cepat (*click-to-call* / WhatsApp) untuk Keamanan/Satpam RW, Puskesmas terdekat, Polsek, dan Pemadam Kebakaran.
* **Gerbang Masuk (SSO / Login):** Autentikasi menggunakan Nomor HP (OTP WhatsApp/SMS) atau NIK/Email yang telah diverifikasi oleh Admin RT.

---

### Modul 2: Administrasi Kependudukan & Bantuan Sosial (Bansos)

Basis data induk kependudukan yang dikelola secara kolaboratif antara warga, RT, dan RW.

* **Manajemen Data Kartu Keluarga (KK) & Individu:**
* Pengelompokan data berdasarkan nomor KK dan kode RT (`RT-01`, `RT-02`, dst.).
* Atribut data: NIK, Nama Lengkap, Tempat/Tanggal Lahir, Jenis Kelamin, Agama, Pekerjaan, Status Perkawinan, Status Hubungan dalam Keluarga, Status Tempat Tinggal (Tetap/Kontrak/Kos), dan Status Keaktifan (Aktif/Pindah/Meninggal).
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
* Dukungan pembayaran melalui unggah bukti transfer manual (verifikasi Bendahara RT) atau integrasi *Payment Gateway* (QRIS / Virtual Account) untuk verifikasi otomatis.
* Kuitansi digital otomatis (PDF/gambar) yang dikirim ke warga setelah pembayaran terverifikasi.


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
2. **Verifikasi & TTD RT:** Ketua RT menerima notifikasi, memeriksa keabsahan warga, dan memberikan persetujuan digital.
3. **Pengesahan RW (Opsional/Sesuai Jenis Surat):** Jika surat memerlukan pengesahan RW (seperti SKTM atau Domisili untuk kelurahan), permohonan otomatis diteruskan ke antrean Ketua RW.
4. **Penerbitan Dokumen:** Sistem menghasilkan file PDF resmi dengan kop surat RT/RW, nomor surat otomatis, dan **QR Code Tanda Tangan Elektronik (TTE)** untuk validasi keaslian dokumen di tingkat Kelurahan/Desa.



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
* Admin RW dapat mengirim pengumuman ke seluruh warga di semua RT atau hanya ke para Ketua RT.
* Admin RT hanya dapat mengirim pengumuman ke warga di RT-nya sendiri.
* Kategori urgensi: **Info Umum**, **Penting**, dan **Darurat** (memicu *push notification* berprioritas tinggi).


* **Integrasi Notifikasi WhatsApp:** Pengumuman penting, tagihan iuran bulanan, dan status selesai surat pengantar dikirimkan ringkasannya melalui WhatsApp Gateway.
* **Kotak Aspirasi & Laporan Lingkungan:** Warga dapat melaporkan masalah fasilitas (lampu jalan mati, saluran air tersumbat, sampah menumpuk) lengkap dengan foto dan titik lokasi, yang diteruskan ke pengurus RT atau RW sesuai kewenangan wilayah.

---

## 4. Persyaratan Non-Fungsional & Teknis

* **Keamanan & Perlindungan Data Pribadi (UU PDP):**
* Enkripsi data sensitif (NIK, Nomor KK) pada tingkat basis data (*encryption at rest* dan *in transit* via HTTPS/TLS).
* Pembatasan ketat agar Admin RT A tidak dapat mengakses data kependudukan maupun kas milik RT B.


* **Kinerja & Aksesibilitas:**
* Antarmuka responsif (*Mobile-First Web App / PWA*) sehingga ringan diakses melalui peramban ponsel tanpa wajib mengunduh aplikasi berukuran besar, sangat ramah bagi pengurus atau warga lanjut usia (ukuran huruf jelas, alur maksimal 3 klik).


* **Ekspor & Pencadangan Data:**
* Fitur ekspor laporan kependudukan, rekap bansos, dan laporan keuangan ke format **Excel (.xlsx)** dan **PDF** untuk kebutuhan pelaporan fisik ke pihak Kelurahan/Desa.



---

## 5. Peta Jalan Pengembangan (Phasing)

1. **Fase 1 (MVP - Bulan 1–2):** Landing page publik RW, manajemen master data multi-RT, pendataan KK/warga, dan modul surat pengantar digital berjenjang.
2. **Fase 2 (Bulan 3):** Modul iuran warga, buku kas RT/RW, transparansi keuangan, dan integrasi notifikasi WhatsApp.
3. **Fase 3 (Bulan 4):** Modul pendataan & distribusi bansos, kalender kegiatan/ronda, serta kotak aspirasi warga.