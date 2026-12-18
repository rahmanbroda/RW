import { useState } from 'react';
import { Head } from '@inertiajs/react';
import { Megaphone, MessageCircle, Send, Users } from 'lucide-react';
import AdminRwLayout from '@/components/admin-rw/layout/admin-rw-layout';
import { PageHeader, StatTile } from '@/components/warga/ui/dashboard-widgets';
import FormPengumumanRw from '@/components/admin-rw/pengumuman/form-pengumuman';
import DaftarPengumumanRw from '@/components/admin-rw/pengumuman/daftar-pengumuman';
import { InfoNote } from '@/components/admin/ui/admin-widgets';
import { adminRwPengurus, pengumumanRw } from '@/data/admin-rw';

function Pengumuman() {
    const [tambahan, setTambahan] = useState([]);

    const kirim = (payload) => {
        setTambahan((items) => [
            {
                id: `PR-BARU-${items.length + 1}`,
                ...payload,
                sender: `${adminRwPengurus.role} ${adminRwPengurus.rw}`,
                publishedAt: 'Baru saja',
                status: 'terkirim',
                readRate: 0,
                totalPenerima: payload.targetScope === 'semua_warga' ? 1284 : 8,
            },
            ...items,
        ]);
    };

    const terkirim = pengumumanRw.filter((item) => item.status === 'terkirim');

    return (
        <AdminRwLayout title="Pengumuman RW" subtitle="Siaran ke 8 RT · RW 05">
            <Head title="Pengumuman RW" />

            <div className="mx-auto flex w-full max-w-6xl flex-col gap-4">
                <PageHeader
                    eyebrow="Kanal Informasi Tingkat RW"
                    title="Siarkan ke seluruh warga atau khusus Ketua RT"
                    description="Admin RW dapat mengirim pengumuman ke seluruh warga 8 RT atau hanya kepada para Ketua RT. Kategori urgensi menentukan prioritas notifikasi dan penanda visual di portal warga."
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
                        label="Khusus Ketua RT"
                        value={terkirim.filter((item) => item.targetScope === 'pengurus_rt').length}
                        hint="siaran terbatas"
                        tone="violet"
                    />
                    <StatTile icon={Users} label="Penerima warga" value="1.284" hint="KK · 8 RT" tone="sky" />
                </div>

                <div className="grid gap-4 lg:grid-cols-[1fr_1.4fr] lg:items-start">
                    <div className="space-y-4">
                        <FormPengumumanRw onKirim={kirim} />
                        <InfoNote tone="sky">
                            Prototipe: siaran baru hanya disimulasikan di sisi klien. Pada sistem nyata, siaran masuk ke
                            feed pengumuman warga seluruh RT dan antrean WhatsApp Gateway.
                        </InfoNote>
                    </div>
                    <DaftarPengumumanRw tambahan={tambahan} />
                </div>
            </div>
        </AdminRwLayout>
    );
}

export default Pengumuman;
