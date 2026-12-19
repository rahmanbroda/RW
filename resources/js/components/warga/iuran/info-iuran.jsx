import { CalendarClock, Info, ShieldCheck, Wallet } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/warga/ui/dashboard-widgets';
import { formatRupiah, percent } from '@/lib/utils';
import { kasSummary, tunggakan } from '@/data/warga';

function InfoIuran() {
    const rt = kasSummary.rt;
    const paidPercent = percent(rt.paid, rt.total);

    return (
        <div className="space-y-4">
            <section className="rounded-3xl border bg-card p-5 shadow-xs">
                <p className="text-sm font-extrabold">Ringkasan kewajiban</p>
                <div className="mt-3 grid grid-cols-2 gap-2">
                    <div className="rounded-xl border bg-background/60 p-3">
                        <p className="text-[0.8125rem] text-muted-foreground">Tunggakan</p>
                        <p className="mt-0.5 text-sm font-extrabold tabular-nums">{formatRupiah(tunggakan.total)}</p>
                        <p className="text-[0.75rem] text-emerald-700">{tunggakan.jumlahBulan} bulan tertunggak</p>
                    </div>
                    <div className="rounded-xl border bg-background/60 p-3">
                        <p className="text-[0.8125rem] text-muted-foreground">Partisipasi {rt.code}</p>
                        <p className="mt-0.5 text-sm font-extrabold tabular-nums">{paidPercent}%</p>
                        <p className="text-[0.75rem] text-muted-foreground">
                            {rt.paid}/{rt.total} KK
                        </p>
                    </div>
                </div>
                <Progress value={paidPercent} className="mt-3" tone="emerald" />
            </section>

            <section className="rounded-3xl border bg-card p-5 shadow-xs">
                <p className="text-sm font-extrabold">Jenis iuran aktif</p>
                <ul className="mt-2.5 space-y-2 text-[0.875rem]">
                    {[
                        { label: 'Iuran Kebersihan', scope: 'RT-03', amount: 35000, cycle: 'Bulanan' },
                        { label: 'Iuran Keamanan', scope: 'RT-03', amount: 40000, cycle: 'Bulanan' },
                        { label: 'Kas RT', scope: 'RT-03', amount: 25000, cycle: 'Bulanan' },
                        { label: 'Iuran Terpadu RW', scope: 'RW 05', amount: 15000, cycle: 'Bulanan' },
                        { label: 'Dana Kematian', scope: 'RT-03', amount: null, cycle: 'Insidental' },
                    ].map((item) => (
                        <li key={item.label} className="flex items-center justify-between gap-2 rounded-lg border bg-background/60 px-2.5 py-1.5">
                            <div className="min-w-0">
                                <p className="truncate font-bold">{item.label}</p>
                                <p className="text-[0.75rem] text-muted-foreground">
                                    {item.scope} · {item.cycle}
                                </p>
                            </div>
                            <span className="shrink-0 text-[0.8125rem] font-extrabold tabular-nums">
                                {item.amount ? formatRupiah(item.amount) : 'Sukarela'}
                            </span>
                        </li>
                    ))}
                </ul>
            </section>

            <section className="rounded-3xl border border-sky-200 bg-sky-50 p-4">
                <p className="flex items-center gap-1.5 text-[0.875rem] font-extrabold text-sky-900">
                    <CalendarClock className="size-3.5" aria-hidden="true" />
                    Tagihan otomatis tanggal 1
                </p>
                <p className="mt-1 text-[0.8125rem] leading-relaxed text-sky-800/85">
                    Tagihan bulanan dibuat otomatis setiap tanggal 1. Ringkasan tagihan dikirim sebagai tautan
                    WhatsApp (Fase 0) dan akan memakai WhatsApp Gateway pada Fase 2, bersamaan dengan terbitnya
                    kuitansi digital.
                </p>
            </section>

            <section className="rounded-3xl border bg-muted/40 p-4">
                <p className="flex items-center gap-1.5 text-[0.875rem] font-extrabold">
                    <ShieldCheck className="size-3.5 text-brand" aria-hidden="true" />
                    Transparansi terjamin
                </p>
                <p className="mt-1 text-[0.8125rem] leading-relaxed text-muted-foreground">
                    Nama penunggak tidak pernah ditampilkan ke publik. Warga hanya melihat rekap persentase dan saldo
                    kas wilayahnya.
                </p>
                <Badge variant="secondary" className="mt-2 text-[0.75rem]">
                    <Wallet className="size-2.5" aria-hidden="true" />
                    Saldo {rt.code}: {formatRupiah(rt.balance)}
                </Badge>
            </section>
        </div>
    );
}

export default InfoIuran;
