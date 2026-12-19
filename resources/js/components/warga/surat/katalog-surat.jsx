import { useState } from 'react';
import {
    ArrowLeft,
    ArrowRight,
    BriefcaseBusiness,
    CheckCircle2,
    FileText,
    HandHeart,
    Heart,
    House,
    Loader2,
    NotebookPen,
    Upload,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { suratKatalog, warga } from '@/data/warga';

const iconMap = {
    house: House,
    'hand-heart': HandHeart,
    heart: Heart,
    'briefcase-business': BriefcaseBusiness,
    'file-text': FileText,
    'notebook-pen': NotebookPen,
};

const tujuanUmum = ['Sekolah / Pendidikan', 'Pekerjaan', 'Perbankan', 'Kesehatan', 'KUA / Kelurahan', 'Lainnya'];

function KatalogSurat({ onPilih }) {
    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-extrabold">Katalog template surat</p>
                    <p className="text-[0.875rem] text-muted-foreground">
                        Pilih jenis surat, data diri terisi otomatis dari profil kependudukan.
                    </p>
                </div>
                <Badge variant="secondary" className="text-[0.8125rem]">
                    {suratKatalog.length} jenis surat
                </Badge>
            </div>

            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {suratKatalog.map((surat) => {
                    const Icon = iconMap[surat.icon] ?? FileText;

                    return (
                        <button
                            key={surat.code}
                            type="button"
                            onClick={() => onPilih(surat)}
                            className="group flex h-full flex-col gap-2 rounded-2xl border bg-background/60 p-3.5 text-left transition-all hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-md"
                        >
                            <div className="flex items-start justify-between gap-2">
                                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">
                                    <Icon className="size-4" aria-hidden="true" />
                                </span>
                                <div className="flex flex-col items-end gap-1">
                                    <Badge variant="secondary" className="font-mono text-[0.75rem]">
                                        {surat.code}
                                    </Badge>
                                    {surat.requiresRw ? (
                                        <span className="text-[0.75rem] font-bold text-violet-700">Perlu RW</span>
                                    ) : (
                                        <span className="text-[0.75rem] font-bold text-emerald-700">Cukup RT</span>
                                    )}
                                </div>
                            </div>
                            <div>
                                <p className="text-[0.875rem] leading-snug font-extrabold">{surat.label}</p>
                                <p className="mt-1 text-[0.8125rem] leading-relaxed text-muted-foreground">
                                    {surat.description}
                                </p>
                            </div>
                            <div className="mt-auto flex items-center justify-between gap-2 border-t pt-2">
                                <span className="text-[0.8125rem] font-semibold text-muted-foreground">SLA {surat.sla}</span>
                                <span className="flex items-center gap-1 text-[0.8125rem] font-bold text-brand">
                                    Ajukan
                                    <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                                </span>
                            </div>
                        </button>
                    );
                })}
            </div>
        </section>
    );
}

export default KatalogSurat;
