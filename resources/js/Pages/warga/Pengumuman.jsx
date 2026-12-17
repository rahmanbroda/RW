import { Head } from '@inertiajs/react';
import { BellRing, Megaphone, MessageCircle } from 'lucide-react';
import WargaLayout from '@/components/warga/layout/warga-layout';
import { PageHeader, StatTile } from '@/components/warga/ui/dashboard-widgets';
import DaftarPengumuman from '@/components/warga/pengumuman/daftar-pengumuman';
import InfoSidebar from '@/components/warga/pengumuman/info-sidebar';
import { pengumumanWarga, warga } from '@/data/warga';

function Pengumuman() {
    const belumDibaca = pengumumanWarga.filter((item) => !item.read).length;
    const darurat = pengumumanWarga.filter((item) => item.urgency === 'darurat').length;
    const penting = pengumumanWarga.filter((item) => item.urgency === 'penting').length;
    const umum = pengumumanWarga.filter((item) => item.urgency === 'umum').length;

    return (
        <WargaLayout title="Pengumuman" subtitle={`${warga.rt} · ${warga.rwName}`}>
            <Head title="Pengumuman" />

            <div className="mx-auto flex w-full max-w-6xl flex-col gap-4">
                <PageHeader
                    eyebrow="Kanal Informasi Resmi"
                    title="Tidak ada lagi info yang tenggelam"
                    description="Pengumuman resmi RW dan RT dikelompokkan berdasarkan urgensi. Pesan darurat memicu notifikasi prioritas tinggi dan ringkasan WhatsApp."
                />

                <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                    <StatTile icon={BellRing} label="Belum dibaca" value={belumDibaca} hint="pengumuman" tone="brand" />
                    <StatTile icon={Megaphone} label="Darurat" value={darurat} hint="prioritas tinggi" tone="rose" />
                    <StatTile icon={Megaphone} label="Penting" value={penting} hint="perlu tindakan" tone="amber" />
                    <StatTile icon={MessageCircle} label="Info umum" value={umum} hint="informasi rutin" tone="sky" />
                </div>

                <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr] lg:items-start">
                    <DaftarPengumuman />
                    <InfoSidebar />
                </div>
            </div>
        </WargaLayout>
    );
}

export default Pengumuman;
