import { useState } from 'react';
import { ArrowRight, BadgeCheck, Clock, Loader2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatRupiah } from '@/lib/utils';
import { MetodePembayaran } from '@/components/warga/iuran/metode-pembayaran';
import { tagihanSaatIni, warga } from '@/data/warga';

function KartuPembayaran() {
    const [submitting, setSubmitting] = useState(false);
    const [bukti, setBukti] = useState(null);
    const [terkirim, setTerkirim] = useState(false);

    const kirim = () => {
        setSubmitting(true);
        window.setTimeout(() => {
            setSubmitting(false);
            setTerkirim(true);
        }, 800);
    };

    if (terkirim) {
        return (
            <section className="rounded-3xl border-2 border-sky-300 bg-card p-5 shadow-lg shadow-sky-900/5">
                <div className="flex flex-col items-center gap-2 rounded-2xl bg-sky-50 p-5 text-center">
                    <span className="grid size-12 place-items-center rounded-full bg-sky-600 text-white">
                        <Clock className="size-6" aria-hidden="true" />
                    </span>
                    <p className="text-sm font-extrabold text-sky-900">Bukti pembayaran terkirim</p>
                    <p className="text-[0.875rem] text-sky-800">
                        {formatRupiah(tagihanSaatIni.total)} · {tagihanSaatIni.periode}
                    </p>
                    <Badge className="border-transparent bg-white font-mono text-[0.8125rem] text-sky-800">
                        Menunggu verifikasi
                    </Badge>
                </div>

                <dl className="mt-3 space-y-1.5 rounded-2xl border bg-background/60 p-3 text-[0.8125rem]">
                    {[
                        ['Bukti', bukti],
                        ['Rekening tujuan', `${tagihanSaatIni.rekening.bank} ${tagihanSaatIni.rekening.nomor}`],
                        ['Atas nama', warga.name],
                        ['Wilayah', `${warga.rt} · ${warga.rw}`],
                    ].map(([label, value]) => (
                        <div key={label} className="flex items-center justify-between gap-2">
                            <dt className="text-muted-foreground">{label}</dt>
                            <dd className="truncate font-bold text-right">{value}</dd>
                        </div>
                    ))}
                </dl>

                <p className="mt-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-[0.8125rem] leading-relaxed text-amber-900">
                    Bendahara {warga.rt} memverifikasi bukti maksimal 1×24 jam. Kuitansi digital otomatis menyusul pada
                    Fase 2; sementara ini pengurus menerbitkan kuitansi manual saat pembayaran diverifikasi.
                </p>

                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    <Button size="sm" variant="outline" onClick={() => setTerkirim(false)}>
                        Unggah ulang bukti
                    </Button>
                    <Button size="sm" asChild>
                        <a href="/warga/keuangan">
                            Lihat kas RT
                            <ArrowRight aria-hidden="true" />
                        </a>
                    </Button>
                </div>
                <p className="mt-2 text-center text-[0.8125rem] text-muted-foreground">
                    Status verifikasi juga dikirim ke WhatsApp {warga.phone}.
                </p>
            </section>
        );
    }

    return (
        <section className="rounded-3xl border-2 border-brand/25 bg-card p-5 shadow-lg shadow-teal-900/5">
            <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                    <p className="text-sm font-extrabold">Tagihan {tagihanSaatIni.periode}</p>
                    <p className="text-[0.875rem] text-muted-foreground">
                        Jatuh tempo {tagihanSaatIni.jatuhTempo} · {warga.rt}
                    </p>
                </div>
                <Badge className="border-transparent bg-amber-100 text-[0.8125rem] text-amber-800">Belum dibayar</Badge>
            </div>

            <p className="mt-4 font-display text-3xl font-extrabold tracking-tight tabular-nums">
                {formatRupiah(tagihanSaatIni.total)}
            </p>

            <ul className="mt-3 space-y-1.5 rounded-2xl border bg-background/60 p-3 text-[0.875rem]">
                {tagihanSaatIni.rincian.map((item) => (
                    <li key={item.label} className="flex items-center justify-between gap-2">
                        <span className="text-muted-foreground">
                            {item.label}
                            <span className="ml-1 rounded bg-muted px-1 py-0.5 text-[0.75rem] font-bold">
                                {item.scope}
                            </span>
                        </span>
                        <span className="font-bold tabular-nums">{formatRupiah(item.amount)}</span>
                    </li>
                ))}
            </ul>

            <MetodePembayaran bukti={bukti} setBukti={setBukti} />

            <Button className="mt-4 w-full" size="lg" onClick={kirim} disabled={submitting || !bukti}>
                {submitting ? (
                    <>
                        <Loader2 className="animate-spin" aria-hidden="true" />
                        Mengirim bukti…
                    </>
                ) : (
                    <>
                        <BadgeCheck aria-hidden="true" />
                        Kirim bukti pembayaran
                    </>
                )}
            </Button>

            <p className="mt-2 text-center text-[0.8125rem] text-muted-foreground">
                Pembayaran diverifikasi manual oleh Bendahara {warga.rt}.
            </p>
        </section>
    );
}

export default KartuPembayaran;
