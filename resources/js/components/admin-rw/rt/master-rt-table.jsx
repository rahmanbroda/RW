import { useMemo, useState } from 'react';
import { Plus, Search, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/admin/ui/admin-widgets';
import { RwStatusPill } from '@/components/admin-rw/ui/rw-widgets';
import { cn } from '@/lib/utils';
import { masterRt, masterRtRingkas } from '@/data/admin-rw';

const filters = [
    { id: 'semua', label: 'Semua RT' },
    { id: 'terlambat', label: 'Setoran terlambat' },
    { id: 'perlu_verifikasi', label: 'Perlu verifikasi' },
    { id: 'rawan', label: 'Iuran < 80%' },
];

function MasterRtTable({ selected, onSelect }) {
    const [query, setQuery] = useState('');
    const [filter, setFilter] = useState('semua');

    const rows = useMemo(() => {
        const keyword = query.trim().toLowerCase();

        return masterRt.filter((rt) => {
            const matchQuery =
                !keyword || rt.code.toLowerCase().includes(keyword) || rt.head.toLowerCase().includes(keyword);

            const matchFilter =
                filter === 'semua' ||
                (filter === 'terlambat' && rt.setoran === 'terlambat') ||
                (filter === 'perlu_verifikasi' && rt.layanan === 'perlu_verifikasi') ||
                (filter === 'rawan' && rt.iuranCollection < 80);

            return matchQuery && matchFilter;
        });
    }, [query, filter]);

    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-extrabold">Master data RT</p>
                    <p className="text-[0.875rem] text-muted-foreground">
                        {masterRtRingkas.layananAktif} dari {masterRtRingkas.totalRt} RT dengan layanan aktif
                    </p>
                </div>
                <Button size="sm" className="h-8 text-[0.8125rem]">
                    <Plus aria-hidden="true" />
                    Tambah RT
                </Button>
            </div>

            <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center">
                <label className="relative flex-1">
                    <span className="sr-only">Cari RT atau nama ketua</span>
                    <Search
                        className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground"
                        aria-hidden="true"
                    />
                    <input
                        type="search"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        placeholder="Cari kode RT atau nama Ketua RT…"
                        className="h-9 w-full rounded-full border border-input bg-background pr-3 pl-9 text-xs shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/30"
                    />
                </label>
                <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter master RT">
                    {filters.map((item) => (
                        <Button
                            key={item.id}
                            size="sm"
                            variant={filter === item.id ? 'default' : 'outline'}
                            className="h-8 px-2.5 text-[0.8125rem]"
                            onClick={() => setFilter(item.id)}
                        >
                            {item.label}
                        </Button>
                    ))}
                </div>
            </div>

            {rows.length ? (
                <div className="mt-3 -mx-1 overflow-x-auto">
                    <table className="w-full min-w-[40rem] border-separate border-spacing-y-1 px-1 text-left">
                        <thead>
                            <tr className="text-[0.75rem] font-bold tracking-wide text-muted-foreground uppercase">
                                <th className="px-2 pb-1">RT &amp; Ketua</th>
                                <th className="px-2 pb-1">KK / Jiwa</th>
                                <th className="px-2 pb-1">Iuran</th>
                                <th className="px-2 pb-1">Bansos</th>
                                <th className="px-2 pb-1">Setoran</th>
                                <th className="px-2 pb-1">Layanan</th>
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map((rt) => (
                                <tr
                                    key={rt.code}
                                    onClick={() => onSelect(rt.code)}
                                    className={cn(
                                        'cursor-pointer align-middle transition-colors',
                                        selected === rt.code ? 'bg-brand-soft/70' : 'hover:bg-accent/50',
                                    )}
                                >
                                    <td className="rounded-l-xl px-2 py-2">
                                        <p className="text-[0.875rem] font-bold">{rt.code}</p>
                                        <p className="truncate text-[0.75rem] text-muted-foreground">{rt.head}</p>
                                    </td>
                                    <td className="px-2 py-2 text-[0.8125rem] font-semibold tabular-nums">
                                        {rt.families} / {rt.households}
                                    </td>
                                    <td className="px-2 py-2 text-[0.8125rem] tabular-nums">{rt.iuranCollection}%</td>
                                    <td className="px-2 py-2 text-[0.8125rem] tabular-nums">{rt.bansosUsulan} usulan</td>
                                    <td className="px-2 py-2">
                                        <RwStatusPill status={rt.setoran} />
                                    </td>
                                    <td className="rounded-r-xl px-2 py-2">
                                        <RwStatusPill status={rt.layanan} />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <div className="mt-3">
                    <EmptyState
                        icon={Users}
                        title="Tidak ada RT yang cocok"
                        description="Ubah kata kunci atau filter untuk melihat RT lain."
                    />
                </div>
            )}
        </section>
    );
}

export default MasterRtTable;

