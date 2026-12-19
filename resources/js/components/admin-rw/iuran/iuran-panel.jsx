import { Download, Power, Settings2 } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { InfoNote, SectionCard } from '@/components/admin/ui/admin-widgets';
import { cn, formatCompactRupiah, formatRupiah, percent } from '@/lib/utils';
import { iuranKolektifRw, iuranRwRingkas, iuranRwTrend, konfigurasiIuranRw } from '@/data/admin-rw';

const toneMap = {
    teal: 'bg-teal-100 text-teal-800',
    emerald: 'bg-emerald-100 text-emerald-700',
    sky: 'bg-sky-100 text-sky-700',
    violet: 'bg-violet-100 text-violet-700',
};

function TrenSetoran() {
    const max = Math.max(...iuranRwTrend.map((item) => item.target));

    return (
        <SectionCard
            title="Realisasi setoran RT"
            description="6 bulan terakhir · agregat 8 RT"
            action={
                <Button size="sm" variant="outline" className="h-8 text-[0.8125rem]">
                    <Download aria-hidden="true" />
                    Ekspor
                </Button>
            }
        >
            <div className="flex items-end gap-2.5">
                {iuranRwTrend.map((item) => {
                    const realized = percent(item.collected, item.target);

                    return (
                        <div key={item.month} className="flex min-w-0 flex-1 flex-col items-center gap-1">
                            <span className="text-[0.75rem] font-bold text-muted-foreground tabular-nums">
                                {realized}%
                            </span>
                            <div className="relative flex h-28 w-full items-end justify-center gap-0.5 rounded-lg bg-muted/40 p-0.5">
                                <div
                                    className="w-2/5 rounded-t bg-border"
                                    style={{ height: `${(item.target / max) * 100}%` }}
                                    title={`Target ${formatCompactRupiah(item.target)}`}
                                />
                                <div
                                    className={
                                        item.month === 'Des'
                                            ? 'w-2/5 rounded-t bg-gradient-to-t from-teal-700 to-emerald-500'
                                            : 'w-2/5 rounded-t bg-emerald-400/70'
                                    }
                                    style={{ height: `${(item.collected / max) * 100}%` }}
                                    title={`Terkumpul ${formatCompactRupiah(item.collected)}`}
                                />
                            </div>
                            <span className="text-[0.8125rem] font-semibold text-muted-foreground">{item.month}</span>
                        </div>
                    );
                })}
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-3 text-[0.75rem] text-muted-foreground">
                <span className="flex items-center gap-1.5">
                    <span className="size-2 rounded-sm bg-border" aria-hidden="true" />
                    Target
                </span>
                <span className="flex items-center gap-1.5">
                    <span className="size-2 rounded-sm bg-emerald-500" aria-hidden="true" />
                    Diterima
                </span>
                <span className="ml-auto font-semibold text-foreground/70">
                    Desember {formatCompactRupiah(iuranRwRingkas.totalDiterima)}
                </span>
            </div>
        </SectionCard>
    );
}

function KonfigurasiIuranRw() {
    const [rows, setRows] = useState(iuranKolektifRw);

    const toggle = (id) => {
        setRows((items) => items.map((item) => (item.id === id ? { ...item, active: !item.active } : item)));
    };

    const totalAktif = rows.filter((item) => item.active).reduce((total, item) => total + item.amount, 0);

    return (
        <SectionCard
            title="Konfigurasi iuran kolektif RW"
            description={`Total ${formatRupiah(totalAktif)} / KK / bulan ditagihkan ke kas RT`}
            action={
                <Button size="sm" variant="outline" className="h-8 text-[0.8125rem]">
                    <Settings2 aria-hidden="true" />
                    Ubah
                </Button>
            }
        >
            <ul className="space-y-2">
                {rows.map((item) => (
                    <li key={item.id} className="flex items-start gap-2.5 rounded-2xl border bg-background/60 p-3">
                        <div className="min-w-0 flex-1">
                            <p className="flex flex-wrap items-center gap-1.5 text-[0.875rem] font-extrabold">
                                <span className="truncate">{item.label}</span>
                                <Badge className={cn('border-transparent text-[0.75rem]', toneMap[item.tone])}>
                                    {formatRupiah(item.amount)} {item.per}
                                </Badge>
                            </p>
                            <p className="truncate text-[0.8125rem] text-muted-foreground">{item.description}</p>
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

            <div className="mt-3 grid gap-1.5 rounded-xl border bg-background/60 p-2.5 text-[0.8125rem] sm:grid-cols-2">
                <p className="flex items-center justify-between gap-2">
                    <span className="text-muted-foreground">Jadwal tagih</span>
                    <span className="font-semibold">{konfigurasiIuranRw.tanggalTagih}</span>
                </p>
                <p className="flex items-center justify-between gap-2">
                    <span className="text-muted-foreground">Jatuh tempo</span>
                    <span className="font-semibold">{konfigurasiIuranRw.jatuhTempo}</span>
                </p>
                <p className="flex items-center justify-between gap-2 sm:col-span-2">
                    <span className="text-muted-foreground">Rekening kas RW</span>
                    <span className="font-semibold">
                        {konfigurasiIuranRw.rekening.bank} {konfigurasiIuranRw.rekening.nomor}
                    </span>
                </p>
            </div>

            <InfoNote className="mt-3">
                Iuran kolektif masuk ke kas RW. Setiap RT menagih ke warganya masing-masing; RT menanggung selisih bila
                ada warga menunggak.
            </InfoNote>
        </SectionCard>
    );
}

function RingkasanSetoran() {
    const collectPercent = percent(iuranRwRingkas.totalDiterima, iuranRwRingkas.totalTerutang);

    return (
        <SectionCard title="Ringkasan Desember 2026" description={`${collectPercent}% setoran terkumpul`}>
            <div className="grid grid-cols-2 gap-2">
                {[
                    ['RT lunas', `${iuranRwRingkas.rtLunas} / 8`],
                    ['RT belum lunas', `${iuranRwRingkas.rtBelum}`],
                    ['Total terutang', formatCompactRupiah(iuranRwRingkas.totalTerutang)],
                    ['Total diterima', formatCompactRupiah(iuranRwRingkas.totalDiterima)],
                ].map(([label, value]) => (
                    <div key={label} className="rounded-xl border bg-background/60 p-2.5">
                        <p className="text-[0.75rem] text-muted-foreground">{label}</p>
                        <p className="text-[0.875rem] font-extrabold tabular-nums">{value}</p>
                    </div>
                ))}
            </div>

            <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
                <div
                    className="h-full rounded-full bg-gradient-to-r from-teal-700 to-emerald-500"
                    style={{ width: `${collectPercent}%` }}
                />
            </div>

            <InfoNote tone="emerald" className="mt-3">
                Kuitansi kolektif otomatis diterbitkan untuk kas RT setelah setoran diverifikasi bendahara RW.
            </InfoNote>
        </SectionCard>
    );
}

export { TrenSetoran, KonfigurasiIuranRw, RingkasanSetoran };

