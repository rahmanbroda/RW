export const rwProfile = {
    name: 'RW 05 Sukamaju',
    tagline: 'Gotong royong digital, lingkungan yang transparan.',
    kelurahan: 'Kelurahan Sukamaju',
    kecamatan: 'Kec. Cimanggis',
    kota: 'Kota Depok',
    established: '1998',
    description:
        'RW 05 Sukamaju menaungi 8 RT dengan lebih dari 1.200 kepala keluarga. Sejak 1998 kami membangun lingkungan yang aman, bersih, dan guyub melalui musyawarah warga, kerja bakti rutin, serta pengelolaan kas yang terbuka.',
    vision:
        'Menjadi lingkungan RW yang mandiri, transparan, dan berbudi pekerti melalui pelayanan digital yang merangkul semua warga.',
    missions: [
        'Menghadirkan pelayanan administrasi yang cepat, mudah, dan bisa diakses dari rumah.',
        'Menjaga transparansi keuangan dengan laporan kas terbuka bagi seluruh warga.',
        'Meningkatkan kesehatan lingkungan melalui kerja bakti dan pengelolaan sampah terpadu.',
        'Memperkuat keamanan lingkungan dengan siskamling dan koordinasi lintas RT.',
    ],
    stats: [
        { label: 'Kepala Keluarga', value: 1284, suffix: 'KK' },
        { label: 'Jiwa Terdata', value: 4312, suffix: 'jiwa' },
        { label: 'Rukun Tetangga', value: 8, suffix: 'RT' },
        { label: 'Tahun Berdiri', value: 1998, suffix: '' },
    ],
};

export const rtList = [
    { code: 'RT-01', name: 'RT 01', head: 'H. Suryana', families: 162, households: 481, phone: '0812-3456-7801', color: 'from-teal-500 to-emerald-600' },
    { code: 'RT-02', name: 'RT 02', head: 'Bambang Wijaya', families: 148, households: 447, phone: '0812-3456-7802', color: 'from-sky-500 to-cyan-600' },
    { code: 'RT-03', name: 'RT 03', head: 'Ahmad Fauzi', families: 176, households: 512, phone: '0812-3456-7803', color: 'from-emerald-500 to-lime-600' },
    { code: 'RT-04', name: 'RT 04', head: 'Sri Wahyuni', families: 154, households: 463, phone: '0812-3456-7804', color: 'from-amber-500 to-orange-600' },
    { code: 'RT-05', name: 'RT 05', head: 'Dedi Kurniawan', families: 171, households: 498, phone: '0812-3456-7805', color: 'from-rose-500 to-red-600' },
    { code: 'RT-06', name: 'RT 06', head: 'Nur Hidayah', families: 149, households: 436, phone: '0812-3456-7806', color: 'from-violet-500 to-purple-600' },
    { code: 'RT-07', name: 'RT 07', head: 'Rudi Hartono', families: 163, households: 472, phone: '0812-3456-7807', color: 'from-teal-600 to-cyan-700' },
    { code: 'RT-08', name: 'RT 08', head: 'Siti Aminah', families: 161, households: 503, phone: '0812-3456-7808', color: 'from-indigo-500 to-blue-600' },
].map((rt) => ({ ...rt }));

export const orgStructure = {
    rw: [
        { role: 'Ketua RW', name: 'H. Sutrisno, S.E.', initials: 'HS' },
        { role: 'Sekretaris RW', name: 'Retno Palupi', initials: 'RP' },
        { role: 'Bendahara RW', name: 'Agus Setiawan', initials: 'AS' },
    ],
    rtRoles: ['Ketua', 'Sekretaris', 'Bendahara'],
    sections: [
        { name: 'Keamanan dan Ketertiban', coordinator: 'Sukardi', icon: 'shield' },
        { name: 'Pembangunan dan Kebersihan', coordinator: 'Bambang Wijaya', icon: 'hammer' },
        { name: 'Sosial dan Kesejahteraan Masyarakat', coordinator: 'Hendra Gunawan', icon: 'heart-handshake' },
        { name: 'Kerohanian', coordinator: 'Ust. Ahmad Fauzi', icon: 'book' },
        { name: 'Humas dan Informasi', coordinator: 'Dedi Kurniawan', icon: 'megaphone' },
        { name: 'Pemuda, Olahraga dan Kesenian', coordinator: 'Rudi Hartono', icon: 'trophy' },
        { name: 'Pemberdayaan Perempuan / PKK', coordinator: 'Sri Wahyuni', icon: 'flower' },
    ],
};

