import { useState } from 'react';
import { Link } from '@inertiajs/react';
import { BadgeCheck, ChevronRight, FileSignature, ShieldCheck, Users, Wallet } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { StatTile } from '@/components/warga/ui/dashboard-widgets';
import { InfoNote } from '@/components/admin/ui/admin-widgets';
import { formatNumber } from '@/lib/utils';
import { adminPengurus, adminRingkasan, kependudukanRingkas, suratAntrean } from '@/data/admin';

function AdminGreeting() {
    return (
        <section className="relative overflow-hidden rounded-3xl border bg-gradient-to-br from-teal-800 via-teal-800 to-emerald-900 p-5 text-white shadow-lg shadow-teal-900/20 sm:p-7">
            <div aria-hidden="true" className="absolute inset-0 bg-grid-soft opacity-15" />
            <div aria-hidden="true" className="absolute -top-20 -right-16 size-56 rounded-full bg-emerald-400/20 blur-3xl" />

            <div className="relative">
                <Badge className="border-white/25 bg-white/15 text-emerald-50 backdrop-blur" variant="outline">
                    <span className="size-1.5 rounded-full bg-emerald-300" />
                    {adminPengurus.role} · {adminPengurus.rt} · {adminPengurus.rw}
                </Badge>
                <h2 className="mt-3 text-xl leading-snug font-extrabold sm:text-2xl">
                    Selamat pagi, {adminPengurus.name.split(' ')[0]} 👋
                </h2>
                <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-emerald-50/85 sm:text-sm">
                    Ada {adminRingkasan.suratBaru} surat baru dan {adminRingkasan.verifikasiPembayaran} bukti transfer
                    menunggu verifikasi. Selesaikan antrean hari ini agar pengesahan RW tidak tertunda.
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                    <Badge className="border-white/20 bg-white/10 text-emerald-50" variant="outline">
                        <BadgeCheck className="size-3" aria-hidden="true" />
                        Wewenang {adminPengurus.rt}
                    </Badge>
                    <Badge className="border-white/20 bg-white/10 text-emerald-50" variant="outline">
                        <ShieldCheck className="size-3" aria-hidden="true" />
                        Data terisolasi per RT
                    </Badge>
                    <Badge className="border-white/20 bg-white/10 text-emerald-50" variant="outline">
                        {adminPengurus.scope}
                    </Badge>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {[
                        { label: 'Verifikasi surat', icon: FileSignature, href: '/admin/surat' },
                        { label: 'Cek iuran', icon: Wallet, href: '/admin/iuran' },
                        { label: 'Data warga', icon: Users, href: '/admin/kependudukan' },
                        { label: 'Kelola ronda', icon: BadgeCheck, href: '/admin/kegiatan' },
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

function AdminQuickStats() {
    return (
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <StatTile
                icon={FileSignature}
                label="Surat menunggu verifikasi"
                value={adminRingkasan.suratBaru}
                hint={`${adminRingkasan.suratMenungguRw} di RW`}
                tone="sky"
            />
            <StatTile
                icon={Wallet}
                label="Bukti transfer baru"
                value={adminRingkasan.verifikasiPembayaran}
                hint="Des 2026"
                tone="amber"
            />
            <StatTile
                icon={Users}
                label="Pembaruan kependudukan"
                value={adminRingkasan.pengajuanKependudukan}
                hint={`${formatNumber(kependudukanRingkas.totalKK)} KK`}
                tone="brand"
            />
            <StatTile
                icon={BadgeCheck}
                label="Kandidat bansos"
                value={adminRingkasan.kandidatBansos}
                hint="usulan RT"
                tone="violet"
            />
        </div>
    );
}

function AdminAntreanSurat() {
    const [antrean, setAntrean] = useState(suratAntrean.filter((item) => item.status === 'menunggu_rt').slice(0, 3));
    const [terakhir, setTerakhir] = useState(null);

    const putuskan = (id, keputusan) => {
        const target = antrean.find((item) => item.id === id);
        setAntrean((rows) => rows.filter((item) => item.id !== id));
        setTerakhir({ id, keputusan, pemohon: target?.pemohon });
    };

    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs lg:col-span-2">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-extrabold">Antrean verifikasi surat</p>
                    <p className="text-[0.875rem] text-muted-foreground">
                        Periksa keabsahan warga sebelum diteruskan ke RW
                    </p>
                </div>
                <Button asChild variant="ghost" size="sm" className="h-7 px-2 text-[0.8125rem]">
                    <Link href="/admin/surat">
                        Semua antrean
                        <ChevronRight aria-hidden="true" />
                    </Link>
                </Button>
            </div>

            {antrean.length ? (
                <ul className="mt-3 divide-y">
                    {antrean.map((item) => (
                        <li key={item.id} className="py-3 first:pt-0 last:pb-0">
                            <div className="flex flex-wrap items-start justify-between gap-2">
                                <div className="min-w-0">
                                    <p className="flex flex-wrap items-center gap-1.5 text-[0.875rem] font-bold">
                                        <span className="truncate">{item.title}</span>
                                        <Badge variant="secondary" className="font-mono text-[0.75rem]">
                                            {item.code}
                                        </Badge>
                                    </p>
                                    <p className="truncate text-[0.8125rem] text-muted-foreground">
                                        {item.pemohon} · {item.alamat}
                                    </p>
                                    <p className="truncate text-[0.8125rem] text-muted-foreground">
                                        {item.id} · diajukan {item.submitted}
                                    </p>
                                </div>
                                <div className="flex shrink-0 items-center gap-1.5">
                                    {item.requiresRw ? (
                                        <Badge className="border-transparent bg-violet-100 text-[0.75rem] text-violet-700">
                                            Lanjut RW
                                        </Badge>
                                    ) : null}
                                    <Badge variant="secondary" className="text-[0.75rem]">
                                        SLA {item.sla}
                                    </Badge>
                                </div>
                            </div>
                            <div className="mt-2 flex flex-wrap gap-1.5">
                                <Button
                                    size="sm"
                                    className="h-7 px-2.5 text-[0.8125rem]"
                                    onClick={() => putuskan(item.id, 'setuju')}
                                >
                                    Verifikasi & TTD
                                </Button>
                                <Button
                                    size="sm"
                                    variant="outline"
                                    className="h-7 px-2.5 text-[0.8125rem]"
                                    onClick={() => putuskan(item.id, 'tolak')}
                                >
                                    Minta revisi
                                </Button>
                                <Button asChild size="sm" variant="ghost" className="h-7 px-2.5 text-[0.8125rem]">
                                    <Link href="/admin/surat">Lihat detail</Link>
                                </Button>
                            </div>
                        </li>
                    ))}
                </ul>
            ) : (
                <div className="mt-3 rounded-2xl border border-dashed bg-emerald-50/60 px-4 py-6 text-center">
                    <p className="text-[0.875rem] font-extrabold text-emerald-900">Antrean bersih 🎉</p>
                    <p className="mt-0.5 text-[0.8125rem] text-emerald-800/80">
                        Semua pengajuan surat hari ini sudah diputuskan.
                    </p>
                </div>
            )}

            {terakhir ? (
                <InfoNote tone={terakhir.keputusan === 'setuju' ? 'emerald' : 'amber'} className="mt-3">
                    Prototipe: {terakhir.id} milik {terakhir.pemohon}{' '}
                    {terakhir.keputusan === 'setuju'
                        ? 'ditandatangani digital lalu diteruskan ke antrean RW.'
                        : 'dikembalikan ke warga dengan catatan revisi.'}{' '}
                    Tidak ada data yang dikirim ke server.
                </InfoNote>
            ) : null}
        </section>
    );
}

export { AdminGreeting, AdminQuickStats, AdminAntreanSurat };

