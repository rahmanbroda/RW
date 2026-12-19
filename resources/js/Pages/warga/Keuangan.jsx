import { Head } from '@inertiajs/react';
import { ArrowDownRight, ArrowUpRight, ShieldCheck, Wallet } from 'lucide-react';
import WargaLayout from '@/components/warga/layout/warga-layout';
import { PageHeader, StatTile } from '@/components/warga/ui/dashboard-widgets';
import KasTransaksi from '@/components/warga/keuangan/kas-transaksi';
import KasPerRt from '@/components/warga/keuangan/kas-per-rt';
import KasMasukKeluar from '@/components/warga/keuangan/kas-struktur';
import { formatCompactRupiah, percent } from '@/lib/utils';
import { kasSummary } from '@/data/warga';

function Keuangan() {
    return (
        <WargaLayout title="Transparansi Kas" subtitle={`Kas ${kasSummary.rt.code} & RW`}>
            <Head title="Transparansi Kas" />

            <div className="mx-auto flex w-full max-w-6xl flex-col gap-4">
                <PageHeader
                    eyebrow="Transparansi Keuangan"
                    title="Kas lingkungan yang bisa diaudit siapa saja"
                    description="Seluruh pemasukan dan pengeluaran RT maupun RW tercatat digital. Data ditampilkan agregat tanpa membuka identitas warga yang menunggak."
                />

                <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                    <StatTile
                        icon={Wallet}
                        label={`Saldo kas ${kasSummary.rt.code}`}
                        value={formatCompactRupiah(kasSummary.rt.balance)}
                        hint="Des 2026"
                        tone="brand"
                    />
                    <StatTile
                        icon={Wallet}
                        label="Saldo kas RW"
                        value={formatCompactRupiah(kasSummary.rw.balance)}
                        hint="Des 2026"
                        tone="sky"
                    />
                    <StatTile
                        icon={ArrowDownRight}
                        label="Pemasukan RW bulan ini"
                        value={formatCompactRupiah(kasSummary.rw.inflow)}
                        hint="+8,2%"
                        tone="emerald"
                    />
                    <StatTile
                        icon={ArrowUpRight}
                        label="Pengeluaran RW bulan ini"
                        value={formatCompactRupiah(kasSummary.rw.outflow)}
                        hint={`${percent(kasSummary.rw.outflow, kasSummary.rw.inflow)}% dari masuk`}
                        tone="amber"
                    />
                </div>

                <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr] lg:items-start">
                    <KasTransaksi />
                    <KasPerRt />
                </div>

                <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr] lg:items-start">
                    <KasMasukKeluar />
                    <section className="rounded-3xl border border-emerald-200 bg-emerald-50 p-5">
                        <p className="flex items-center gap-1.5 text-sm font-extrabold text-emerald-900">
                            <ShieldCheck className="size-4" aria-hidden="true" />
                            Hak audit warga
                        </p>
                        <p className="mt-1.5 text-[0.875rem] leading-relaxed text-emerald-800/85">
                            Setiap warga berhak meminta klarifikasi atas transaksi kas. Buku kas disahkan dalam rapat
                            pleno RW setiap awal bulan.
                        </p>
                        <ul className="mt-3 space-y-1.5 text-[0.8125rem] text-emerald-900">
                            {[
                                'Nota/struk wajib diunggah pengurus',
                                'Saldo real-time, bukan laporan akhir bulan',
                                'Ekspor laporan ke Excel & PDF',
                            ].map((line) => (
                                <li key={line} className="flex items-start gap-1.5">
                                    <span className="mt-1 size-1.5 shrink-0 rounded-full bg-emerald-600" aria-hidden="true" />
                                    {line}
                                </li>
                            ))}
                        </ul>
                    </section>
                </div>
            </div>
        </WargaLayout>
    );
}

export default Keuangan;
