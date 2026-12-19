import { Link } from '@inertiajs/react';
import { ArrowRight, Clock, MapPin } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AdminStatusPill, UrgencyPill } from '@/components/admin/ui/admin-widgets';
import { formatRupiah, percent } from '@/lib/utils';
import { aduanAdmin, demografi, pengumumanAdmin, verifikasiPembayaran } from '@/data/admin';

function VerifikasiPembayaranWidget() {
    const rows = verifikasiPembayaran.filter((item) => item.status === 'menunggu').slice(0, 3);

    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs">
            <div className="flex items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-extrabold">Bukti transfer masuk</p>
                    <p className="text-[0.875rem] text-muted-foreground">Perlu diverifikasi Bendahara</p>
                </div>
                <Button asChild variant="ghost" size="sm" className="h-7 px-2 text-[0.8125rem]">
                    <Link href="/admin/iuran">
                        Semua
                        <ArrowRight aria-hidden="true" />
                    </Link>
                </Button>
            </div>

            <ul className="mt-3 divide-y">
                {rows.map((item) => (
                    <li key={item.id} className="flex flex-wrap items-center gap-2 py-2.5">
                        <div className="min-w-0 flex-1">
                            <p className="truncate text-[0.875rem] font-bold">{item.nama}</p>
                            <p className="truncate text-[0.8125rem] text-muted-foreground">
                                {item.kk} · {item.method} · {item.uploaded}
                            </p>
                        </div>
                        <span className="shrink-0 text-[0.875rem] font-extrabold tabular-nums">
                            {formatRupiah(item.amount)}
                        </span>
                        <AdminStatusPill status="menunggu" />
                    </li>
                ))}
            </ul>

            <Button asChild variant="outline" size="sm" className="mt-2 h-8 w-full text-[0.8125rem]">
                <Link href="/admin/iuran">Buka antrean verifikasi</Link>
            </Button>
        </section>
    );
}

function PengumumanAdminWidget() {
    const rows = pengumumanAdmin.filter((item) => item.status === 'terkirim').slice(0, 3);

    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs">
            <div className="flex items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-extrabold">Pengumuman terakhir</p>
                    <p className="text-[0.875rem] text-muted-foreground">Siaran ke warga RT-03</p>
                </div>
                <Button asChild variant="ghost" size="sm" className="h-7 px-2 text-[0.8125rem]">
                    <Link href="/admin/pengumuman">
                        Semua
                        <ArrowRight aria-hidden="true" />
                    </Link>
                </Button>
            </div>

            <ul className="mt-3 space-y-2">
                {rows.map((item) => (
                    <li key={item.id} className="rounded-2xl border bg-background/60 p-3">
                        <div className="flex flex-wrap items-center gap-1.5">
                            <UrgencyPill urgency={item.urgency} />
                            <span className="truncate text-[0.8125rem] text-muted-foreground">{item.publishedAt}</span>
                        </div>
                        <p className="mt-1 line-clamp-2 text-[0.875rem] leading-snug font-bold">{item.title}</p>
                        <div className="mt-1 flex items-center justify-between gap-2 text-[0.8125rem] text-muted-foreground">
                            <span>Dibaca {item.readRate}%</span>
                            <span>{item.channel.join(' · ')}</span>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    );
}

function AduanAdminWidget() {
    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs lg:col-span-2">
            <div className="flex items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-extrabold">Aduan & laporan lingkungan</p>
                    <p className="text-[0.875rem] text-muted-foreground">Kotak aspirasi warga RT-03</p>
                </div>
                <Button asChild variant="outline" size="sm" className="h-8 text-[0.8125rem]">
                    <Link href="/admin/aduan">
                        Kelola aduan
                        <ArrowRight aria-hidden="true" />
                    </Link>
                </Button>
            </div>

            <ul className="mt-3 divide-y">
                {aduanAdmin.slice(0, 4).map((item) => (
                    <li key={item.id} className="flex flex-wrap items-center gap-2 py-2.5">
                        <div className="min-w-0 flex-1">
                            <p className="truncate text-[0.875rem] font-bold">{item.title}</p>
                            <p className="flex items-center gap-1 truncate text-[0.8125rem] text-muted-foreground">
                                <MapPin className="size-2.5 shrink-0" aria-hidden="true" />
                                {item.location} · {item.reporter}
                            </p>
                        </div>
                        <AdminStatusPill status={item.priority} />
                        <AdminStatusPill status={item.status} />
                        <span className="flex items-center gap-1 text-[0.8125rem] text-muted-foreground">
                            <Clock className="size-2.5" aria-hidden="true" />
                            {item.reportedAt}
                        </span>
                    </li>
                ))}
            </ul>
        </section>
    );
}

function DemografiWidget() {
    const total = demografi.gender.reduce((sum, item) => sum + item.value, 0);

    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs">
            <div className="flex items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-extrabold">Demografi RT-03</p>
                    <p className="text-[0.875rem] text-muted-foreground">{total} jiwa terdata</p>
                </div>
                <Badge variant="secondary" className="text-[0.8125rem]">
                    176 KK
                </Badge>
            </div>

            <div className="mt-3 flex h-2.5 overflow-hidden rounded-full bg-muted">
                {demografi.gender.map((item) => (
                    <div
                        key={item.label}
                        className={item.tone}
                        style={{ width: `${percent(item.value, total)}%` }}
                        title={`${item.label}: ${item.value}`}
                    />
                ))}
            </div>
            <div className="mt-1.5 flex justify-between text-[0.8125rem] text-muted-foreground">
                {demografi.gender.map((item) => (
                    <span key={item.label}>
                        <span className="font-bold text-foreground">{item.value}</span> {item.label}
                    </span>
                ))}
            </div>

            <ul className="mt-3 space-y-1.5 border-t pt-3 text-[0.8125rem]">
                {demografi.usia.map((item) => (
                    <li key={item.label} className="flex items-center justify-between gap-2">
                        <span className="flex min-w-0 items-center gap-1.5">
                            <span className={`size-2 shrink-0 rounded-full ${item.tone}`} aria-hidden="true" />
                            <span className="truncate text-muted-foreground">{item.label}</span>
                        </span>
                        <span className="shrink-0 font-bold tabular-nums">{item.value}</span>
                    </li>
                ))}
            </ul>

            <p className="mt-3 rounded-xl bg-brand-soft/60 px-3 py-2 text-[0.8125rem] font-semibold text-brand">
                {demografi.tinggal.find((item) => item.label === 'Kontrak')?.value ?? 0} KK kontrak ·{' '}
                {demografi.tinggal.find((item) => item.label === 'Kos')?.value ?? 0} KK kos
            </p>
        </section>
    );
}

export { VerifikasiPembayaranWidget, PengumumanAdminWidget, AduanAdminWidget, DemografiWidget };

