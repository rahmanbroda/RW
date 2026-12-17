export const bansosPrograms = [
    { id: 'PKH', label: 'PKH', full: 'Program Keluarga Harapan', quota: 3, status: 'terdaftar' },
    { id: 'BPNT', label: 'BPNT', full: 'Bantuan Pangan Non Tunai', quota: 2, status: 'terdaftar' },
    { id: 'BLT', label: 'BLT RW', full: 'Bantuan Tunai Swadaya RW', quota: 1, status: 'usulan' },
];

export const bansosRiwayat = [
    { id: 'BS-2026-31', program: 'BPNT', period: 'Desember 2026', amount: 'Paket sembako 10 kg', receivedAt: '12 Des 2026', officer: 'Bendahara RT-03', verified: true },
    { id: 'BS-2026-18', program: 'PKH', period: 'Triwulan IV 2026', amount: 'Rp 1.500.000', receivedAt: '28 Nov 2026', officer: 'Bank Himbara', verified: true },
    { id: 'BS-2026-09', program: 'BPNT', period: 'November 2026', amount: 'Paket sembako 10 kg', receivedAt: '14 Nov 2026', officer: 'Bendahara RT-03', verified: true },
    { id: 'BS-2026-04', program: 'PKH', period: 'Triwulan III 2026', amount: 'Rp 1.500.000', receivedAt: '26 Agu 2026', officer: 'Bank Himbara', verified: true },
];

export const bansosStatus = {
    kategori: 'Usulan penerima',
    status: 'dalam_rekap',
    lastReview: '10 Des 2026',
    note: 'Usulan sedang direkap Admin RW bersama kuota program tahap 1 tahun 2027.',
};
