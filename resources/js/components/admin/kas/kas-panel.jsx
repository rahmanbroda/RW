import { Download, TrendingDown, TrendingUp, Wallet } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { InfoNote, SectionCard } from '@/components/admin/ui/admin-widgets';
import { cn, formatCompactRupiah, percent } from '@/lib/utils';
import { kasAdminMutasiTren, kasAdminRingkas, kasKategori } from '@/data/admin';

function KasTren() {
    const max = Math.max(...kasAdminMutasiTren.map((item) => item.inflow));

    return (
        <SectionCard
            title="Arus kas 6 bulan"
            description="Pemasukan vs pengeluaran kas RT-03"
            action={
                <Button size="sm" variant="outline" className="h-8 text-[0.8125rem]">
                    <Download aria-hidden="true" />
                    Ekspor PDF
                </Button>
            }
        >
            <div className="flex items-end gap-2.5">
                {kasAdminMutasiTren.map((item) => (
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

function KasKategoriPanel() {
    const total = kasKategori.reduce((sum, item) => sum + item.amount, 0);

    return (
        <SectionCard title="Struktur pengeluaran" description="Desember 2026 per kategori">
            <ul className="space-y-2.5">
                {kasKategori.map((item) => (
                    <li key={item.label}>
                        <div className="flex items-center justify-between gap-2 text-[0.875rem]">
                            <span className="truncate font-semibold text-foreground/80">{item.label}</span>
                            <span className="shrink-0 font-extrabold tabular-nums">
                                {formatCompactRupiah(item.amount)}
                            </span>
                        </div>
                        <div className="mt-1 h-2 overflow-hidden rounded-full bg-muted">
                            <div
                                className={cn('h-full rounded-full', item.tone)}
                                style={{ width: `${percent(item.amount, total)}%` }}
                            />
                        </div>
                    </li>
                ))}
            </ul>

            <div className="mt-3 flex items-center justify-between gap-2 border-t pt-3 text-[0.8125rem]">
                <span className="text-muted-foreground">Total pengeluaran</span>
                <span className="font-extrabold tabular-nums">{formatCompactRupiah(total)}</span>
            </div>

            <InfoNote className="mt-3">
                Setoran kontribusi ke RW {formatCompactRupiah(kasAdminRingkas.setoranRw)} dibukukan terpisah sebagai
                kewajiban kolektif, bukan pengeluaran operasional.
            </InfoNote>
        </SectionCard>
    );
}

function KasRingkasPanel() {
    return (
        <SectionCard title="Ringkasan saldo" description="Posisi per 18 Desember 2026">
            <div className="rounded-2xl bg-gradient-to-br from-teal-800 to-emerald-900 p-3 text-white">
                <p className="text-[0.8125rem] font-semibold text-emerald-50/80">Saldo kas RT-03</p>
                <p className="mt-0.5 font-display text-xl font-extrabold tabular-nums">
                    {formatCompactRupiah(kasAdminRingkas.saldo)}
                </p>
                <div className="mt-2 flex flex-wrap gap-3 text-[0.75rem]">
                    <span className="flex items-center gap-1">
                        <TrendingUp className="size-3" aria-hidden="true" />
                        Masuk {formatCompactRupiah(kasAdminRingkas.masukBulanIni)}
                    </span>
                    <span className="flex items-center gap-1">
                        <TrendingDown className="size-3" aria-hidden="true" />
                        Keluar {formatCompactRupiah(kasAdminRingkas.keluarBulanIni)}
                    </span>
                </div>
            </div>

            <ul className="mt-3 space-y-1.5 text-[0.8125rem]">
                <li className="flex items-center justify-between gap-2">
                    <span className="text-muted-foreground">Target iuran Desember</span>
                    <span className="font-semibold tabular-nums">
                        {formatCompactRupiah(kasAdminRingkas.targetIuran)}
                    </span>
                </li>
                <li className="flex items-center justify-between gap-2">
                    <span className="text-muted-foreground">Iuran terkumpul</span>
                    <span className="font-semibold text-emerald-700 tabular-nums">
                        {formatCompactRupiah(kasAdminRingkas.terkumpul)}
                    </span>
                </li>
                <li className="flex items-center justify-between gap-2">
                    <span className="text-muted-foreground">Setoran ke RW</span>
                    <span className="font-semibold tabular-nums">{formatCompactRupiah(kasAdminRingkas.setoranRw)}</span>
                </li>
            </ul>

            <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border bg-background/60 px-3 py-2">
                <span className="flex items-center gap-1.5 text-[0.8125rem] font-semibold">
                    <Wallet className="size-3.5 text-brand" aria-hidden="true" />
                    Rekening kas RT
                </span>
                <Badge variant="secondary" className="text-[0.75rem]">
                    BNI 0123 456 789
                </Badge>
            </div>
        </SectionCard>
    );
}

export { KasTren, KasKategoriPanel, KasRingkasPanel };

