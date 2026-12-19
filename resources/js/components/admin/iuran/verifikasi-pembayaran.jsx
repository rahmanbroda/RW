import { useMemo, useState } from 'react';
import { Check, Download, Eye, MessageCircle, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AdminStatusPill, EmptyState } from '@/components/admin/ui/admin-widgets';
import { cn, formatRupiah } from '@/lib/utils';
import { verifikasiPembayaran } from '@/data/admin';

function VerifikasiPembayaran() {
    const [rows, setRows] = useState(verifikasiPembayaran);
    const [filter, setFilter] = useState('menunggu');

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
                    <p className="text-sm font-extrabold">Verifikasi bukti pembayaran</p>
                    <p className="text-[0.875rem] text-muted-foreground">
                        Cocokkan nominal dengan mutasi rekening kas RT-03
                    </p>
                </div>
                <Badge variant="secondary" className="text-[0.8125rem]">
                    {rows.filter((item) => item.status === 'menunggu').length} menunggu
                </Badge>
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="Filter verifikasi pembayaran">
                {[
                    { id: 'menunggu', label: 'Menunggu' },
                    { id: 'terverifikasi', label: 'Terverifikasi' },
                    { id: 'semua', label: 'Semua' },
                ].map((item) => (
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
                                    <p className="truncate text-[0.875rem] font-extrabold">{item.nama}</p>
                                    <p className="truncate text-[0.8125rem] text-muted-foreground">
                                        {item.kk} · {item.periode} · {item.method}
                                    </p>
                                    <p className="truncate text-[0.75rem] text-muted-foreground">
                                        Unggah {item.uploaded} · {item.bukti}
                                    </p>
                                </div>
                                <div className="flex shrink-0 flex-col items-end gap-1">
                                    <span className="text-[0.875rem] font-extrabold tabular-nums">
                                        {formatRupiah(item.amount)}
                                    </span>
                                    <AdminStatusPill status={item.status} />
                                </div>
                            </div>

                            {item.status === 'menunggu' ? (
                                <div className="mt-2 flex flex-wrap gap-1.5">
                                    <Button
                                        size="sm"
                                        className="h-7 px-2.5 text-[0.8125rem]"
                                        onClick={() => putuskan(item.id, 'terverifikasi')}
                                    >
                                        <Check aria-hidden="true" />
                                        Terima & terbitkan kuitansi
                                    </Button>
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        className="h-7 px-2.5 text-[0.8125rem]"
                                        onClick={() => putuskan(item.id, 'ditolak')}
                                    >
                                        <X aria-hidden="true" />
                                        Tolak bukti
                                    </Button>
                                    <Button size="sm" variant="ghost" className="h-7 px-2.5 text-[0.8125rem]">
                                        <Eye aria-hidden="true" />
                                        Lihat bukti
                                    </Button>
                                </div>
                            ) : (
                                <div className="mt-2 flex flex-wrap gap-1.5">
                                    <Button size="sm" variant="ghost" className="h-7 px-2.5 text-[0.8125rem]">
                                        <Download aria-hidden="true" />
                                        Unduh kuitansi
                                    </Button>
                                    <Button size="sm" variant="ghost" className="h-7 px-2.5 text-[0.8125rem]">
                                        <MessageCircle aria-hidden="true" />
                                        Chat warga
                                    </Button>
                                </div>
                            )}
                        </li>
                    ))}
                </ul>
            ) : (
                <div className="mt-3">
                    <EmptyState
                        icon={Check}
                        title="Tidak ada bukti pembayaran"
                        description="Semua bukti transfer pada filter ini sudah diproses."
                    />
                </div>
            )}
        </section>
    );
}

export default VerifikasiPembayaran;

