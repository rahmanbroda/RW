import { useState } from 'react';
import { Head } from '@inertiajs/react';
import { ArrowDownRight, ArrowUpRight, FileSpreadsheet, Wallet } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AdminRwLayout from '@/components/admin-rw/layout/admin-rw-layout';
import { PageHeader, StatTile } from '@/components/warga/ui/dashboard-widgets';
import KasTransaksi from '@/components/admin-rw/kas/kas-transaksi';
import { KasKategori, KasPerRt, KasRingkasPanel, KasTren } from '@/components/admin-rw/kas/kas-panel';
import { formatCompactRupiah } from '@/lib/utils';
import { kasRwRingkas } from '@/data/admin-rw';

function Kas() {
    const [periode, setPeriode] = useState('Desember 2026');

    return (
        <AdminRwLayout title="Buku Kas RW" subtitle={`${periode} · RW 05 Sukamaju`}>
            <Head title="Buku Kas RW" />

            <div className="mx-auto flex w-full max-w-6xl flex-col gap-4">
                <PageHeader
                    eyebrow="Keuangan RW — Buku Kas"
                    title="Pembukuan kas RW terpisah dari kas RT"
                    description="Kas RW menampung setoran iuran terpadu dari 8 RT, donasi, dan bantuan. Setiap pengeluaran wajib berkategori dan berlampiran nota agar dapat diaudit warga secara terbuka."
                    action={
                        <>
                            <label className="sr-only" htmlFor="periode-kas-rw">
                                Pilih periode
                            </label>
                            <select
                                id="periode-kas-rw"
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
                        label="Saldo kas RW"
                        value={formatCompactRupiah(kasRwRingkas.saldo)}
                        hint="real-time"
                        tone="brand"
                    />
                    <StatTile
                        icon={ArrowDownRight}
                        label="Pemasukan Desember"
                        value={formatCompactRupiah(kasRwRingkas.masukBulanIni)}
                        hint="setoran & donasi"
                        tone="emerald"
                    />
                    <StatTile
                        icon={ArrowUpRight}
                        label="Pengeluaran Desember"
                        value={formatCompactRupiah(kasRwRingkas.keluarBulanIni)}
                        hint="dengan nota"
                        tone="amber"
                    />
                    <StatTile
                        icon={Wallet}
                        label="Setoran dari RT"
                        value={formatCompactRupiah(kasRwRingkas.setoranDariRt)}
                        hint="8 RT"
                        tone="sky"
                    />
                </div>

                <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr] lg:items-start">
                    <KasTransaksi />
                    <div className="space-y-4">
                        <KasRingkasPanel />
                        <KasKategori />
                        <KasTren />
                        <KasPerRt />
                    </div>
                </div>
            </div>
        </AdminRwLayout>
    );
}

export default Kas;
