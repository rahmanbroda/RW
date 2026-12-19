import { Badge } from '@/components/ui/badge';
import { StatusBadge } from '@/components/warga/ui/dashboard-widgets';
import { bansosPrograms, bansosStatus } from '@/data/warga';

function StatusUsulan() {
    return (
        <div className="space-y-4">
            <section className="rounded-3xl border bg-card p-5 shadow-xs">
                <p className="text-sm font-extrabold">Status usulan</p>
                <div className="mt-3 rounded-2xl bg-gradient-to-br from-violet-50 to-indigo-50 p-3 ring-1 ring-violet-200">
                    <p className="text-[0.8125rem] font-bold tracking-wide text-violet-800 uppercase">
                        {bansosStatus.kategori}
                    </p>
                    <StatusBadge status={bansosStatus.status} className="mt-1" />
                    <p className="mt-2 text-[0.8125rem] leading-relaxed text-violet-900/85">{bansosStatus.note}</p>
                </div>

                <ul className="mt-3 space-y-2">
                    {bansosPrograms.map((program) => (
                        <li
                            key={program.id}
                            className="flex items-center justify-between gap-2 rounded-xl border bg-background/60 px-3 py-2"
                        >
                            <div className="min-w-0">
                                <p className="text-[0.875rem] font-extrabold">{program.label}</p>
                                <p className="truncate text-[0.75rem] text-muted-foreground">{program.full}</p>
                            </div>
                            <div className="flex shrink-0 items-center gap-1.5">
                                <Badge variant="secondary" className="text-[0.75rem]">
                                    kuota {program.quota}
                                </Badge>
                                <StatusBadge status={program.status} />
                            </div>
                        </li>
                    ))}
                </ul>
            </section>

            <section className="rounded-3xl border border-sky-200 bg-sky-50 p-4">
                <p className="text-[0.875rem] font-extrabold text-sky-900">Indikator pendukung</p>
                <ul className="mt-1.5 space-y-1 text-[0.8125rem] text-sky-900/85">
                    {[
                        'Foto kondisi rumah & tanggungan keluarga',
                        'Status pekerjaan kepala keluarga',
                        'Rekomendasi Ketua RT-03',
                    ].map((line) => (
                        <li key={line} className="flex items-start gap-1.5">
                            <span className="mt-1 size-1.5 shrink-0 rounded-full bg-sky-600" aria-hidden="true" />
                            {line}
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    );
}

export default StatusUsulan;
