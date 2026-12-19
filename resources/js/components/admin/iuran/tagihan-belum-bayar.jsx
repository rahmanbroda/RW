import { Download, MessageCircle, Search } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { EmptyState, InfoNote } from '@/components/admin/ui/admin-widgets';
import { formatRupiah } from '@/lib/utils';
import { tagihanBelumBayar } from '@/data/admin';

function TagihanBelumBayar() {
    const [query, setQuery] = useState('');
    const rows = tagihanBelumBayar.filter(
        (item) =>
            !query.trim() || item.nama.toLowerCase().includes(query.trim().toLowerCase()) || item.kk.includes(query),
    );

    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-extrabold">Tagihan belum dibayar</p>
                    <p className="text-[0.875rem] text-muted-foreground">
                        Jatuh tempo 31 Desember 2026 · pengingat otomatis H-3
                    </p>
                </div>
                <Badge className="border-transparent bg-amber-100 text-[0.8125rem] text-amber-800">
                    {rows.length} KK
                </Badge>
            </div>

            <label className="relative mt-3 block">
                <span className="sr-only">Cari nama warga</span>
                <Search
                    className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground"
                    aria-hidden="true"
                />
                <input
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Cari nama atau nomor KK…"
                    className="h-9 w-full rounded-full border border-input bg-background pr-3 pl-9 text-xs shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/30"
                />
            </label>

            {rows.length ? (
                <ul className="mt-3 divide-y">
                    {rows.map((item) => (
                        <li key={item.id} className="flex flex-wrap items-center gap-2 py-2.5">
                            <div className="min-w-0 flex-1">
                                <p className="truncate text-[0.875rem] font-bold">{item.nama}</p>
                                <p className="truncate text-[0.8125rem] text-muted-foreground">
                                    {item.kk} · jatuh tempo {item.jatuhTempo}
                                </p>
                            </div>
                            <span className="shrink-0 text-[0.875rem] font-extrabold tabular-nums">
                                {formatRupiah(item.amount)}
                            </span>
                            <Button asChild size="sm" variant="outline" className="h-7 px-2.5 text-[0.8125rem]">
                                <a
                                    href={`https://wa.me/${item.kontak}?text=Halo%20${encodeURIComponent(
                                        item.nama,
                                    )}%2C%20mohon%20melunasi%20iuran%20lingkungan%20Desember%202026.%20Terima%20kasih.`}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    <MessageCircle aria-hidden="true" />
                                    Ingatkan
                                </a>
                            </Button>
                        </li>
                    ))}
                </ul>
            ) : (
                <div className="mt-3">
                    <EmptyState
                        icon={Search}
                        title="Tidak ditemukan"
                        description="Coba kata kunci lain atau periksa langsung daftar KK."
                    />
                </div>
            )}

            <div className="mt-3 grid gap-1.5 sm:grid-cols-2">
                <Button variant="outline" size="sm" className="h-8 text-[0.8125rem]">
                    <MessageCircle aria-hidden="true" />
                    Kirim pengingat massal
                </Button>
                <Button variant="outline" size="sm" className="h-8 text-[0.8125rem]">
                    <Download aria-hidden="true" />
                    Ekspor daftar tunggakan
                </Button>
            </div>

            <InfoNote tone="amber" className="mt-3">
                Daftar nama penunggak hanya terlihat oleh pengurus RT. Di portal warga hanya ditampilkan persentase
                agregat.
            </InfoNote>
        </section>
    );
}

export default TagihanBelumBayar;
