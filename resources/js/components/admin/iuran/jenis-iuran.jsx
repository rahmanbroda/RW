import { useState } from 'react';
import { Plus, Power } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { InfoNote } from '@/components/admin/ui/admin-widgets';
import { cn, formatRupiah } from '@/lib/utils';
import { jenisIuran } from '@/data/admin';

const typeTone = {
    wajib: 'bg-teal-100 text-teal-800',
    kolektif: 'bg-violet-100 text-violet-700',
    insidental: 'bg-amber-100 text-amber-800',
};

function JenisIuranPanel() {
    const [rows, setRows] = useState(jenisIuran);

    const toggle = (id) => {
        setRows((items) => items.map((item) => (item.id === id ? { ...item, active: !item.active } : item)));
    };

    const totalWajib = rows
        .filter((item) => item.active && item.type !== 'insidental')
        .reduce((total, item) => total + item.amount, 0);

    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-extrabold">Jenis iuran aktif</p>
                    <p className="text-[0.875rem] text-muted-foreground">
                        Total tagihan bulanan {formatRupiah(totalWajib)} per KK
                    </p>
                </div>
                <Button size="sm" variant="outline" className="h-8 text-[0.8125rem]">
                    <Plus aria-hidden="true" />
                    Jenis baru
                </Button>
            </div>

            <ul className="mt-3 space-y-2">
                {rows.map((item) => (
                    <li key={item.id} className="flex items-start gap-2.5 rounded-2xl border bg-background/60 p-3">
                        <div className="min-w-0 flex-1">
                            <p className="flex flex-wrap items-center gap-1.5 text-[0.875rem] font-extrabold">
                                <span className="truncate">{item.label}</span>
                                <Badge className={cn('border-transparent text-[0.75rem]', typeTone[item.type])}>
                                    {item.type}
                                </Badge>
                            </p>
                            <p className="truncate text-[0.8125rem] text-muted-foreground">{item.description}</p>
                            <p className="text-[0.8125rem] font-bold tabular-nums">
                                {item.amount ? `${formatRupiah(item.amount)} / bulan` : 'Nominal fleksibel'}
                            </p>
                        </div>
                        <Button
                            size="sm"
                            variant={item.active ? 'brand' : 'outline'}
                            className="h-7 shrink-0 px-2.5 text-[0.75rem]"
                            aria-pressed={item.active}
                            onClick={() => toggle(item.id)}
                        >
                            <Power aria-hidden="true" />
                            {item.active ? 'Aktif' : 'Nonaktif'}
                        </Button>
                    </li>
                ))}
            </ul>

            <InfoNote className="mt-3">
                Iuran kolektif “Terpadu RW” disetorkan ke kas RW setiap tanggal 10. Bendahara RT memverifikasi setoran
                melalui menu Buku Kas.
            </InfoNote>
        </section>
    );
}

export default JenisIuranPanel;
