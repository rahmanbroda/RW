import {
    Bell,
    Building2,
    CalendarClock,
    ChartColumn,
    FileSignature,
    HandHeart,
    LayoutDashboard,
    Megaphone,
    Settings,
    Users,
    Wallet,
} from 'lucide-react';

export const adminRwNavGroups = [
    {
        label: 'Konsolidasi',
        items: [
            { label: 'Dasbor RW', href: '/admin-rw', icon: LayoutDashboard, short: 'Dasbor' },
            { label: 'Master Data RT', href: '/admin-rw/rt', icon: Building2, short: 'Master RT' },
            { label: 'Demografi Multi-RT', href: '/admin-rw/kependudukan', icon: Users, short: 'Demografi' },
        ],
    },
    {
        label: 'Layanan RW',
        items: [
            { label: 'Pengesahan Surat', href: '/admin-rw/surat', icon: FileSignature, short: 'Surat' },
            { label: 'Iuran Kolektif RW', href: '/admin-rw/iuran', icon: Wallet, short: 'Iuran' },
            { label: 'Buku Kas RW', href: '/admin-rw/kas', icon: ChartColumn, short: 'Kas' },
        ],
    },
    {
        label: 'Program',
        items: [
            { label: 'Konsolidasi Bansos', href: '/admin-rw/bansos', icon: HandHeart, short: 'Bansos' },
            { label: 'Kegiatan Lintas RT', href: '/admin-rw/kegiatan', icon: CalendarClock, short: 'Kegiatan' },
            { label: 'Pengumuman RW', href: '/admin-rw/pengumuman', icon: Megaphone, short: 'Info' },
            { label: 'Aduan Lintas RT', href: '/admin-rw/aduan', icon: Bell, short: 'Aduan' },
        ],
    },
    {
        label: 'Organisasi',
        items: [{ label: 'Pengaturan RW', href: '/admin-rw/pengaturan', icon: Settings, short: 'Atur' }],
    },
];

export const adminRwNavItems = adminRwNavGroups.flatMap((group) => group.items);

export const adminRwMobileNav = [
    { label: 'Dasbor', href: '/admin-rw', icon: LayoutDashboard },
    { label: 'Surat', href: '/admin-rw/surat', icon: FileSignature },
    { label: 'Setoran', href: '/admin-rw/iuran', icon: Wallet },
    { label: 'Bansos', href: '/admin-rw/bansos', icon: HandHeart },
    { label: 'Lainnya', href: '/admin-rw/pengaturan', icon: null },
];

export function isAdminRwPath(current, href) {
    if (href === '/admin-rw') {
        return current === '/admin-rw' || current === '/admin-rw/';
    }

    return current === href || current.startsWith(`${href}/`);
}
