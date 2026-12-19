import { useState } from 'react';
import { Link } from '@inertiajs/react';
import { ArrowRight, ChevronRight, MapPin } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { InfoNote, UrgencyPill } from '@/components/admin/ui/admin-widgets';
import { RwStatusPill, RtTag, TargetScopeTag } from '@/components/admin-rw/ui/rw-widgets';
import { formatCompactRupiah, percent } from '@/lib/utils';
import {
    aduanRw,
    bansosProgramRw,
    bansosRwRingkas,
    pengumumanRw,
    suratRwAntrean,
} from '@/data/admin-rw';

function PengesahanSuratWidget() {
    const [rows, setRows] = useState(suratRwAntrean.filter((item) => item.status === 'menunggu_rw').slice(0, 3));
    const [terakhir, setTerakhir] = useState(null);

    const putuskan = (id, keputusan, pemohon) => {
        setRows((items) => items.filter((item) => item.id !== id));
        setTerakhir({ id, keputusan, pemohon });
    };

    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs lg:col-span-2">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-extrabold">Antrean pengesahan surat RW</p>
                    <p className="text-[0.875rem] text-muted-foreground">
                        Sudah diverifikasi RT, menunggu nomor &amp; tanda tangan RW
                    </p>
                </div>
                <Button asChild variant="ghost" size="sm" className="h-7 px-2 text-[0.8125rem]">
                    <Link href="/admin-rw/surat">
                        Semua antrean
                        <ChevronRight aria-hidden="true" />
                    </Link>
                </Button>
            </div>

            {rows.length ? (
                <ul className="mt-3 divide-y">
                    {rows.map((item) => (
                        <li key={item.id} className="py-3 first:pt-0 last:pb-0">
                            <div className="flex flex-wrap items-start justify-between gap-2">
                                <div className="min-w-0">
                                    <p className="flex flex-wrap items-center gap-1.5 text-[0.875rem] font-bold">
                                        <span className="truncate">{item.title}</span>
                                        <Badge variant="secondary" className="font-mono text-[0.75rem]">
                                            {item.code}
                                        </Badge>
                                        <RtTag>{item.rt}</RtTag>
                                    </p>
                                    <p className="truncate text-[0.8125rem] text-muted-foreground">
                                        {item.pemohon} · {item.keperluan}
                                    </p>
                                    <p className="truncate text-[0.8125rem] text-muted-foreground">
                                        {item.id} · diteruskan {item.diteruskanRt}
                                    </p>
                                </div>
                                <RwStatusPill status={item.status} />
                            </div>
                            <div className="mt-2 flex flex-wrap gap-1.5">
                                <Button
                                    size="sm"
                                    className="h-7 px-2.5 text-[0.8125rem]"
                                    onClick={() => putuskan(item.id, 'sah', item.pemohon)}
                                >
                                    Sahkan &amp; siapkan tanda tangan
                                </Button>
                                <Button
                                    size="sm"
                                    variant="outline"
                                    className="h-7 px-2.5 text-[0.8125rem]"
                                    onClick={() => putuskan(item.id, 'kembali', item.pemohon)}
                                >
                                    Kembalikan ke {item.rt}
                                </Button>
                            </div>
                        </li>
                    ))}
                </ul>
            ) : (
                <div className="mt-3 rounded-2xl border border-dashed bg-emerald-50/60 px-4 py-6 text-center">
                    <p className="text-[0.875rem] font-extrabold text-emerald-900">Tidak ada antrean 🎉</p>
                    <p className="mt-0.5 text-[0.8125rem] text-emerald-800/80">
                        Semua surat berjenjang sudah disahkan hari ini.
                    </p>
                </div>
            )}

            {terakhir ? (
                <InfoNote tone={terakhir.keputusan === 'sah' ? 'emerald' : 'amber'} className="mt-3">
                    Prototipe: {terakhir.id} milik {terakhir.pemohon}{' '}
                    {terakhir.keputusan === 'sah'
                        ? 'disahkan RW, nomor surat diterbitkan & surat siap ditandatangani manual.'
                        : 'dikembalikan ke pengurus RT dengan catatan.'}{' '}
                    Tidak ada data yang dikirim ke server.
                </InfoNote>
            ) : null}
        </section>
    );
}

