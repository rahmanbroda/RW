import { useState } from 'react';
import { MapPin, MessageCircle, UserRound } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/admin/ui/admin-widgets';
import { RwStatusPill, RtTag } from '@/components/admin-rw/ui/rw-widgets';
import { cn } from '@/lib/utils';
import { aduanRw } from '@/data/admin-rw';
import AduanRwDetail from '@/components/admin-rw/aduan/aduan-detail';

const statusFilters = [
    { id: 'semua', label: 'Semua' },
    { id: 'baru', label: 'Baru' },
    { id: 'diproses', label: 'Diproses' },
    { id: 'selesai', label: 'Selesai' },
];

const labelTindakan = {
    verifikasi: 'Diverifikasi pengurus RW',
    jadwal: 'Tindak lanjut dijadwalkan',
    selesai: 'Selesai ditutup pengurus RW',
};

function AduanRwBoard() {
    const [rows, setRows] = useState(aduanRw);
    const [filter, setFilter] = useState('semua');
    const [aktif, setAktif] = useState(aduanRw[0]?.id ?? null);

    const filtered = rows.filter((item) => (filter === 'semua' ? true : item.status === filter));
    const terpilih = rows.find((item) => item.id === aktif) ?? filtered[0] ?? null;

    const ubahStatus = (id, status, label, handler) => {
        setRows((items) =>
            items.map((item) =>
                item.id === id
                    ? {
                          ...item,
                          status,
                          handler: handler ?? item.handler,
                          timeline: [
                              ...item.timeline,
                              { label: labelTindakan[label], at: '18 Des 2026 · 10.15', done: true },
                          ],
                      }
                    : item,
            ),
        );
    };

    return (
        <div className="grid gap-4 lg:grid-cols-[1.25fr_1fr] lg:items-start">
            <section className="rounded-3xl border bg-card p-5 shadow-xs">
                <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                        <p className="text-sm font-extrabold">Aduan kewenangan RW</p>
                        <p className="text-[0.875rem] text-muted-foreground">
                            Dilimpahkan RT karena menyangkut lintas wilayah
                        </p>
                    </div>
                    <Badge variant="secondary" className="text-[0.8125rem]">
                        {filtered.length} laporan
                    </Badge>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="Filter status aduan RW">
                    {statusFilters.map((item) => (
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
                    <ul className="mt-3 space-y-1.5">
                        {filtered.map((item) => (
                            <li key={item.id}>
                                <button
                                    type="button"
                                    onClick={() => setAktif(item.id)}
                                    className={cn(
                                        'w-full rounded-2xl border px-3 py-2.5 text-left transition-colors',
                                        terpilih?.id === item.id
                                            ? 'border-brand/40 bg-brand-soft/60'
                                            : 'bg-background/60 hover:bg-accent/50',
                                    )}
                                >
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="flex min-w-0 items-center gap-1.5">
                                            <RtTag>{item.asal}</RtTag>
                                            <span className="truncate text-[0.875rem] font-extrabold">{item.title}</span>
                                        </span>
                                        <RwStatusPill status={item.status} />
                                    </div>
                                    <p className="flex items-center gap-1 truncate text-[0.8125rem] text-muted-foreground">
                                        <MapPin className="size-2.5 shrink-0" aria-hidden="true" />
                                        {item.location}
                                    </p>
                                    <p className="flex items-center gap-1.5 text-[0.75rem] text-muted-foreground">
                                        <UserRound className="size-2.5" aria-hidden="true" />
                                        {item.reporter} · {item.reportedAt} {item.time}
                                        <RwStatusPill status={item.priority} className="ml-auto" />
                                    </p>
                                </button>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <div className="mt-3">
                        <EmptyState
                            icon={MessageCircle}
                            title="Tidak ada aduan"
                            description="Semua laporan pada filter ini sudah ditangani."
                        />
                    </div>
                )}
            </section>

            <AduanRwDetail aduan={terpilih} onUbahStatus={ubahStatus} />
        </div>
    );
}

export default AduanRwBoard;

