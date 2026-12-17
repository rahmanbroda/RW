import { useState } from 'react';
import { BadgeCheck, Building2, Loader2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatRupiah } from '@/lib/utils';
import { MetodePembayaran } from '@/components/warga/iuran/metode-pembayaran';
import { tagihanSaatIni, warga } from '@/data/warga';

function KartuPembayaran() {
    const [metode, setMetode] = useState('qris');
    const [submitting, setSubmitting] = useState(false);
    const [bukti, setBukti] = useState(null);
    const [lunas, setLunas] = useState(false);

    const bayar = () => {
        setSubmitting(true);
        window.setTimeout(() => {
            setSubmitting(false);
            setLunas(true);
        }, 800);
    };

    if (lunas) {
        return (
            <section className="rounded-3xl border-2 border-emerald-300 bg-card p-5 shadow-lg shadow-emerald-900/5">
                <div className="flex flex-col items-center gap-2 rounded-2xl bg-emerald-50 p-5 text-center">
                    <span className="grid size-12 place-items-center rounded-full bg-emerald-600 text-white">
                        <BadgeCheck className="size-6" aria-hidden="true" />
                    </span>
                    <p className="text-sm font-extrabold text-emerald-900">Pembayaran berhasil</p>
                    <p className="text-[0.68rem] text-emerald-800">
                        {formatRupiah(tagihanSaatIni.total)} · {tagihanSaatIni.periode}
                    </p>
                    <Badge className="border-transparent bg-white font-mono text-[0.6rem] text-emerald-800">
                        KW-2026-12-0301
                    </Badge>
                </div>

                <dl className="mt-3 space-y-1.5 rounded-2xl border bg-background/60 p-3 text-[0.65rem]">
                    {[
                        ['No. kuitansi', 'KW-2026-12-0301'],
                        ['Metode', tagihanSaatIni.metode.find((item) => item.id === metode)?.label],
                        ['Atas nama', warga.name],
                        ['Wilayah', `${warga.rt} · ${warga.rw}`],
                    ].map(([label, value]) => (
                        <div key={label} className="flex items-center justify-between gap-2">
                            <dt className="text-muted-foreground">{label}</dt>
                            <dd className="font-bold text-right">{value}</dd>
                        </div>
                    ))}
                </dl>

                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    <Button size="sm">
                        <BadgeCheck aria-hidden="true" />
                        Unduh kuitansi
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => setLunas(false)}>
                        Kembali
                    </Button>
                </div>
                <p className="mt-2 text-center text-[0.6rem] text-muted-foreground">
                    Kuitansi juga dikirim ke WhatsApp {warga.phone}.
                </p>
            </section>
        );
    }

    return (
        <section className="rounded-3xl border-2 border-brand/25 bg-card p-5 shadow-lg shadow-teal-900/5">
            <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                    <p className="text-sm font-extrabold">Tagihan {tagihanSaatIni.periode}</p>
                    <p className="text-[0.68rem] text-muted-foreground">
                        Jatuh tempo {tagihanSaatIni.jatuhTempo} · {warga.rt}
                    </p>
                </div>
                <Badge className="border-transparent bg-amber-100 text-[0.62rem] text-amber-800">Belum dibayar</Badge>
            </div>

            <p className="mt-4 font-display text-3xl font-extrabold tracking-tight tabular-nums">
                {formatRupiah(tagihanSaatIni.total)}
            </p>

            <ul className="mt-3 space-y-1.5 rounded-2xl border bg-background/60 p-3 text-[0.7rem]">
                {tagihanSaatIni.rincian.map((item) => (
                    <li key={item.label} className="flex items-center justify-between gap-2">
                        <span className="text-muted-foreground">
                            {item.label}
                            <span className="ml-1 rounded bg-muted px-1 py-px text-[0.52rem] font-bold">
                                {item.scope}
                            </span>
                        </span>
                        <span className="font-bold tabular-nums">{formatRupiah(item.amount)}</span>
                    </li>
                ))}
            </ul>

            <MetodePembayaran metode={metode} setMetode={setMetode} bukti={bukti} setBukti={setBukti} />

            <Button
                className="mt-4 w-full"
                size="lg"
                onClick={bayar}
                disabled={submitting || (metode === 'transfer' && !bukti)}
            >
                {submitting ? (
                    <>
                        <Loader2 className="animate-spin" aria-hidden="true" />
                        Memproses pembayaran…
                    </>
                ) : (
                    <>
                        <BadgeCheck aria-hidden="true" />
                        Bayar {formatRupiah(tagihanSaatIni.total)}
                    </>
                )}
            </Button>

            <p className="mt-2 flex items-center justify-center gap-1.5 text-[0.6rem] text-muted-foreground">
                <Building2 className="size-3" aria-hidden="true" />
                Prototipe: transaksi tidak dikirim ke payment gateway.
            </p>
        </section>
    );
}

export default KartuPembayaran;
