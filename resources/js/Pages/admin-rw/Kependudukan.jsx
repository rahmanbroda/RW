import { Head } from '@inertiajs/react';
import { Building2, Baby, Users, UserRound } from 'lucide-react';
import AdminRwLayout from '@/components/admin-rw/layout/admin-rw-layout';
import { PageHeader, StatTile } from '@/components/warga/ui/dashboard-widgets';
import { AgregatPanel, KependudukanInfo, PerRtPanel } from '@/components/admin-rw/kependudukan/demografi-panel';
import { formatNumber } from '@/lib/utils';
import { demografiAgregat } from '@/data/admin-rw';

function Kependudukan() {
    return (
        <AdminRwLayout title="Demografi Multi-RT" subtitle="Agregat 8 RT · RW 05 Sukamaju">
            <Head title="Demografi Multi-RT" />

            <div className="mx-auto flex w-full max-w-6xl flex-col gap-4">
                <PageHeader
                    eyebrow="Dasbor Demografi"
                    title="Statistik gabungan maupun filter per RT"
                    description="Pantau jumlah jiwa, rasio gender, kelompok usia produktif/lansia/balita, dan rumah kontrak di seluruh RT. Data disajikan agregat tanpa mengekspos NIK atau alamat detail warga."
                />

                <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                    <StatTile
                        icon={Users}
                        label="Total jiwa"
                        value={formatNumber(demografiAgregat.totalJiwa)}
                        hint={`${formatNumber(demografiAgregat.totalKk)} KK`}
                        tone="brand"
                    />
                    <StatTile
                        icon={UserRound}
                        label="Usia produktif"
                        value={formatNumber(demografiAgregat.totalProduktif)}
                        hint="18–59 th"
                        tone="sky"
                    />
                    <StatTile
                        icon={Baby}
                        label="Balita"
                        value={formatNumber(demografiAgregat.totalBalita)}
                        hint="0–5 th"
                        tone="emerald"
                    />
                    <StatTile
                        icon={Building2}
                        label="Rumah kontrak & kos"
                        value={formatNumber(demografiAgregat.totalKontrak + demografiAgregat.totalKos)}
                        hint="unit"
                        tone="amber"
                    />
                </div>

                <div className="grid gap-4 lg:grid-cols-[1fr_1fr] lg:items-start">
                    <AgregatPanel />
                    <div className="space-y-4">
                        <PerRtPanel />
                        <KependudukanInfo />
                    </div>
                </div>
            </div>
        </AdminRwLayout>
    );
}

export default Kependudukan;
