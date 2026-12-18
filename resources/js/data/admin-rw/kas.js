export const kasRwRingkas = {
    saldo: 48250000,
    masukBulanIni: 34150000,
    keluarBulanIni: 12470000,
    setoranDariRt: 30470000,
    targetTahun: 60000000,
};

export const kasRwTransaksi = [
    { id: 'RW-2201', label: '18 Des 2026', type: 'masuk', category: 'Setoran RT', description: 'Setoran iuran terpadu RT-03', amount: 5280000, ref: 'Bukti setor', nota: 'bukti-setor-rt03.pdf', status: 'verifikasi' },
    { id: 'RW-2200', label: '17 Des 2026', type: 'keluar', category: 'Keamanan', description: 'Honor satpam terpadu Desember (6 orang)', amount: 7200000, ref: 'Nota 021', nota: 'nota-021.jpg', status: 'verifikasi' },
    { id: 'RW-2199', label: '15 Des 2026', type: 'masuk', category: 'Setoran RT', description: 'Setoran iuran terpadu RT-01', amount: 4860000, ref: 'Bukti setor', nota: 'bukti-setor-rt01.pdf', status: 'terverifikasi' },
    { id: 'RW-2198', label: '14 Des 2026', type: 'keluar', category: 'Kebersihan', description: 'Sewa armada angkut sampah RW', amount: 3450000, ref: 'Nota 019', nota: 'nota-019.jpg', status: 'terverifikasi' },
    { id: 'RW-2197', label: '12 Des 2026', type: 'masuk', category: 'Donasi', description: 'Donasi perbaikan lampu jalan lintas RT', amount: 1500000, ref: 'Transfer BRI', nota: 'bukti-transfer.jpg', status: 'terverifikasi' },
    { id: 'RW-2196', label: '10 Des 2026', type: 'keluar', category: 'Operasional', description: 'ATK dan cetak surat RW', amount: 820000, ref: 'Nota 016', nota: 'nota-016.jpg', status: 'terverifikasi' },
    { id: 'RW-2195', label: '8 Des 2026', type: 'keluar', category: 'Sosial', description: 'Santunan duka keluarga RT-05', amount: 1000000, ref: 'Nota 014', nota: 'nota-014.jpg', status: 'terverifikasi' },
];

export const kasRwTren = [
    { month: 'Jul', inflow: 32600000, outflow: 14200000 },
    { month: 'Agu', inflow: 35100000, outflow: 15800000 },
    { month: 'Sep', inflow: 33800000, outflow: 13100000 },
    { month: 'Okt', inflow: 36400000, outflow: 14900000 },
    { month: 'Nov', inflow: 37200000, outflow: 16500000 },
    { month: 'Des', inflow: 34150000, outflow: 12470000 },
];

export const kasRwKategori = [
    { label: 'Keamanan Terpadu', amount: 7200000, tone: 'bg-teal-600' },
    { label: 'Kebersihan & Sampah', amount: 3450000, tone: 'bg-emerald-500' },
    { label: 'Operasional & Sekretariat', amount: 820000, tone: 'bg-sky-500' },
    { label: 'Sosial & Kematian', amount: 1000000, tone: 'bg-rose-400' },
];

export const kasRwPerRt = [
    { rt: 'RT-01', saldo: 6250000, terima: 4860000 },
    { rt: 'RT-02', saldo: 4180000, terima: 4440000 },
    { rt: 'RT-03', saldo: 7920000, terima: 5280000 },
    { rt: 'RT-04', saldo: 3640000, terima: 0 },
    { rt: 'RT-05', saldo: 5680000, terima: 5130000 },
    { rt: 'RT-06', saldo: 4890000, terima: 2000000 },
    { rt: 'RT-07', saldo: 5310000, terima: 4890000 },
    { rt: 'RT-08', saldo: 3960000, terima: 4830000 },
];
