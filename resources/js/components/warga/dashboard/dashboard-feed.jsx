import { Link } from '@inertiajs/react';
import { ArrowRight, ChevronRight, Clock, Megaphone } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { aduanList, pengumumanWarga, suratList } from '@/data/warga';

const urgencyStyle = {
    darurat: { badge: 'bg-red-100 text-red-700', label: 'Darurat' },
    penting: { badge: 'bg-amber-100 text-amber-800', label: 'Penting' },
    umum: { badge: 'bg-teal-100 text-teal-800', label: 'Info Umum' },
};

function SuratProgressWidget() {
    const active = suratList.find((item) => item.status === 'menunggu_rw') ?? suratList[0];

    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs">
            <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                    <p className="text-sm font-extrabold">Progres surat pengantar</p>
                    <p className="truncate text-[0.875rem] text-muted-foreground">
                        {active.id} · {active.title}
                    </p>
                </div>
                <Button asChild variant="ghost" size="sm" className="h-7 shrink-0 px-2 text-[0.8125rem]">
                    <Link href="/warga/surat">
                        Detail
                        <ChevronRight aria-hidden="true" />
                    </Link>
                </Button>
            </div>

            <ol className="mt-4">
                {active.timeline.map((step, index) => {
                    const last = index === active.timeline.length - 1;

                    return (
                        <li className="relative flex gap-3 pb-4 last:pb-0">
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
                                className={cn(
                                    'relative z-10 mt-0.5 grid size-3.5 shrink-0 place-items-center rounded-full border-2',
                                    step.done ? 'border-brand bg-brand' : 'border-border bg-card',
                                )}
                                aria-hidden="true"
                            />
                            <div className="-mt-1 min-w-0">
                                <p
                                    className={cn(
                                        'text-[0.875rem] leading-snug font-bold',
                                        step.done ? 'text-foreground' : 'text-muted-foreground',
                                    )}
                                >
                                    {step.stage}
                                </p>
                                <p className="text-[0.8125rem] text-muted-foreground">{step.at}</p>
                                {step.note ? (
                                    <p className="mt-0.5 text-[0.8125rem] text-emerald-700">{step.note}</p>
                                ) : null}
                            </div>
                        </li>
                    );
                })}
            </ol>

            <div className="mt-3 rounded-xl bg-brand-soft/60 px-3 py-2 text-[0.8125rem] font-semibold text-brand">
                Nomor surat terbit setelah pengesahan RW
            </div>
        </section>
    );
}

function PengumumanWidget() {
    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs">
            <div className="flex items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-extrabold">Pengumuman terbaru</p>
                    <p className="text-[0.875rem] text-muted-foreground">Dari RW dan RT Anda</p>
                </div>
                <Button asChild variant="ghost" size="sm" className="h-7 px-2 text-[0.8125rem]">
                    <Link href="/warga/pengumuman">
                        Semua
                        <ArrowRight aria-hidden="true" />
                    </Link>
                </Button>
            </div>

            <ul className="mt-3 space-y-2">
                {pengumumanWarga.slice(0, 3).map((item) => {
                    const style = urgencyStyle[item.urgency];

                    return (
                        <li key={item.id} className="rounded-2xl border bg-background/60 p-3">
                            <div className="flex flex-wrap items-center gap-1.5">
                                <Badge className={cn('border-transparent text-[0.75rem]', style.badge)}>
                                    {style.label}
                                </Badge>
                                <span className="text-[0.8125rem] font-semibold text-muted-foreground">{item.scope}</span>
                                <span className="flex items-center gap-1 text-[0.8125rem] text-muted-foreground">
                                    <Clock className="size-2.5" aria-hidden="true" />
                                    {item.time}
                                </span>
                            </div>
                            <p className="mt-1 text-[0.875rem] leading-snug font-bold">{item.title}</p>
                            <p className="mt-0.5 line-clamp-2 text-[0.8125rem] leading-relaxed text-muted-foreground">
                                {item.body}
                            </p>
                        </li>
                    );
                })}
            </ul>
        </section>
    );
}

function AduanWidget() {
    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs lg:col-span-2">
            <div className="flex items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-extrabold">Aduan & laporan lingkungan</p>
                    <p className="text-[0.875rem] text-muted-foreground">Status laporan yang Anda kirim</p>
                </div>
                <Button asChild variant="outline" size="sm" className="h-8 text-[0.8125rem]">
                    <Link href="/warga/aduan">
                        <Megaphone aria-hidden="true" />
                        Buat aduan
                    </Link>
                </Button>
            </div>

            <ul className="mt-3 divide-y">
                {aduanList.map((item) => (
                    <li key={item.id} className="flex flex-wrap items-center gap-2 py-2.5">
                        <div className="min-w-0 flex-1">
                            <p className="truncate text-[0.875rem] font-bold">{item.title}</p>
                            <p className="truncate text-[0.8125rem] text-muted-foreground">
                                {item.id} · {item.location}
                            </p>
                        </div>
                        <Badge
                            className={cn(
                                'border-transparent text-[0.75rem]',
                                item.status === 'selesai'
                                    ? 'bg-emerald-100 text-emerald-700'
                                    : 'bg-sky-100 text-sky-700',
                            )}
                        >
                            {item.status === 'selesai' ? 'Selesai' : 'Diproses'}
                        </Badge>
                        <span className="text-[0.8125rem] text-muted-foreground">{item.updatedAt}</span>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export { SuratProgressWidget, PengumumanWidget, AduanWidget };