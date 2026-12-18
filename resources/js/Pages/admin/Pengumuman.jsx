import { useState } from 'react';
import { Head } from '@inertiajs/react';
import { Megaphone, MessageCircle, Send, Users } from 'lucide-react';
import AdminLayout from '@/components/admin/layout/admin-layout';
import { PageHeader, StatTile } from '@/components/warga/ui/dashboard-widgets';
import FormPengumuman from '@/components/admin/pengumuman/form-pengumuman';
import DaftarPengumumanAdmin from '@/components/admin/pengumuman/daftar-pengumuman';
import { InfoNote } from '@/components/admin/ui/admin-widgets';
import { adminPengurus, pengumumanAdmin } from '@/data/admin';

function Pengumuman() {
    const [tambahan, setTambahan] = useState([]);

    const kirim = (payload) => {
        setTambahan((items) => [
            {
                id: `PA-BARU-${items.length + 1}`,
                ...payload,
                sender: `${adminPengurus.role} ${adminPengurus.rt}`,
                publishedAt: 'Baru saja',
                status: 'terkirim',
                readRate: 0,
                totalPenerima: 176,
            },
            ...items,
        ]);
    };

    const terkirim = pengumumanAdmin.filter((item) => item.status === 'terkirim');

    return (
        <AdminLayout title="Pengumuman" subtitle="Siaran terarah warga RT-03">
            <Head title="Pengumuman" />

            <div className="mx-auto flex w-full max-w-6xl flex-col gap-4">
                <PageHeader
                    eyebrow="Kanal Informasi Resmi"
                    title="Siarkan informasi tanpa tenggelam di grup chat"
                    description="Pengumuman dikelompokkan per urgensi dan dikirim hanya ke warga RT-03. Pesan darurat memicu notifikasi prioritas tinggi disertai ringkasan WhatsApp."
                />

                <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                    <StatTile icon={Send} label="Terkirim" value={terkirim.length} hint="siaran" tone="brand" />
                    <StatTile
                        icon={Megaphone}
                        label="Darurat"
                        value={terkirim.filter((item) => item.urgency === 'darurat').length}
                        hint="prioritas tinggi"
                        tone="rose"
                    />
                    <StatTile
                        icon={MessageCircle}
                        label="Rata-rata dibaca"
                        value={`${Math.round(
                            terkirim.reduce((total, item) => total + item.readRate, 0) / (terkirim.length || 1),
                        )}%`}
                        hint="warga"
                        tone="emerald"
                    />
                    <StatTile
                        icon={Users}
                        label="Penerima tetap"
                        value={176}
                        hint="KK RT-03"
                        tone="sky"
                    />
                </div>

                <div className="grid gap-4 lg:grid-cols-[1fr_1.4fr] lg:items-start">
                    <div className="space-y-4">
                        <FormPengumuman onKirim={kirim} />
                        <InfoNote tone="sky">
                            Prototipe: pengumuman baru hanya disimulasikan di sisi klien. Pada sistem nyata, siaran
                            masuk ke feed pengumuman warga dan antrean WhatsApp Gateway.
                        </InfoNote>
                    </div>
                    <DaftarPengumumanAdmin tambahan={tambahan} />
                </div>
            </div>
        </AdminLayout>
    );
}

export default Pengumuman;
