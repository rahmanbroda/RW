import { Head } from '@inertiajs/react';
import AdminLayout from '@/components/admin/layout/admin-layout';
import { AdminAntreanSurat, AdminGreeting, AdminQuickStats } from '@/components/admin/dashboard/dashboard-sections';
import { AgendaAdminCard, IuranKesehatanCard, KasRingkasCard } from '@/components/admin/dashboard/dashboard-kas';
import {
    AduanAdminWidget,
    DemografiWidget,
    PengumumanAdminWidget,
    VerifikasiPembayaranWidget,
} from '@/components/admin/dashboard/dashboard-feed';
import { adminPengurus } from '@/data/admin';

function Dashboard() {
    return (
        <AdminLayout title="Dasbor Pengurus" subtitle={`${adminPengurus.rtName} · ${adminPengurus.rw}`}>
            <Head title="Dasbor Pengurus RT" />

            <div className="mx-auto flex w-full max-w-6xl flex-col gap-4">
                <AdminGreeting />
                <AdminQuickStats />

                <div className="grid gap-4 lg:grid-cols-3">
                    <IuranKesehatanCard />
                    <KasRingkasCard />
                    <AgendaAdminCard />
                </div>

                <div className="grid gap-4 lg:grid-cols-3">
                    <AdminAntreanSurat />
                    <VerifikasiPembayaranWidget />
                </div>

                <div className="grid gap-4 lg:grid-cols-3">
                    <AduanAdminWidget />
                    <DemografiWidget />
                </div>

                <div className="grid gap-4 lg:grid-cols-3">
                    <PengumumanAdminWidget />
                    <section className="rounded-3xl border border-emerald-200 bg-emerald-50 p-5 lg:col-span-2">
                        <p className="text-sm font-extrabold text-emerald-900">Prinsip kerja pengurus RT</p>
                        <ul className="mt-2 grid gap-1.5 text-[0.8125rem] text-emerald-900/85 sm:grid-cols-2">
                            {[
                                'Setiap keputusan tercatat dengan jejak waktu dan pelaku.',
                                'Data warga hanya dapat diakses pengurus RT-03.',
                                'Kas RT wajib dilaporkan terbuka setiap awal bulan.',
                                'Surat pengantar wajib diverifikasi sebelum diteruskan ke RW.',
                            ].map((line) => (
                                <li key={line} className="flex items-start gap-1.5">
                                    <span className="mt-1 size-1.5 shrink-0 rounded-full bg-emerald-600" aria-hidden="true" />
                                    {line}
                                </li>
                            ))}
                        </ul>
                    </section>
                </div>
            </div>
        </AdminLayout>
    );
}

export default Dashboard;

