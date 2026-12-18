import { Head } from '@inertiajs/react';
import { CalendarClock, Download, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AdminRwLayout from '@/components/admin-rw/layout/admin-rw-layout';
import { PageHeader, StatTile } from '@/components/warga/ui/dashboard-widgets';
import { AgendaRw, PartisipasiRt } from '@/components/admin-rw/kegiatan/agenda-rw';
import { kegiatanRwRingkas } from '@/data/admin-rw';

function Kegiatan() {
    return (
        <AdminRwLayout title="Kegiatan Lintas RT" subtitle="Agenda RW 05 · 8 RT">
            <Head title="Kegiatan Lintas RT" />

            <div className="mx-auto flex w-full max-w-6xl flex-col gap-4">
                <PageHeader
                    eyebrow="Koordinasi Lingkungan"
                    title="Kelola agenda RW dan partisipasi tiap RT"
                    description="Agenda tingkat RW seperti kerja bakti massal, posyandu terpadu, dan rapat pleno dikelola dari sini. Undangan otomatis diteruskan ke Ketua RT agar diteruskan ke warganya."
                    action={
                        <Button variant="outline" size="sm">
                            <Download aria-hidden="true" />
                            Ekspor agenda
                        </Button>
                    }
                />

                <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                    <StatTile
                        icon={CalendarClock}
                        label="Agenda mendatang"
                        value={kegiatanRwRingkas.agendaMendatang}
                        hint="tingkat RW"
                        tone="brand"
                    />
                    <StatTile
                        icon={Users}
                        label="Total peserta tercatat"
                        value={kegiatanRwRingkas.totalPeserta}
                        hint="akumulasi"
                        tone="sky"
                    />
                    <StatTile
                        icon={Users}
                        label="Rata-rata kehadiran"
                        value={`${kegiatanRwRingkas.rataKehadiran}%`}
                        hint="8 RT"
                        tone="emerald"
                    />
                    <StatTile
                        icon={CalendarClock}
                        label="RT aktif berpartisipasi"
                        value={`${kegiatanRwRingkas.rtAktif} / 8`}
                        hint="kategori aktif"
                        tone="amber"
                    />
                </div>

                <div className="grid gap-4 lg:grid-cols-[1.45fr_1fr] lg:items-start">
                    <AgendaRw />
                    <PartisipasiRt />
                </div>
            </div>
        </AdminRwLayout>
    );
}

export default Kegiatan;
