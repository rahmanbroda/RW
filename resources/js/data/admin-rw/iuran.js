export const iuranKolektifRw = [
    {
        id: 'keamanan-terpadu',
        label: 'Iuran Keamanan Terpadu RW',
        amount: 15000,
        per: 'KK / bulan',
        description: 'Honor satpam terpadu & operasional pos keamanan RW.',
        active: true,
        tone: 'teal',
    },
    {
        id: 'sampah-rw',
        label: 'Pengelolaan Sampah Tingkat RW',
        amount: 10000,
        per: 'KK / bulan',
        description: 'Armada pengangkut & TPS terpadu RW 05.',
        active: true,
        tone: 'emerald',
    },
    {
        id: 'posyandu',
        label: 'Operasional Posyandu RW',
        amount: 5000,
        per: 'KK / bulan',
        description: 'PMT balita, obat-obatan ringan, dan honor kader.',
        active: true,
        tone: 'sky',
    },
    {
        id: 'sosial-rw',
        label: 'Dana Sosial & Kematian RW',
        amount: 5000,
        per: 'KK / bulan',
        description: 'Santunan duka dan bantuan darurat lintas RT.',
        active: false,
        tone: 'violet',
    },
];

export const setoranRt = [
    { rt: 'RT-01', kk: 162, terutang: 4860000, dibayar: 4860000, tanggal: '5 Des 2026', status: 'lunas', bukti: 'bukti-setor-rt01.pdf' },
    { rt: 'RT-02', kk: 148, terutang: 4440000, dibayar: 4440000, tanggal: '5 Des 2026', status: 'lunas', bukti: 'bukti-setor-rt02.pdf' },
    { rt: 'RT-03', kk: 176, terutang: 5280000, dibayar: 5280000, tanggal: '4 Des 2026', status: 'lunas', bukti: 'bukti-setor-rt03.pdf' },
    { rt: 'RT-04', kk: 154, terutang: 4620000, dibayar: 0, tanggal: '—', status: 'terlambat', bukti: null },
    { rt: 'RT-05', kk: 171, terutang: 5130000, dibayar: 5130000, tanggal: '6 Des 2026', status: 'lunas', bukti: 'bukti-setor-rt05.pdf' },
    { rt: 'RT-06', kk: 149, terutang: 4470000, dibayar: 2000000, tanggal: '9 Des 2026', status: 'sebagian', bukti: 'bukti-setor-rt06.pdf' },
    { rt: 'RT-07', kk: 163, terutang: 4890000, dibayar: 4890000, tanggal: '5 Des 2026', status: 'lunas', bukti: 'bukti-setor-rt07.pdf' },
    { rt: 'RT-08', kk: 161, terutang: 4830000, dibayar: 4830000, tanggal: '7 Des 2026', status: 'lunas', bukti: 'bukti-setor-rt08.pdf' },
];

export const iuranRwRingkas = {
    periode: 'Desember 2026',
    totalTerutang: setoranRt.reduce((total, rt) => total + rt.terutang, 0),
    totalDiterima: setoranRt.reduce((total, rt) => total + rt.dibayar, 0),
    rtLunas: setoranRt.filter((rt) => rt.status === 'lunas').length,
    rtBelum: setoranRt.filter((rt) => rt.status !== 'lunas').length,
    totalKk: setoranRt.reduce((total, rt) => total + rt.kk, 0),
};

export const iuranRwTrend = [
    { month: 'Jul', target: 35600000, collected: 32100000 },
    { month: 'Agu', target: 36200000, collected: 34800000 },
    { month: 'Sep', target: 36900000, collected: 35100000 },
    { month: 'Okt', target: 37500000, collected: 36200000 },
    { month: 'Nov', target: 38100000, collected: 37400000 },
    { month: 'Des', target: 38500000, collected: 30470000 },
];

export const konfigurasiIuranRw = {
    tanggalTagih: 'Tanggal 1 setiap bulan',
    jatuhTempo: 'Tanggal 10 setiap bulan',
    metode: ['Transfer bank ke kas RW', 'QRIS kas RW'],
    rekening: { bank: 'BRI', nomor: '0205 0100 2345 301', atasNama: 'Kas RW 05 Sukamaju' },
};
