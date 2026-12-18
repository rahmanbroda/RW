import { Head } from '@inertiajs/react';
import { Building2, CircleDollarSign, Download, Wallet } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AdminRwLayout from '@/components/admin-rw/layout/admin-rw-layout';
import { PageHeader, StatTile } from '@/components/warga/ui/dashboard-widgets';
import VerifikasiSetoran from '@/components/admin-rw/iuran/verifikasi-setoran';
import { KonfigurasiIuranRw, RingkasanSetoran, TrenSetoran } from '@/components/admin-rw/iuran/iuran-panel';
import { formatCompactRupiah } from '@/lib/utils';
import { iuranRwRingkas } from '@/data/admin-rw';

function Iuran() {
    return (
        <AdminRwLayout title="Iuran Kolektif RW" subtitle={`${iuranRwRingkas.periode} · 8 RT`}>
            <Head title="Iuran Kolektif RW" />

            <div className="mx-auto flex w-full max-w-6xl flex-col gap-4">
                <PageHeader
                    eyebrow="Keuangan RW — Penerimaan"
                    title="Tagih iuran terpadu ke kas setiap RT"
                    description="RW menetapkan iuran kolektif (keamanan terpadu, sampah, posyandu) yang ditagihkan ke kas RT. Bendahara RW memverifikasi setoran kolektif dan menerbitkan kuitansi."
                    action={
                        <Button variant="outline" size="sm">
                            <Download aria-hidden="true" />
                            Ekspor rekap
                        </Button>
                    }
                />

                <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                    <StatTile
                        icon={Building2}
                        label="RT sudah lunas"
                        value={`${iuranRwRingkas.rtLunas} / 8`}
                        hint={iuranRwRingkas.periode}
                        tone="emerald"
                    />
                    <StatTile
                        icon={Wallet}
                        label="Total terutang"
                        value={formatCompactRupiah(iuranRwRingkas.totalTerutang)}
                        hint={`${iuranRwRingkas.totalKk} KK`}
                        tone="brand"
                    />
                    <StatTile
                        icon={CircleDollarSign}
                        label="Total diterima"
                        value={formatCompactRupiah(iuranRwRingkas.totalDiterima)}
                        hint={`${Math.round((iuranRwRingkas.totalDiterima / iuranRwRingkas.totalTerutang) * 100)}%`}
                        tone="sky"
                    />
                    <StatTile
                        icon={Building2}
                        label="RT belum lunas"
                        value={iuranRwRingkas.rtBelum}
                        hint="perlu tindak lanjut"
                        tone="amber"
                    />
                </div>

                <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr] lg:items-start">
                    <TrenSetoran />
                    <RingkasanSetoran />
                </div>

                <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr] lg:items-start">
                    <VerifikasiSetoran />
                    <KonfigurasiIuranRw />
                </div>
            </div>
        </AdminRwLayout>
    );
}

export default Iuran;
