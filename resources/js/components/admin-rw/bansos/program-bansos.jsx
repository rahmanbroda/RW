import { AlertTriangle, Download } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { InfoNote, SectionCard } from '@/components/admin/ui/admin-widgets';
import { cn, formatCompactRupiah, percent } from '@/lib/utils';
import { bansosProgramRw, bansosRwRingkas, peringatanBansos } from '@/data/admin-rw';

const toneMap = {
    violet: { badge: 'bg-violet-100 text-violet-700', bar: 'bg-violet-500' },
    emerald: { badge: 'bg-emerald-100 text-emerald-700', bar: 'bg-emerald-500' },
    amber: { badge: 'bg-amber-100 text-amber-800', bar: 'bg-amber-500' },
};

function ProgramBansos() {
    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-extrabold">Kuota &amp; alokasi program</p>
                    <p className="text-[0.875rem] text-muted-foreground">
                        {bansosRwRingkas.totalUsulan} usulan dari 8 RT · {bansosRwRingkas.totalKuota} kuota tersedia
                    </p>
                </div>
                <Button size="sm" variant="outline" className="h-8 text-[0.8125rem]">
                    <Download aria-hidden="true" />
                    Ekspor rekap
                </Button>
            </div>

            <div className="mt-3 grid gap-2.5 md:grid-cols-3">
                {bansosProgramRw.map((program) => {
                    const tone = toneMap[program.tone] ?? toneMap.violet;

                    return (
                        <div key={program.id} className="rounded-2xl border bg-background/60 p-3">
                            <div className="flex items-start justify-between gap-2">
                                <div>
                                    <p className="text-[0.875rem] font-extrabold">{program.label}</p>
                                    <p className="text-[0.75rem] text-muted-foreground">{program.full}</p>
                                </div>
                                <Badge className={cn('border-transparent text-[0.75rem]', tone.badge)}>
                                    kuota {program.kuota}
                                </Badge>
                            </div>

                            <dl className="mt-2 space-y-1 text-[0.8125rem]">
                                <div className="flex items-center justify-between gap-2">
                                    <dt className="text-muted-foreground">Usulan RT</dt>
                                    <dd className="font-bold tabular-nums">{program.usulanRt} KK</dd>
                                </div>
                                <div className="flex items-center justify-between gap-2">
                                    <dt className="text-muted-foreground">Disetujui RW</dt>
                                    <dd className="font-bold text-emerald-700 tabular-nums">{program.disetujui} KK</dd>
                                </div>
                                <div className="flex items-center justify-between gap-2">
                                    <dt className="text-muted-foreground">Sudah distribusi</dt>
                                    <dd className="font-bold tabular-nums">{program.distribusi} KK</dd>
                                </div>
                                <div className="flex items-center justify-between gap-2">
                                    <dt className="text-muted-foreground">Anggaran</dt>
                                    <dd className="font-semibold tabular-nums">
                                        {formatCompactRupiah(program.anggaran)}
                                    </dd>
                                </div>
                            </dl>

                            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                                <div
                                    className={cn('h-full rounded-full', tone.bar)}
                                    style={{ width: `${percent(program.distribusi, program.kuota)}%` }}
                                />
                            </div>
                            <p className="mt-1 text-[0.75rem] text-muted-foreground">
                                {program.periode} · {program.sumber}
                            </p>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}

function PeringatanPanel() {
    return (
        <SectionCard title="Perlu perhatian" description="Temuan konsolidasi usulan bansos">
            <ul className="space-y-2">
                {peringatanBansos.map((item) => (
                    <li
                        key={item.label}
                        className={cn(
                            'rounded-xl border p-2.5',
                            item.tone === 'rose'
                                ? 'border-rose-200 bg-rose-50'
                                : item.tone === 'amber'
                                  ? 'border-amber-200 bg-amber-50'
                                  : 'border-violet-200 bg-violet-50',
                        )}
                    >
                        <p className="flex items-center justify-between gap-2 text-[0.875rem] font-extrabold">
                            <span className="flex items-center gap-1.5">
                                <AlertTriangle className="size-3.5" aria-hidden="true" />
                                {item.label}
                            </span>
                            <span className="tabular-nums">{item.value}</span>
                        </p>
                        <p className="mt-0.5 text-[0.75rem] opacity-80">{item.detail}</p>
                    </li>
                ))}
            </ul>

            <InfoNote tone="sky" className="mt-3">
                RW wajib memastikan tidak ada KK penerima ganda lintas RT. Sistem menandai NIK yang sama pada dua
                usulan berbeda.
            </InfoNote>

            <Button size="sm" variant="outline" className="mt-3 h-8 w-full text-[0.8125rem]">
                Buka pemeriksaan duplikat
            </Button>
        </SectionCard>
    );
}

export { ProgramBansos, PeringatanPanel };

