import { Head } from '@inertiajs/react';
import { CircleCheck, Clock, Megaphone } from 'lucide-react';
import WargaLayout from '@/components/warga/layout/warga-layout';
import { PageHeader, StatTile } from '@/components/warga/ui/dashboard-widgets';
import AduanItem from '@/components/warga/aduan/aduan-item';
import FormAduan from '@/components/warga/aduan/form-aduan';
import { aduanList, aduanRingkas } from '@/data/warga';

function Aduan() {
    return (
        <WargaLayout title="Aduan Warga" subtitle="Lapor fasilitas lingkungan">
            <Head title="Aduan Warga" />

            <div className="mx-auto flex w-full max-w-6xl flex-col gap-4">
                <PageHeader
                    eyebrow="Kotak Aspirasi"
                    title="Laporkan masalah lingkungan"
                    description="Sampaikan kerusakan fasilitas atau masalah kebersihan lengkap dengan foto dan titik lokasi. Setiap laporan memiliki nomor dan riwayat tindak lanjut."
                />

                <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                    <StatTile icon={Megaphone} label="Total laporan" value={aduanRingkas.total} hint="tahun ini" tone="brand" />
                    <StatTile icon={Clock} label="Sedang diproses" value={aduanRingkas.diproses} hint="menunggu tindakan" tone="amber" />
                    <StatTile icon={CircleCheck} label="Selesai" value={aduanRingkas.selesai} hint="ditutup" tone="emerald" />
                    <StatTile icon={CircleCheck} label="Rata-rata respons" value="< 24 jam" hint="SLA internal" tone="sky" />
                </div>

                <div className="grid gap-4 lg:grid-cols-[1fr_1.4fr] lg:items-start">
                    <FormAduan />

                    <section className="rounded-3xl border bg-card p-5 shadow-xs">
                        <div className="flex items-start justify-between gap-3">
                            <div>
                                <p className="text-sm font-extrabold">Laporan saya</p>
                                <p className="text-[0.875rem] text-muted-foreground">
                                    Klik nomor laporan pada pengurus untuk minta pembaruan
                                </p>
                            </div>
                        </div>

                        <ul className="mt-3 space-y-2.5">
                            {aduanList.map((item) => (
                                <AduanItem key={item.id} item={item} />
                            ))}
                        </ul>
                    </section>
                </div>
            </div>
        </WargaLayout>
    );
}

export default Aduan;
