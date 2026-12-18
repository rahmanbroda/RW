import { useState } from 'react';
import { Head } from '@inertiajs/react';
import { Building2, Download, Plus, UserCheck, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AdminRwLayout from '@/components/admin-rw/layout/admin-rw-layout';
import { PageHeader, StatTile } from '@/components/warga/ui/dashboard-widgets';
import MasterRtTable from '@/components/admin-rw/rt/master-rt-table';
import { PerubahanWilayah, RtDetail } from '@/components/admin-rw/rt/rt-detail';
import { formatNumber } from '@/lib/utils';
import { masterRt, masterRtRingkas } from '@/data/admin-rw';

function MasterRt() {
    const [selected, setSelected] = useState(masterRt[0].code);
    const rt = masterRt.find((item) => item.code === selected) ?? masterRt[0];

    return (
        <AdminRwLayout title="Master Data RT" subtitle="8 RT · RW 05 Sukamaju">
            <Head title="Master Data RT" />

            <div className="mx-auto flex w-full max-w-6xl flex-col gap-4">
                <PageHeader
                    eyebrow="Konsolidasi Wilayah"
                    title="Kelola master data RT di bawah RW"
                    description="Admin RW memegang acuan data 8 RT: kode wilayah, pengurus, cakupan gang, kolektibilitas iuran, dan status layanan. Perubahan kode RT wajib melalui rapat pleno."
                    action={
                        <>
                            <Button variant="outline" size="sm">
                                <Download aria-hidden="true" />
                                Ekspor
                            </Button>
                            <Button size="sm">
                                <Plus aria-hidden="true" />
                                Tambah RT
                            </Button>
                        </>
                    }
                />

                <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                    <StatTile
                        icon={Building2}
                        label="Total RT"
                        value={masterRtRingkas.totalRt}
                        hint={`${masterRtRingkas.layananAktif} aktif`}
                        tone="brand"
                    />
                    <StatTile
                        icon={Users}
                        label="Total KK"
                        value={formatNumber(masterRtRingkas.totalKk)}
                        hint="terdata"
                        tone="sky"
                    />
                    <StatTile
                        icon={UserCheck}
                        label="Total jiwa"
                        value={formatNumber(masterRtRingkas.totalJiwa)}
                        hint="agregat"
                        tone="emerald"
                    />
                    <StatTile
                        icon={Building2}
                        label="Setoran terlambat"
                        value={masterRtRingkas.setoranTerlambat}
                        hint="RT"
                        tone="amber"
                    />
                </div>

                <MasterRtTable selected={selected} onSelect={setSelected} />

                <div className="grid gap-4 lg:grid-cols-[1fr_1fr] lg:items-start">
                    <RtDetail rt={rt} />
                    <PerubahanWilayah />
                </div>
            </div>
        </AdminRwLayout>
    );
}

export default MasterRt;
