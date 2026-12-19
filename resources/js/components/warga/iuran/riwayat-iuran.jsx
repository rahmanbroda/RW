import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ClipboardList, Download } from 'lucide-react';
import { formatRupiah } from '@/lib/utils';
import { riwayatIuran } from '@/data/warga';

function RiwayatIuran() {
    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs">
            <div className="flex items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-extrabold">Riwayat pembayaran</p>
                    <p className="text-[0.875rem] text-muted-foreground">6 bulan terakhir · semua lunas</p>
                </div>
                <Button variant="ghost" size="sm" className="h-7 px-2 text-[0.8125rem]">
                    <ClipboardList aria-hidden="true" />
                    Ekspor
                </Button>
            </div>

            <ul className="mt-3 divide-y">
                {riwayatIuran.map((item) => (
                    <li key={item.id} className="flex flex-wrap items-center gap-2 py-2.5">
                        <div className="min-w-0 flex-1">
                            <p className="text-[0.875rem] font-bold">{item.periode}</p>
                            <p className="truncate font-mono text-[0.75rem] text-muted-foreground">
                                {item.receipt} · {item.method}
                            </p>
                        </div>
                        <Badge className="border-transparent bg-emerald-100 text-[0.75rem] text-emerald-700">Lunas</Badge>
                        <div className="text-right">
                            <p className="text-[0.875rem] font-extrabold tabular-nums">{formatRupiah(item.amount)}</p>
                            <p className="text-[0.75rem] text-muted-foreground">{item.paidAt}</p>
                        </div>
                        <Button variant="outline" size="icon-sm" className="size-7" aria-label={`Unduh kuitansi ${item.periode}`}>
                            <Download className="size-3" />
                        </Button>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default RiwayatIuran;
