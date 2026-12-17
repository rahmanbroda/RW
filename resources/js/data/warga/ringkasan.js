import { agendaWarga, rondaSchedule } from './kegiatan';
import { aduanList, aduanRingkas } from './komunikasi';

export const quickActions = [
    { label: 'Ajukan Surat', hint: '6 jenis surat', icon: 'file-plus-2', href: '/warga/surat', tone: 'brand' },
    { label: 'Bayar Iuran', hint: 'Sisa Rp 115.000', icon: 'wallet', href: '/warga/iuran', tone: 'emerald' },
    { label: 'Lihat Kas', hint: 'Transparansi RT & RW', icon: 'chart-column', href: '/warga/keuangan', tone: 'sky' },
    { label: 'Buat Aduan', hint: 'Lapor fasilitas', icon: 'megaphone', href: '/warga/aduan', tone: 'amber' },
];

export const ringkasanWarga = {
    suratAktif: 1,
    tagihanBelum: 115000,
    kegiatanMendatang: agendaWarga.filter((item) => item.attending !== false).length,
    aduanTerbuka: aduanRingkas.diproses,
    notifikasiBaru: 3,
    aduanTotal: aduanList.length,
    myRondaShift: rondaSchedule.myShift,
};
