import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

const pillConfig = {
    menunggu: { label: 'Menunggu', className: 'bg-amber-100 text-amber-800' },
    menunggu_rt: { label: 'Menunggu RT', className: 'bg-sky-100 text-sky-700' },
    menunggu_rw: { label: 'Menunggu RW', className: 'bg-violet-100 text-violet-700' },
    baru: { label: 'Baru', className: 'bg-rose-100 text-rose-700' },
    diproses: { label: 'Diproses', className: 'bg-sky-100 text-sky-700' },
    diverifikasi: { label: 'Diverifikasi', className: 'bg-emerald-100 text-emerald-700' },
    terverifikasi: { label: 'Terverifikasi', className: 'bg-emerald-100 text-emerald-700' },
    disetujui: { label: 'Disetujui', className: 'bg-emerald-100 text-emerald-700' },
    selesai: { label: 'Selesai', className: 'bg-emerald-100 text-emerald-700' },
    ditolak: { label: 'Ditolak', className: 'bg-red-100 text-red-700' },
    terkirim: { label: 'Terkirim', className: 'bg-emerald-100 text-emerald-700' },
    draft: { label: 'Draft', className: 'bg-muted text-muted-foreground' },
    mendatang: { label: 'Mendatang', className: 'bg-sky-100 text-sky-700' },
    terjadwal: { label: 'Terjadwal', className: 'bg-violet-100 text-violet-700' },
    lengkap: { label: 'Lengkap', className: 'bg-emerald-100 text-emerald-700' },
    kurang: { label: 'Kurang', className: 'bg-amber-100 text-amber-800' },
    aktif: { label: 'Aktif', className: 'bg-emerald-100 text-emerald-700' },
    pindah: { label: 'Pindah', className: 'bg-muted text-muted-foreground' },
    lunas: { label: 'Lunas', className: 'bg-emerald-100 text-emerald-700' },
    belum: { label: 'Belum bayar', className: 'bg-amber-100 text-amber-800' },
    tinggi: { label: 'Tinggi', className: 'bg-red-100 text-red-700' },
    sedang: { label: 'Sedang', className: 'bg-amber-100 text-amber-800' },
    rendah: { label: 'Rendah', className: 'bg-muted text-muted-foreground' },
};

function AdminStatusPill({ status, className }) {
    const config = pillConfig[status] ?? { label: status, className: 'bg-muted text-muted-foreground' };

    return (
        <Badge className={cn('border-transparent text-[0.8125rem] font-bold', config.className, className)}>
            {config.label}
        </Badge>
    );
}

const urgencyConfig = {
    darurat: { label: 'Darurat', className: 'bg-red-100 text-red-700' },
    penting: { label: 'Penting', className: 'bg-amber-100 text-amber-800' },
    umum: { label: 'Info Umum', className: 'bg-teal-100 text-teal-800' },
};

function UrgencyPill({ urgency, className }) {
    const config = urgencyConfig[urgency] ?? urgencyConfig.umum;

    return (
        <Badge className={cn('border-transparent text-[0.8125rem] font-bold', config.className, className)}>
            {config.label}
        </Badge>
    );
}

function SectionCard({ title, description, action, children, className, bodyClassName }) {
    return (
        <section className={cn('rounded-3xl border bg-card p-5 shadow-xs', className)}>
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                    <p className="text-sm font-extrabold">{title}</p>
                    {description ? <p className="text-[0.875rem] text-muted-foreground">{description}</p> : null}
                </div>
                {action ? <div className="flex shrink-0 flex-wrap gap-1.5">{action}</div> : null}
            </div>
            <div className={cn('mt-3', bodyClassName)}>{children}</div>
        </section>
    );
}

function InfoNote({ children, tone = 'sky', className }) {
    const tones = {
        sky: 'border-sky-200 bg-sky-50 text-sky-900',
        emerald: 'border-emerald-200 bg-emerald-50 text-emerald-900',
        amber: 'border-amber-200 bg-amber-50 text-amber-900',
        rose: 'border-rose-200 bg-rose-50 text-rose-900',
    };

    return (
        <div className={cn('rounded-xl border p-2.5 text-[0.8125rem] leading-relaxed', tones[tone], className)}>
            {children}
        </div>
    );
}

function EmptyState({ icon: Icon, title, description }) {
    return (
        <div className="grid place-items-center rounded-2xl border border-dashed bg-background/60 px-4 py-8 text-center">
            {Icon ? <Icon className="size-6 text-muted-foreground" aria-hidden="true" /> : null}
            <p className="mt-2 text-[0.875rem] font-extrabold">{title}</p>
            {description ? <p className="mt-0.5 max-w-xs text-[0.8125rem] text-muted-foreground">{description}</p> : null}
        </div>
    );
}

function Timeline({ steps, className }) {
    return (
        <ol className={cn(className)}>
            {steps.map((step, index) => {
                const last = index === steps.length - 1;

                return (
                    <li key={`${step.label}-${index}`} className="relative flex gap-3 pb-3 last:pb-0">
                        {!last ? (
                            <span
                                aria-hidden="true"
                                className={cn(
                                    'absolute top-4 left-[0.4rem] h-full w-px',
                                    step.done ? 'bg-brand/40' : 'bg-border',
                                )}
                            />
                        ) : null}
                        <span
                            aria-hidden="true"
                            className={cn(
                                'relative z-10 mt-0.5 grid size-3.5 shrink-0 place-items-center rounded-full border-2',
                                step.done ? 'border-brand bg-brand' : 'border-border bg-card',
                            )}
                        />
                        <div className="-mt-1 min-w-0">
                            <p
                                className={cn(
                                    'text-[0.875rem] leading-snug font-bold',
                                    step.done ? 'text-foreground' : 'text-muted-foreground',
                                )}
                            >
                                {step.label}
                            </p>
                            <p className="text-[0.8125rem] text-muted-foreground">{step.at}</p>
                        </div>
                    </li>
                );
            })}
        </ol>
    );
}

function BarMeter({ label, value, max, hint, tone = 'bg-teal-600' }) {
    const width = max ? Math.min(Math.round((value / max) * 100), 100) : 0;

    return (
        <li>
            <div className="flex items-center justify-between gap-2 text-[0.875rem]">
                <span className="truncate font-semibold text-foreground/80">{label}</span>
                <span className="shrink-0 font-extrabold tabular-nums">{hint ?? value}</span>
            </div>
            <div className="mt-1 h-2 overflow-hidden rounded-full bg-muted">
                <div className={cn('h-full rounded-full', tone)} style={{ width: `${width}%` }} />
            </div>
        </li>
    );
}

export {
    AdminStatusPill,
    UrgencyPill,
    SectionCard,
    InfoNote,
    EmptyState,
    Timeline,
    BarMeter,
    pillConfig,
};
