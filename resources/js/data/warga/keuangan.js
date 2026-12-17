import { transparency } from '@/data/landing';

export const tagihanSaatIni = {
    periode: 'Desember 2026',
    jatuhTempo: '31 Desember 2026',
    status: 'belum',
    total: 115000,
    dibayar: 0,
    rincian: [
        { label: 'Iuran Kebersihan', amount: 35000, scope: 'RT-03' },
        { label: 'Iuran Keamanan', amount: 40000, scope: 'RT-03' },
        { label: 'Kas RT', amount: 25000, scope: 'RT-03' },
        { label: 'Iuran Terpadu RW', amount: 15000, scope: 'RW 05' },
    ],
    metode: [
        { id: 'qris', label: 'QRIS', hint: 'Verifikasi otomatis' },
        { id: 'va', label: 'Virtual Account', hint: 'BNI 8808 1234 5678' },
        { id: 'transfer', label: 'Unggah Bukti', hint: 'Diverifikasi bendahara' },
    ],
};

export const riwayatIuran = [
    { id: 'INV-2026-11', periode: 'November 2026', amount: 115000, method: 'QRIS', paidAt: '4 Nov 2026', status: 'lunas', receipt: 'KW-2026-11-0301' },
    { id: 'INV-2026-10', periode: 'Oktober 2026', amount: 115000, method: 'Virtual Account', paidAt: '6 Okt 2026', status: 'lunas', receipt: 'KW-2026-10-0301' },
    { id: 'INV-2026-09', periode: 'September 2026', amount: 110000, method: 'QRIS', paidAt: '3 Sep 2026', status: 'lunas', receipt: 'KW-2026-09-0301' },
    { id: 'INV-2026-08', periode: 'Agustus 2026', amount: 135000, method: 'Transfer manual', paidAt: '9 Agu 2026', status: 'lunas', receipt: 'KW-2026-08-0301' },
    { id: 'INV-2026-07', periode: 'Juli 2026', amount: 110000, method: 'QRIS', paidAt: '5 Jul 2026', status: 'lunas', receipt: 'KW-2026-07-0301' },
    { id: 'INV-2026-06', periode: 'Juni 2026', amount: 110000, method: 'QRIS', paidAt: '2 Jun 2026', status: 'lunas', receipt: 'KW-2026-06-0301' },
];

export const tunggakan = { jumlahBulan: 0, total: 0, periodeTerakhir: 'Desember 2026' };

const kasRt = transparency.rtCash.find((item) => item.code === 'RT-03');

export const kasSummary = {
    rt: kasRt ?? { code: 'RT-03', balance: 7920000, paid: 168, total: 176 },
    rw: {
        balance: transparency.rwCash,
        inflow: transparency.rwInflow,
        outflow: transparency.rwOutflow,
        target: transparency.rwTarget,
        paidHouseholds: transparency.paidHouseholds,
        totalHouseholds: transparency.totalHouseholds,
    },
    trend: transparency.monthlyTrend,
    categories: transparency.categories,
    rtCash: transparency.rtCash,
};

export const kasTransaksi = [
    { id: 'TX-1201', date: '16 Des 2026', type: 'masuk', category: 'Iuran warga', description: 'Iuran Desember · KK 0122', amount: 115000, ref: 'QRIS' },
    { id: 'TX-1200', date: '15 Des 2026', type: 'masuk', category: 'Iuran warga', description: 'Iuran Desember · KK 0145', amount: 115000, ref: 'QRIS' },
    { id: 'TX-1199', date: '14 Des 2026', type: 'keluar', category: 'Kebersihan', description: 'Upah petugas angkut sampah RT-03', amount: 900000, ref: 'Nota 114' },
    { id: 'TX-1198', date: '12 Des 2026', type: 'masuk', category: 'Donasi', description: 'Donasi perbaikan lampu gang', amount: 500000, ref: 'Transfer' },
    { id: 'TX-1197', date: '10 Des 2026', type: 'keluar', category: 'Fasilitas', description: 'Beli 6 lampu LED gang Mawar', amount: 420000, ref: 'Nota 111' },
    { id: 'TX-1196', date: '08 Des 2026', type: 'masuk', category: 'Setoran ke RW', description: 'Kontribusi terpadu RW Desember', amount: 250000, ref: 'Bukti setor' },
    { id: 'TX-1195', date: '05 Des 2026', type: 'masuk', category: 'Iuran warga', description: 'Iuran Desember · KK 0108', amount: 115000, ref: 'Virtual Account' },
];
