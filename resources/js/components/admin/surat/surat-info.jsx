import { Clock, Download, FileSignature, PenLine, ShieldCheck } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { InfoNote } from '@/components/admin/ui/admin-widgets';
import { suratAdminRingkas, suratTemplate } from '@/data/admin';

function TemplateSurat() {
    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs">
            <div className="flex items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-extrabold">Katalog template surat</p>
                    <p className="text-[0.875rem] text-muted-foreground">Alur berjenjang RT → RW</p>
                </div>
                <Badge variant="secondary" className="text-[0.8125rem]">
                    {suratTemplate.length} jenis
                </Badge>
            </div>

            <ul className="mt-3 divide-y">
                {suratTemplate.map((template) => (
                    <li key={template.code} className="flex items-center gap-2 py-2">
                        <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand">
                            <FileSignature className="size-3.5" aria-hidden="true" />
                        </span>
                        <div className="min-w-0 flex-1">
                            <p className="truncate text-[0.875rem] font-bold">{template.label}</p>
                            <p className="text-[0.75rem] text-muted-foreground">SLA {template.sla}</p>
                        </div>
                        <Badge
                            variant="secondary"
                            className={
                                template.requiresRw
                                    ? 'bg-violet-100 text-[0.75rem] text-violet-700'
                                    : 'bg-emerald-100 text-[0.75rem] text-emerald-700'
                            }
                        >
                            {template.requiresRw ? 'RT + RW' : 'Cukup RT'}
                        </Badge>
                    </li>
                ))}
            </ul>

            <Button variant="outline" size="sm" className="mt-3 h-8 w-full text-[0.8125rem]">
                <Download aria-hidden="true" />
                Ekspor rekap surat (Excel & PDF)
            </Button>
        </section>
    );
}

function SuratInfoPanel() {
    return (
        <div className="space-y-4">
            <section className="rounded-3xl border bg-card p-5 shadow-xs">
                <p className="flex items-center gap-1.5 text-sm font-extrabold">
                    <Clock className="size-4 text-brand" aria-hidden="true" />
                    Kinerja layanan surat
                </p>
                <div className="mt-3 grid grid-cols-2 gap-2 text-center">
                    <div className="rounded-xl border bg-background/60 p-2.5">
                        <p className="text-[0.75rem] text-muted-foreground">Rata-rata verifikasi</p>
                        <p className="text-[0.875rem] font-extrabold">{suratAdminRingkas.rataRataVerifikasi}</p>
                    </div>
                    <div className="rounded-xl border bg-background/60 p-2.5">
                        <p className="text-[0.75rem] text-muted-foreground">Selesai bulan ini</p>
                        <p className="text-[0.875rem] font-extrabold">{suratAdminRingkas.selesaiBulanIni}</p>
                    </div>
                </div>
                <InfoNote className="mt-3">
                    Target SLA internal: surat cukup RT diterbitkan &lt; 6 jam, surat berjenjang &lt; 24 jam sejak
                    pengajuan warga.
                </InfoNote>
            </section>

            <section className="rounded-3xl border border-violet-200 bg-violet-50 p-4">
                <p className="flex items-center gap-1.5 text-[0.875rem] font-extrabold text-violet-900">
                    <PenLine className="size-3.5" aria-hidden="true" />
                    Tanda tangan manual
                </p>
                <p className="mt-1 text-[0.8125rem] leading-relaxed text-violet-900/85">
                    Surat dicetak dengan kop RT, diberi nomor otomatis, lalu ditandatangani basah oleh Ketua RT.
                    Pengurus mengunggah hasil scan sebagai arsip digital.
                </p>
                <p className="mt-2 flex items-center gap-1.5 text-[0.8125rem] font-bold text-violet-800">
                    <ShieldCheck className="size-3" aria-hidden="true" />
                    Prototipe: proses tanda tangan & unggah scan disimulasikan di sisi klien.
                </p>
            </section>

            <TemplateSurat />
        </div>
    );
}

export { TemplateSurat, SuratInfoPanel };
