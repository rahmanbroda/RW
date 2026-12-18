export const kasAdminRingkas = {
    saldo: 7920000,
    masukBulanIni: 10580000,
    keluarBulanIni: 4180000,
    setoranRw: 2500000,
    targetIuran: 20240000,
    terkumpul: 16215000,
};

export const kasAdminTransaksi = [
    { id: 'TX-1201', date: '2026-12-18', label: '18 Des 2026', type: 'masuk', category: 'Iuran warga', description: 'Iuran Desember · KK 0122', amount: 115000, ref: 'Transfer BNI', nota: 'bukti-transfer.jpg', status: 'terverifikasi' },
    { id: 'TX-1200', date: '2026-12-17', label: '17 Des 2026', type: 'masuk', category: 'Iuran warga', description: 'Iuran Desember · KK 0145', amount: 115000, ref: 'Transfer BNI', nota: 'bukti-transfer.jpg', status: 'terverifikasi' },
    { id: 'TX-1199', date: '2026-12-14', label: '14 Des 2026', type: 'keluar', category: 'Kebersihan', description: 'Upah petugas angkut sampah RT-03', amount: 900000, ref: 'Nota 114', nota: 'nota-114.jpg', status: 'verifikasi' },
    { id: 'TX-1198', date: '2026-12-12', label: '12 Des 2026', type: 'masuk', category: 'Donasi', description: 'Donasi perbaikan lampu gang', amount: 500000, ref: 'Transfer BNI', nota: 'bukti-transfer.jpg', status: 'verifikasi' },
    { id: 'TX-1197', date: '2026-12-10', label: '10 Des 2026', type: 'keluar', category: 'Fasilitas', description: 'Beli 6 lampu LED gang Mawar', amount: 420000, ref: 'Nota 111', nota: 'nota-111.jpg', status: 'verifikasi' },
    { id: 'TX-1196', date: '2026-12-08', label: '08 Des 2026', type: 'keluar', category: 'Setoran RW', description: 'Kontribusi terpadu RW Desember', amount: 2500000, ref: 'Bukti setor', nota: 'bukti-setor.jpg', status: 'verifikasi' },
    { id: 'TX-1195', date: '2026-12-05', label: '05 Des 2026', type: 'masuk', category: 'Iuran warga', description: 'Iuran Desember · KK 0108', amount: 115000, ref: 'Transfer BNI', nota: 'bukti-transfer.jpg', status: 'verifikasi' },
];

export const kasAdminMutasiTren = [
    { month: 'Jul', inflow: 14600000, outflow: 11200000 },
    { month: 'Agu', inflow: 16800000, outflow: 13900000 },
    { month: 'Sep', inflow: 15900000, outflow: 12400000 },
    { month: 'Okt', inflow: 17200000, outflow: 13800000 },
    { month: 'Nov', inflow: 16400000, outflow: 15100000 },
    { month: 'Des', inflow: 10580000, outflow: 4180000 },
];

export const kasKategori = [
    { label: 'Operasional & Sekretariat', amount: 1420000, tone: 'bg-teal-600' },
    { label: 'Kebersihan & Sampah', amount: 1800000, tone: 'bg-emerald-500' },
    { label: 'Fasilitas & Perbaikan', amount: 640000, tone: 'bg-amber-500' },
    { label: 'Sosial & Kematian', amount: 320000, tone: 'bg-rose-400' },
];
