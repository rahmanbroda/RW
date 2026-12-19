import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

const toneStyles = {
    brand: 'bg-brand-soft text-brand',
    emerald: 'bg-emerald-100 text-emerald-700',
    sky: 'bg-sky-100 text-sky-700',
    amber: 'bg-amber-100 text-amber-700',
    rose: 'bg-rose-100 text-rose-700',
    violet: 'bg-violet-100 text-violet-700',
};

function StatTile({ icon: Icon, label, value, hint, tone = 'brand', className }) {
    return (
        <div className={cn('rounded-2xl border bg-card p-4 shadow-xs', className)}>
            <div className="flex items-start justify-between gap-2">
                <span className={cn('grid size-9 shrink-0 place-items-center rounded-xl', toneStyles[tone])}>
                    <Icon className="size-4" aria-hidden="true" />
                </span>
                {hint ? <Badge variant="secondary" className="text-[0.8125rem]">{hint}</Badge> : null}
            </div>
            <p className="mt-3 font-display text-xl font-extrabold tracking-tight tabular-nums">{value}</p>
            <p className="mt-0.5 text-[0.875rem] leading-snug text-muted-foreground">{label}</p>
        </div>
    );
}

function PageHeader({ eyebrow, title, description, action, children }) {
    return (
        <div className="flex flex-col gap-4 rounded-3xl border bg-card p-5 shadow-xs sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="min-w-0">
                {eyebrow ? (
                    <Badge variant="soft" className="mb-2 px-2.5 py-0.5 text-[0.8125rem] tracking-wide uppercase">
                        {eyebrow}
                    </Badge>
                ) : null}
                <h2 className="text-lg font-extrabold sm:text-xl">{title}</h2>
                {description ? (
                    <p className="mt-1 max-w-2xl text-xs leading-relaxed text-muted-foreground sm:text-sm">
                        {description}
                    </p>
                ) : null}
                {children}
            </div>
            {action ? <div className="flex shrink-0 flex-wrap gap-2">{action}</div> : null}
        </div>
    );
}

function Progress({ value, className, tone = 'brand' }) {
    const barTone = {
        brand: 'bg-gradient-to-r from-teal-700 to-emerald-500',
        emerald: 'bg-emerald-500',
        amber: 'bg-amber-500',
        sky: 'bg-sky-500',
    };

    return (
        <div
            role="progressbar"
            aria-valuenow={Math.min(value, 100)}
            aria-valuemin={0}
            aria-valuemax={100}
            className={cn('h-2 overflow-hidden rounded-full bg-muted', className)}
        >
            <div className={cn('h-full rounded-full', barTone[tone])} style={{ width: `${Math.min(value, 100)}%` }} />
        </div>
    );
}

const statusConfig = {
    lunas: { label: 'Lunas', className: 'bg-emerald-100 text-emerald-700' },
    belum: { label: 'Belum bayar', className: 'bg-amber-100 text-amber-800' },
    menunggu: { label: 'Menunggu', className: 'bg-sky-100 text-sky-700' },
    menunggu_rt: { label: 'Menunggu RT', className: 'bg-sky-100 text-sky-700' },
    menunggu_rw: { label: 'Menunggu RW', className: 'bg-violet-100 text-violet-700' },
    proses: { label: 'Diproses', className: 'bg-sky-100 text-sky-700' },
    diproses: { label: 'Diproses', className: 'bg-sky-100 text-sky-700' },
    verifikasi_rt: { label: 'Verifikasi RT', className: 'bg-sky-100 text-sky-700' },
    dalam_rekap: { label: 'Dalam rekap RW', className: 'bg-violet-100 text-violet-700' },
    usulan: { label: 'Diusulkan', className: 'bg-amber-100 text-amber-800' },
    terdaftar: { label: 'Terdaftar', className: 'bg-emerald-100 text-emerald-700' },
    selesai: { label: 'Selesai', className: 'bg-emerald-100 text-emerald-700' },
    ditolak: { label: 'Ditolak', className: 'bg-red-100 text-red-700' },
    menunggu_rw_pengesahan: { label: 'Menunggu RW', className: 'bg-violet-100 text-violet-700' },
};

function StatusBadge({ status, className }) {
    const config = statusConfig[status] ?? { label: status, className: 'bg-muted text-muted-foreground' };

    return (
        <Badge className={cn('border-transparent text-[0.8125rem] font-bold', config.className, className)}>
            {config.label}
        </Badge>
    );
}

export { StatTile, PageHeader, Progress, StatusBadge, toneStyles, statusConfig };