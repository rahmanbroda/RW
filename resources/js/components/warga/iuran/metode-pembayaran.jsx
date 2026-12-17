import { useState } from 'react';
import { BadgeCheck, Building2, CreditCard, Loader2, QrCode, Upload } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn, formatRupiah } from '@/lib/utils';
import { tagihanSaatIni, warga } from '@/data/warga';

const metodeIcon = { qris: QrCode, va: CreditCard, transfer: Upload };

function MetodePembayaran({ metode, setMetode, bukti, setBukti }) {
    return (
        <>
            <p className="mt-4 text-[0.62rem] font-bold tracking-wide text-muted-foreground uppercase">
                Pilih metode pembayaran
            </p>
            <div className="mt-1.5 grid gap-2 sm:grid-cols-3">
                {tagihanSaatIni.metode.map((item) => {
                    const Icon = metodeIcon[item.id] ?? CreditCard;
                    const active = metode === item.id;

                    return (
                        <button
                            key={item.id}
                            type="button"
                            onClick={() => setMetode(item.id)}
                            aria-pressed={active}
                            className={cn(
                                'flex flex-col items-start gap-1 rounded-xl border p-2.5 text-left transition-all',
                                active
                                    ? 'border-brand bg-brand-soft/60 shadow-sm'
                                    : 'bg-background/60 hover:border-brand/40',
                            )}
                        >
                            <Icon
                                className={cn('size-4', active ? 'text-brand' : 'text-muted-foreground')}
                                aria-hidden="true"
                            />
                            <span className="text-[0.68rem] font-extrabold">{item.label}</span>
                            <span className="text-[0.55rem] leading-snug text-muted-foreground">{item.hint}</span>
                        </button>
                    );
                })}
            </div>

            {metode === 'qris' ? (
                <div className="mt-3 flex items-center gap-3 rounded-2xl border bg-background/60 p-3">
                    <div className="grid size-16 shrink-0 place-items-center rounded-xl border bg-white">
                        <QrCode className="size-10 text-teal-800" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 text-[0.62rem] leading-relaxed text-muted-foreground">
                        <p className="font-bold text-foreground">Pindai QRIS</p>
                        <p>Berlaku 15 menit · verifikasi otomatis.</p>
                        <p className="mt-0.5">QRIS RT-03 · a.n. Kas RT 03 Sukamaju</p>
                    </div>
                </div>
            ) : null}

            {metode === 'va' ? (
                <div className="mt-3 rounded-2xl border bg-background/60 p-3 text-[0.65rem]">
                    <p className="font-bold text-foreground">Virtual Account BNI</p>
                    <p className="mt-0.5 font-mono text-sm font-extrabold tracking-wide text-teal-800">
                        8808 1234 5678 0301
                    </p>
                    <p className="mt-1 text-muted-foreground">
                        Transfer sesuai nominal tagihan. Verifikasi otomatis dalam 1–5 menit.
                    </p>
                </div>
            ) : null}

            {metode === 'transfer' ? (
                <div className="mt-3 space-y-2 rounded-2xl border bg-background/60 p-3">
                    <p className="text-[0.65rem] text-muted-foreground">
                        Transfer ke <span className="font-bold text-foreground">BNI 0123 456 789</span> a.n. Kas RT 03,
                        lalu unggah bukti.
                    </p>
                    <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed px-3 py-2 text-[0.62rem] text-muted-foreground">
                        <Upload className="size-3.5 shrink-0 text-brand" aria-hidden="true" />
                        {bukti ?? 'Unggah bukti transfer (JPG/PDF)'}
                        <input
                            type="file"
                            className="sr-only"
                            accept="image/*,.pdf"
                            onChange={(event) => setBukti(event.target.files?.[0]?.name ?? null)}
                        />
                    </label>
                </div>
            ) : null}
        </>
    );
}

export { MetodePembayaran, metodeIcon };
