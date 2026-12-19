import { ArrowDownRight, ArrowUpRight, Info, ShieldCheck, Wallet } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import SectionHeading from '@/components/landing/section-heading';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { formatCompactRupiah, formatNumber, formatRupiah, scrollToSection } from '@/lib/utils';
import { populationByRt, transparency } from '@/data/landing';

const W = 420;
const H = 160;
const PAD = 30;

function TrendChart({ data }) {
    const max = Math.max(...data.map((item) => Math.max(item.inflow, item.outflow))) * 1.15;
    const stepX = (W - PAD * 2) / (data.length - 1);
    const scaleY = (value) => H - PAD - (value / max) * (H - PAD * 2);
    const toPath = (key) =>
        data
            .map((item, index) => {
                const x = PAD + index * stepX;
                const y = scaleY(item[key]);
                return `${index === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
            })
            .join(' ');
    const areaPath = `${toPath('inflow')} L${W - PAD},${H - PAD} L${PAD},${H - PAD} Z`;

    return (
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Grafik tren kas enam bulan terakhir" className="h-auto w-full">
            <defs>
                <linearGradient id="inflowArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0d9488" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#0d9488" stopOpacity="0" />
                </linearGradient>
            </defs>
            {[0.25, 0.5, 0.75].map((ratio) => (
                <line
                    key={ratio}
                    x1={PAD}
                    x2={W - PAD}
                    y1={H - PAD - ratio * (H - PAD * 2)}
                    y2={H - PAD - ratio * (H - PAD * 2)}
                    stroke="currentColor"
                    className="text-border"
                    strokeDasharray="4 6"
                />
            ))}
            <path d={areaPath} fill="url(#inflowArea)" />
            <path d={toPath('inflow')} fill="none" stroke="#0f766e" strokeWidth="2.5" strokeLinecap="round" />
            <path d={toPath('outflow')} fill="none" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" strokeDasharray="5 4" />
            {data.map((item, index) => {
                const x = PAD + index * stepX;
                return (
                    <g key={item.month}>
                        <circle cx={x} cy={scaleY(item.inflow)} r="3.5" fill="#0f766e" stroke="white" strokeWidth="1.5" />
                        <text x={x} y={H - 8} textAnchor="middle" fontSize="10" className="fill-muted-foreground">
                            {item.month}
                        </text>
                    </g>
                );
            })}
        </svg>
    );
}

function PopulationBars() {
    const max = Math.max(...populationByRt.map((item) => item.population));

    return (
        <div className="space-y-2.5">
            {populationByRt.map((item) => (
                <div key={item.code} className="grid grid-cols-[3rem_1fr_3.5rem] items-center gap-2">
                    <span className="text-[0.875rem] font-bold text-muted-foreground">{item.label}</span>
                    <div className="h-2.5 overflow-hidden rounded-full bg-muted">
                        <div
                            className="h-full rounded-full bg-gradient-to-r from-teal-600 to-emerald-400"
                            style={{ width: `${(item.population / max) * 100}%` }}
                        />
                    </div>
                    <span className="text-right text-[0.875rem] font-bold tabular-nums">{formatNumber(item.population)}</span>
                </div>
            ))}
        </div>
    );
}

function StatTile({ icon: Icon, label, value, hint, tone }) {
    return (
        <div className="rounded-2xl border bg-card p-4">
            <div className="flex items-center justify-between">
                <span className={`grid size-8 place-items-center rounded-lg ${tone}`}>
                    <Icon className="size-4" aria-hidden="true" />
                </span>
                {hint}
            </div>
            <p className="mt-3 font-display text-xl font-extrabold tracking-tight tabular-nums">{value}</p>
            <p className="text-[0.875rem] text-muted-foreground">{label}</p>
        </div>
    );
}

function TransparencySection() {
    return (
        <section id="transparansi" className="section-anchor py-16 sm:py-20 lg:py-24">
            <div className="container-page">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                    <SectionHeading
                        eyebrow="Transparansi Keuangan"
                        title="Kas lingkungan yang bisa diaudit siapa saja"
                        description="Saldo, mutasi, dan persentase iuran dibuka secara real-time untuk warga — tanpa menampilkan identitas warga yang menunggak."
                    />
                    <Button variant="outline" onClick={() => scrollToSection('#masuk')}>
                        Masuk untuk rincian penuh
                        <ArrowUpRight aria-hidden="true" />
                    </Button>
                </div>

                <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <StatTile
                        icon={Wallet}
                        label="Saldo kas RW"
                        value={formatCompactRupiah(transparency.rwCash)}
                        hint={<Badge variant="soft" className="text-[0.8125rem]">Des 2026</Badge>}
                        tone="bg-brand-soft text-brand"
                    />
                    <StatTile
                        icon={ArrowUpRight}
                        label="Pemasukan bulan ini"
                        value={formatCompactRupiah(transparency.rwInflow)}
                        hint={<span className="text-[0.8125rem] font-bold text-emerald-600">+8,2%</span>}
                        tone="bg-emerald-100 text-emerald-700"
                    />
                    <StatTile
                        icon={ArrowDownRight}
                        label="Pengeluaran bulan ini"
                        value={formatCompactRupiah(transparency.rwOutflow)}
                        hint={<span className="text-[0.8125rem] font-bold text-amber-600">3 program</span>}
                        tone="bg-amber-100 text-amber-700"
                    />
                    <StatTile
                        icon={ShieldCheck}
                        label="KK iuran lunas"
                        value={`${Math.round((transparency.paidHouseholds / transparency.totalHouseholds) * 100)}%`}
                        hint={<span className="text-[0.8125rem] font-bold text-muted-foreground">Des 2026</span>}
                        tone="bg-sky-100 text-sky-700"
                    />
                </div>

                <div className="mt-4 grid gap-4 lg:grid-cols-[1.35fr_1fr]">
                    <Card>
                        <CardContent className="px-6">
                            <Tabs defaultValue="tren">
                                <div className="flex flex-wrap items-center justify-between gap-3">
                                    <div>
                                        <p className="text-sm font-extrabold">Arus kas 6 bulan terakhir</p>
                                        <p className="text-xs text-muted-foreground">Dalam rupiah · rekap tingkat RW</p>
                                    </div>
                                    <TabsList>
                                        <TabsTrigger value="tren">Tren</TabsTrigger>
                                        <TabsTrigger value="kategori">Kategori</TabsTrigger>
                                    </TabsList>
                                </div>

                                <TabsContent value="tren" className="mt-4">
                                    <div className="mb-2 flex items-center gap-4 text-[0.875rem] font-semibold text-muted-foreground">
                                        <span className="flex items-center gap-1.5">
                                            <span className="h-0.5 w-4 rounded bg-teal-700" /> Pemasukan
                                        </span>
                                        <span className="flex items-center gap-1.5">
                                            <span className="h-0.5 w-4 rounded border-t-2 border-dashed border-amber-500" /> Pengeluaran
                                        </span>
                                    </div>
                                    <TrendChart data={transparency.monthlyTrend} />
                                </TabsContent>

                                <TabsContent value="kategori" className="mt-4 space-y-3.5">
                                    {transparency.categories.map((category) => (
                                        <div key={category.label}>
                                            <div className="flex items-center justify-between text-xs">
                                                <span className="font-semibold">{category.label}</span>
                                                <span className="font-bold tabular-nums text-muted-foreground">
                                                    {formatRupiah(category.amount)}
                                                </span>
                                            </div>
                                            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-muted">
                                                <div
                                                    className="h-full rounded-full bg-gradient-to-r from-teal-700 to-emerald-400"
                                                    style={{ width: `${category.percent}%` }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </TabsContent>
                            </Tabs>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="px-6">
                            <p className="text-sm font-extrabold">Saldo kas per RT</p>
                            <p className="text-xs text-muted-foreground">Pembukuan terpisah, terisolasi per RT</p>
                            <div className="mt-4 max-h-64 space-y-0.5 overflow-y-auto pr-1">
                                {transparency.rtCash.map((rt) => {
                                    const percent = Math.round((rt.paid / rt.total) * 100);

                                    return (
                                        <div
                                            key={rt.code}
                                            className="flex items-center justify-between gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-muted/60"
                                        >
                                            <div className="min-w-0">
                                                <p className="text-xs font-bold">{rt.code}</p>
                                                <p className="text-[0.8125rem] text-muted-foreground">
                                                    {rt.paid}/{rt.total} KK bayar
                                                </p>
                                            </div>
                                            <div className="flex items-center gap-2.5">
                                                <div className="h-1.5 w-14 overflow-hidden rounded-full bg-muted">
                                                    <div
                                                        className="h-full rounded-full bg-emerald-500"
                                                        style={{ width: `${percent}%` }}
                                                    />
                                                </div>
                                                <span className="w-16 text-right text-xs font-bold tabular-nums">
                                                    {formatCompactRupiah(rt.balance)}
                                                </span>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="mt-4 grid gap-4 lg:grid-cols-[2fr_1.2fr]">
                    <Card>
                        <CardContent className="px-6">
                            <p className="text-sm font-extrabold">Jumlah penduduk per RT</p>
                            <p className="mb-4 text-xs text-muted-foreground">
                                Data agregat, diperbarui oleh pengurus masing-masing RT
                            </p>
                            <PopulationBars />
                        </CardContent>
                    </Card>
                    <div className="flex flex-col justify-between gap-4 rounded-3xl border border-sky-200 bg-sky-50 p-6">
                        <div>
                            <span className="grid size-9 place-items-center rounded-xl bg-sky-100 text-sky-700">
                                <Info className="size-4.5" aria-hidden="true" />
                            </span>
                            <p className="mt-3 text-sm font-extrabold text-sky-900">Privasi warga dijaga</p>
                            <p className="mt-1.5 text-xs leading-relaxed text-sky-800/80">
                                Halaman publik hanya menampilkan data agregat. Rincian nama, NIK, dan riwayat iuran
                                per KK hanya dapat diakses pemilik data dan pengurus berwenang.
                            </p>
                        </div>
                        <Button variant="outline" className="w-fit border-sky-300 bg-white text-sky-800 hover:bg-sky-100" onClick={() => scrollToSection('#masuk')}>
                            Pelajari kebijakan data
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default TransparencySection;
