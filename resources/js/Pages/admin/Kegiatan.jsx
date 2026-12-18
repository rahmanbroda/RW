import { Head } from '@inertiajs/react';
import { CalendarClock, Download, Moon, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AdminLayout from '@/components/admin/layout/admin-layout';
import { PageHeader, StatTile } from '@/components/warga/ui/dashboard-widgets';
import AgendaAdmin from '@/components/admin/kegiatan/agenda-admin';
import RondaAdmin from '@/components/admin/kegiatan/ronda-admin';
import { kegiatanRingkas } from '@/data/admin';

function Kegiatan() {
    return (
        <AdminLayout title="Kegiatan & Ronda" subtitle="RT-03 · jadwal lingkungan">
            <Head title="Kegiatan & Ronda" />

            <div className="mx-auto flex w-full max-w-6xl flex-col gap-4">
                <PageHeader
                    eyebrow="Koordinasi Lingkungan"
                    title="Kelola agenda, RSVP, dan jadwal siskamling"
                    description="Satu kalender untuk agenda RT-03 dan kegiatan RW 05. Pengingat ronda otomatis dikirim H-1 melalui WhatsApp kepada warga yang bertugas."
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
                        value={kegiatanRingkas.agendaMendatang}
                        hint="RT & RW"
                        tone="brand"
                    />
                    <StatTile
                        icon={Users}
                        label="Total RSVP warga"
                        value={kegiatanRingkas.rsvpWarga}
                        hint="konfirmasi"
                        tone="sky"
                    />
                    <StatTile
                        icon={Moon}
                        label="Regu ronda"
                        value={kegiatanRingkas.reguRonda}
                        hint="per wilayah"
                        tone="violet"
                    />
                    <StatTile
                        icon={CalendarClock}
                        label="Pengingat aktif"
                        value={kegiatanRingkas.pengingatAktif}
                        hint="WA H-1"
                        tone="amber"
                    />
                </div>

                <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr] lg:items-start">
                    <AgendaAdmin />
                    <RondaAdmin />
                </div>
            </div>
        </AdminLayout>
    );
}

export default Kegiatan;
