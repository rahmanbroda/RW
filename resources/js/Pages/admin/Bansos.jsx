import { Head } from '@inertiajs/react';
import { Download, HandHeart, UserCheck, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AdminLayout from '@/components/admin/layout/admin-layout';
import { PageHeader, StatTile } from '@/components/warga/ui/dashboard-widgets';
import ProgramBansos from '@/components/admin/bansos/program-bansos';
import KandidatBansos from '@/components/admin/bansos/kandidat-bansos';
import { DistribusiBansos, KriteriaKelayakan } from '@/components/admin/bansos/distribusi-bansos';
import { bansosAdminRingkas } from '@/data/admin';

function Bansos() {
    return (
        <AdminLayout title="Bantuan Sosial" subtitle="RT-03 · pendataan & distribusi">
            <Head title="Bantuan Sosial" />

            <div className="mx-auto flex w-full max-w-6xl flex-col gap-4">
                <PageHeader
                    eyebrow="Kesejahteraan Warga"
                    title="Usulkan kandidat, catat setiap penyaluran"
                    description="Admin RT menandai KK rentan beserta indikator pendukung. RW menetapkan kuota program, sedangkan log distribusi digital memastikan bantuan tepat sasaran dan tidak dobel."
                    action={
                        <Button variant="outline" size="sm">
                            <Download aria-hidden="true" />
                            Ekspor rekap bansos
                        </Button>
                    }
                />

                <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                    <StatTile
                        icon={UserCheck}
                        label="Kandidat usulan RT"
                        value={bansosAdminRingkas.kandidat}
                        hint="KK"
                        tone="brand"
                    />
                    <StatTile
                        icon={HandHeart}
                        label="Penerima aktif"
                        value={bansosAdminRingkas.disetujui}
                        hint="3 program"
                        tone="emerald"
                    />
                    <StatTile
                        icon={Users}
                        label="Menunggu RW"
                        value={bansosAdminRingkas.menungguRw}
                        hint="usulan"
                        tone="violet"
                    />
                    <StatTile
                        icon={HandHeart}
                        label="Program aktif"
                        value={bansosAdminRingkas.programAktif}
                        hint="PKH/BPNT/BLT"
                        tone="amber"
                    />
                </div>

                <ProgramBansos />

                <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr] lg:items-start">
                    <KandidatBansos />
                    <div className="space-y-4">
                        <DistribusiBansos />
                        <KriteriaKelayakan />
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}

export default Bansos;
