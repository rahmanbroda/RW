import { Link } from '@inertiajs/react';
import {
    ArrowRight,
    BadgeCheck,
    BellRing,
    CalendarDays,
    ChevronRight,
    FilePlus2,
    HandHeart,
    Megaphone,
    ReceiptText,
    ShieldCheck,
    Wallet,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress, StatTile } from '@/components/warga/ui/dashboard-widgets';
import { formatCompactRupiah, formatNumber, formatRupiah, percent } from '@/lib/utils';
import { agendaWarga, kasSummary, ringkasanWarga, tagihanSaatIni, warga } from '@/data/warga';

function GreetingCard() {
    return (
        <section className="relative overflow-hidden rounded-3xl border bg-gradient-to-br from-teal-800 via-teal-800 to-emerald-900 p-5 text-white shadow-lg shadow-teal-900/20 sm:p-7">
            <div aria-hidden="true" className="absolute inset-0 bg-grid-soft opacity-15" />
            <div aria-hidden="true" className="absolute -top-20 -right-16 size-56 rounded-full bg-emerald-400/20 blur-3xl" />

            <div className="relative">
                <Badge className="border-white/25 bg-white/15 text-emerald-50 backdrop-blur" variant="outline">
                    <span className="size-1.5 rounded-full bg-emerald-300" />
                    {warga.rt} · {warga.rwName}
                </Badge>
                <h2 className="mt-3 text-xl leading-snug font-extrabold sm:text-2xl">
                    Selamat datang, {warga.name.split(' ')[0]} 👋
                </h2>
                <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-emerald-50/85 sm:text-sm">
                    Ada {ringkasanWarga.notifikasiBaru} pembaruan baru dan {ringkasanWarga.suratAktif} surat yang
                    sedang diproses. Semua layanan lingkungan bisa diurus dari sini.
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                    <Badge className="border-white/20 bg-white/10 text-emerald-50" variant="outline">
                        <BadgeCheck className="size-3" aria-hidden="true" />
                        Data terverifikasi RT
                    </Badge>
                    <Badge className="border-white/20 bg-white/10 text-emerald-50" variant="outline">
                        <ShieldCheck className="size-3" aria-hidden="true" />
                        Dilindungi UU PDP
                    </Badge>
                    <Badge className="border-white/20 bg-white/10 text-emerald-50" variant="outline">
                        <BellRing className="size-3" aria-hidden="true" />
                        Notifikasi WA aktif
                    </Badge>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {[
                        { label: 'Ajukan Surat', icon: FilePlus2, href: '/warga/surat' },
                        { label: 'Bayar Iuran', icon: Wallet, href: '/warga/iuran' },
                        { label: 'Lihat Kas', icon: ReceiptText, href: '/warga/keuangan' },
                        { label: 'Buat Aduan', icon: Megaphone, href: '/warga/aduan' },
                    ].map((action) => (
                        <Button
                            key={action.label}
                            asChild
                            variant="outline"
                            className="h-auto justify-start gap-2 border-white/20 bg-white/10 px-3 py-2.5 text-left text-[0.875rem] font-bold text-white hover:bg-white/20 hover:text-white"
                        >
                            <Link href={action.href}>
                                <action.icon className="size-4 shrink-0" aria-hidden="true" />
                                <span className="truncate">{action.label}</span>
                            </Link>
                        </Button>
                    ))}
                </div>
            </div>
        </section>
    );
}

function QuickStats() {
    return (
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <StatTile
                icon={FilePlus2}
                label="Surat sedang diproses"
                value={ringkasanWarga.suratAktif}
                hint="Menunggu RW"
                tone="sky"
            />
            <StatTile
                icon={Wallet}
                label="Tagihan belum dibayar"
                value={formatCompactRupiah(ringkasanWarga.tagihanBelum)}
                hint="31 Des"
                tone="amber"
            />
            <StatTile
                icon={HandHeart}
                label="Kegiatan diikuti"
                value={ringkasanWarga.kegiatanMendatang}
                hint="2 hadir"
                tone="emerald"
            />
            <StatTile
                icon={Megaphone}
                label="Aduan berjalan"
                value={ringkasanWarga.aduanTerbuka}
                hint={`${ringkasanWarga.aduanTotal} total`}
                tone="rose"
            />
        </div>
    );
}

