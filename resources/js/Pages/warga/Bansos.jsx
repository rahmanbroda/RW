import { Head } from '@inertiajs/react';
import { BadgeCheck, HandHeart, Package, ShieldCheck } from 'lucide-react';
import WargaLayout from '@/components/warga/layout/warga-layout';
import { PageHeader, StatTile } from '@/components/warga/ui/dashboard-widgets';
import StatusUsulan from '@/components/warga/bansos/status-usulan';
import RiwayatBansos from '@/components/warga/bansos/riwayat-bansos';
import { bansosPrograms, bansosRiwayat, bansosStatus, warga } from '@/data/warga';

function Bansos() {
    return (
        <WargaLayout title="Bantuan Sosial" subtitle={`${warga.rt} · ${warga.rwName}`}>
            <Head title="Bantuan Sosial" />

            <div className="mx-auto flex w-full max-w-6xl flex-col gap-4">
                <PageHeader
                    eyebrow="Bansos & Perlindungan Sosial"
                    title="Status bantuan keluarga Anda"
                    description="Usulan bansos diajukan melalui Ketua RT, direkap Admin RW sesuai kuota program, lalu distribusinya tercatat digital untuk mencegah bantuan ganda."
                />

                <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                    <StatTile
                        icon={HandHeart}
                        label="Program diikuti"
                        value={bansosPrograms.length}
                        hint="PKH · BPNT · BLT"
                        tone="brand"
                    />
                    <StatTile
                        icon={Package}
                        label="Bantuan diterima"
                        value={bansosRiwayat.length}
                        hint="12 bulan"
                        tone="emerald"
                    />
                    <StatTile
                        icon={BadgeCheck}
                        label="Status usulan"
                        value="Rekap RW"
                        hint={bansosStatus.lastReview}
                        tone="violet"
                    />
                    <StatTile
                        icon={ShieldCheck}
                        label="Kategori"
                        value="Rentan"
                        hint="terverifikasi RT"
                        tone="amber"
                    />
                </div>

                <div className="grid gap-4 lg:grid-cols-[1fr_1.4fr] lg:items-start">
                    <StatusUsulan />
                    <RiwayatBansos />
                </div>
            </div>
        </WargaLayout>
    );
}

export default Bansos;
