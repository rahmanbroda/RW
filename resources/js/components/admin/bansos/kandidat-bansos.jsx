import { useMemo, useState } from 'react';
import { Check, Plus, UserCheck, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AdminStatusPill, EmptyState } from '@/components/admin/ui/admin-widgets';
import { cn } from '@/lib/utils';
import { bansosKandidat } from '@/data/admin';

const filters = [
    { id: 'semua', label: 'Semua' },
    { id: 'menunggu', label: 'Menunggu' },
    { id: 'disetujui', label: 'Disetujui' },
    { id: 'ditolak', label: 'Ditolak' },
];

function KandidatBansos() {
    const [rows, setRows] = useState(bansosKandidat);
    const [filter, setFilter] = useState('semua');

    const filtered = useMemo(
        () => (filter === 'semua' ? rows : rows.filter((item) => item.status === filter)),
        [rows, filter],
    );

    const putuskan = (id, status) => {
        setRows((items) => items.map((item) => (item.id === id ? { ...item, status } : item)));
    };

    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-extrabold">Kandidat penerima RT-03</p>
                    <p className="text-[0.875rem] text-muted-foreground">
                        Penilaian berdasarkan indikator kelayakan yang terdokumentasi
                    </p>
                </div>
                <Button size="sm" className="h-8 text-[0.8125rem]">
                    <Plus aria-hidden="true" />
                    Usulkan KK
                </Button>
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="Filter kandidat bansos">
                {filters.map((item) => (
                    <Button
                        key={item.id}
                        size="sm"
                        variant={filter === item.id ? 'default' : 'outline'}
                        className="h-7 px-2.5 text-[0.8125rem]"
                        onClick={() => setFilter(item.id)}
                    >
                        {item.label}
                        <span className="font-mono text-[0.75rem] opacity-70">
                            {item.id === 'semua' ? rows.length : rows.filter((row) => row.status === item.id).length}
                        </span>
                    </Button>
                ))}
            </div>

            {filtered.length ? (
                <ul className="mt-3 space-y-2">
                    {filtered.map((item) => (
                        <li
                            key={item.id}
                            className={cn(
                                'rounded-2xl border p-3',
                                item.status === 'menunggu' ? 'border-amber-200 bg-amber-50/40' : 'bg-background/60',
                            )}
                        >
                            <div className="flex flex-wrap items-start justify-between gap-2">
                                <div className="min-w-0">
                                    <p className="flex items-center gap-1.5 text-[0.875rem] font-extrabold">
                                        <span className="truncate">{item.nama}</span>
                                        <Badge variant="secondary" className="font-mono text-[0.75rem]">
                                            {item.kk}
                                        </Badge>
                                    </p>
                                    <p className="truncate text-[0.8125rem] text-muted-foreground">
                                        {item.gang} · {item.tanggungan} tanggungan · {item.pekerjaan}
                                    </p>
                                </div>
                                <div className="flex shrink-0 flex-wrap items-center gap-1.5">
                                    <Badge variant="soft" className="text-[0.75rem]">
                                        Skor {item.skor}
                                    </Badge>
                                    <Badge className="border-transparent bg-violet-100 text-[0.75rem] text-violet-700">
                                        {item.program}
                                    </Badge>
                                    <AdminStatusPill status={item.status} />
                                </div>
                            </div>

                            <div className="mt-1.5 flex flex-wrap gap-1">
                                {item.indikator.map((indikator) => (
                                    <span
                                        key={indikator}
                                        className="rounded-full bg-muted px-1.5 py-0.5 text-[0.75rem] font-semibold text-muted-foreground"
                                    >
                                        {indikator}
                                    </span>
                                ))}
                            </div>

                            <p className="mt-1.5 text-[0.8125rem] text-muted-foreground">{item.catatan}</p>

                            {item.status === 'menunggu' ? (
                                <div className="mt-2 flex flex-wrap gap-1.5">
                                    <Button
                                        size="sm"
                                        className="h-7 px-2.5 text-[0.8125rem]"
                                        onClick={() => putuskan(item.id, 'disetujui')}
                                    >
                                        <Check aria-hidden="true" />
                                        Setujui usulan
                                    </Button>
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        className="h-7 px-2.5 text-[0.8125rem]"
                                        onClick={() => putuskan(item.id, 'ditolak')}
                                    >
                                        <X aria-hidden="true" />
                                        Tolak
                                    </Button>
                                </div>
                            ) : null}
                        </li>
                    ))}
                </ul>
            ) : (
                <div className="mt-3">
                    <EmptyState
                        icon={UserCheck}
                        title="Tidak ada kandidat"
                        description="Belum ada usulan pada filter ini. Tambahkan KK melalui tombol Usulkan KK."
                    />
                </div>
            )}
        </section>
    );
}

export default KandidatBansos;

