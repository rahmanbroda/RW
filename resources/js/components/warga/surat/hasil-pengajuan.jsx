import { CheckCircle2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { warga } from '@/data/warga';

function HasilPengajuan({ surat, tujuan, keperluan, lampiran, onReset }) {
    return (
        <div className="mt-4 space-y-3">
            <div className="flex flex-col items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-center">
                <span className="grid size-11 place-items-center rounded-full bg-emerald-600 text-white">
                    <CheckCircle2 className="size-6" aria-hidden="true" />
                </span>
                <p className="text-sm font-extrabold text-emerald-900">Pengajuan terkirim</p>
                <p className="text-[0.8125rem] leading-relaxed text-emerald-800">
                    Permohonan {surat.label} diteruskan ke Ketua {warga.rt} untuk verifikasi
                    {surat.requiresRw ? ', lalu disahkan Ketua RW.' : '.'}
                </p>
                <Badge className="border-transparent bg-white text-[0.8125rem] text-emerald-800">
                    No. antrean SP-2026-0166
                </Badge>
            </div>

            <div className="rounded-xl border bg-background/60 p-3 text-[0.8125rem]">
                <p className="font-bold">Ringkasan</p>
                <p className="mt-1 text-muted-foreground">Tujuan: {tujuan}</p>
                <p className="text-muted-foreground">Keperluan: {keperluan}</p>
                <p className="text-muted-foreground">Lampiran: {lampiran.join(', ') || '-'}</p>
            </div>

            <Button size="sm" variant="outline" className="w-full" onClick={onReset}>
                Ajukan surat lain
            </Button>
        </div>
    );
}

export default HasilPengajuan;
