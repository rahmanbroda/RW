import { Head } from '@inertiajs/react';
import { CalendarDays, HeartPulse, Shield, Users } from 'lucide-react';
import WargaLayout from '@/components/warga/layout/warga-layout';
import { PageHeader, StatTile } from '@/components/warga/ui/dashboard-widgets';
import DaftarAgenda from '@/components/warga/kegiatan/daftar-agenda';
import JadwalRonda from '@/components/warga/kegiatan/jadwal-ronda';
import { agendaWarga } from '@/data/warga';

function Kegiatan() {
    const hadir = agendaWarga.filter((item) => item.attending).length;
    const totalRsvp = agendaWarga.reduce((sum, item) => sum + item.rsvp, 0);

    return (
        <WargaLayout title="Kegiatan & Ronda" subtitle="Kalender terpadu RT & RW">
            <Head title="Kegiatan & Ronda" />

            <div className="mx-auto flex w-full max-w-6xl flex-col gap-4">
                <PageHeader
                    eyebrow="Kalender Lingkungan"
                    title="Agenda warga yang selalu ter-update"
                    description="Konfirmasi kehadiran pada kegiatan RT maupun RW, dan pantau giliran ronda Anda dengan pengingat otomatis H-1."
                />

                <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                    <StatTile icon={CalendarDays} label="Agenda mendatang" value={agendaWarga.length} hint="Des–Jan" tone="brand" />
                    <StatTile icon={Users} label="Kehadiran dikonfirmasi" value={hadir} hint="kegiatan" tone="emerald" />
                    <StatTile icon={HeartPulse} label="Total konfirmasi warga" value={totalRsvp} hint="RSVP" tone="sky" />
                    <StatTile icon={Shield} label="Giliran ronda" value="Minggu" hint="20 Des" tone="amber" />
                </div>

                <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr] lg:items-start">
                    <DaftarAgenda />
                    <JadwalRonda />
                </div>
            </div>
        </WargaLayout>
    );
}

export default Kegiatan;
