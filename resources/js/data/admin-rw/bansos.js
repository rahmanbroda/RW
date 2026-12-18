export const bansosProgramRw = [
    {
        id: 'PKH',
        label: 'PKH',
        full: 'Program Keluarga Harapan',
        kuota: 62,
        usulanRt: 68,
        disetujui: 62,
        distribusi: 54,
        anggaran: 93000000,
        tone: 'violet',
        periode: 'Triwulan IV 2026',
        sumber: 'Kementerian Sosial',
    },
    {
        id: 'BPNT',
        label: 'BPNT',
        full: 'Bantuan Pangan Non Tunai',
        kuota: 96,
        usulanRt: 104,
        disetujui: 96,
        distribusi: 88,
        anggaran: 19200000,
        tone: 'emerald',
        periode: 'Desember 2026',
        sumber: 'Kementerian Sosial',
    },
    {
        id: 'BLT',
        label: 'BLT RW',
        full: 'Bantuan Tunai Swadaya RW',
        kuota: 24,
        usulan: 0,
        usulanRt: 28,
        disetujui: 24,
        distribusi: 24,
        anggaran: 9600000,
        tone: 'amber',
        periode: 'Dana swadaya RW 05',
        sumber: 'Kas RW 05',
    },
];

export const usulanPerRt = [
    { rt: 'RT-01', usulan: 12, disetujui: 10, alokasi: 'PKH 4 · BPNT 5 · BLT 1', catatan: 'Sesuai verifikasi lapangan' },
    { rt: 'RT-02', usulan: 10, disetujui: 9, alokasi: 'PKH 3 · BPNT 5 · BLT 1', catatan: 'Sesuai verifikasi lapangan' },
    { rt: 'RT-03', usulan: 12, disetujui: 12, alokasi: 'PKH 5 · BPNT 5 · BLT 2', catatan: 'Lengkap dengan foto rumah' },
    { rt: 'RT-04', usulan: 15, disetujui: 11, alokasi: 'PKH 4 · BPNT 5 · BLT 2', catatan: '4 usulan menunggu dokumen' },
    { rt: 'RT-05', usulan: 11, disetujui: 11, alokasi: 'PKH 4 · BPNT 5 · BLT 2', catatan: 'Sesuai verifikasi lapangan' },
    { rt: 'RT-06', usulan: 9, disetujui: 8, alokasi: 'PKH 3 · BPNT 3 · BLT 2', catatan: '1 usulan ganda terdeteksi' },
    { rt: 'RT-07', usulan: 13, disetujui: 12, alokasi: 'PKH 5 · BPNT 4 · BLT 3', catatan: 'Sesuai verifikasi lapangan' },
    { rt: 'RT-08', usulan: 14, disetujui: 13, alokasi: 'PKH 5 · BPNT 5 · BLT 3', catatan: 'Lengkap dengan foto rumah' },
];

export const bansosRwRingkas = {
    totalUsulan: usulanPerRt.reduce((total, rt) => total + rt.usulan, 0),
    totalDisetujui: usulanPerRt.reduce((total, rt) => total + rt.disetujui, 0),
    totalKuota: bansosProgramRw.reduce((total, program) => total + program.kuota, 0),
    totalAnggaran: bansosProgramRw.reduce((total, program) => total + program.anggaran, 0),
    programAktif: bansosProgramRw.length,
};

export const distribusiRw = [
    { id: 'DS-RW-042', rt: 'RT-01', kk: 'KK-0108', nama: 'Hj. Sumarni', program: 'BPNT', jenis: 'Paket sembako 10 kg', tanggal: '16 Des 2026', status: 'tersalurkan' },
    { id: 'DS-RW-041', rt: 'RT-03', kk: 'KK-0302', nama: 'Sutardi', program: 'PKH', jenis: 'Rp 1.500.000', tanggal: '12 Des 2026', status: 'tersalurkan' },
    { id: 'DS-RW-040', rt: 'RT-05', kk: 'KK-0521', nama: 'Wahyu Saputra', program: 'BLT', jenis: 'Rp 400.000', tanggal: '11 Des 2026', status: 'tersalurkan' },
    { id: 'DS-RW-039', rt: 'RT-08', kk: 'KK-0812', nama: 'Endang Suryani', program: 'BPNT', jenis: 'Paket sembako 10 kg', tanggal: '10 Des 2026', status: 'menunggu_verifikasi' },
    { id: 'DS-RW-038', rt: 'RT-04', kk: 'KK-0415', nama: 'Tono Wijaya', program: 'PKH', jenis: 'Rp 1.500.000', tanggal: '9 Des 2026', status: 'tersalurkan' },
];

export const peringatanBansos = [
    { label: 'Usulan ganda terdeteksi', value: 3, detail: 'KK yang sama diusulkan 2 RT berbeda', tone: 'rose' },
    { label: 'Dokumen belum lengkap', value: 4, detail: 'Menunggu foto kondisi rumah', tone: 'amber' },
    { label: 'Melebihi kuota', value: 6, detail: 'Usulan RT-04 & RT-08 melampaui alokasi', tone: 'violet' },
];
