import { rwProfile, rtList, orgStructure } from '@/data/landing';

export const adminRwPengurus = {
    id: 'P-RW05-01',
    name: 'H. Sutrisno, S.E.',
    initials: 'HS',
    role: 'Ketua RW',
    rw: rwProfile.name,
    scope: `${rtList.length} RT · 1.284 KK · 4.312 jiwa`,
    phone: '0813-2000-1102',
    wa: '6281320001102',
    email: 'ketua@rw05sukamaju.id',
    kelurahan: rwProfile.kelurahan,
    kecamatan: rwProfile.kecamatan,
    kota: rwProfile.kota,
    lastLogin: 'Hari ini, 06.15 WIB',
    verified: true,
};

export const rwProfil = {
    name: rwProfile.name,
    tagline: rwProfile.tagline,
    established: rwProfile.established,
    kelurahan: rwProfile.kelurahan,
    kecamatan: rwProfile.kecamatan,
    kota: rwProfile.kota,
    sekretariat: 'Jl. Melati I No. 2, Balai RW 05',
    layanan: 'Senin–Sabtu, 08.00–16.00 WIB',
    bank: { nama: 'BRI', nomor: '0205 0100 2345 301', atasNama: 'Kas RW 05 Sukamaju' },
    totalRt: rtList.length,
    totalKk: 1284,
    totalJiwa: 4312,
    totalRumah: 1258,
    kontrak: 268,
    kos: 44,
};

export const rwPengurusInti = orgStructure.rw.map((person) => ({
    role: person.role,
    name: person.name,
    initials: person.initials,
    phone: '0813-2000-1102',
}));

export const rwSeksi = orgStructure.sections.map((section, index) => ({
    name: section.name,
    coordinator: section.coordinator,
    phone: `0813-2000-11${String(10 + index).padStart(2, '0')}`,
}));

export const notifikasiRw = [
    {
        id: 'NR-01',
        type: 'surat',
        title: '3 surat menunggu pengesahan RW',
        detail: 'SKD RT-02, SKTM RT-05, N1–N4 RT-07',
        time: '18 menit lalu',
        unread: true,
        href: '/admin-rw/surat',
    },
    {
        id: 'NR-02',
        type: 'iuran',
        title: 'Setoran iuran terpadu belum lengkap',
        detail: 'RT-04 & RT-06 belum menyetor periode Desember',
        time: '1 jam lalu',
        unread: true,
        href: '/admin-rw/iuran',
    },
    {
        id: 'NR-03',
        type: 'bansos',
        title: 'Rekap usulan bansos dari 8 RT diterima',
        detail: 'Total 96 usulan · kuota tahap 1 sebanyak 62',
        time: '3 jam lalu',
        unread: true,
        href: '/admin-rw/bansos',
    },
    {
        id: 'NR-04',
        type: 'kependudukan',
        title: 'RT-06 mengajukan pemekaran 2 gang',
        detail: 'Usulan perubahan wilayah cakupan RT',
        time: 'Kemarin',
        unread: false,
        href: '/admin-rw/rt',
    },
    {
        id: 'NR-05',
        type: 'kegiatan',
        title: 'Rapat pleno RW dijadwalkan 10 Januari',
        detail: 'Undangan telah dikirim ke 8 Ketua RT',
        time: '2 hari lalu',
        unread: false,
        href: '/admin-rw/kegiatan',
    },
];

export const rwRingkasan = {
    suratMenunggu: 3,
    setoranKurang: 2,
    usulanBansos: 96,
    agendaMendatang: 4,
    kkAktif: 1204,
    kkMenunggak: 80,
};
