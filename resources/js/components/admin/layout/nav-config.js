import {
    Bell,
    CalendarClock,
    ChartColumn,
    ClipboardList,
    FileSignature,
    HandHeart,
    LayoutDashboard,
    Megaphone,
    Settings,
    Users,
    Wallet,
} from 'lucide-react';

export const adminNavGroups = [
    {
        label: 'Utama',
        items: [
            { label: 'Dasbor', href: '/admin', icon: LayoutDashboard, short: 'Dasbor' },
            { label: 'Kependudukan', href: '/admin/kependudukan', icon: Users, short: 'Warga' },
            { label: 'Bantuan Sosial', href: '/admin/bansos', icon: HandHeart, short: 'Bansos' },
        ],
    },
    {
        label: 'Layanan RT',
        items: [
            { label: 'Verifikasi Surat', href: '/admin/surat', icon: FileSignature, short: 'Surat' },
            { label: 'Iuran & Tagihan', href: '/admin/iuran', icon: Wallet, short: 'Iuran' },
            { label: 'Buku Kas RT', href: '/admin/kas', icon: ChartColumn, short: 'Kas' },
        ],
    },
    {
        label: 'Lingkungan',
        items: [
            { label: 'Kegiatan & Ronda', href: '/admin/kegiatan', icon: CalendarClock, short: 'Kegiatan' },
            { label: 'Pengumuman', href: '/admin/pengumuman', icon: Megaphone, short: 'Info' },
            { label: 'Aduan Warga', href: '/admin/aduan', icon: Bell, short: 'Aduan' },
        ],
    },
    {
        label: 'Wilayah',
        items: [{ label: 'Pengaturan RT', href: '/admin/pengaturan', icon: Settings, short: 'Atur' }],
    },
];

export const adminNavItems = adminNavGroups.flatMap((group) => group.items);

export const adminMobileNav = [
    { label: 'Dasbor', href: '/admin', icon: LayoutDashboard },
    { label: 'Surat', href: '/admin/surat', icon: FileSignature },
    { label: 'Iuran', href: '/admin/iuran', icon: Wallet },
    { label: 'Aduan', href: '/admin/aduan', icon: ClipboardList },
    { label: 'Lainnya', href: '/admin/pengaturan', icon: null },
];

export function isAdminPath(current, href) {
    if (href === '/admin') {
        return current === '/admin' || current === '/admin/';
    }

    return current === href || current.startsWith(`${href}/`);
}
