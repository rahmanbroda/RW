import { Head } from '@inertiajs/react';
import WargaLayout from '@/components/warga/layout/warga-layout';
import {
    AgendaCard,
    GreetingCard,
    KasCard,
    QuickStats,
    TagihanCard,
} from '@/components/warga/dashboard/dashboard-sections';
import {
    AduanWidget,
    PengumumanWidget,
    SuratProgressWidget,
} from '@/components/warga/dashboard/dashboard-feed';
import { warga } from '@/data/warga';

function Dashboard() {
    return (
        <WargaLayout
            title="Dasbor Warga"
            subtitle={`${warga.rt} · ${warga.rwName}`}
        >
            <Head title="Dasbor Warga" />

            <div className="mx-auto flex w-full max-w-6xl flex-col gap-4">
                <GreetingCard />
                <QuickStats />

                <div className="grid gap-4 lg:grid-cols-3">
                    <TagihanCard />
                    <KasCard />
                    <AgendaCard />
                </div>

                <div className="grid gap-4 lg:grid-cols-3">
                    <SuratProgressWidget />
                    <PengumumanWidget />
                    <AduanWidget />
                </div>
            </div>
        </WargaLayout>
    );
}

export default Dashboard;
