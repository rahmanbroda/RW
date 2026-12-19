import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn, formatRupiah } from '@/lib/utils';
import { kasSummary, kasTransaksi } from '@/data/warga';

function KasTransaksi() {
    const [filter, setFilter] = useState('semua');
    const rows = filter === 'semua' ? kasTransaksi : kasTransaksi.filter((item) => item.type === filter);

    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-extrabold">Buku kas {kasSummary.rt.code}</p>
                    <p className="text-[0.875rem] text-muted-foreground">Mutasi Desember 2026 · dapat diaudit warga</p>
                </div>
                <div className="flex gap-1.5" role="group" aria-label="Filter mutasi kas">
                    {[
                        { id: 'semua', label: 'Semua' },
                        { id: 'masuk', label: 'Masuk' },
                        { id: 'keluar', label: 'Keluar' },
                    ].map((item) => (
                        <Button
                            key={item.id}
                            size="sm"
                            variant={filter === item.id ? 'default' : 'outline'}
                            className="h-7 px-2.5 text-[0.8125rem]"
                            onClick={() => setFilter(item.id)}
                        >
                            {item.label}
                        </Button>
                    ))}
                </div>
            </div>

            <ul className="mt-3 divide-y">
                {rows.map((item) => {
                    const masuk = item.type === 'masuk';

                    return (
                        <li key={item.id} className="flex items-center gap-3 py-2.5">
                            <span
                                className={cn(
                                    'grid size-8 shrink-0 place-items-center rounded-lg',
                                    masuk ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700',
                                )}
                            >
                                {masuk ? (
                                    <ArrowDownRight className="size-4" aria-hidden="true" />
                                ) : (
                                    <ArrowUpRight className="size-4" aria-hidden="true" />
                                )}
                            </span>
                            <div className="min-w-0 flex-1">
                                <p className="truncate text-[0.875rem] font-bold">{item.description}</p>
                                <p className="truncate text-[0.8125rem] text-muted-foreground">
                                    {item.date} · {item.category} · {item.ref}
                                </p>
                            </div>
                            <span
                                className={cn(
                                    'shrink-0 text-[0.875rem] font-extrabold tabular-nums',
                                    masuk ? 'text-emerald-700' : 'text-amber-700',
                                )}
                            >
                                {masuk ? '+' : '−'}
                                {formatRupiah(item.amount)}
                            </span>
                        </li>
                    );
                })}
            </ul>

            <div className="mt-3 flex items-start gap-2 rounded-xl border border-sky-200 bg-sky-50 p-2.5">
                <Info className="mt-0.5 size-3.5 shrink-0 text-sky-700" aria-hidden="true" />
                <p className="text-[0.8125rem] leading-relaxed text-sky-900">
                    Setiap transaksi wajib dilengkapi kategori dan foto nota. Warga dapat meminta klarifikasi melalui
                    menu Aduan.
                </p>
            </div>
        </section>
    );
}

export default KasTransaksi;