function BansosKonsolidasiWidget() {
    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs">
            <div className="flex items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-extrabold">Konsolidasi bansos</p>
                    <p className="text-[0.875rem] text-muted-foreground">
                        {bansosRwRingkas.totalUsulan} usulan · {bansosRwRingkas.totalKuota} kuota
                    </p>
                </div>
                <Button asChild variant="ghost" size="sm" className="h-7 px-2 text-[0.8125rem]">
                    <Link href="/admin-rw/bansos">
                        Kelola
                        <ChevronRight aria-hidden="true" />
                    </Link>
                </Button>
            </div>

            <ul className="mt-3 space-y-2">
                {bansosProgramRw.map((program) => {
                    const filled = percent(program.disetujui, program.kuota);

                    return (
                        <li key={program.id} className="rounded-2xl border bg-background/60 p-2.5">
                            <div className="flex items-center justify-between gap-2">
                                <span className="text-[0.875rem] font-extrabold">{program.label}</span>
                                <span className="text-[0.75rem] text-muted-foreground tabular-nums">
                                    {program.disetujui}/{program.kuota} kuota
                                </span>
                            </div>
                            <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-muted">
                                <div className="h-full rounded-full bg-brand" style={{ width: `${filled}%` }} />
                            </div>
                            <p className="mt-1 text-[0.75rem] text-muted-foreground">
                                Anggaran {formatCompactRupiah(program.anggaran)} · {program.periode}
                            </p>
                        </li>
                    );
                })}
            </ul>

            <p className="mt-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-[0.8125rem] leading-relaxed text-amber-900">
                6 usulan melampaui kuota RT — perlu penyesuaian sebelum penetapan penerima.
            </p>
        </section>
    );
}

function PengumumanRwWidget() {
    const rows = pengumumanRw.filter((item) => item.status === 'terkirim').slice(0, 3);

    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs">
            <div className="flex items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-extrabold">Siaran RW terakhir</p>
                    <p className="text-[0.875rem] text-muted-foreground">Seluruh RT atau khusus Ketua RT</p>
                </div>
                <Button asChild variant="ghost" size="sm" className="h-7 px-2 text-[0.8125rem]">
                    <Link href="/admin-rw/pengumuman">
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
                            <TargetScopeTag scope={item.targetScope} />
                            <span className="truncate text-[0.75rem] text-muted-foreground">{item.publishedAt}</span>
                        </div>
                        <p className="mt-1 line-clamp-2 text-[0.875rem] leading-snug font-bold">{item.title}</p>
                        <p className="mt-1 text-[0.75rem] text-muted-foreground">
                            Dibaca {item.readRate}% · {item.rtRead}/8 RT
                        </p>
                    </li>
                ))}
            </ul>
        </section>
    );
}

function AduanRwWidget() {
    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs lg:col-span-2">
            <div className="flex items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-extrabold">Aduan lintas RT</p>
                    <p className="text-[0.875rem] text-muted-foreground">
                        Dilimpahkan RT ke RW sesuai kewenangan wilayah
                    </p>
                </div>
                <Button asChild variant="outline" size="sm" className="h-8 text-[0.8125rem]">
                    <Link href="/admin-rw/aduan">
                        Kelola aduan
                        <ArrowRight aria-hidden="true" />
                    </Link>
                </Button>
            </div>

            <ul className="mt-3 divide-y">
                {aduanRw.map((item) => (
                    <li key={item.id} className="flex flex-wrap items-center gap-2 py-2.5">
                        <RtTag>{item.asal}</RtTag>
                        <div className="min-w-0 flex-1">
                            <p className="truncate text-[0.875rem] font-bold">{item.title}</p>
                            <p className="flex items-center gap-1 truncate text-[0.8125rem] text-muted-foreground">
                                <MapPin className="size-2.5 shrink-0" aria-hidden="true" />
                                {item.location}
                            </p>
                        </div>
                        <RwStatusPill status={item.priority} />
                        <RwStatusPill status={item.status} />
                    </li>
                ))}
            </ul>
        </section>
    );
}

export { PengesahanSuratWidget, BansosKonsolidasiWidget, PengumumanRwWidget, AduanRwWidget };
