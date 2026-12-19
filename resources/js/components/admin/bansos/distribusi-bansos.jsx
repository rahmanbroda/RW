import { CheckCheck, Download, Upload } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { InfoNote } from '@/components/admin/ui/admin-widgets';
import { bansosDistribusi, bansosKriteria, bansosAdminRingkas } from '@/data/admin';

function DistribusiBansos() {
    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-extrabold">Log distribusi digital</p>
                    <p className="text-[0.875rem] text-muted-foreground">
                        Bukti penerimaan mencegah distribusi ganda
                    </p>
                </div>
                <Button size="sm" variant="outline" className="h-8 text-[0.8125rem]">
                    <Upload aria-hidden="true" />
                    Catat serah terima
                </Button>
            </div>

            <ul className="mt-3 divide-y">
                {bansosDistribusi.map((item) => (
                    <li key={item.id} className="flex flex-wrap items-center gap-2 py-2.5">
                        <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-emerald-100 text-emerald-700">
                            <CheckCheck className="size-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0 flex-1">
                            <p className="truncate text-[0.875rem] font-bold">
                                {item.nama} · {item.jenis}
                            </p>
                            <p className="truncate text-[0.8125rem] text-muted-foreground">
                                {item.program} · {item.kk} · {item.tanggal}
                            </p>
                        </div>
                        <Badge variant="secondary" className="text-[0.75rem]">
                            {item.bukti}
                        </Badge>
                        <Badge className="border-transparent bg-emerald-100 text-[0.75rem] text-emerald-700">
                            Tersalurkan
                        </Badge>
                    </li>
                ))}
            </ul>

            <InfoNote tone="emerald" className="mt-3">
                <span className="flex items-center justify-between gap-2">
                    <span>
                        {bansosAdminRingkas.disetujui} KK penerima aktif · {bansosAdminRingkas.menungguRw} usulan menunggu
                        rekap RW.
                    </span>
                    <Button size="sm" variant="ghost" className="h-6 px-2 text-[0.75rem]">
                        <Download aria-hidden="true" />
                        Ekspor
                    </Button>
                </span>
            </InfoNote>
        </section>
    );
}

function KriteriaKelayakan() {
    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs">
            <p className="text-sm font-extrabold">Kriteria kelayakan</p>
            <p className="text-[0.875rem] text-muted-foreground">Indikator pendataan yang wajib dilampirkan RT</p>

            <ul className="mt-3 space-y-2 text-[0.8125rem]">
                {bansosKriteria.map((item, index) => (
                    <li key={item} className="flex items-start gap-2 rounded-xl border bg-background/60 px-2.5 py-2">
                        <span className="grid size-4.5 shrink-0 place-items-center rounded-full bg-brand-soft text-[0.75rem] font-extrabold text-brand">
                            {index + 1}
                        </span>
                        <span className="leading-relaxed text-foreground/80">{item}</span>
                    </li>
                ))}
            </ul>

            <InfoNote tone="violet" className="mt-3">
                Data bansos dienkripsi dan hanya dapat dibuka Admin RT-03 serta Admin RW untuk kebutuhan konsolidasi.
            </InfoNote>
        </section>
    );
}

export { DistribusiBansos, KriteriaKelayakan };