export const emergencyContacts = [
    {
        label: 'Pos Keamanan RW',
        person: 'Satpam & Siskamling RW 05',
        phone: '0813-2000-1199',
        wa: '6281320001199',
        hours: 'Siaga 24 jam',
        icon: 'shield',
        tone: 'brand',
    },
    {
        label: 'Puskesmas Sukamaju',
        person: 'Layanan kesehatan terdekat',
        phone: '(021) 8770-1122',
        wa: null,
        hours: '24 jam · IGD',
        icon: 'heart',
        tone: 'emerald',
    },
    {
        label: 'Polsek Cimanggis',
        person: 'Kepolisian sektor terdekat',
        phone: '110',
        wa: null,
        hours: 'Gangguan keamanan',
        icon: 'police',
        tone: 'blue',
    },
    {
        label: 'Pemadam Kebakaran',
        person: 'Damkar Kota Depok',
        phone: '113',
        wa: null,
        hours: 'Darurat kebakaran',
        icon: 'fire',
        tone: 'red',
    },
    {
        label: 'Ambulans Gawat Darurat',
        person: 'Rujukan medis cepat',
        phone: '119',
        wa: null,
        hours: 'Darurat medis',
        icon: 'ambulance',
        tone: 'rose',
    },
    {
        label: 'PLN Gangguan',
        person: 'Laporan listrik padam',
        phone: '123',
        wa: null,
        hours: 'Gangguan jaringan',
        icon: 'bolt',
        tone: 'amber',
    },
];

export const newsPosts = [
    {
        id: 1,
        type: 'Berita',
        title: 'Kerja Bakti Massal Bersihkan Saluran Kali Ciliwung',
        excerpt:
            'Lebih dari 300 warga dari 8 RT turun ke jalan membersihkan saluran air dan menanam 120 bibit pohon. Kegiatan ditutup dengan makan bersama.',
        date: '14 Desember 2026',
        readTime: '3 menit',
        author: 'Sekretariat RW 05',
        tint: 'from-emerald-500/90 to-teal-600/90',
        featured: true,
    },
    {
        id: 2,
        type: 'Prestasi',
        title: 'Tim Posyandu RW 05 Raih Juara 1 Posyandu Prima Tingkat Kota',
        excerpt:
            'Penghargaan diserahkan pada peringatan Hari Kesehatan Nasional. Penilaian mencakup pemantauan balita, lansia, dan pencatatan digital.',
        date: '8 Desember 2026',
        readTime: '2 menit',
        author: 'Koordinator Kesehatan',
        tint: 'from-amber-500/90 to-orange-600/90',
        featured: false,
    },
    {
        id: 3,
        type: 'Edukasi',
        title: 'Panduan Memilah Sampah Rumah Tangga dari Rumah',
        excerpt:
            'Bank Sampah RW 05 menerima setoran plastik, kertas, dan logam setiap Sabtu pagi. Simak panduan memilah yang benar untuk hasil terbaik.',
        date: '2 Desember 2026',
        readTime: '4 menit',
        author: 'Bank Sampah RW 05',
        tint: 'from-sky-500/90 to-blue-600/90',
        featured: false,
    },
    {
        id: 4,
        type: 'Agenda',
        title: 'Rapat Pleno RW 05 Bahas Rencana Kerja 2027',
        excerpt:
            'Rapat terbuka untuk seluruh warga, dihadiri perwakilan tiap RT. Pembahasan mencakup program kerja, iuran, dan prioritas perbaikan fasilitas.',
        date: '28 November 2026',
        readTime: '2 menit',
        author: 'Sekretariat RW 05',
        tint: 'from-violet-500/90 to-purple-600/90',
        featured: false,
    },
];

export const events = [
    {
        id: 1,
        title: 'Posyandu Balita & Lansia',
        scope: 'RW',
        date: '2026-12-20',
        day: '20',
        month: 'Des',
        time: '07.30 – 11.00 WIB',
        location: 'Balai RW 05',
        rsvp: 86,
        capacity: 120,
        category: 'Kesehatan',
    },
    {
        id: 2,
        title: 'Ronda Malam RT 03',
        scope: 'RT-03',
        date: '2026-12-18',
        day: '18',
        month: 'Des',
        time: '22.00 – 04.00 WIB',
        location: 'Pos Ronda Gang Melati',
        rsvp: 6,
        capacity: 6,
        category: 'Keamanan',
    },
    {
        id: 3,
        title: 'Kerja Bakti Lingkungan',
        scope: 'RW',
        date: '2026-12-27',
        day: '27',
        month: 'Des',
        time: '06.00 – 09.00 WIB',
        location: 'Titik kumpul per RT',
        rsvp: 142,
        capacity: 200,
        category: 'Lingkungan',
    },
    {
        id: 4,
        title: 'Arisan Ibu-ibu RT 01',
        scope: 'RT-01',
        date: '2026-12-21',
        day: '21',
        month: 'Des',
        time: '15.00 – 17.00 WIB',
        location: 'Rumah Ibu Marlina',
        rsvp: 24,
        capacity: 30,
        category: 'Sosial',
    },
];

