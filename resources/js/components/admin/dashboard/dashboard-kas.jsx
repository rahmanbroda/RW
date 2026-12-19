import { Link } from '@inertiajs/react';
import { ChevronRight, TrendingUp } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/warga/ui/dashboard-widgets';
import { formatCompactRupiah, formatNumber, formatRupiah, percent } from '@/lib/utils';
import { agendaAdmin, iuranAdminRingkas, kasAdminRingkas, kasAdminTransaksi } from '@/data/admin';

function IuranKesehatanCard() {
    const { lunas, terbit, belumBayar, terkumpul, target } = iuranAdminRingkas;
    const collectPercent = percent(terkumpul, target);
    const terbaru = kasAdminTransaksi.filter((item) => item.type === 'masuk').slice(0, 2);

    return (
        <section className="flex flex-col rounded-3xl border bg-card p-5 shadow-xs">
            <div className="flex items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-extrabold">Iuran {iuranAdminRingkas.periode}</p>
                    <p className="text-[0.875rem] text-muted-foreground">
                        {formatNumber(lunas)} dari {formatNumber(terbit)} KK lunas
                    </p>
                </div>
                <Badge className="border-transparent bg-emerald-100 text-[0.8125rem] text-emerald-700">
                    <TrendingUp className="size-3" aria-hidden="true" />
                    {collectPercent}% target
                </Badge>
            </div>

            <div className="mt-3 flex items-end justify-between gap-2">
                <p className="font-display text-xl font-extrabold tracking-tight tabular-nums">
                    {formatCompactRupiah(terkumpul)}
                </p>
                <p className="text-[0.8125rem] text-muted-foreground">dari {formatRupiah(target)}</p>
            </div>
            <Progress value={collectPercent} className="mt-1.5" tone="brand" />

            <div className="mt-3 grid grid-cols-3 gap-2 border-t pt-3 text-center">
                <div>
                    <p className="text-[0.8125rem] text-muted-foreground">Lunas</p>
                    <p className="text-[0.875rem] font-extrabold text-emerald-700 tabular-nums">{formatNumber(lunas)}</p>
                </div>
                <div>
                    <p className="text-[0.8125rem] text-muted-foreground">Verifikasi</p>
                    <p className="text-[0.875rem] font-extrabold text-sky-700 tabular-nums">
                        {formatNumber(iuranAdminRingkas.menungguVerifikasi)}
                    </p>
                </div>
                <div>
                    <p className="text-[0.8125rem] text-muted-foreground">Belum bayar</p>
                    <p className="text-[0.875rem] font-extrabold text-amber-700 tabular-nums">
                        {formatNumber(belumBayar)}
                    </p>
                </div>
            </div>

            <ul className="mt-3 space-y-1.5 border-t pt-3">
                {terbaru.map((item) => (
                    <li key={item.id} className="flex items-center justify-between gap-2 text-[0.8125rem]">
                        <span className="truncate text-muted-foreground">{item.description}</span>
                        <span className="shrink-0 font-bold text-emerald-700 tabular-nums">
                            +{formatRupiah(item.amount)}
                        </span>
                    </li>
                ))}
            </ul>

            <Button asChild className="mt-4 w-full" size="sm">
                <Link href="/admin/iuran">
                    Verifikasi pembayaran
                    <ChevronRight aria-hidden="true" />
                </Link>
            </Button>
        </section>
    );
}

