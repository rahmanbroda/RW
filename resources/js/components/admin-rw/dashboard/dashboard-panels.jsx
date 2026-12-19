import { Link } from '@inertiajs/react';
import { ChevronRight, TrendingUp } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/warga/ui/dashboard-widgets';
import { formatCompactRupiah, formatRupiah, percent } from '@/lib/utils';
import { iuranRwRingkas, kasRwRingkas, kegiatanRw, setoranRt } from '@/data/admin-rw';

function SetoranCard() {
    const collectPercent = percent(iuranRwRingkas.totalDiterima, iuranRwRingkas.totalTerutang);
    const tertunggak = setoranRt.filter((rt) => rt.status !== 'lunas').slice(0, 3);

    return (
        <section className="flex flex-col rounded-3xl border bg-card p-5 shadow-xs">
            <div className="flex items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-extrabold">Setoran RT {iuranRwRingkas.periode}</p>
                    <p className="text-[0.875rem] text-muted-foreground">
                        {iuranRwRingkas.rtLunas} dari 8 RT sudah menyetor
                    </p>
                </div>
                <Badge className="border-transparent bg-emerald-100 text-[0.8125rem] text-emerald-700">
                    <TrendingUp className="size-3" aria-hidden="true" />
                    {collectPercent}%
                </Badge>
            </div>

            <div className="mt-3 flex items-end justify-between gap-2">
                <p className="font-display text-xl font-extrabold tracking-tight tabular-nums">
                    {formatCompactRupiah(iuranRwRingkas.totalDiterima)}
                </p>
                <p className="text-[0.8125rem] text-muted-foreground">
                    dari {formatRupiah(iuranRwRingkas.totalTerutang)}
                </p>
            </div>
            <Progress value={collectPercent} className="mt-1.5" tone="brand" />

            <ul className="mt-3 space-y-1.5 border-t pt-3">
                {tertunggak.length ? (
                    tertunggak.map((rt) => (
                        <li key={rt.rt} className="flex items-center justify-between gap-2 text-[0.8125rem]">
                            <span className="font-semibold">{rt.rt}</span>
                            <span className="text-muted-foreground tabular-nums">
                                {formatRupiah(rt.terutang - rt.dibayar)} tertunggak
                            </span>
                            <Badge
                                className={
                                    rt.status === 'terlambat'
                                        ? 'border-transparent bg-red-100 text-[0.75rem] text-red-700'
                                        : 'border-transparent bg-amber-100 text-[0.75rem] text-amber-800'
                                }
                            >
                                {rt.status === 'terlambat' ? 'Belum setor' : 'Sebagian'}
                            </Badge>
                        </li>
                    ))
                ) : (
                    <li className="text-[0.8125rem] text-emerald-700">Semua RT sudah menyetor penuh 🎉</li>
                )}
            </ul>

            <Button asChild className="mt-4 w-full" size="sm">
                <Link href="/admin-rw/iuran">
                    Verifikasi setoran
                    <ChevronRight aria-hidden="true" />
                </Link>
            </Button>
        </section>
    );
}

function KasRwCard() {
    return (
        <section className="flex flex-col rounded-3xl border bg-card p-5 shadow-xs">
            <div className="flex items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-extrabold">Saldo kas RW</p>
                    <p className="text-[0.875rem] text-muted-foreground">Pembukuan terpisah dari kas RT</p>
                </div>
                <Button asChild variant="ghost" size="sm" className="h-7 px-2 text-[0.8125rem]">
                    <Link href="/admin-rw/kas">
                        Buku kas
                        <ChevronRight aria-hidden="true" />
                    </Link>
                </Button>
            </div>

            <p className="mt-3 font-display text-2xl font-extrabold tracking-tight tabular-nums">
                {formatRupiah(kasRwRingkas.saldo)}
            </p>

            <div className="mt-3 grid grid-cols-2 gap-2">
                <div className="rounded-xl border bg-emerald-50/60 p-2.5">
                    <p className="text-[0.8125rem] font-semibold text-emerald-800">Masuk Des</p>
                    <p className="text-[0.875rem] font-extrabold text-emerald-700 tabular-nums">
                        {formatCompactRupiah(kasRwRingkas.masukBulanIni)}
                    </p>
                </div>
                <div className="rounded-xl border bg-amber-50/60 p-2.5">
                    <p className="text-[0.8125rem] font-semibold text-amber-800">Keluar Des</p>
                    <p className="text-[0.875rem] font-extrabold text-amber-700 tabular-nums">
                        {formatCompactRupiah(kasRwRingkas.keluarBulanIni)}
                    </p>
                </div>
            </div>

            <div className="mt-3 border-t pt-3">
                <div className="flex items-center justify-between text-[0.8125rem]">
                    <span className="text-muted-foreground">Setoran dari 8 RT</span>
                    <span className="font-bold tabular-nums">{formatCompactRupiah(kasRwRingkas.setoranDariRt)}</span>
                </div>
                <Progress
                    value={percent(kasRwRingkas.saldo, kasRwRingkas.targetTahun)}
                    className="mt-1.5"
                    tone="emerald"
                />
                <p className="mt-1 text-[0.75rem] text-muted-foreground">
                    {percent(kasRwRingkas.saldo, kasRwRingkas.targetTahun)}% dari target akhir tahun
                </p>
            </div>

            <p className="mt-3 rounded-xl bg-brand-soft/60 px-3 py-2 text-[0.8125rem] font-semibold text-brand">
                Kas RW wajib disahkan pada rapat pleno awal bulan.
            </p>
        </section>
    );
}

function AgendaRwCard() {
    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs">
            <div className="flex items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-extrabold">Agenda lintas RT</p>
                    <p className="text-[0.875rem] text-muted-foreground">Kegiatan tingkat RW 05</p>
                </div>
                <Button asChild variant="ghost" size="sm" className="h-7 px-2 text-[0.8125rem]">
                    <Link href="/admin-rw/kegiatan">
                        Kelola
                        <ChevronRight aria-hidden="true" />
                    </Link>
                </Button>
            </div>

            <ul className="mt-3 space-y-2">
                {kegiatanRw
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
                                    {event.time} · {event.peserta}
                                </p>
                            </div>
                        </li>
                    ))}
            </ul>

            <p className="mt-3 rounded-xl border border-sky-200 bg-sky-50 px-3 py-2 text-[0.8125rem] leading-relaxed text-sky-900">
                Undangan otomatis terkirim ke 8 Ketua RT saat agenda RW diterbitkan.
            </p>
        </section>
    );
}

export { SetoranCard, KasRwCard, AgendaRwCard };
