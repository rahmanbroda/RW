import { useState } from 'react';
import { Building2, Download, MapPin } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { BarMeter, InfoNote } from '@/components/admin/ui/admin-widgets';
import { cn, formatNumber, percent } from '@/lib/utils';
import { demografiAgregat, demografiMultiRt, genderAgregat, usiaAgregat } from '@/data/admin-rw';

function AgregatPanel() {
    const total = demografiAgregat.totalJiwa;

    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs">
            <p className="text-sm font-extrabold">Demografi agregat {demografiMultiRt.length} RT</p>
            <p className="text-[0.875rem] text-muted-foreground">
                {formatNumber(demografiAgregat.totalKk)} KK · {formatNumber(total)} jiwa
            </p>

            <div className="mt-3 flex h-3 overflow-hidden rounded-full bg-muted">
                {genderAgregat.map((item) => (
                    <div
                        key={item.label}
                        className={item.tone}
                        style={{ width: `${percent(item.value, total)}%` }}
                        title={`${item.label}: ${formatNumber(item.value)} jiwa`}
                    />
                ))}
            </div>
            <div className="mt-1.5 flex justify-between text-[0.8125rem] text-muted-foreground">
                {genderAgregat.map((item) => (
                    <span key={item.label}>
                        <span className="font-bold text-foreground">{formatNumber(item.value)}</span> {item.label}
                    </span>
                ))}
            </div>

            <ul className="mt-4 space-y-2.5 border-t pt-3">
                {usiaAgregat.map((item) => (
                    <BarMeter
                        key={item.label}
                        label={item.label}
                        value={item.value}
                        max={total}
                        hint={`${formatNumber(item.value)} jiwa`}
                        tone={item.tone}
                    />
                ))}
            </ul>

            <div className="mt-3 grid grid-cols-2 gap-2 border-t pt-3">
                <div className="rounded-xl border bg-background/60 p-2.5">
                    <p className="text-[0.75rem] text-muted-foreground">Rumah kontrak</p>
                    <p className="text-[0.875rem] font-extrabold tabular-nums">
                        {formatNumber(demografiAgregat.totalKontrak)}
                    </p>
                </div>
                <div className="rounded-xl border bg-background/60 p-2.5">
                    <p className="text-[0.75rem] text-muted-foreground">Kamar kos</p>
                    <p className="text-[0.875rem] font-extrabold tabular-nums">
                        {formatNumber(demografiAgregat.totalKos)}
                    </p>
                </div>
            </div>
        </section>
    );
}

function PerRtPanel() {
    const [aktif, setAktif] = useState(demografiMultiRt[0].code);
    const terpilih = demografiMultiRt.find((rt) => rt.code === aktif) ?? demografiMultiRt[0];
    const maxJiwa = Math.max(...demografiMultiRt.map((rt) => rt.jiwa));

    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-extrabold">Demografi per RT</p>
                    <p className="text-[0.875rem] text-muted-foreground">Klik RT untuk melihat rincian</p>
                </div>
                <Badge variant="secondary" className="text-[0.8125rem]">
                    {demografiMultiRt.length} RT
                </Badge>
            </div>

            <ul className="mt-3 space-y-2.5">
                {demografiMultiRt.map((rt) => (
                    <li key={rt.code}>
                        <button
                            type="button"
                            onClick={() => setAktif(rt.code)}
                            className={cn(
                                'w-full rounded-xl px-2 py-1.5 text-left transition-colors',
                                aktif === rt.code ? 'bg-brand-soft/70' : 'hover:bg-accent/50',
                            )}
                        >
                            <div className="flex items-center justify-between gap-2 text-[0.875rem]">
                                <span className="font-bold">{rt.code}</span>
                                <span className="text-muted-foreground tabular-nums">
                                    {formatNumber(rt.jiwa)} jiwa · {rt.kk} KK
                                </span>
                            </div>
                            <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-muted">
                                <div
                                    className={cn('h-full rounded-full', aktif === rt.code ? 'bg-brand' : 'bg-emerald-400/70')}
                                    style={{ width: `${percent(rt.jiwa, maxJiwa)}%` }}
                                />
                            </div>
                        </button>
                    </li>
                ))}
            </ul>

            <div className="mt-3 rounded-2xl border bg-background/60 p-3">
                <p className="flex items-center gap-1.5 text-[0.875rem] font-extrabold">
                    <MapPin className="size-3.5 text-brand" aria-hidden="true" />
                    {terpilih.code} · Ketua {terpilih.head}
                </p>
                <ul className="mt-2 grid grid-cols-2 gap-1.5 text-[0.8125rem]">
                    {[
                        ['Jiwa', formatNumber(terpilih.jiwa)],
                        ['KK', terpilih.kk],
                        ['Laki-laki', formatNumber(terpilih.laki)],
                        ['Perempuan', formatNumber(terpilih.perempuan)],
                        ['Balita', terpilih.balita],
                        ['Lansia', terpilih.lansia],
                        ['Kontrak', terpilih.kontrak],
                        ['Kos', terpilih.kos],
                    ].map(([label, value]) => (
                        <li key={label} className="flex items-center justify-between gap-2 rounded-lg bg-card px-2 py-1">
                            <span className="text-muted-foreground">{label}</span>
                            <span className="font-bold tabular-nums">{value}</span>
                        </li>
                    ))}
                </ul>
                <p className="mt-2 text-[0.75rem] text-muted-foreground">
                    Rasio tanggungan {terpilih.rasioTanggungan}% (balita + anak + lansia terhadap usia produktif).
                </p>
            </div>
        </section>
    );
}

function KependudukanInfo() {
    return (
        <section className="rounded-3xl border border-sky-200 bg-sky-50 p-4">
            <p className="flex items-center gap-1.5 text-[0.875rem] font-extrabold text-sky-900">
                <Building2 className="size-3.5" aria-hidden="true" />
                Batas akses Admin RW
            </p>
            <p className="mt-1 text-[0.8125rem] leading-relaxed text-sky-900/85">
                Admin RW melihat <span className="font-bold">data agregat</span> seluruh RT. Data pribadi warga
                (NIK/KK) hanya tampil pada tingkat RT melalui Admin RT masing-masing, sesuai isolasi data dan UU PDP.
            </p>
            <InfoNote tone="emerald" className="mt-2">
                Ekspor demografi tersedia dalam Excel &amp; PDF untuk laporan ke Kelurahan Sukamaju.
            </InfoNote>
            <Button size="sm" variant="outline" className="mt-2 h-8 w-full text-[0.8125rem]">
                <Download aria-hidden="true" />
                Ekspor demografi multi-RT
            </Button>
        </section>
    );
}

export { AgregatPanel, PerRtPanel, KependudukanInfo };

