import { useMemo, useState } from 'react';
import { Search, Users } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AdminStatusPill, EmptyState } from '@/components/admin/ui/admin-widgets';
import { cn, maskNik } from '@/lib/utils';
import { kkList } from '@/data/admin';

const filters = [
    { id: 'semua', label: 'Semua' },
    { id: 'menunggak', label: 'Belum bayar' },
    { id: 'bansos', label: 'Penerima bansos' },
    { id: 'kontrak', label: 'Kontrak / kos' },
];

function KKTable({ selectedId, onSelect }) {
    const [query, setQuery] = useState('');
    const [filter, setFilter] = useState('semua');

    const rows = useMemo(() => {
        const keyword = query.trim().toLowerCase();

        return kkList.filter((kk) => {
            const matchQuery =
                !keyword ||
                kk.head.toLowerCase().includes(keyword) ||
                kk.id.toLowerCase().includes(keyword) ||
                kk.address.toLowerCase().includes(keyword);

            const matchFilter =
                filter === 'semua' ||
                (filter === 'menunggak' && kk.iuran === 'belum') ||
                (filter === 'bansos' && Boolean(kk.bansos)) ||
                (filter === 'kontrak' && kk.tinggal !== 'Tetap');

            return matchQuery && matchFilter;
        });
    }, [query, filter]);

    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-extrabold">Daftar kartu keluarga</p>
                    <p className="text-[0.875rem] text-muted-foreground">
                        NIK dan nomor KK ditampilkan tersamar sesuai UU PDP
                    </p>
                </div>
                <Badge variant="secondary" className="text-[0.8125rem]">
                    {rows.length} dari {kkList.length} KK
                </Badge>
            </div>

            <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center">
                <label className="relative flex-1">
                    <span className="sr-only">Cari kepala keluarga atau nomor KK</span>
                    <Search
                        className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground"
                        aria-hidden="true"
                    />
                    <input
                        type="search"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        placeholder="Cari nama kepala keluarga, KK, atau alamat…"
                        className="h-9 w-full rounded-full border border-input bg-background pr-3 pl-9 text-xs shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/30"
                    />
                </label>
                <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter daftar KK">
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
                    <table className="w-full min-w-[34rem] border-separate border-spacing-y-1 px-1 text-left">
                        <thead>
                            <tr className="text-[0.75rem] font-bold tracking-wide text-muted-foreground uppercase">
                                <th className="px-2 pb-1">Kepala keluarga</th>
                                <th className="px-2 pb-1">Anggota</th>
                                <th className="px-2 pb-1">Tinggal</th>
                                <th className="px-2 pb-1">Iuran</th>
                                <th className="px-2 pb-1">Bansos</th>
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map((kk) => (
                                <tr
                                    key={kk.id}
                                    className={cn(
                                        'cursor-pointer align-middle transition-colors',
                                        selectedId === kk.id ? 'bg-brand-soft/70' : 'hover:bg-accent/50',
                                    )}
                                    onClick={() => onSelect(kk.id)}
                                >
                                    <td className="rounded-l-xl px-2 py-2">
                                        <p className="text-[0.875rem] font-bold">{kk.head}</p>
                                        <p className="font-mono text-[0.75rem] text-muted-foreground">
                                            {kk.id} · KK {maskNik(kk.number.replace(/\s/g, ''))}
                                        </p>
                                    </td>
                                    <td className="px-2 py-2 text-[0.875rem] font-semibold tabular-nums">
                                        {kk.members} jiwa
                                    </td>
                                    <td className="px-2 py-2">
                                        <Badge
                                            variant="secondary"
                                            className={cn(
                                                'text-[0.75rem]',
                                                kk.tinggal === 'Tetap'
                                                    ? 'bg-teal-100 text-teal-800'
                                                    : 'bg-amber-100 text-amber-800',
                                            )}
                                        >
                                            {kk.tinggal}
                                        </Badge>
                                    </td>
                                    <td className="px-2 py-2">
                                        <AdminStatusPill status={kk.iuran} />
                                    </td>
                                    <td className="rounded-r-xl px-2 py-2">
                                        {kk.bansos ? (
                                            <Badge className="border-transparent bg-violet-100 text-[0.75rem] text-violet-700">
                                                {kk.bansos}
                                            </Badge>
                                        ) : (
                                            <span className="text-[0.8125rem] text-muted-foreground">—</span>
                                        )}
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
                        title="Tidak ada KK yang cocok"
                        description="Ubah kata kunci atau filter untuk melihat data keluarga lain."
                    />
                </div>
            )}
        </section>
    );
}

export { KKTable };
