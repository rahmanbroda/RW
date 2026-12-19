import { Download, ReceiptText, TrendingDown, TrendingUp, Wallet } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { InfoNote, SectionCard } from '@/components/admin/ui/admin-widgets';
import { formatCompactRupiah, percent } from '@/lib/utils';
import { iuranAdminRingkas, iuranTrend } from '@/data/admin';

function TrenIuran() {
    const max = Math.max(...iuranTrend.map((item) => item.target));

    return (
        <SectionCard
            title="Tren penerimaan iuran"
            description="Realisasi vs target 6 bulan terakhir"
            action={
                <Button size="sm" variant="outline" className="h-8 text-[0.8125rem]">
                    <Download aria-hidden="true" />
                    Ekspor
                </Button>
            }
        >
            <div className="flex items-end gap-2.5">
                {iuranTrend.map((item) => {
                    const realized = Math.round((item.collected / item.target) * 100);
                    const isCurrent = item.month === 'Des';

                    return (
                        <div key={item.month} className="flex min-w-0 flex-1 flex-col items-center gap-1">
                            <span className="text-[0.75rem] font-bold text-muted-foreground tabular-nums">
                                {realized}%
                            </span>
                            <div className="relative flex h-28 w-full items-end justify-center gap-0.5 rounded-lg bg-muted/40 p-0.5">
                                <div
                                    className="w-2/5 rounded-t bg-border"
                                    style={{ height: `${(item.target / max) * 100}%` }}
                                    title={`Target ${formatCompactRupiah(item.target)}`}
                                />
                                <div
                                    className={
                                        isCurrent
                                            ? 'w-2/5 rounded-t bg-gradient-to-t from-teal-700 to-emerald-500'
                                            : 'w-2/5 rounded-t bg-emerald-400/70'
                                    }
                                    style={{ height: `${(item.collected / max) * 100}%` }}
                                    title={`Terkumpul ${formatCompactRupiah(item.collected)}`}
                                />
                            </div>
                            <span
                                className={
                                    isCurrent
                                        ? 'text-[0.8125rem] font-extrabold text-brand'
                                        : 'text-[0.8125rem] font-semibold text-muted-foreground'
                                }
                            >
                                {item.month}
                            </span>
                        </div>
                    );
                })}
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-3 text-[0.75rem] text-muted-foreground">
                <span className="flex items-center gap-1.5">
                    <span className="size-2 rounded-sm bg-border" aria-hidden="true" />
                    Target
                </span>
                <span className="flex items-center gap-1.5">
                    <span className="size-2 rounded-sm bg-emerald-500" aria-hidden="true" />
                    Terkumpul
                </span>
                <span className="ml-auto font-semibold text-foreground/70">
                    Desember tersisa {iuranAdminRingkas.belumBayar} KK
                </span>
            </div>
        </SectionCard>
    );
}

function RingkasanIuran() {
    const collectPercent = percent(iuranAdminRingkas.terkumpul, iuranAdminRingkas.target);

    return (
        <SectionCard title="Ringkasan Desember 2026" description={`${collectPercent}% target bulanan tercapai`}>
            <div className="grid grid-cols-2 gap-2">
                {[
                    { icon: ReceiptText, label: 'Tagihan terbit', value: `${iuranAdminRingkas.terbit} KK`, tone: 'text-brand' },
                    { icon: Wallet, label: 'Sudah lunas', value: `${iuranAdminRingkas.lunas} KK`, tone: 'text-emerald-600' },
                    {
                        icon: TrendingUp,
                        label: 'Terkumpul',
                        value: formatCompactRupiah(iuranAdminRingkas.terkumpul),
                        tone: 'text-emerald-600',
                    },
                    {
                        icon: TrendingDown,
                        label: 'Belum bayar',
                        value: `${iuranAdminRingkas.belumBayar} KK`,
                        tone: 'text-amber-600',
                    },
                ].map((item) => (
                    <div key={item.label} className="rounded-xl border bg-background/60 p-2.5">
                        <item.icon className={`size-4 ${item.tone}`} aria-hidden="true" />
                        <p className="mt-1 text-[0.875rem] font-extrabold tabular-nums">{item.value}</p>
                        <p className="text-[0.75rem] text-muted-foreground">{item.label}</p>
                    </div>
                ))}
            </div>

            <InfoNote tone="emerald" className="mt-3">
                Kuitansi digital otomatis dikirim ke WhatsApp warga begitu bukti transfer diverifikasi bendahara.
            </InfoNote>
        </SectionCard>
    );
}

export { TrenIuran, RingkasanIuran };
