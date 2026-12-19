import { Info, PenLine, ShieldCheck } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { BarMeter, InfoNote, SectionCard } from '@/components/admin/ui/admin-widgets';
import { distribusiSuratPerRt } from '@/data/admin-rw';

function SuratRwInfo() {
    const max = Math.max(...distribusiSuratPerRt.map((item) => item.total));

    return (
        <div className="space-y-4">
            <SectionCard
                title="Distribusi surat per RT"
                description="Bulan berjalan · 8 RT"
                action={
                    <Badge variant="secondary" className="text-[0.75rem]">
                        {distribusiSuratPerRt.reduce((total, rt) => total + rt.total, 0)} surat
                    </Badge>
                }
            >
                <ul className="space-y-2.5">
                    {distribusiSuratPerRt.map((rt) => (
                        <BarMeter
                            key={rt.rt}
                            label={rt.rt}
                            value={rt.total}
                            max={max}
                            hint={`${rt.total} surat`}
                            tone="bg-brand"
                        />
                    ))}
                </ul>
            </SectionCard>

            <section className="rounded-3xl border border-violet-200 bg-violet-50 p-4">
                <p className="flex items-center gap-1.5 text-[0.875rem] font-extrabold text-violet-900">
                    <PenLine className="size-3.5" aria-hidden="true" />
                    Alur berjenjang RT → RW
                </p>
                <ol className="mt-2 space-y-1.5 text-[0.8125rem] text-violet-900/85">
                    {[
                        'Warga mengajukan surat melalui portal warga.',
                        'Ketua RT memverifikasi data & menyiapkan surat untuk tanda tangan manual.',
                        'RW mengesahkan & menerbitkan nomor surat.',
                        'Surat dicetak, ditandatangani basah, lalu diarsipkan hasil scan-nya.',
                    ].map((line, index) => (
                        <li key={line} className="flex items-start gap-1.5">
                            <span className="grid size-4 shrink-0 place-items-center rounded-full bg-violet-200 text-[0.75rem] font-extrabold">
                                {index + 1}
                            </span>
                            {line}
                        </li>
                    ))}
                </ol>
            </section>

            <InfoNote tone="sky">
                <span className="flex items-start gap-1.5">
                    <Info className="mt-0.5 size-3 shrink-0" aria-hidden="true" />
                    Surat yang tidak memerlukan pengesahan RW diterbitkan langsung oleh RT dengan nomor RT. RW hanya
                    melihat rekapnya.
                </span>
            </InfoNote>

            <div className="rounded-3xl border bg-card p-4">
                <p className="flex items-center gap-1.5 text-[0.875rem] font-extrabold">
                    <ShieldCheck className="size-3.5 text-emerald-600" aria-hidden="true" />
                    Keabsahan dokumen
                </p>
                <p className="mt-1 text-[0.8125rem] leading-relaxed text-muted-foreground">
                    Keaslian surat dibuktikan melalui tanda tangan basah Ketua RT/RW beserta cap resmi. Nomor surat dan
                    arsip scan menjadi rujukan verifikasi di Kelurahan.
                </p>
                <Button size="sm" variant="outline" className="mt-2 h-8 w-full text-[0.8125rem]">
                    Buka arsip scan surat
                </Button>
            </div>
        </div>
    );
}

export default SuratRwInfo;
