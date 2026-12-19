import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { formatNumber, formatRupiah, percent } from '@/lib/utils';
import { kasSummary } from '@/data/warga';

function KasMasukKeluar() {
    const partisipasi = percent(kasSummary.rw.paidHouseholds, kasSummary.rw.totalHouseholds);

    return (
        <Tabs defaultValue="kategori" className="rounded-3xl border bg-card p-5 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                    <p className="text-sm font-extrabold">Struktur pengeluaran RW</p>
                    <p className="text-[0.875rem] text-muted-foreground">Desember 2026</p>
                </div>
                <TabsList>
                    <TabsTrigger value="kategori">Kategori</TabsTrigger>
                    <TabsTrigger value="partisipasi">Iuran</TabsTrigger>
                </TabsList>
            </div>

            <TabsContent value="kategori" className="mt-4 space-y-3">
                {kasSummary.categories.map((category) => (
                    <div key={category.label}>
                        <div className="flex items-center justify-between text-[0.875rem]">
                            <span className="font-semibold">{category.label}</span>
                            <span className="font-bold text-muted-foreground tabular-nums">
                                {formatRupiah(category.amount)}
                            </span>
                        </div>
                        <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-muted">
                            <div
                                className="h-full rounded-full bg-gradient-to-r from-teal-700 to-emerald-400"
                                style={{ width: `${category.percent}%` }}
                            />
                        </div>
                    </div>
                ))}
            </TabsContent>

            <TabsContent value="partisipasi" className="mt-4">
                <div className="rounded-2xl bg-gradient-to-br from-teal-800 to-emerald-900 p-4 text-white">
                    <p className="text-[0.8125rem] text-emerald-100/80">Iuran lunas seluruh RW</p>
                    <p className="mt-0.5 font-display text-2xl font-extrabold">{partisipasi}%</p>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/20">
                        <div className="h-full rounded-full bg-emerald-300" style={{ width: `${partisipasi}%` }} />
                    </div>
                    <p className="mt-1.5 text-[0.8125rem] text-emerald-100/80">
                        {formatNumber(kasSummary.rw.paidHouseholds)} dari {formatNumber(kasSummary.rw.totalHouseholds)}{' '}
                        KK sudah membayar
                    </p>
                </div>
            </TabsContent>
        </Tabs>
    );
}

export default KasMasukKeluar;
