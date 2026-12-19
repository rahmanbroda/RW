import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

const rwPillConfig = {
    menunggu: { label: 'Menunggu', className: 'bg-amber-100 text-amber-800' },
    menunggu_rw: { label: 'Menunggu RW', className: 'bg-violet-100 text-violet-700' },
    menunggu_verifikasi: { label: 'Menunggu verifikasi', className: 'bg-amber-100 text-amber-800' },
    diverifikasi: { label: 'Diverifikasi', className: 'bg-emerald-100 text-emerald-700' },
    terverifikasi: { label: 'Terverifikasi', className: 'bg-emerald-100 text-emerald-700' },
    terkirim: { label: 'Terkirim', className: 'bg-emerald-100 text-emerald-700' },
    tersalurkan: { label: 'Tersalurkan', className: 'bg-emerald-100 text-emerald-700' },
    disetujui: { label: 'Disetujui', className: 'bg-emerald-100 text-emerald-700' },
    selesai: { label: 'Selesai', className: 'bg-emerald-100 text-emerald-700' },
    lunas: { label: 'Lunas', className: 'bg-emerald-100 text-emerald-700' },
    sebagian: { label: 'Sebagian', className: 'bg-amber-100 text-amber-800' },
    terlambat: { label: 'Terlambat', className: 'bg-red-100 text-red-700' },
    ditolak: { label: 'Ditolak', className: 'bg-red-100 text-red-700' },
    aktif: { label: 'Aktif', className: 'bg-emerald-100 text-emerald-700' },
    perlu_verifikasi: { label: 'Perlu verifikasi', className: 'bg-amber-100 text-amber-800' },
    mendatang: { label: 'Mendatang', className: 'bg-sky-100 text-sky-700' },
    berlangsung: { label: 'Berlangsung', className: 'bg-violet-100 text-violet-700' },
    baru: { label: 'Baru', className: 'bg-rose-100 text-rose-700' },
    diproses: { label: 'Diproses', className: 'bg-sky-100 text-sky-700' },
    draft: { label: 'Draft', className: 'bg-muted text-muted-foreground' },
    tinggi: { label: 'Tinggi', className: 'bg-red-100 text-red-700' },
    sedang: { label: 'Sedang', className: 'bg-amber-100 text-amber-800' },
    rendah: { label: 'Rendah', className: 'bg-muted text-muted-foreground' },
    sangat_aktif: { label: 'Sangat aktif', className: 'bg-emerald-100 text-emerald-700' },
    cukup: { label: 'Cukup', className: 'bg-sky-100 text-sky-700' },
    perlu_dorongan: { label: 'Perlu dorongan', className: 'bg-amber-100 text-amber-800' },
};

function RwStatusPill({ status, className }) {
    const config = rwPillConfig[status] ?? { label: status, className: 'bg-muted text-muted-foreground' };

    return (
        <Badge className={cn('border-transparent text-[0.8125rem] font-bold', config.className, className)}>
            {config.label}
        </Badge>
    );
}

function RtTag({ children, className }) {
    return (
        <Badge variant="secondary" className={cn('font-mono text-[0.75rem] tracking-tight', className)}>
            {children}
        </Badge>
    );
}

function TargetScopeTag({ scope }) {
    const map = {
        semua_warga: { label: 'Seluruh warga', className: 'bg-teal-100 text-teal-800' },
        pengurus_rt: { label: 'Ketua RT', className: 'bg-violet-100 text-violet-700' },
        pengurus_rw: { label: 'Pengurus RW', className: 'bg-sky-100 text-sky-700' },
    };
    const config = map[scope] ?? map.semua_warga;

    return (
        <Badge className={cn('border-transparent text-[0.75rem] font-bold', config.className)}>
            {config.label}
        </Badge>
    );
}

function KpiRow({ items, className }) {
    return (
        <ul className={cn('grid gap-2 sm:grid-cols-2 lg:grid-cols-4', className)}>
            {items.map((item) => (
                <li key={item.label} className="rounded-2xl border bg-background/60 p-3">
                    <p className="text-[0.75rem] font-semibold text-muted-foreground">{item.label}</p>
                    <p className="mt-0.5 font-display text-lg font-extrabold tabular-nums">{item.value}</p>
                    {item.hint ? (
                        <p className="text-[0.75rem] text-muted-foreground">{item.hint}</p>
                    ) : null}
                </li>
            ))}
        </ul>
    );
}

export { RwStatusPill, RtTag, TargetScopeTag, KpiRow, rwPillConfig };