function TagihanCard() {
    const paidPercent = percent(tagihanSaatIni.dibayar, tagihanSaatIni.total);

    return (
        <section className="flex flex-col rounded-3xl border bg-card p-5 shadow-xs">
            <div className="flex items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-extrabold">Tagihan {tagihanSaatIni.periode}</p>
                    <p className="text-[0.875rem] text-muted-foreground">Jatuh tempo {tagihanSaatIni.jatuhTempo}</p>
                </div>
                <Badge className="border-transparent bg-amber-100 text-[0.8125rem] text-amber-800">Belum bayar</Badge>
            </div>

            <p className="mt-4 font-display text-2xl font-extrabold tracking-tight tabular-nums">
                {formatRupiah(tagihanSaatIni.total)}
            </p>
            <Progress value={paidPercent} className="mt-2" tone="amber" />
            <p className="mt-1.5 text-[0.8125rem] text-muted-foreground">
                {formatRupiah(tagihanSaatIni.dibayar)} dari {formatRupiah(tagihanSaatIni.total)} terbayar
            </p>

            <ul className="mt-3 space-y-1.5 border-t pt-3 text-[0.875rem]">
                {tagihanSaatIni.rincian.map((item) => (
                    <li key={item.label} className="flex items-center justify-between gap-2">
                        <span className="text-muted-foreground">{item.label}</span>
                        <span className="font-bold tabular-nums">{formatRupiah(item.amount)}</span>
                    </li>
                ))}
            </ul>

            <Button asChild className="mt-4 w-full" size="sm">
                <Link href="/warga/iuran">
                    <ReceiptText aria-hidden="true" />
                    Bayar sekarang
                </Link>
            </Button>
        </section>
    );
}

function KasCard() {
    const rt = kasSummary.rt;
    const paidPercent = percent(rt.paid, rt.total);

    return (
        <section className="flex flex-col rounded-3xl border bg-card p-5 shadow-xs">
            <div className="flex items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-extrabold">Kas warga</p>
                    <p className="text-[0.875rem] text-muted-foreground">Terbuka & bisa diaudit</p>
                </div>
                <Button asChild variant="ghost" size="sm" className="h-7 px-2 text-[0.8125rem]">
                    <Link href="/warga/keuangan">
                        Rincian
                        <ChevronRight aria-hidden="true" />
                    </Link>
                </Button>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2">
                <div className="rounded-xl border bg-background/60 p-3">
                    <p className="text-[0.8125rem] font-semibold text-muted-foreground">Saldo kas {rt.code}</p>
                    <p className="mt-0.5 font-display text-base font-extrabold tabular-nums">
                        {formatCompactRupiah(rt.balance)}
                    </p>
                </div>
                <div className="rounded-xl border bg-background/60 p-3">
                    <p className="text-[0.8125rem] font-semibold text-muted-foreground">Saldo kas RW</p>
                    <p className="mt-0.5 font-display text-base font-extrabold tabular-nums">
                        {formatCompactRupiah(kasSummary.rw.balance)}
                    </p>
                </div>
            </div>

            <div className="mt-3">
                <div className="flex items-center justify-between text-[0.875rem]">
                    <span className="font-semibold text-muted-foreground">Iuran lunas {rt.code}</span>
                    <span className="font-extrabold text-emerald-700">{paidPercent}%</span>
                </div>
                <Progress value={paidPercent} className="mt-1.5" tone="emerald" />
                <p className="mt-1.5 text-[0.8125rem] text-muted-foreground">
                    {formatNumber(rt.paid)} dari {formatNumber(rt.total)} KK sudah membayar
                </p>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2 border-t pt-3">
                <div>
                    <p className="text-[0.8125rem] text-muted-foreground">Masuk Des</p>
                    <p className="text-xs font-bold text-emerald-700 tabular-nums">
                        {formatCompactRupiah(kasSummary.rw.inflow)}
                    </p>
                </div>
                <div>
                    <p className="text-[0.8125rem] text-muted-foreground">Keluar Des</p>
                    <p className="text-xs font-bold text-amber-700 tabular-nums">
                        {formatCompactRupiah(kasSummary.rw.outflow)}
                    </p>
                </div>
            </div>
        </section>
    );
}

function AgendaCard() {
    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs">
            <div className="flex items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-extrabold">Agenda terdekat</p>
                    <p className="text-[0.875rem] text-muted-foreground">RT & RW dalam satu kalender</p>
                </div>
                <Button asChild variant="ghost" size="sm" className="h-7 px-2 text-[0.8125rem]">
                    <Link href="/warga/kegiatan">
                        Semua
                        <ArrowRight aria-hidden="true" />
                    </Link>
                </Button>
            </div>

            <ul className="mt-3 space-y-2">
                {agendaWarga.slice(0, 3).map((event) => (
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
                                {event.attending ? (
                                    <span className="text-[0.75rem] font-bold text-emerald-700">✓ Hadir</span>
                                ) : null}
                            </div>
                            <p className="mt-0.5 truncate text-[0.875rem] font-bold">{event.title}</p>
                            <p className="truncate text-[0.8125rem] text-muted-foreground">{event.time}</p>
                        </div>
                    </li>
                ))}
            </ul>

            <div className="mt-3 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-2.5">
                <CalendarDays className="mt-0.5 size-3.5 shrink-0 text-amber-700" aria-hidden="true" />
                <p className="text-[0.8125rem] leading-relaxed text-amber-900">
                    <span className="font-bold">Jadwal ronda Anda:</span> {ringkasanWarga.myRondaShift}
                </p>
            </div>
        </section>
    );
}

export { GreetingCard, QuickStats, TagihanCard, KasCard, AgendaCard };
