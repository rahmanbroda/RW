import { useState } from 'react';
import { FilterBar, PengumumanItem } from '@/components/warga/pengumuman/filter-bar';
import { pengumumanWarga } from '@/data/warga';

function DaftarPengumuman() {
    const [filter, setFilter] = useState('semua');
    const [scope, setScope] = useState('semua');
    const [expanded, setExpanded] = useState(pengumumanWarga[0].id);

    const rows = pengumumanWarga.filter((item) => {
        const matchUrgency = filter === 'semua' || item.urgency === filter;
        const matchScope = scope === 'semua' || item.scope === scope;

        return matchUrgency && matchScope;
    });

    return (
        <section className="space-y-3">
            <FilterBar filter={filter} setFilter={setFilter} scope={scope} setScope={setScope} />

            {rows.length === 0 ? (
                <div className="rounded-2xl border border-dashed bg-card p-8 text-center text-sm text-muted-foreground">
                    Tidak ada pengumuman pada filter ini.
                </div>
            ) : null}

            <ul className="space-y-2.5">
                {rows.map((item) => (
                    <PengumumanItem
                        key={item.id}
                        item={item}
                        open={expanded === item.id}
                        onToggle={() => setExpanded(expanded === item.id ? null : item.id)}
                    />
                ))}
            </ul>
        </section>
    );
}

export default DaftarPengumuman;