function KasRingkasCard() {
    const transaksi = kasAdminTransaksi.slice(0, 4);
    const max = Math.max(...transaksi.map((item) => item.amount));

    return (
        <section className="flex flex-col rounded-3xl border bg-card p-5 shadow-xs">
            <div className="flex items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-extrabold">Saldo kas RT-03</p>
                    <p className="text-[0.875rem] text-muted-foreground">Wajib diaudit warga</p>
                </div>
                <Button asChild variant="ghost" size="sm" className="h-7 px-2 text-[0.8125rem]">
                    <Link href="/admin/kas">
                        Buku kas
                        <ChevronRight aria-hidden="true" />
                    </Link>
                </Button>
            </div>

            <p className="mt-3 font-display text-2xl font-extrabold tracking-tight tabular-nums">
                {formatRupiah(kasAdminRingkas.saldo)}
            </p>

            <div className="mt-3 grid grid-cols-2 gap-2">
                <div className="rounded-xl border bg-emerald-50/60 p-2.5">
                    <p className="text-[0.8125rem] font-semibold text-emerald-800">Masuk Des</p>
                    <p className="text-[0.875rem] font-extrabold text-emerald-700 tabular-nums">
                        {formatCompactRupiah(kasAdminRingkas.masukBulanIni)}
                    </p>
                </div>
                <div className="rounded-xl border bg-amber-50/60 p-2.5">
                    <p className="text-[0.8125rem] font-semibold text-amber-800">Keluar Des</p>
                    <p className="text-[0.875rem] font-extrabold text-amber-700 tabular-nums">
                        {formatCompactRupiah(kasAdminRingkas.keluarBulanIni)}
                    </p>
                </div>
            </div>

            <ul className="mt-3 space-y-2">
                {transaksi.map((item) => (
                    <li key={item.id}>
                        <div className="flex items-center justify-between gap-2 text-[0.8125rem]">
                            <span className="truncate text-muted-foreground">{item.category}</span>
                            <span className="shrink-0 font-bold tabular-nums">{formatCompactRupiah(item.amount)}</span>
                        </div>
                        <div className="mt-0.5 h-1.5 overflow-hidden rounded-full bg-muted">
                            <div
                                className={item.type === 'masuk' ? 'h-full bg-emerald-500' : 'h-full bg-amber-500'}
                                style={{ width: `${Math.round((item.amount / max) * 100)}%` }}
                            />
                        </div>
                    </li>
                ))}
            </ul>

            <p className="mt-3 rounded-xl bg-brand-soft/60 px-3 py-2 text-[0.8125rem] font-semibold text-brand">
                Setoran RW {formatCompactRupiah(kasAdminRingkas.setoranRw)} sudah dibukukan bulan ini.
            </p>
        </section>
    );
}

function AgendaAdminCard() {
    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs">
            <div className="flex items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-extrabold">Agenda terdekat</p>
                    <p className="text-[0.875rem] text-muted-foreground">RT-03 & RW 05</p>
                </div>
                <Button asChild variant="ghost" size="sm" className="h-7 px-2 text-[0.8125rem]">
                    <Link href="/admin/kegiatan">
                        Kelola
                        <ChevronRight aria-hidden="true" />
                    </Link>
                </Button>
            </div>

            <ul className="mt-3 space-y-2">
                {agendaAdmin
                    .filter((item) => item.status === 'mendatang')
                    .slice(0, 3)
                    .map((event) => (
                        <li key={event.id} className="flex gap-3 rounded-2xl border bg-background/60 p-2.5">
                            <div className="flex h-12 w-11 shrink-0 flex-col items-center justify-center rounded-xl bg-gradient-to-b from-brand to-teal-800 text-brand-foreground">
                                <span className="text-sm leading-none font-extrabold">{event.day}</span>
                                <span className="text-[0.75rem] font-semibold tracking-wide uppercase">{event.month}</span>
                            </div>
                            <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-1.5">
                                    <Badge variant="secondary" className="text-[0.75rem]">
                                        {event.scope}
                                    </Badge>
                                    <span className="truncate text-[0.75rem] text-muted-foreground">{event.category}</span>
                                </div>
                                <p className="mt-0.5 truncate text-[0.875rem] font-bold">{event.title}</p>
                                <p className="truncate text-[0.8125rem] text-muted-foreground">
                                    {event.time} · RSVP {event.rsvp}/{event.capacity}
                                </p>
                            </div>
                        </li>
                    ))}
            </ul>
        </section>
    );
}

export { IuranKesehatanCard, KasRingkasCard, AgendaAdminCard };

