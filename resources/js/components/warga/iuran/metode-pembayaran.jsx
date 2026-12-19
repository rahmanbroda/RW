import { useState } from 'react';
import { Building2, Copy, Upload } from 'lucide-react';
import { cn } from '@/lib/utils';
import { tagihanSaatIni, warga } from '@/data/warga';

function MetodePembayaran({ bukti, setBukti }) {
    const [copied, setCopied] = useState(false);
    const rekening = tagihanSaatIni.rekening;

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(rekening.nomor.replace(/\s/g, ''));
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1800);
        } catch {
            setCopied(false);
        }
    };

    return (
        <>
            <p className="mt-4 text-[0.8125rem] font-bold tracking-wide text-muted-foreground uppercase">
                Instruksi pembayaran
            </p>
            <div className="mt-1.5 rounded-2xl border bg-background/60 p-3">
                <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                        <p className="flex items-center gap-1.5 text-[0.8125rem] font-semibold text-muted-foreground">
                            <Building2 className="size-3" aria-hidden="true" />
                            Transfer ke rekening kas RT
                        </p>
                        <p className="mt-1 font-mono text-sm font-extrabold tracking-wide text-teal-800">
                            {rekening.bank} {rekening.nomor}
                        </p>
                        <p className="text-[0.8125rem] text-muted-foreground">a.n. {rekening.atasNama}</p>
                    </div>
                    <button
                        type="button"
                        onClick={copy}
                        className="flex shrink-0 items-center gap-1 rounded-full border bg-card px-2.5 py-1 text-[0.8125rem] font-bold text-brand transition-colors hover:bg-brand-soft"
                    >
                        <Copy className="size-3" aria-hidden="true" />
                        {copied ? 'Tersalin' : 'Salin'}
                    </button>
                </div>

                <ol className="mt-2.5 space-y-1 border-t pt-2 text-[0.8125rem] text-muted-foreground">
                    <li>1. Transfer sesuai nominal tagihan keluarga Anda.</li>
                    <li>2. {rekening.catatan}</li>
                    <li>3. Unggah bukti transfer agar diverifikasi Bendahara {warga.rt}.</li>
                </ol>
            </div>

            <label
                className={cn(
                    'mt-2 flex cursor-pointer items-center gap-2 rounded-xl border border-dashed px-3 py-2.5 text-[0.8125rem] transition-colors',
                    bukti
                        ? 'border-emerald-300 bg-emerald-50/60 text-emerald-900'
                        : 'bg-background/60 text-muted-foreground hover:border-brand/40',
                )}
            >
                <Upload
                    className={cn('size-3.5 shrink-0', bukti ? 'text-emerald-700' : 'text-brand')}
                    aria-hidden="true"
                />
                <span className="min-w-0 truncate font-semibold">
                    {bukti ?? 'Unggah bukti transfer (JPG/PNG/PDF, maks. 2 MB)'}
                </span>
                <input
                    type="file"
                    className="sr-only"
                    accept="image/*,.pdf"
                    onChange={(event) => setBukti(event.target.files?.[0]?.name ?? null)}
                />
            </label>
            {bukti ? (
                <button
                    type="button"
                    onClick={() => setBukti(null)}
                    className="mt-1 text-[0.8125rem] font-bold text-destructive hover:underline"
                >
                    Hapus bukti
                </button>
            ) : null}
        </>
    );
}

export { MetodePembayaran };

