import { useState } from 'react';
import { Clock, Eye, Megaphone, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { EmptyState, UrgencyPill } from '@/components/admin/ui/admin-widgets';
import { RwStatusPill, TargetScopeTag } from '@/components/admin-rw/ui/rw-widgets';
import { cn } from '@/lib/utils';
import { pengumumanRw } from '@/data/admin-rw';

const filters = [
    { id: 'semua', label: 'Semua' },
    { id: 'darurat', label: 'Darurat' },
    { id: 'penting', label: 'Penting' },
    { id: 'umum', label: 'Info Umum' },
    { id: 'draft', label: 'Draft' },
];

function DaftarPengumumanRw({ tambahan = [] }) {
    const [filter, setFilter] = useState('semua');
    const rows = [...tambahan, ...pengumumanRw];

    const filtered = rows.filter((item) =>
        filter === 'semua' ? true : filter === 'draft' ? item.status === 'draft' : item.urgency === filter,
    );

    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-extrabold">Riwayat siaran RW</p>
                    <p className="text-[0.875rem] text-muted-foreground">Urut dari yang terbaru</p>
                </div>
                <Badge variant="secondary" className="text-[0.8125rem]">
                    {rows.length} pengumuman
                </Badge>
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="Filter pengumuman RW">
                {filters.map((item) => (
                    <Button
                        key={item.id}
                        size="sm"
                        variant={filter === item.id ? 'default' : 'outline'}
                        className="h-7 px-2.5 text-[0.8125rem]"
                        onClick={() => setFilter(item.id)}
                    >
                        {item.label}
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
                                item.urgency === 'darurat' && item.status === 'terkirim'
                                    ? 'border-red-200 bg-red-50/50'
                                    : 'bg-background/60',
                            )}
                        >
                            <div className="flex flex-wrap items-center gap-1.5">
                                <UrgencyPill urgency={item.urgency} />
                                <TargetScopeTag scope={item.targetScope} />
                                <RwStatusPill status={item.status} />
                                <span className="flex items-center gap-1 text-[0.75rem] text-muted-foreground">
                                    <Clock className="size-2.5" aria-hidden="true" />
                                    {item.publishedAt}
                                </span>
                            </div>
                            <p className="mt-1 text-[0.875rem] leading-snug font-extrabold">{item.title}</p>
                            <p className="mt-0.5 line-clamp-2 text-[0.8125rem] leading-relaxed text-muted-foreground">
                                {item.body}
                            </p>
                            <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.75rem] text-muted-foreground">
                                <span>Target: {item.target}</span>
                                <span>Pengirim: {item.sender}</span>
                                {item.status === 'terkirim' ? (
                                    <span className="font-semibold text-emerald-700">
                                        Dibaca {item.readRate}% · {item.rtRead}/8 RT
                                    </span>
                                ) : null}
                            </div>
                            <div className="mt-2 flex flex-wrap items-center gap-1.5">
                                {item.channel.map((channel) => (
                                    <Badge key={channel} variant="outline" className="text-[0.75rem]">
                                        {channel}
                                    </Badge>
                                ))}
                                {item.status === 'draft' ? (
                                    <Button size="sm" className="ml-auto h-6 px-2 text-[0.75rem]">
                                        <Megaphone aria-hidden="true" />
                                        Terbitkan
                                    </Button>
                                ) : (
                                    <Button size="sm" variant="ghost" className="ml-auto h-6 px-2 text-[0.75rem]">
                                        <Eye aria-hidden="true" />
                                        Statistik per RT
                                    </Button>
                                )}
                                <Button size="icon-sm" variant="ghost" aria-label="Hapus pengumuman">
                                    <Trash2 className="size-3" aria-hidden="true" />
                                </Button>
                            </div>
                        </li>
                    ))}
                </ul>
            ) : (
                <div className="mt-3">
                    <EmptyState
                        icon={Megaphone}
                        title="Belum ada pengumuman"
                        description="Siaran yang Anda kirim akan muncul di sini."
                    />
                </div>
            )}
        </section>
    );
}

export default DaftarPengumumanRw;

