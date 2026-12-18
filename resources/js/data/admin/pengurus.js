export const adminPengurus = {
    id: 'P-RT03-01',
    name: 'Ahmad Fauzi',
    initials: 'AF',
    role: 'Ketua RT',
    rt: 'RT-03',
    rtName: 'RT 03 · Gang Mawar',
    rw: 'RW 05 Sukamaju',
    phone: '0812-3456-7803',
    wa: '6281234567803',
    email: 'ketua.rt03@sukamaju.id',
    scope: '176 KK · 512 jiwa',
    verified: true,
    lastLogin: 'Hari ini, 06.42 WIB',
};

export const adminRtProfile = {
    code: 'RT-03',
    name: 'RT 03',
    rw: 'RW 05 Sukamaju',
    kelurahan: 'Kelurahan Sukamaju',
    kecamatan: 'Kec. Cimanggis',
    kota: 'Kota Depok',
    wilayah: ['Gang Mawar (Blok C)', 'Gang Melati', 'Jl. Melati III'],
    totalKK: 176,
    totalJiwa: 512,
    totalRumah: 168,
    kontrak: 41,
    kos: 7,
    sekretariat: 'Balai RW 05, Jl. Melati I No. 2',
    layanan: 'Senin–Sabtu, 08.00–16.00 WIB',
    bank: { nama: 'BNI', nomor: '0123 456 789', atasNama: 'Kas RT 03 Sukamaju' },
};

export const adminPengurusRt = [
    { role: 'Ketua RT', name: 'Ahmad Fauzi', phone: '0812-3456-7803', wa: '6281234567803', tone: 'brand' },
    { role: 'Sekretaris', name: 'Rina Marlina', phone: '0812-3456-7811', wa: '6281234567811', tone: 'sky' },
    { role: 'Bendahara', name: 'Dedi Kurniawan', phone: '0812-3456-7812', wa: '6281234567812', tone: 'emerald' },
    { role: 'Koordinator Keamanan', name: 'Sutardi', phone: '0812-3456-7813', wa: '6281234567813', tone: 'amber' },
    { role: 'Koordinator Kebersihan', name: 'Hendra Gunawan', phone: '0812-3456-7814', wa: '6281234567814', tone: 'violet' },
    { role: 'Seksi Sosial', name: 'Sri Wahyuni', phone: '0812-3456-7815', wa: '6281234567815', tone: 'rose' },
];

export const notifikasiAdmin = [
    {
        id: 'NA-01',
        type: 'surat',
        title: 'Pengajuan surat domisili baru',
        detail: 'SP-2026-0171 · Rizky Ramadhan · menunggu verifikasi RT',
        time: '12 menit lalu',
        unread: true,
        href: '/admin/surat',
    },
    {
        id: 'NA-02',
        type: 'iuran',
        title: '5 bukti transfer menunggu verifikasi',
        detail: 'Periode Desember 2026 · total Rp 575.000',
        time: '46 menit lalu',
        unread: true,
        href: '/admin/iuran',
    },
    {
        id: 'NA-03',
        type: 'kependudukan',
        title: 'Pembaruan data keluarga diajukan',
        detail: 'PD-2026-021 · KK 0301 · kelahiran anak',
        time: '2 jam lalu',
        unread: true,
        href: '/admin/kependudukan',
    },
    {
        id: 'NA-04',
        type: 'aduan',
        title: 'Aduan baru: lampu gang padam',
        detail: 'AD-2026-047 · Gang Melati · prioritas sedang',
        time: '3 jam lalu',
        unread: false,
        href: '/admin/aduan',
    },
    {
        id: 'NA-05',
        type: 'bansos',
        title: 'Kuota BPNT tahap 1 diperbarui RW',
        detail: 'Kuota RT-03 menjadi 24 paket · rekap usulan 3 hari lagi',
        time: 'Kemarin',
        unread: false,
        href: '/admin/bansos',
    },
];

export const adminRingkasan = {
    suratBaru: 4,
    suratMenungguRw: 2,
    pengajuanKependudukan: 3,
    verifikasiPembayaran: 5,
    tagihanBelum: 35,
    aduanBaru: 2,
    kandidatBansos: 12,
    agendaMendatang: 3,
};

export const adminNotifikasiWa = [
    { id: 'wa-surat', label: 'Pengajuan surat baru', description: 'Notifikasi setiap warga mengajukan surat.', active: true },
    { id: 'wa-iuran', label: 'Bukti pembayaran iuran', description: 'Ringkasan bukti transfer yang perlu diverifikasi.', active: true },
    { id: 'wa-aduan', label: 'Aduan & laporan lingkungan', description: 'Aduan baru beserta kategori dan lokasi.', active: true },
    { id: 'wa-kependudukan', label: 'Pembaruan data kependudukan', description: 'Pengajuan perubahan KK/anggota keluarga.', active: false },
];
