import { Badge } from '@/components/ui/badge';
import { cn, formatCompactRupiah, percent } from '@/lib/utils';
import { kasSummary } from '@/data/warga';

function KasPerRt() {
    const max = Math.max(...kasSummary.rtCash.map((item) => item.balance));

    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs">
            <p className="text-sm font-extrabold">Saldo kas seluruh RT</p>
            <p className="text-[0.875rem] text-muted-foreground">Pembukuan terisolasi per RT</p>

            <ul className="mt-3 space-y-2.5">
                {kasSummary.rtCash.map((rt) => {
                    const paidPercent = percent(rt.paid, rt.total);
                    const mine = rt.code === kasSummary.rt.code;

                    return (
                        <li key={rt.code}>
                            <div className="flex items-center justify-between gap-2 text-[0.875rem]">
                                <span className={cn('flex items-center gap-1.5 font-bold', mine && 'text-brand')}>
                                    {rt.code}
                                    {mine ? (
                                        <Badge variant="soft" className="px-1.5 py-0.5 text-[0.75rem]">
                                            Anda
                                        </Badge>
                                    ) : null}
                                </span>
                                <span className="font-bold tabular-nums">{formatCompactRupiah(rt.balance)}</span>
                            </div>
                            <div className="mt-1 flex items-center gap-2">
                                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                                    <div
                                        className={cn(
                                            'h-full rounded-full',
                                            mine
                                                ? 'bg-gradient-to-r from-teal-700 to-emerald-500'
                                                : 'bg-emerald-400/70',
                                        )}
                                        style={{ width: `${(rt.balance / max) * 100}%` }}
                                    />
                                </div>
                                <span className="w-20 text-right text-[0.75rem] text-muted-foreground">
                                    {paidPercent}% bayar
                                </span>
                            </div>
                        </li>
                    );
                })}
            </ul>
        </section>
    );
}

export default KasPerRt;
