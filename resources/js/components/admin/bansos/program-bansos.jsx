import { Download } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { bansosProgramAdmin } from '@/data/admin';

const toneStyles = {
    violet: { badge: 'bg-violet-100 text-violet-700', bar: 'bg-violet-500' },
    emerald: { badge: 'bg-emerald-100 text-emerald-700', bar: 'bg-emerald-500' },
    amber: { badge: 'bg-amber-100 text-amber-800', bar: 'bg-amber-500' },
};

function ProgramBansos() {
    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-extrabold">Kuota program & alokasi</p>
                    <p className="text-[0.875rem] text-muted-foreground">
                        Kuota ditetapkan RW, usulan berasal dari RT-03
                    </p>
                </div>
                <Button size="sm" variant="outline" className="h-8 text-[0.8125rem]">
                    <Download aria-hidden="true" />
                    Rekap untuk RW
                </Button>
            </div>

            <div className="mt-3 grid gap-2.5 md:grid-cols-3">
                {bansosProgramAdmin.map((program) => {
                    const tone = toneStyles[program.tone] ?? toneStyles.violet;

                    return (
                        <div key={program.id} className="rounded-2xl border bg-background/60 p-3">
                            <div className="flex items-start justify-between gap-2">
                                <div>
                                    <p className="text-[0.875rem] font-extrabold">{program.label}</p>
                                    <p className="text-[0.75rem] text-muted-foreground">{program.full}</p>
                                </div>
                                <Badge className={cn('border-transparent text-[0.75rem]', tone.badge)}>
                                    kuota {program.quota}
                                </Badge>
                            </div>

                            <dl className="mt-2 space-y-1 text-[0.8125rem]">
                                <div className="flex items-center justify-between gap-2">
                                    <dt className="text-muted-foreground">Usulan RT</dt>
                                    <dd className="font-bold tabular-nums">{program.usulan} KK</dd>
                                </div>
                                <div className="flex items-center justify-between gap-2">
                                    <dt className="text-muted-foreground">Disetujui RW</dt>
                                    <dd className="font-bold text-emerald-700 tabular-nums">{program.disetujui} KK</dd>
                                </div>
                                <div className="flex items-center justify-between gap-2">
                                    <dt className="text-muted-foreground">Sudah distribusi</dt>
                                    <dd className="font-bold tabular-nums">{program.distribusi} KK</dd>
                                </div>
                            </dl>

                            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                                <div
                                    className={cn('h-full rounded-full', tone.bar)}
                                    style={{ width: `${Math.round((program.distribusi / program.quota) * 100)}%` }}
                                />
                            </div>
                            <p className="mt-1 text-[0.75rem] text-muted-foreground">{program.penerima}</p>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}

export default ProgramBansos;
