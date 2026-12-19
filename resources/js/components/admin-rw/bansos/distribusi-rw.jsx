import { CheckCheck, Download } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { InfoNote, SectionCard } from '@/components/admin/ui/admin-widgets';
import { RwStatusPill, RtTag } from '@/components/admin-rw/ui/rw-widgets';
import { distribusiRw } from '@/data/admin-rw';

function DistribusiRw() {
    return (
        <SectionCard
            title="Log distribusi lintas RT"
            description="Riwayat penyaluran yang dikonsolidasi RW"
            action={
                <Button size="sm" variant="outline" className="h-8 text-[0.8125rem]">
                    <Download aria-hidden="true" />
                    Ekspor log
                </Button>
            }
        >
            <ul className="divide-y">
                {distribusiRw.map((item) => (
                    <li key={item.id} className="flex flex-wrap items-center gap-2 py-2.5">
                        <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-emerald-100 text-emerald-700">
                            <CheckCheck className="size-4" aria-hidden="true" />
                        </span>
                        <RtTag>{item.rt}</RtTag>
                        <div className="min-w-0 flex-1">
                            <p className="truncate text-[0.875rem] font-bold">
                                {item.nama} · {item.jenis}
                            </p>
                            <p className="truncate text-[0.8125rem] text-muted-foreground">
                                {item.program} · {item.kk} · {item.tanggal}
                            </p>
                        </div>
                        <RwStatusPill status={item.status} />
                    </li>
                ))}
            </ul>

            <InfoNote tone="emerald" className="mt-3">
                Log dipakai untuk mencegah distribusi ganda: satu KK tidak boleh menerima program yang sama dua kali
                dalam satu periode.
            </InfoNote>
        </SectionCard>
    );
}

function AlokasiCatatan() {
    return (
        <section className="rounded-3xl border border-violet-200 bg-violet-50 p-4">
            <p className="text-[0.875rem] font-extrabold text-violet-900">Kewenangan RW vs RT</p>
            <ul className="mt-1.5 space-y-1 text-[0.8125rem] text-violet-900/85">
                {[
                    'Admin RT mendata kandidat & indikator kelayakan.',
                    'Admin RW menetapkan kuota, alokasi, dan pemeriksaan duplikat.',
                    'Penyaluran dicatat RT dengan bukti serah terima digital.',
                    'RW mengonsolidasi laporan untuk Kelurahan & Dinas Sosial.',
                ].map((line) => (
                    <li key={line} className="flex items-start gap-1.5">
                        <span className="mt-1 size-1.5 shrink-0 rounded-full bg-violet-500" aria-hidden="true" />
                        {line}
                    </li>
                ))}
            </ul>
            <Badge className="mt-2 border-transparent bg-white/70 text-[0.75rem] text-violet-800">
                Data bansos terenkripsi · UU PDP
            </Badge>
        </section>
    );
}

export { DistribusiRw, AlokasiCatatan };
