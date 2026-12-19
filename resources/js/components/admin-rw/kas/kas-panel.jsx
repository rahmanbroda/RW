import { Download, TrendingDown, TrendingUp, Wallet } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { BarMeter, InfoNote, SectionCard } from '@/components/admin/ui/admin-widgets';
import { cn, formatCompactRupiah, formatRupiah } from '@/lib/utils';
import { kasRwKategori, kasRwPerRt, kasRwRingkas, kasRwTren } from '@/data/admin-rw';

function KasTren() {
    const max = Math.max(...kasRwTren.map((item) => item.inflow));

    return (
        <SectionCard
            title="Arus kas RW 6 bulan"
            description="Pemasukan vs pengeluaran kas RW"
            action={
                <Button size="sm" variant="outline" className="h-8 text-[0.8125rem]">
                    <Download aria-hidden="true" />
                    Ekspor PDF
                </Button>
            }
        >
            <div className="flex items-end gap-2.5">
                {kasRwTren.map((item) => (
                    <div key={item.month} className="flex min-w-0 flex-1 flex-col items-center gap-1">
                        <div className="flex h-28 w-full items-end justify-center gap-0.5 rounded-lg bg-muted/40 p-0.5">
                            <div
                                className="w-2/5 rounded-t bg-emerald-500"
                                style={{ height: `${(item.inflow / max) * 100}%` }}
                                title={`Masuk ${formatCompactRupiah(item.inflow)}`}
                            />
                            <div
                                className="w-2/5 rounded-t bg-amber-500"
                                style={{ height: `${(item.outflow / max) * 100}%` }}
                                title={`Keluar ${formatCompactRupiah(item.outflow)}`}
                            />
                        </div>
                        <span className="text-[0.8125rem] font-semibold text-muted-foreground">{item.month}</span>
                    </div>
                ))}
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-3 text-[0.75rem] text-muted-foreground">
                <span className="flex items-center gap-1.5">
                    <span className="size-2 rounded-sm bg-emerald-500" aria-hidden="true" />
                    Pemasukan
                </span>
                <span className="flex items-center gap-1.5">
                    <span className="size-2 rounded-sm bg-amber-500" aria-hidden="true" />
                    Pengeluaran
                </span>
            </div>
        </SectionCard>
    );
}

function KasRingkasPanel() {
    return (
        <SectionCard title="Saldo kas RW" description="Posisi per 18 Desember 2026">
            <div className="rounded-2xl bg-gradient-to-br from-teal-900 to-emerald-900 p-3 text-white">
                <p className="text-[0.8125rem] font-semibold text-emerald-50/80">Saldo kas RW 05</p>
                <p className="mt-0.5 font-display text-xl font-extrabold tabular-nums">
                    {formatRupiah(kasRwRingkas.saldo)}
                </p>
                <div className="mt-2 flex flex-wrap gap-3 text-[0.75rem]">
                    <span className="flex items-center gap-1">
                        <TrendingUp className="size-3" aria-hidden="true" />
                        Masuk {formatCompactRupiah(kasRwRingkas.masukBulanIni)}
                    </span>
                    <span className="flex items-center gap-1">
                        <TrendingDown className="size-3" aria-hidden="true" />
                        Keluar {formatCompactRupiah(kasRwRingkas.keluarBulanIni)}
                    </span>
                </div>
            </div>

            <ul className="mt-3 space-y-1.5 text-[0.8125rem]">
                <li className="flex items-center justify-between gap-2">
                    <span className="text-muted-foreground">Setoran dari 8 RT</span>
                    <span className="font-semibold tabular-nums">{formatCompactRupiah(kasRwRingkas.setoranDariRt)}</span>
                </li>
                <li className="flex items-center justify-between gap-2">
                    <span className="text-muted-foreground">Target saldo tahun</span>
                    <span className="font-semibold tabular-nums">{formatCompactRupiah(kasRwRingkas.targetTahun)}</span>
                </li>
            </ul>

            <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border bg-background/60 px-3 py-2">
                <span className="flex items-center gap-1.5 text-[0.8125rem] font-semibold">
                    <Wallet className="size-3.5 text-brand" aria-hidden="true" />
                    Rekening kas RW
                </span>
                <Badge variant="secondary" className="text-[0.75rem]">
                    BRI 0205 0100 2345 301
                </Badge>
            </div>
        </SectionCard>
    );
}

function KasKategori() {
    const total = kasRwKategori.reduce((sum, item) => sum + item.amount, 0);

    return (
        <SectionCard title="Struktur pengeluaran RW" description={`Total ${formatCompactRupiah(total)} · Desember`}>
            <ul className="space-y-2.5">
                {kasRwKategori.map((item) => (
                    <BarMeter
                        key={item.label}
                        label={item.label}
                        value={item.amount}
                        max={total}
                        hint={formatCompactRupiah(item.amount)}
                        tone={item.tone}
                    />
                ))}
            </ul>
            <InfoNote className="mt-3">
                Pengeluaran terbesar adalah honor satpam terpadu yang melayani seluruh 8 RT.
            </InfoNote>
        </SectionCard>
    );
}

function KasPerRt() {
    const max = Math.max(...kasRwPerRt.map((rt) => rt.saldo));

    return (
        <SectionCard title="Kas RT & setoran ke RW" description="Isolasi pembukuan RT tetap terjaga">
            <ul className="space-y-2">
                {kasRwPerRt.map((rt) => (
                    <li key={rt.rt} className="rounded-xl border bg-background/60 px-2.5 py-1.5">
                        <div className="flex items-center justify-between gap-2 text-[0.8125rem]">
                            <span className="font-bold">{rt.rt}</span>
                            <span className="text-muted-foreground tabular-nums">
                                saldo {formatCompactRupiah(rt.saldo)}
                            </span>
                            <span
                                className={cn(
                                    'font-semibold tabular-nums',
                                    rt.terima > 0 ? 'text-emerald-700' : 'text-rose-600',
                                )}
                            >
                                {rt.terima > 0 ? `+${formatCompactRupiah(rt.terima)}` : 'belum setor'}
                            </span>
                        </div>
                        <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-muted">
                            <div
                                className="h-full rounded-full bg-brand"
                                style={{ width: `${(rt.saldo / max) * 100}%` }}
                            />
                        </div>
                    </li>
                ))}
            </ul>
            <InfoNote tone="sky" className="mt-3">
                Admin RW hanya membaca agregat setoran. Rincian transaksi internal kas RT tetap menjadi kewenangan
                Admin RT masing-masing.
            </InfoNote>
        </SectionCard>
    );
}

export { KasTren, KasRingkasPanel, KasKategori, KasPerRt };
