import { Head } from '@inertiajs/react';
import { CheckCircle2, Clock, Inbox, MessageCircle } from 'lucide-react';
import AdminRwLayout from '@/components/admin-rw/layout/admin-rw-layout';
import { PageHeader, StatTile } from '@/components/warga/ui/dashboard-widgets';
import AduanRwBoard from '@/components/admin-rw/aduan/aduan-board';
import { InfoNote } from '@/components/admin/ui/admin-widgets';
import { aduanRwRingkas } from '@/data/admin-rw';

function Aduan() {
    return (
        <AdminRwLayout title="Aduan Lintas RT" subtitle="Kotak aspirasi · kewenangan RW">
            <Head title="Aduan Lintas RT" />

            <div className="mx-auto flex w-full max-w-6xl flex-col gap-4">
                <PageHeader
                    eyebrow="Kotak Aspirasi Tingkat RW"
                    title="Tindak lanjuti laporan lintas wilayah"
                    description="Aduan warga yang menyangkut fasilitas bersama—lampu jalan utama, TPS terpadu, saluran penghubung antar RT, atau pos keamanan RW—ditangani di tingkat RW. Aduan satu RT saja dilimpahkan kembali ke RT terkait."
                />

                <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                    <StatTile
                        icon={Inbox}
                        label="Aduan kewenangan RW"
                        value={aduanRwRingkas.total}
                        hint="Des 2026"
                        tone="brand"
                    />
                    <StatTile
                        icon={Clock}
                        label="Aduan baru"
                        value={aduanRwRingkas.baru}
                        hint="perlu verifikasi"
                        tone="rose"
                    />
                    <StatTile
                        icon={MessageCircle}
                        label="Sedang diproses"
                        value={aduanRwRingkas.diproses}
                        hint="ditindaklanjuti"
                        tone="sky"
                    />
                    <StatTile
                        icon={CheckCircle2}
                        label="Selesai"
                        value={aduanRwRingkas.selesai}
                        hint={`rata-rata ${aduanRwRingkas.rataRataSelesai}`}
                        tone="emerald"
                    />
                </div>

                <AduanRwBoard />

                <InfoNote tone="sky">
                    {aduanRwRingkas.diteruskanRt} aduan bulan ini telah dilimpahkan kembali ke pengurus RT karena
                    kewenangannya bersifat lokal. RW hanya menangani laporan lintas wilayah.
                </InfoNote>
            </div>
        </AdminRwLayout>
    );
}

export default Aduan;