export const transparency = {
    rwCash: 48250000,
    rwTarget: 60000000,
    rwInflow: 12340000,
    rwOutflow: 8750000,
    paidHouseholds: 1108,
    totalHouseholds: 1284,
    categories: [
        { label: 'Operasional & Sekretariat', amount: 4250000, percent: 48 },
        { label: 'Keamanan Terpadu', amount: 2100000, percent: 24 },
        { label: 'Kebersihan & Sampah', amount: 1450000, percent: 17 },
        { label: 'Sosial & Kematian', amount: 950000, percent: 11 },
    ],
    rtCash: [
        { code: 'RT-01', balance: 6250000, paid: 142, total: 162 },
        { code: 'RT-02', balance: 4180000, paid: 121, total: 148 },
        { code: 'RT-03', balance: 7920000, paid: 168, total: 176 },
        { code: 'RT-04', balance: 3640000, paid: 118, total: 154 },
        { code: 'RT-05', balance: 5680000, paid: 155, total: 171 },
        { code: 'RT-06', balance: 4890000, paid: 139, total: 149 },
        { code: 'RT-07', balance: 5310000, paid: 147, total: 163 },
        { code: 'RT-08', balance: 3960000, paid: 118, total: 161 },
    ],
    monthlyTrend: [
        { month: 'Jul', inflow: 9800000, outflow: 7100000 },
        { month: 'Agu', inflow: 11200000, outflow: 8600000 },
        { month: 'Sep', inflow: 10400000, outflow: 9200000 },
        { month: 'Okt', inflow: 12100000, outflow: 7400000 },
        { month: 'Nov', inflow: 11800000, outflow: 10100000 },
        { month: 'Des', inflow: 12340000, outflow: 8750000 },
    ],
};

export const populationByRt = rtList.map((rt) => ({
    code: rt.code,
    label: rt.name,
    population: rt.households,
}));

export const announcements = [
    {
        id: 1,
        urgency: 'darurat',
        title: 'Pemadaman Listrik Terjadwal — Kamis, 18 Desember 2026',
        body: 'PLN melakukan pemeliharaan jaringan pukul 09.00–13.00 WIB. Mohon matikan peralatan elektronik yang sensitif.',
        time: '2 jam lalu',
    },
    {
        id: 2,
        urgency: 'penting',
        title: 'Batas Akhir Pembayaran Iuran Desember: 31 Desember',
        body: 'Pembayaran iuran lingkungan bulan Desember 2026 dapat dilakukan dengan transfer bank ke rekening kas RT masing-masing, lalu unggah bukti melalui portal warga.',
        time: 'Kemarin',
    },
    {
        id: 3,
        urgency: 'umum',
        title: 'Pendaftaran Bantuan Sosial Tahap 1 Dibuka',
        body: 'Warga yang memenuhi kriteria dipersilakan mengajukan usulan melalui Ketua RT sebelum 10 Januari 2027.',
        time: '3 hari lalu',
    },
];

export const faqs = [
    {
        question: 'Bagaimana cara mendaftar sebagai warga di portal ini?',
        answer:
            'Klik "Masuk Warga", lalu masuk menggunakan NIK atau email yang sudah terdaftar beserta kata sandi akun Anda. Jika NIK belum terdaftar, hubungi pengurus RT Anda untuk pencocokan data awal.',
    },
    {
        question: 'Apakah data kependudukan saya aman?',
        answer:
            'Data pribadi seperti NIK dan nomor KK dienkripsi pada basis data dan hanya dapat diakses pengurus wilayah Anda. Setiap RT terisolasi satu sama lain sesuai kebijakan perlindungan data pribadi.',
    },
    {
        question: 'Bagaimana cara mengajukan surat pengantar domisili?',
        answer:
            'Setelah login, pilih menu Surat Pengantar, tentukan jenis surat, dan lengkapi keperluan. Pengajuan diteruskan ke Ketua RT untuk verifikasi, lalu ke RW bila diperlukan pengesahan. Dokumen PDF bertanda tangan elektronik siap diunduh saat disetujui.',
    },
    {
        question: 'Bisakah saya melihat rincian kas lingkungan?',
        answer:
            'Ya. Halaman Transparansi menampilkan saldo kas RW dan setiap RT, rekap pemasukan dan pengeluaran bulanan, serta persentase warga yang telah membayar iuran. Nama penunggak tidak ditampilkan ke publik.',
    },
    {
        question: 'Apa yang harus dilakukan jika ada gangguan keamanan?',
        answer:
            'Gunakan tombol darurat di bagian Kontak Darurat untuk menelepon Pos Keamanan RW 05 yang siaga 24 jam. Untuk ancaman yang sedang berlangsung, segera hubungi 110 terlebih dahulu.',
    },
];
