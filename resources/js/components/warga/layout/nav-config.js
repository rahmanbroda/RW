import {
    Bell,
    ChartColumn,
    ClipboardList,
    FilePlus2,
    HandHeart,
    LayoutDashboard,
    Megaphone,
    Settings,
    Users,
    Wallet,
} from 'lucide-react';

export const wargaNavGroups = [
    {
        label: 'Utama',
        items: [
            { label: 'Dasbor', href: '/warga', icon: LayoutDashboard, short: 'Dasbor' },
            { label: 'Data Keluarga', href: '/warga/keluarga', icon: Users, short: 'Keluarga' },
            { label: 'Bantuan Sosial', href: '/warga/bansos', icon: HandHeart, short: 'Bansos' },
        ],
    },
    {
        label: 'Layanan',
        items: [
            { label: 'Surat Pengantar', href: '/warga/surat', icon: FilePlus2, short: 'Surat' },
            { label: 'Iuran & Tagihan', href: '/warga/iuran', icon: Wallet, short: 'Iuran' },
            { label: 'Transparansi Kas', href: '/warga/keuangan', icon: ChartColumn, short: 'Kas' },
        ],
    },
    {
        label: 'Lingkungan',
        items: [
            { label: 'Kegiatan & Ronda', href: '/warga/kegiatan', icon: ClipboardList, short: 'Kegiatan' },
            { label: 'Pengumuman', href: '/warga/pengumuman', icon: Megaphone, short: 'Info' },
            { label: 'Aduan Warga', href: '/warga/aduan', icon: Bell, short: 'Aduan' },
        ],
    },
    {
        label: 'Akun',
        items: [{ label: 'Profil & Keamanan', href: '/warga/profil', icon: Settings, short: 'Profil' }],
    },
];

export const wargaNavItems = wargaNavGroups.flatMap((group) => group.items);

export const wargaMobileNav = [
    { label: 'Dasbor', href: '/warga', icon: LayoutDashboard },
    { label: 'Surat', href: '/warga/surat', icon: FilePlus2 },
    { label: 'Iuran', href: '/warga/iuran', icon: Wallet },
    { label: 'Kegiatan', href: '/warga/kegiatan', icon: ClipboardList },
];

export function isActivePath(current, href) {
    if (href === '/warga') {
        return current === '/warga' || current === '/warga/';
    }

    return current === href || current.startsWith(`${href}/`);
}
