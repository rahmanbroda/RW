import { useState } from 'react';
import { Head } from '@inertiajs/react';
import { Clock, FileCheck2, FileX2, ShieldCheck } from 'lucide-react';
import WargaLayout from '@/components/warga/layout/warga-layout';
import { PageHeader, StatTile } from '@/components/warga/ui/dashboard-widgets';
import KatalogSurat from '@/components/warga/surat/katalog-surat';
import PengajuanSurat from '@/components/warga/surat/pengajuan-surat';
import DaftarSurat from '@/components/warga/surat/daftar-surat';
import { suratRingkas } from '@/data/warga';

function Surat() {
    const [dipilih, setDipilih] = useState(null);

    return (
        <WargaLayout title="Surat Pengantar" subtitle="Alur berjenjang RT → RW">
            <Head title="Surat Pengantar" />

            <div className="mx-auto flex w-full max-w-6xl flex-col gap-4">
                <PageHeader
                    eyebrow="Layanan Persuratan Digital"
                    title="Ajukan surat pengantar tanpa antre"
                    description="Surat pengantar diproses berjenjang: verifikasi Ketua RT lalu pengesahan RW bila diperlukan. Dokumen siap dicetak dan ditandatangani manual setelah disetujui."
                />

                <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                    <StatTile icon={FileCheck2} label="Total pengajuan" value={suratRingkas.total} hint="2026" tone="brand" />
                    <StatTile icon={Clock} label="Sedang diproses" value={suratRingkas.proses} hint="menunggu RW" tone="sky" />
                    <StatTile icon={ShieldCheck} label="Selesai" value={suratRingkas.selesai} hint="siap unduh" tone="emerald" />
                    <StatTile icon={FileX2} label="Ditolak" value={suratRingkas.ditolak} hint="perlu revisi" tone="rose" />
                </div>

                <div className="grid gap-4 lg:grid-cols-[1.25fr_1fr] lg:items-start">
                    <div className="space-y-4">
                        {dipilih ? (
                            <PengajuanSurat surat={dipilih} onBatal={() => setDipilih(null)} />
                        ) : (
                            <KatalogSurat onPilih={setDipilih} />
                        )}
                    </div>
                    <DaftarSurat />
                </div>
            </div>
        </WargaLayout>
    );
}

export default Surat;
