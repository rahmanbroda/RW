import { rtList } from '@/data/landing';

const statusPerRt = {
    'RT-01': { layanan: 'aktif', admins: 3, iuranCollection: 88, bansosUsulan: 12, setoran: 'lunas', kandidat: 14 },
    'RT-02': { layanan: 'aktif', admins: 3, iuranCollection: 82, bansosUsulan: 10, setoran: 'lunas', kandidat: 11 },
    'RT-03': { layanan: 'aktif', admins: 3, iuranCollection: 95, bansosUsulan: 12, setoran: 'lunas', kandidat: 12 },
    'RT-04': { layanan: 'aktif', admins: 2, iuranCollection: 77, bansosUsulan: 15, setoran: 'terlambat', kandidat: 16 },
    'RT-05': { layanan: 'aktif', admins: 3, iuranCollection: 91, bansosUsulan: 11, setoran: 'lunas', kandidat: 13 },
    'RT-06': { layanan: 'perlu_verifikasi', admins: 2, iuranCollection: 93, bansosUsulan: 9, setoran: 'terlambat', kandidat: 10 },
    'RT-07': { layanan: 'aktif', admins: 3, iuranCollection: 90, bansosUsulan: 13, setoran: 'lunas', kandidat: 12 },
    'RT-08': { layanan: 'aktif', admins: 3, iuranCollection: 73, bansosUsulan: 14, setoran: 'lunas', kandidat: 15 },
};

export const masterRt = rtList.map((rt) => {
    const extra = statusPerRt[rt.code] ?? {};

    return {
        code: rt.code,
        name: rt.name,
        head: rt.head,
        phone: rt.phone,
        wa: rt.phone.replace(/[^0-9]/g, '').replace(/^0/, '62'),
        families: rt.families,
        households: rt.households,
        gangs: rt.code === 'RT-03' ? ['Gang Mawar', 'Gang Melati', 'Jl. Melati III'] : ['Blok A', 'Blok B'],
        ...extra,
    };
});

export const masterRtRingkas = {
    totalRt: masterRt.length,
    layananAktif: masterRt.filter((rt) => rt.layanan === 'aktif').length,
    totalKk: masterRt.reduce((total, rt) => total + rt.families, 0),
    totalJiwa: masterRt.reduce((total, rt) => total + rt.households, 0),
    setoranTerlambat: masterRt.filter((rt) => rt.setoran === 'terlambat').length,
};

export const perubahanWilayah = [
    {
        id: 'PW-2026-004',
        rt: 'RT-06',
        jenis: 'Pemekaran gang',
        usulan: 'Pemekaran Blok A menjadi Gang Kenanga dan Gang Anggrek',
        diajukan: '17 Des 2026',
        status: 'menunggu',
        dampak: 'Jumlah KK tetap, penomoran rumah berubah',
    },
    {
        id: 'PW-2026-003',
        rt: 'RT-08',
        jenis: 'Perubahan kode',
        usulan: 'Penyesuaian kode pos menjadi 16452',
        diajukan: '9 Des 2026',
        status: 'diverifikasi',
        dampak: 'Hanya memengaruhi data alamat surat',
    },
    {
        id: 'PW-2026-002',
        rt: 'RT-02',
        jenis: 'Pengurus baru',
        usulan: 'Pergantian Sekretaris RT-02 dari Hendra ke Dwi',
        diajukan: '28 Nov 2026',
        status: 'diverifikasi',
        dampak: 'Akses Admin RT-02 diperbarui',
    },
];
