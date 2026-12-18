import { Head } from '@inertiajs/react';
import { CheckCheck, Clock, Download, FileSignature, Stamp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AdminLayout from '@/components/admin/layout/admin-layout';
import { PageHeader, StatTile } from '@/components/warga/ui/dashboard-widgets';
import VerifikasiSurat from '@/components/admin/surat/verifikasi-surat';
import { SuratInfoPanel } from '@/components/admin/surat/surat-info';
import { suratAdminRingkas } from '@/data/admin';

function Surat() {
    return (
        <AdminLayout title="Verifikasi Surat" subtitle="Alur berjenjang RT-03 → RW 05">
            <Head title="Verifikasi Surat" />

            <div className="mx-auto flex w-full max-w-6xl flex-col gap-4">
                <PageHeader
                    eyebrow="Layanan Persuratan Digital"
                    title="Verifikasi surat pengantar warga"
                    description="Periksa keabsahan data dan lampiran warga. Surat berjenjang diteruskan otomatis ke antrean Ketua RW setelah ditandatangani secara digital."
                    action={
                        <Button variant="outline" size="sm">
                            <Download aria-hidden="true" />
                            Ekspor rekap
                        </Button>
                    }
                />

                <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                    <StatTile
                        icon={FileSignature}
                        label="Menunggu verifikasi RT"
                        value={suratAdminRingkas.menungguRt}
                        hint="hari ini"
                        tone="sky"
                    />
                    <StatTile
                        icon={Stamp}
                        label="Menunggu pengesahan RW"
                        value={suratAdminRingkas.menungguRw}
                        hint="diteruskan"
                        tone="violet"
                    />
                    <StatTile
                        icon={CheckCheck}
                        label="Selesai bulan ini"
                        value={suratAdminRingkas.selesaiBulanIni}
                        hint="terbit TTE"
                        tone="emerald"
                    />
                    <StatTile
                        icon={Clock}
                        label="Rata-rata verifikasi"
                        value={suratAdminRingkas.rataRataVerifikasi}
                        hint="SLA 24 jam"
                        tone="amber"
                    />
                </div>

                <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr] lg:items-start">
                    <VerifikasiSurat />
                    <SuratInfoPanel />
                </div>
            </div>
        </AdminLayout>
    );
}

export default Surat;
