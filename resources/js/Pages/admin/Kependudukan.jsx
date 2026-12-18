import { useState } from 'react';
import { Head } from '@inertiajs/react';
import { Building2, Download, Plus, UserCheck, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AdminLayout from '@/components/admin/layout/admin-layout';
import { PageHeader, StatTile } from '@/components/warga/ui/dashboard-widgets';
import { KKTable } from '@/components/admin/kependudukan/kk-table';
import KKDetail from '@/components/admin/kependudukan/kk-detail';
import PengajuanKependudukan from '@/components/admin/kependudukan/pengajuan-kependudukan';
import DemografiPanel from '@/components/admin/kependudukan/demografi-panel';
import { kependudukanRingkas, kkList } from '@/data/admin';

function Kependudukan() {
    const [selectedId, setSelectedId] = useState(kkList[0].id);
    const selected = kkList.find((item) => item.id === selectedId) ?? kkList[0];

    return (
        <AdminLayout title="Data Kependudukan" subtitle="RT-03 · 176 KK / 512 jiwa">
            <Head title="Data Kependudukan" />

            <div className="mx-auto flex w-full max-w-6xl flex-col gap-4">
                <PageHeader
                    eyebrow="Administrasi Kependudukan"
                    title="Kelola KK, anggota keluarga, dan demografi RT"
                    description="Data RT-03 terisolasi dari RT lain. Verifikasi pengajuan warga, pantau komposisi demografi, dan ekspor laporan kependudukan untuk kelurahan."
                    action={
                        <>
                            <Button variant="outline" size="sm">
                                <Download aria-hidden="true" />
                                Ekspor Excel
                            </Button>
                            <Button size="sm">
                                <Plus aria-hidden="true" />
                                Tambah KK
                            </Button>
                        </>
                    }
                />

                <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                    <StatTile
                        icon={Users}
                        label="Total kepala keluarga"
                        value={kependudukanRingkas.totalKK}
                        hint="KK"
                        tone="brand"
                    />
                    <StatTile
                        icon={UserCheck}
                        label="Total jiwa terdata"
                        value={kependudukanRingkas.totalJiwa}
                        hint="jiwa"
                        tone="sky"
                    />
                    <StatTile
                        icon={Building2}
                        label="Kontrak & kos"
                        value={kependudukanRingkas.kontrakKos}
                        hint="KK"
                        tone="amber"
                    />
                    <StatTile
                        icon={UserCheck}
                        label="Pengajuan menunggu"
                        value={kependudukanRingkas.pengajuanMenunggu}
                        hint="verifikasi"
                        tone="rose"
                    />
                </div>

                <KKTable selectedId={selectedId} onSelect={setSelectedId} />

                <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr] lg:items-start">
                    <PengajuanKependudukan />
                    <div className="space-y-4">
                        <KKDetail kk={selected} />
                        <DemografiPanel />
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}

export default Kependudukan;
