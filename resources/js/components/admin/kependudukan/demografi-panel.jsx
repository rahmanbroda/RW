import { Building2, Home, Users } from 'lucide-react';
import { BarMeter } from '@/components/admin/ui/admin-widgets';
import { percent } from '@/lib/utils';
import { demografi, kependudukanRingkas } from '@/data/admin';

function DemografiPanel() {
    const total = demografi.gender.reduce((sum, item) => sum + item.value, 0);
    const maxGang = Math.max(...demografi.perGang.map((item) => item.jiwa));

    return (
        <div className="space-y-4">
            <section className="rounded-3xl border bg-card p-5 shadow-xs">
                <p className="text-sm font-extrabold">Komposisi demografi</p>
                <p className="text-[0.875rem] text-muted-foreground">Data agregat RT-03 · Desember 2026</p>

                <div className="mt-3 flex h-3 overflow-hidden rounded-full bg-muted">
                    {demografi.gender.map((item) => (
                        <div
                            key={item.label}
                            className={item.tone}
                            style={{ width: `${percent(item.value, total)}%` }}
                            title={`${item.label}: ${item.value} jiwa`}
                        />
                    ))}
                </div>
                <div className="mt-1.5 flex justify-between text-[0.8125rem] text-muted-foreground">
                    {demografi.gender.map((item) => (
                        <span key={item.label}>
                            <span className="font-bold text-foreground">{item.value}</span> {item.label}
                        </span>
                    ))}
                </div>

                <ul className="mt-4 space-y-2.5 border-t pt-3">
                    {demografi.usia.map((item) => (
                        <BarMeter
                            key={item.label}
                            label={item.label}
                            value={item.value}
                            max={total}
                            hint={`${item.value} jiwa`}
                            tone={item.tone}
                        />
                    ))}
                </ul>
            </section>

            <section className="rounded-3xl border bg-card p-5 shadow-xs">
                <p className="flex items-center gap-1.5 text-sm font-extrabold">
                    <Home className="size-4 text-brand" aria-hidden="true" />
                    Sebaran per wilayah
                </p>
                <ul className="mt-3 space-y-2.5">
                    {demografi.perGang.map((item) => (
                        <BarMeter
                            key={item.label}
                            label={item.label}
                            value={item.jiwa}
                            max={maxGang}
                            hint={`${item.kk} KK · ${item.jiwa} jiwa`}
                            tone="bg-brand"
                        />
                    ))}
                </ul>

                <div className="mt-3 grid grid-cols-3 gap-2 border-t pt-3 text-center">
                    <div>
                        <p className="flex items-center justify-center gap-1 text-[0.75rem] text-muted-foreground">
                            <Building2 className="size-3" aria-hidden="true" />
                            Tetap
                        </p>
                        <p className="text-[0.875rem] font-extrabold tabular-nums">
                            {demografi.tinggal[0]?.value ?? 0}
                        </p>
                    </div>
                    <div>
                        <p className="text-[0.75rem] text-muted-foreground">Kontrak</p>
                        <p className="text-[0.875rem] font-extrabold tabular-nums">
                            {demografi.tinggal[1]?.value ?? 0}
                        </p>
                    </div>
                    <div>
                        <p className="text-[0.75rem] text-muted-foreground">Kos</p>
                        <p className="text-[0.875rem] font-extrabold tabular-nums">
                            {demografi.tinggal[2]?.value ?? 0}
                        </p>
                    </div>
                </div>
            </section>

            <section className="rounded-3xl border border-amber-200 bg-amber-50 p-4">
                <p className="flex items-center gap-1.5 text-[0.875rem] font-extrabold text-amber-900">
                    <Users className="size-3.5" aria-hidden="true" />
                    Kelompok prioritas
                </p>
                <p className="mt-1 text-[0.8125rem] leading-relaxed text-amber-900/85">
                    {kependudukanRingkas.lansia} lansia dan {kependudukanRingkas.balita} balita terdata sebagai
                    kelompok prioritas program kesehatan & bansos. Data dipakai lintas modul Posyandu dan usulan bansos.
                </p>
            </section>
        </div>
    );
}

export default DemografiPanel;
