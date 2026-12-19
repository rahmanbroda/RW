import { useMemo, useState } from 'react';
import { Check, Download, HandHeart, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { EmptyState, InfoNote } from '@/components/admin/ui/admin-widgets';
import { RwStatusPill, RtTag } from '@/components/admin-rw/ui/rw-widgets';
import { cn, percent } from '@/lib/utils';
import { usulanPerRt } from '@/data/admin-rw';

const filters = [
    { id: 'semua', label: 'Semua RT' },
    { id: 'selisih', label: 'Ada selisih' },
    { id: 'lengkap', label: 'Disetujui penuh' },
];

function UsulanPerRt() {
    const [rows, setRows] = useState(usulanPerRt);
    const [filter, setFilter] = useState('semua');

    const filtered = useMemo(() => {
        if (filter === 'semua') {
            return rows;
        }

        return rows.filter((rt) => (filter === 'selisih' ? rt.disetujui < rt.usulan : rt.disetujui === rt.usulan));
    }, [rows, filter]);

    const setujuiSemua = (code) => {
        setRows((items) =>
            items.map((rt) =>
                rt.rt === code ? { ...rt, disetujui: rt.usulan, catatan: 'Seluruh usulan disetujui sesuai kuota.' } : rt,
            ),
        );
    };

    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-extrabold">Rekap usulan per RT</p>
                    <p className="text-[0.875rem] text-muted-foreground">
                        Sesuaikan usulan RT dengan kuota program yang ditetapkan RW
                    </p>
                </div>
                <Button size="sm" variant="outline" className="h-8 text-[0.8125rem]">
                    <Download aria-hidden="true" />
                    Ekspor
                </Button>
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="Filter usulan RT">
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
                    {filtered.map((rt) => {
                        const selisih = rt.usulan - rt.disetujui;

                        return (
                            <li key={rt.rt} className="py-2.5">
                                <div className="flex flex-wrap items-center gap-2">
                                    <RtTag>{rt.rt}</RtTag>
                                    <span className="text-[0.8125rem] text-muted-foreground">
                                        {rt.disetujui}/{rt.usulan} usulan disetujui
                                    </span>
                                    {selisih > 0 ? (
                                        <Badge className="border-transparent bg-amber-100 text-[0.75rem] text-amber-800">
                                            −{selisih} di luar kuota
                                        </Badge>
                                    ) : (
                                        <RwStatusPill status="disetujui" />
                                    )}
                                    {selisih > 0 ? (
                                        <div className="ml-auto flex gap-1.5">
                                            <Button
                                                size="sm"
                                                className="h-6 px-2 text-[0.75rem]"
                                                onClick={() => setujuiSemua(rt.rt)}
                                            >
                                                <Check aria-hidden="true" />
                                                Setujui semua
                                            </Button>
                                            <Button size="sm" variant="outline" className="h-6 px-2 text-[0.75rem]">
                                                <X aria-hidden="true" />
                                                Tinjau
                                            </Button>
                                        </div>
                                    ) : null}
                                </div>
                                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-muted">
                                    <div
                                        className={cn(
                                            'h-full rounded-full',
                                            selisih > 0 ? 'bg-amber-500' : 'bg-emerald-500',
                                        )}
                                        style={{ width: `${percent(rt.disetujui, rt.usulan)}%` }}
                                    />
                                </div>
                                <div className="mt-1 flex flex-wrap items-center gap-x-2 text-[0.75rem] text-muted-foreground">
                                    <span className="font-semibold text-foreground/70">{rt.alokasi}</span>
                                    <span>· {rt.catatan}</span>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            ) : (
                <div className="mt-3">
                    <EmptyState
                        icon={HandHeart}
                        title="Tidak ada RT pada filter ini"
                        description="Ubah filter untuk melihat rekap usulan lain."
                    />
                </div>
            )}

            <InfoNote tone="violet" className="mt-3">
                Alokasi final dibagi ulang berdasarkan skor kelayakan dan kuota program pemerintah. Keputusan RW
                dikirim ke masing-masing RT untuk ditindaklanjuti.
            </InfoNote>
        </section>
    );
}

export default UsulanPerRt;

