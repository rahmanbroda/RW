import { Head } from '@inertiajs/react';
import { Baby, Building2, Plus, UserRound, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import WargaLayout from '@/components/warga/layout/warga-layout';
import { PageHeader, StatTile } from '@/components/warga/ui/dashboard-widgets';
import KartuKeluarga from '@/components/warga/keluarga/kartu-keluarga';
import AnggotaTable from '@/components/warga/keluarga/anggota-table';
import PengajuanForm from '@/components/warga/keluarga/pengajuan-form';
import RiwayatPembaruan from '@/components/warga/keluarga/riwayat-pembaruan';
import { keluargaRingkas, warga } from '@/data/warga';

function Keluarga() {
    return (
        <WargaLayout title="Data Keluarga" subtitle={`KK ${warga.kk}`}>
            <Head title="Data Keluarga" />

            <div className="mx-auto flex w-full max-w-6xl flex-col gap-4">
                <PageHeader
                    eyebrow="Administrasi Kependudukan"
                    title="Data Kartu Keluarga & Anggota"
                    description="Kelola data kependudukan keluarga Anda. NIK ditampilkan tersamar sesuai kebijakan perlindungan data pribadi (UU PDP)."
                    action={
                        <Button asChild size="sm">
                            <a href="#pengajuan">
                                <Plus aria-hidden="true" />
                                Ajukan pembaruan
                            </a>
                        </Button>
                    }
                />

                <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                    <StatTile
                        icon={Users}
                        label="Total anggota keluarga"
                        value={keluargaRingkas.totalJiwa}
                        hint="jiwa"
                        tone="brand"
                    />
                    <StatTile
                        icon={UserRound}
                        label="Kelompok dewasa"
                        value={keluargaRingkas.dewasa + keluargaRingkas.kepalaKeluarga}
                        hint="18–59 th"
                        tone="sky"
                    />
                    <StatTile
                        icon={Baby}
                        label="Anak & balita"
                        value={keluargaRingkas.anak + keluargaRingkas.balita}
                        hint="< 18 th"
                        tone="emerald"
                    />
                    <StatTile icon={Building2} label="Lansia" value={keluargaRingkas.lansia} hint="≥ 60 th" tone="amber" />
                </div>

                <div className="grid gap-4 lg:grid-cols-[0.85fr_1.15fr]">
                    <KartuKeluarga />
                    <AnggotaTable />
                </div>

                <div id="pengajuan" className="grid scroll-mt-20 gap-4 lg:grid-cols-[1fr_1.3fr]">
                    <PengajuanForm />
                    <RiwayatPembaruan />
                </div>
            </div>
        </WargaLayout>
    );
}

export default Keluarga;
