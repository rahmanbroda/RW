import { useMemo, useState } from 'react';
import { Check, MessageCircle, ReceiptText, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/admin/ui/admin-widgets';
import { RwStatusPill, RtTag } from '@/components/admin-rw/ui/rw-widgets';
import { cn, formatRupiah } from '@/lib/utils';
import { setoranRt } from '@/data/admin-rw';

const filters = [
    { id: 'semua', label: 'Semua RT' },
    { id: 'lunas', label: 'Lunas' },
    { id: 'belum', label: 'Belum / sebagian' },
];

function VerifikasiSetoran() {
    const [rows, setRows] = useState(setoranRt);
    const [filter, setFilter] = useState('semua');

    const filtered = useMemo(() => {
        if (filter === 'semua') {
            return rows;
        }

        return rows.filter((rt) => (filter === 'lunas' ? rt.status === 'lunas' : rt.status !== 'lunas'));
    }, [rows, filter]);

    const terima = (code) => {
        setRows((items) =>
            items.map((rt) =>
                rt.rt === code
                    ? {
                          ...rt,
                          dibayar: rt.terutang,
                          status: 'lunas',
                          tanggal: '18 Des 2026',
                          bukti: `bukti-setor-${rt.rt.toLowerCase().replace('-', '')}.pdf`,
                      }
                    : rt,
            ),
        );
    };

    const batalkan = (code) => {
        setRows((items) =>
            items.map((rt) =>
                rt.rt === code ? { ...rt, dibayar: 0, status: 'terlambat', tanggal: '—', bukti: null } : rt,
            ),
        );
    };

    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-extrabold">Setoran iuran kolektif</p>
                    <p className="text-[0.875rem] text-muted-foreground">
                        Iuran terpadu ditagihkan per KK, disetor kolektif oleh kas RT
                    </p>
                </div>
                <Badge variant="secondary" className="text-[0.8125rem]">
                    {rows.filter((rt) => rt.status !== 'lunas').length} RT belum lunas
                </Badge>
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="Filter setoran RT">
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
                <ul className="mt-3 divide-y">
                    {filtered.map((rt) => (
                        <li key={rt.rt} className="py-2.5">
                            <div className="flex flex-wrap items-center gap-2">
                                <RtTag>{rt.rt}</RtTag>
                                <span className="text-[0.8125rem] text-muted-foreground">{rt.kk} KK</span>
                                <RwStatusPill status={rt.status} />
                                <span className="ml-auto text-[0.875rem] font-extrabold tabular-nums">
                                    {formatRupiah(rt.dibayar)}
                                    <span className="font-normal text-muted-foreground">
                                        {' '}
                                        / {formatRupiah(rt.terutang)}
                                    </span>
                                </span>
                            </div>
                            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-muted">
                                <div
                                    className={cn(
                                        'h-full rounded-full',
                                        rt.dibayar === rt.terutang
                                            ? 'bg-emerald-500'
                                            : rt.dibayar > 0
                                              ? 'bg-amber-500'
                                              : 'bg-rose-400',
                                    )}
                                    style={{ width: `${Math.round((rt.dibayar / rt.terutang) * 100)}%` }}
                                />
                            </div>
                            <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                                <span className="text-[0.75rem] text-muted-foreground">
                                    {rt.bukti ? `${rt.bukti} · ${rt.tanggal}` : 'Belum ada bukti setor'}
                                </span>
                                {rt.status !== 'lunas' ? (
                                    <>
                                        <Button
                                            size="sm"
                                            className="ml-auto h-6 px-2 text-[0.75rem]"
                                            onClick={() => terima(rt.rt)}
                                        >
                                            <Check aria-hidden="true" />
                                            Verifikasi setoran
                                        </Button>
                                        <Button asChild size="sm" variant="outline" className="h-6 px-2 text-[0.75rem]">
                                            <a
                                                href={`https://wa.me/6281320001102?text=${encodeURIComponent(
                                                    `Pengingat setoran iuran terpadu RW Desember 2026 untuk ${rt.rt}. Mohon diselesaikan sebelum 10 Desember. Terima kasih.`,
                                                )}`}
                                                target="_blank"
                                                rel="noreferrer"
                                            >
                                                <MessageCircle aria-hidden="true" />
                                                Ingatkan
                                            </a>
                                        </Button>
                                    </>
                                ) : (
                                    <>
                                        <Button
                                            size="sm"
                                            variant="ghost"
                                            className="ml-auto h-6 px-2 text-[0.75rem]"
                                            onClick={() => batalkan(rt.rt)}
                                        >
                                            <X aria-hidden="true" />
                                            Batalkan
                                        </Button>
                                        <Button
                                            size="sm"
                                            variant="ghost"
                                            className="h-6 px-2 text-[0.75rem]"
                                            title="Kuitansi digital tersedia pada Fase 2"
                                        >
                                            <ReceiptText aria-hidden="true" />
                                            Kuitansi (Fase 2)
                                        </Button>
                                    </>
                                )}
                            </div>
                        </li>
                    ))}
                </ul>
            ) : (
                <div className="mt-3">
                    <EmptyState
                        icon={ReceiptText}
                        title="Tidak ada data setoran"
                        description="Belum ada RT pada filter ini."
                    />
                </div>
            )}
        </section>
    );
}

export default VerifikasiSetoran;

