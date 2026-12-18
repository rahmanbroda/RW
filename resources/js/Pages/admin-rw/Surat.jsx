import { Head } from '@inertiajs/react';
import { CheckCheck, Clock, Download, PenLine, Stamp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AdminRwLayout from '@/components/admin-rw/layout/admin-rw-layout';
import { PageHeader, StatTile } from '@/components/warga/ui/dashboard-widgets';
import PengesahanSurat from '@/components/admin-rw/surat/pengesahan-surat';
import SuratRwInfo from '@/components/admin-rw/surat/surat-info';
import { suratRwRingkas } from '@/data/admin-rw';

function Surat() {
    return (
        <AdminRwLayout title="Pengesahan Surat" subtitle="Antrean RT → RW 05">
            <Head title="Pengesahan Surat" />

            <div className="mx-auto flex w-full max-w-6xl flex-col gap-4">
                <PageHeader
                    eyebrow="Persuratan Berjenjang"
                    title="Sahkan surat yang sudah diverifikasi RT"
                    description="RW memberikan pengesahan dan nomor surat otonom untuk surat yang memerlukan validasi tingkat RW. Surat dicetak dan ditandatangani manual oleh Ketua RW, lalu hasil scan diarsipkan."
                    action={
                        <Button variant="outline" size="sm">
                            <Download aria-hidden="true" />
                            Ekspor rekap
                        </Button>
                    }
                />

                <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                    <StatTile
                        icon={Stamp}
                        label="Menunggu pengesahan"
                        value={suratRwRingkas.menungguRw}
                        hint="antrean RW"
                        tone="violet"
                    />
                    <StatTile
                        icon={CheckCheck}
                        label="Selesai bulan ini"
                        value={suratRwRingkas.selesaiBulanIni}
                        hint="disahkan"
                        tone="emerald"
                    />
                    <StatTile
                        icon={Clock}
                        label="Rata-rata pengesahan"
                        value={suratRwRingkas.rataRataPengesahan}
                        hint="SLA 24 jam"
                        tone="amber"
                    />
                    <StatTile
                        icon={PenLine}
                        label="Arsip scan TTD"
                        value={suratRwRingkas.arsipTtd}
                        hint="tanda tangan manual"
                        tone="sky"
                    />
                </div>

                <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr] lg:items-start">
                    <PengesahanSurat />
                    <SuratRwInfo />
                </div>
            </div>
        </AdminRwLayout>
    );
}

export default Surat;
