import { Head } from '@inertiajs/react';
import AdminRwLayout from '@/components/admin-rw/layout/admin-rw-layout';
import { RwGreeting, RwQuickStats } from '@/components/admin-rw/dashboard/dashboard-sections';
import { AgendaRwCard, KasRwCard, SetoranCard } from '@/components/admin-rw/dashboard/dashboard-panels';
import {
    AduanRwWidget,
    BansosKonsolidasiWidget,
    PengesahanSuratWidget,
    PengumumanRwWidget,
} from '@/components/admin-rw/dashboard/dashboard-feed';
import { adminRwPengurus } from '@/data/admin-rw';

function Dashboard() {
    return (
        <AdminRwLayout title="Dasbor RW" subtitle={`${adminRwPengurus.rw} · ${adminRwPengurus.scope}`}>
            <Head title="Dasbor Pengurus RW" />

            <div className="mx-auto flex w-full max-w-6xl flex-col gap-4">
                <RwGreeting />
                <RwQuickStats />

                <div className="grid gap-4 lg:grid-cols-3">
                    <SetoranCard />
                    <KasRwCard />
                    <AgendaRwCard />
                </div>

                <div className="grid gap-4 lg:grid-cols-3">
                    <PengesahanSuratWidget />
                    <BansosKonsolidasiWidget />
                </div>

                <div className="grid gap-4 lg:grid-cols-3">
                    <AduanRwWidget />
                    <PengumumanRwWidget />
                </div>

                <section className="rounded-3xl border border-emerald-200 bg-emerald-50 p-5">
                    <p className="text-sm font-extrabold text-emerald-900">Prinsip tata kelola RW</p>
                    <ul className="mt-2 grid gap-1.5 text-[0.8125rem] text-emerald-900/85 sm:grid-cols-2">
                        {[
                            'Kas RW dan kas RT dibukukan terpisah tanpa pencampuran.',
                            'Admin RW melihat agregat 8 RT, bukan data pribadi warga RT lain tanpa kewenangan.',
                            'Surat berjenjang hanya disahkan setelah verifikasi Ketua RT.',
                            'Setiap keputusan pengesahan tercatat dengan waktu dan pelaku.',
                        ].map((line) => (
                            <li key={line} className="flex items-start gap-1.5">
                                <span className="mt-1 size-1.5 shrink-0 rounded-full bg-emerald-600" aria-hidden="true" />
                                {line}
                            </li>
                        ))}
                    </ul>
                </section>
            </div>
        </AdminRwLayout>
    );
}

export default Dashboard;