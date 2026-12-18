import { Head } from '@inertiajs/react';
import { CircleDollarSign, Clock, ReceiptText, Users } from 'lucide-react';
import AdminLayout from '@/components/admin/layout/admin-layout';
import { PageHeader, StatTile } from '@/components/warga/ui/dashboard-widgets';
import VerifikasiPembayaran from '@/components/admin/iuran/verifikasi-pembayaran';
import TagihanBelumBayar from '@/components/admin/iuran/tagihan-belum-bayar';
import JenisIuranPanel from '@/components/admin/iuran/jenis-iuran';
import { RingkasanIuran, TrenIuran } from '@/components/admin/iuran/iuran-panel';
import { formatCompactRupiah } from '@/lib/utils';
import { iuranAdminRingkas } from '@/data/admin';

function Iuran() {
    return (
        <AdminLayout title="Iuran & Tagihan" subtitle={`${iuranAdminRingkas.periode} · 176 KK`}>
            <Head title="Iuran & Tagihan" />

            <div className="mx-auto flex w-full max-w-6xl flex-col gap-4">
                <PageHeader
                    eyebrow="Keuangan RT — Penerimaan"
                    title="Tagihan, verifikasi pembayaran, dan jenis iuran"
                    description="Tagihan terbit otomatis setiap tanggal 1. Bendahara RT memverifikasi bukti transfer manual; kuitansi digital terkirim otomatis setelah disetujui."
                />

                <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                    <StatTile
                        icon={ReceiptText}
                        label="Tagihan terbit"
                        value={`${iuranAdminRingkas.terbit} KK`}
                        hint={iuranAdminRingkas.periode}
                        tone="brand"
                    />
                    <StatTile
                        icon={Users}
                        label="Sudah lunas"
                        value={`${iuranAdminRingkas.lunas} KK`}
                        hint={`${Math.round((iuranAdminRingkas.lunas / iuranAdminRingkas.terbit) * 100)}%`}
                        tone="emerald"
                    />
                    <StatTile
                        icon={CircleDollarSign}
                        label="Iuran terkumpul"
                        value={formatCompactRupiah(iuranAdminRingkas.terkumpul)}
                        hint={`dari ${formatCompactRupiah(iuranAdminRingkas.target)}`}
                        tone="sky"
                    />
                    <StatTile
                        icon={Clock}
                        label="Menunggu verifikasi"
                        value={iuranAdminRingkas.menungguVerifikasi}
                        hint="bukti transfer"
                        tone="amber"
                    />
                </div>

                <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr] lg:items-start">
                    <TrenIuran />
                    <RingkasanIuran />
                </div>

                <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr] lg:items-start">
                    <VerifikasiPembayaran />
                    <div className="space-y-4">
                        <TagihanBelumBayar />
                        <JenisIuranPanel />
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}

export default Iuran;
