import { Head } from '@inertiajs/react';
import { Building2, CircleDollarSign, Download, HandHeart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AdminRwLayout from '@/components/admin-rw/layout/admin-rw-layout';
import { PageHeader, StatTile } from '@/components/warga/ui/dashboard-widgets';
import { PeringatanPanel, ProgramBansos } from '@/components/admin-rw/bansos/program-bansos';
import UsulanPerRt from '@/components/admin-rw/bansos/usulan-per-rt';
import { AlokasiCatatan, DistribusiRw } from '@/components/admin-rw/bansos/distribusi-rw';
import { formatCompactRupiah } from '@/lib/utils';
import { bansosRwRingkas } from '@/data/admin-rw';

function Bansos() {
    return (
        <AdminRwLayout title="Konsolidasi Bansos" subtitle="Usulan 8 RT · kuota program">
            <Head title="Konsolidasi Bansos" />

            <div className="mx-auto flex w-full max-w-6xl flex-col gap-4">
                <PageHeader
                    eyebrow="Kesejahteraan Lintas RT"
                    title="Rekap usulan RT, tetapkan alokasi RW"
                    description="Admin RW mengonsolidasi usulan kandidat dari seluruh RT, menyesuaikan dengan kuota program pemerintah (PKH, BPNT, BLT) maupun bantuan swadaya RW, lalu mengawasi log distribusinya."
                    action={
                        <Button variant="outline" size="sm">
                            <Download aria-hidden="true" />
                            Ekspor rekap bansos
                        </Button>
                    }
                />

                <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                    <StatTile
                        icon={HandHeart}
                        label="Total usulan RT"
                        value={bansosRwRingkas.totalUsulan}
                        hint="KK diusulkan"
                        tone="brand"
                    />
                    <StatTile
                        icon={Building2}
                        label="Kuota tersedia"
                        value={bansosRwRingkas.totalKuota}
                        hint={`${bansosRwRingkas.programAktif} program`}
                        tone="violet"
                    />
                    <StatTile
                        icon={CircleDollarSign}
                        label="Total anggaran"
                        value={formatCompactRupiah(bansosRwRingkas.totalAnggaran)}
                        hint="tahap 1"
                        tone="emerald"
                    />
                    <StatTile
                        icon={HandHeart}
                        label="Disetujui RW"
                        value={bansosRwRingkas.totalDisetujui}
                        hint="KK penerima"
                        tone="amber"
                    />
                </div>

                <ProgramBansos />

                <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr] lg:items-start">
                    <UsulanPerRt />
                    <div className="space-y-4">
                        <PeringatanPanel />
                        <AlokasiCatatan />
                    </div>
                </div>

                <DistribusiRw />
            </div>
        </AdminRwLayout>
    );
}

export default Bansos;
