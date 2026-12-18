import { Head } from '@inertiajs/react';
import { CheckCircle2, Clock, MessageCircle, Megaphone } from 'lucide-react';
import AdminLayout from '@/components/admin/layout/admin-layout';
import { PageHeader, StatTile } from '@/components/warga/ui/dashboard-widgets';
import AduanBoard from '@/components/admin/aduan/aduan-board';
import { aduanAdminRingkas } from '@/data/admin';

function Aduan() {
    return (
        <AdminLayout title="Aduan Warga" subtitle="Kotak aspirasi RT-03">
            <Head title="Aduan Warga" />

            <div className="mx-auto flex w-full max-w-6xl flex-col gap-4">
                <PageHeader
                    eyebrow="Kotak Aspirasi & Laporan"
                    title="Tindak lanjuti laporan lingkungan warga"
                    description="Aduan warga diteruskan ke pengurus RT-03 atau RW sesuai kewenangan wilayah. Setiap perubahan status otomatis dikirim ke pelapor melalui WhatsApp."
                />

                <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                    <StatTile
                        icon={Megaphone}
                        label="Total aduan"
                        value={aduanAdminRingkas.total}
                        hint="Des 2026"
                        tone="brand"
                    />
                    <StatTile
                        icon={Clock}
                        label="Aduan baru"
                        value={aduanAdminRingkas.baru}
                        hint="perlu verifikasi"
                        tone="rose"
                    />
                    <StatTile
                        icon={MessageCircle}
                        label="Sedang diproses"
                        value={aduanAdminRingkas.diproses}
                        hint="ditindaklanjuti"
                        tone="sky"
                    />
                    <StatTile
                        icon={CheckCircle2}
                        label="Selesai"
                        value={aduanAdminRingkas.selesai}
                        hint={`rata-rata ${aduanAdminRingkas.rataRataSelesai}`}
                        tone="emerald"
                    />
                </div>

                <AduanBoard />
            </div>
        </AdminLayout>
    );
}

export default Aduan;
