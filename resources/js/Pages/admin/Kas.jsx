import { useState } from 'react';
import { Head } from '@inertiajs/react';
import { ArrowDownRight, ArrowUpRight, FileSpreadsheet, Wallet } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AdminLayout from '@/components/admin/layout/admin-layout';
import { PageHeader, StatTile } from '@/components/warga/ui/dashboard-widgets';
import KasTransaksi from '@/components/admin/kas/kas-transaksi';
import { KasKategoriPanel, KasRingkasPanel, KasTren } from '@/components/admin/kas/kas-panel';
import { formatCompactRupiah } from '@/lib/utils';
import { kasAdminRingkas } from '@/data/admin';

function Kas() {
    const [periode, setPeriode] = useState('Desember 2026');

    return (
        <AdminLayout title="Buku Kas RT" subtitle={`${periode} · RT-03`}>
            <Head title="Buku Kas RT" />

            <div className="mx-auto flex w-full max-w-6xl flex-col gap-4">
                <PageHeader
                    eyebrow="Keuangan RT — Buku Kas"
                    title="Catat setiap rupiah, lampirkan setiap nota"
                    description="Kas RT-03 dibukukan terpisah dari kas RW. Warga dapat mengaudit mutasi bulanan melalui portal warga; unggahan nota memastikan setiap pengeluaran dapat dipertanggungjawabkan."
                    action={
                        <>
                            <label className="sr-only" htmlFor="periode-kas">
                                Pilih periode
                            </label>
                            <select
                                id="periode-kas"
                                value={periode}
                                onChange={(event) => setPeriode(event.target.value)}
                                className="h-8 rounded-full border border-input bg-card px-3 text-xs font-semibold shadow-xs outline-none focus-visible:border-ring"
                            >
                                {['Desember 2026', 'November 2026', 'Oktober 2026'].map((item) => (
                                    <option key={item}>{item}</option>
                                ))}
                            </select>
                            <Button size="sm" variant="outline">
                                <FileSpreadsheet aria-hidden="true" />
                                Ekspor Excel
                            </Button>
                        </>
                    }
                />

                <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                    <StatTile
                        icon={Wallet}
                        label="Saldo kas RT-03"
                        value={formatCompactRupiah(kasAdminRingkas.saldo)}
                        hint="real-time"
                        tone="brand"
                    />
                    <StatTile
                        icon={ArrowDownRight}
                        label="Pemasukan Desember"
                        value={formatCompactRupiah(kasAdminRingkas.masukBulanIni)}
                        hint="iuran & donasi"
                        tone="emerald"
                    />
                    <StatTile
                        icon={ArrowUpRight}
                        label="Pengeluaran Desember"
                        value={formatCompactRupiah(kasAdminRingkas.keluarBulanIni)}
                        hint="dengan nota"
                        tone="amber"
                    />
                    <StatTile
                        icon={Wallet}
                        label="Setoran ke RW"
                        value={formatCompactRupiah(kasAdminRingkas.setoranRw)}
                        hint="kontribusi"
                        tone="sky"
                    />
                </div>

                <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr] lg:items-start">
                    <KasTransaksi />
                    <div className="space-y-4">
                        <KasRingkasPanel />
                        <KasKategoriPanel />
                        <KasTren />
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}

export default Kas;
