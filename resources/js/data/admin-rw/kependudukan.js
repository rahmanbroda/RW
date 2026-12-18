import { rtList } from '@/data/landing';

const demografiPerRt = {
    'RT-01': { laki: 238, perempuan: 243, balita: 41, anak: 90, produktif: 315, lansia: 35, kontrak: 52, kos: 6, kk: 162 },
    'RT-02': { laki: 221, perempuan: 226, balita: 38, anak: 84, produktif: 293, lansia: 32, kontrak: 47, kos: 5, kk: 148 },
    'RT-03': { laki: 258, perempuan: 254, balita: 44, anak: 96, produktif: 334, lansia: 38, kontrak: 41, kos: 7, kk: 176 },
    'RT-04': { laki: 229, perempuan: 234, balita: 39, anak: 87, produktif: 303, lansia: 34, kontrak: 58, kos: 9, kk: 154 },
    'RT-05': { laki: 246, perempuan: 252, balita: 43, anak: 92, produktif: 323, lansia: 40, kontrak: 34, kos: 4, kk: 171 },
    'RT-06': { laki: 214, perempuan: 222, balita: 36, anak: 81, produktif: 285, lansia: 34, kontrak: 22, kos: 5, kk: 149 },
    'RT-07': { laki: 233, perempuan: 239, balita: 40, anak: 88, produktif: 308, lansia: 36, kontrak: 31, kos: 4, kk: 163 },
    'RT-08': { laki: 247, perempuan: 256, balita: 45, anak: 94, produktif: 326, lansia: 38, kontrak: 43, kos: 4, kk: 161 },
};

export const demografiMultiRt = rtList.map((rt) => {
    const d = demografiPerRt[rt.code];

    return {
        code: rt.code,
        name: rt.name,
        head: rt.head,
        kk: d.kk,
        jiwa: d.laki + d.perempuan,
        laki: d.laki,
        perempuan: d.perempuan,
        balita: d.balita,
        anak: d.anak,
        produktif: d.produktif,
        lansia: d.lansia,
        kontrak: d.kontrak,
        kos: d.kos,
        rasioTanggungan: Math.round(((d.balita + d.anak + d.lansia) / d.produktif) * 100),
    };
});

export const demografiAgregat = {
    totalKk: demografiMultiRt.reduce((total, rt) => total + rt.kk, 0),
    totalJiwa: demografiMultiRt.reduce((total, rt) => total + rt.jiwa, 0),
    totalLaki: demografiMultiRt.reduce((total, rt) => total + rt.laki, 0),
    totalPerempuan: demografiMultiRt.reduce((total, rt) => total + rt.perempuan, 0),
    totalBalita: demografiMultiRt.reduce((total, rt) => total + rt.balita, 0),
    totalAnak: demografiMultiRt.reduce((total, rt) => total + rt.anak, 0),
    totalProduktif: demografiMultiRt.reduce((total, rt) => total + rt.produktif, 0),
    totalLansia: demografiMultiRt.reduce((total, rt) => total + rt.lansia, 0),
    totalKontrak: demografiMultiRt.reduce((total, rt) => total + rt.kontrak, 0),
    totalKos: demografiMultiRt.reduce((total, rt) => total + rt.kos, 0),
};

export const usiaAgregat = [
    { label: '0–5 tahun (balita)', value: demografiAgregat.totalBalita, tone: 'bg-amber-500' },
    { label: '6–17 tahun (anak)', value: demografiAgregat.totalAnak, tone: 'bg-emerald-500' },
    { label: '18–59 tahun (produktif)', value: demografiAgregat.totalProduktif, tone: 'bg-teal-600' },
    { label: '≥ 60 tahun (lansia)', value: demografiAgregat.totalLansia, tone: 'bg-violet-500' },
];

export const genderAgregat = [
    { label: 'Laki-laki', value: demografiAgregat.totalLaki, tone: 'bg-sky-500' },
    { label: 'Perempuan', value: demografiAgregat.totalPerempuan, tone: 'bg-rose-400' },
];
