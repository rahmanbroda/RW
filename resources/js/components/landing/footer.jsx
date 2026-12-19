import {
    Camera,
    Clock,
    Globe,
    Landmark,
    Mail,
    MapPin,
    MessageCircle,
    Phone,
    Play,
} from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { rwProfile } from '@/data/landing';

const columns = [
    {
        title: 'Layanan Warga',
        links: [
            'Surat Pengantar Digital',
            'Pembayaran Iuran',
            'Pembaruan Data KK',
            'Laporan Lingkungan',
        ],
    },
    {
        title: 'Transparansi',
        links: ['Buku Kas RW', 'Kas per RT', 'Laporan Bansos', 'Laporan Kegiatan'],
    },
    {
        title: 'Tentang RW',
        links: ['Sejarah & Profil', 'Struktur Pengurus', 'Kontak Ketua RT', 'Visi & Misi'],
    },
];

function LandingFooter() {
    return (
        <footer className="border-t bg-card">
            <div className="container-page py-12">
                <div className="grid gap-10 lg:grid-cols-[1.4fr_2.6fr]">
                    <div>
                        <div className="flex items-center gap-2.5">
                            <span className="grid size-10 place-items-center rounded-2xl bg-brand text-brand-foreground">
                                <Landmark className="size-5" aria-hidden="true" />
                            </span>
                            <div className="leading-tight">
                                <p className="text-sm font-extrabold">{rwProfile.name}</p>
                                <p className="text-[0.875rem] text-muted-foreground">{rwProfile.kelurahan}</p>
                            </div>
                        </div>
                        <p className="mt-4 max-w-sm text-xs leading-relaxed text-muted-foreground">
                            Portal resmi warga {rwProfile.name}. Menghadirkan administrasi, transparansi kas, dan
                            koordinasi lingkungan dalam satu platform terpadu.
                        </p>

                        <ul className="mt-5 space-y-2 text-xs">
                            <li className="flex items-start gap-2 text-muted-foreground">
                                <MapPin className="mt-0.5 size-3.5 shrink-0 text-brand" aria-hidden="true" />
                                <span>
                                    Sekretariat RW 05, Jl. Sukamaju Raya No. 12, {rwProfile.kota} 16454
                                </span>
                            </li>
                            <li className="flex items-center gap-2 text-muted-foreground">
                                <Phone className="size-3.5 shrink-0 text-brand" aria-hidden="true" />
                                <a href="tel:081320001102" className="hover:text-foreground">0813-2000-1102 (Sekretariat)</a>
                            </li>
                            <li className="flex items-center gap-2 text-muted-foreground">
                                <Mail className="size-3.5 shrink-0 text-brand" aria-hidden="true" />
                                <a href="mailto:sekretariat@rw05sukamaju.id" className="hover:text-foreground">
                                    sekretariat@rw05sukamaju.id
                                </a>
                            </li>
                            <li className="flex items-center gap-2 text-muted-foreground">
                                <Clock className="size-3.5 shrink-0 text-brand" aria-hidden="true" />
                                <span>Senin–Sabtu, 08.00–16.00 WIB</span>
                            </li>
                        </ul>

                        <div className="mt-5 flex gap-2">
                            {[
                                { icon: MessageCircle, label: 'WhatsApp RW', href: 'https://wa.me/6281320001199' },
                                { icon: Camera, label: 'Instagram RW', href: '#' },
                                { icon: Globe, label: 'Media sosial RW', href: '#' },
                                { icon: Play, label: 'YouTube RW', href: '#' },
                            ].map(({ icon: Icon, label, href }) => (
                                <a
                                    key={label}
                                    href={href}
                                    aria-label={label}
                                    className="grid size-8 place-items-center rounded-full border bg-background text-muted-foreground transition-colors hover:border-brand hover:text-brand"
                                >
                                    <Icon className="size-3.5" aria-hidden="true" />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="grid gap-8 sm:grid-cols-3">
                        {columns.map((column) => (
                            <div key={column.title}>
                                <p className="text-xs font-extrabold tracking-wide uppercase">{column.title}</p>
                                <ul className="mt-3 space-y-2">
                                    {column.links.map((link) => (
                                        <li key={link}>
                                            <a href="#masuk" className="text-xs text-muted-foreground transition-colors hover:text-foreground">
                                                {link}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>

                <Separator className="my-8" />

                <div className="flex flex-col gap-3 text-[0.875rem] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
                    <p>
                        © {new Date().getFullYear()} {rwProfile.name}. Dikelola oleh Sekretariat RW bersama seluruh RT.
                    </p>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                        <a href="/admin-rw" className="font-semibold text-brand hover:underline">
                            Portal Pengurus RW
                        </a>
                        <a href="/admin" className="font-semibold text-brand hover:underline">
                            Portal Pengurus RT
                        </a>
                        <a href="/warga" className="font-semibold text-brand hover:underline">
                            Portal Warga
                        </a>
                        <a href="#" className="hover:text-foreground">Kebijakan Privasi</a>
                        <a href="#" className="hover:text-foreground">Ketentuan Layanan</a>
                    </div>
                </div>
                <p className="mt-3 text-[0.8125rem] text-muted-foreground/70">
                    Prototipe antarmuka — data pada halaman ini bersifat ilustratif.
                </p>
            </div>
        </footer>
    );
}

export default LandingFooter;
