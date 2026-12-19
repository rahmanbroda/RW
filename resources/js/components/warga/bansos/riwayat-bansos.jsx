import { Badge } from '@/components/ui/badge';
import { BadgeCheck } from 'lucide-react';
import { bansosRiwayat } from '@/data/warga';

function RiwayatBansos() {
    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-extrabold">Riwayat distribusi bantuan</p>
                    <p className="text-[0.875rem] text-muted-foreground">Tercatat digital per penerimaan</p>
                </div>
                <Badge variant="secondary" className="text-[0.8125rem]">
                    {bansosRiwayat.length} transaksi
                </Badge>
            </div>

            <ul className="mt-3 divide-y">
                {bansosRiwayat.map((item) => (
                    <li key={item.id} className="flex flex-wrap items-center gap-2 py-2.5">
                        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-soft text-[0.75rem] font-extrabold text-brand">
                            {item.program}
                        </span>
                        <div className="min-w-0 flex-1">
                            <p className="truncate text-[0.875rem] font-bold">{item.amount}</p>
                            <p className="truncate text-[0.8125rem] text-muted-foreground">
                                {item.period} · {item.officer}
                            </p>
                        </div>
                        <div className="text-right">
                            <p className="text-[0.8125rem] font-bold">{item.receivedAt}</p>
                            <p className="flex items-center justify-end gap-1 text-[0.75rem] text-emerald-700">
                                <BadgeCheck className="size-2.5" aria-hidden="true" />
                                Terverifikasi
                            </p>
                        </div>
                    </li>
                ))}
            </ul>

            <p className="mt-3 rounded-xl bg-muted/60 px-3 py-2 text-[0.8125rem] leading-relaxed text-muted-foreground">
                Bukti serah terima (foto/tanda tangan digital) disimpan pengurus dan dapat diaudit oleh Admin RW. Data
                bansos tidak pernah dibuka ke publik.
            </p>
        </section>
    );
}

export default RiwayatBansos;
