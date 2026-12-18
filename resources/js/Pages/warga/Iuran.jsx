import { Head } from '@inertiajs/react';
import { BadgeCheck, FileText, Wallet } from 'lucide-react';
import WargaLayout from '@/components/warga/layout/warga-layout';
import { PageHeader, StatTile } from '@/components/warga/ui/dashboard-widgets';
import KartuPembayaran from '@/components/warga/iuran/kartu-pembayaran';
import InfoIuran from '@/components/warga/iuran/info-iuran';
import RiwayatIuran from '@/components/warga/iuran/riwayat-iuran';
import { formatCompactRupiah } from '@/lib/utils';
import { riwayatIuran, tagihanSaatIni } from '@/data/warga';

function Iuran() {
    const totalDibayar = riwayatIuran.reduce((sum, item) => sum + item.amount, 0);

    return (
        <WargaLayout title="Iuran & Tagihan" subtitle={tagihanSaatIni.periode}>
            <Head title="Iuran & Tagihan" />

            <div className="mx-auto flex w-full max-w-6xl flex-col gap-4">
                <PageHeader
                    eyebrow="Keuangan Warga"
                    title="Bayar iuran tanpa antre"
                    description="Tagihan iuran RT maupun kontribusi RW dibayar melalui transfer bank ke rekening kas RT, lalu unggah bukti transfer untuk diverifikasi bendahara. Kuitansi digital terbit otomatis."
                />

                <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                    <StatTile icon={Wallet} label="Tagihan bulan ini" value={formatCompactRupiah(tagihanSaatIni.total)} hint="Belum bayar" tone="amber" />
                    <StatTile icon={BadgeCheck} label="Iuran lunas tahun ini" value="12/12" hint="bulan" tone="emerald" />
                    <StatTile icon={FileText} label="Kuitansi tersedia" value={riwayatIuran.length} hint="6 bulan" tone="sky" />
                    <StatTile icon={Wallet} label="Total dibayar" value={formatCompactRupiah(totalDibayar)} hint="6 bulan" tone="brand" />
                </div>

                <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
                    <KartuPembayaran />
                    <InfoIuran />
                </div>

                <RiwayatIuran />
            </div>
        </WargaLayout>
    );
}

export default Iuran;
