import { useMemo, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Plus, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AdminStatusPill, EmptyState, InfoNote } from '@/components/admin/ui/admin-widgets';
import { cn, formatRupiah } from '@/lib/utils';
import { kasRwTransaksi } from '@/data/admin-rw';

function KasTransaksi() {
    const [rows, setRows] = useState(kasRwTransaksi);
    const [filter, setFilter] = useState('semua');
    const [formOpen, setFormOpen] = useState(false);
    const [jenis, setJenis] = useState('keluar');
    const [keterangan, setKeterangan] = useState('');
    const [nominal, setNominal] = useState('');

    const filtered = useMemo(
        () => (filter === 'semua' ? rows : rows.filter((item) => item.type === filter)),
        [rows, filter],
    );

    const simpan = (event) => {
        event.preventDefault();
        const amount = Number(nominal.replace(/\D/g, ''));

        if (!keterangan.trim() || !amount) {
            return;
        }

        setRows((items) => [
            {
                id: `RW-${2202 + items.length}`,
                label: '18 Des 2026',
                type: jenis,
                category: jenis === 'masuk' ? 'Setoran RT' : 'Operasional',
                description: keterangan.trim(),
                amount,
                ref: jenis === 'masuk' ? 'Bukti setor' : 'Nota manual',
                nota: 'nota-baru.jpg',
                status: 'verifikasi',
            },
            ...items,
        ]);
        setKeterangan('');
        setNominal('');
        setFormOpen(false);
    };

    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-extrabold">Buku kas umum RW</p>
                    <p className="text-[0.875rem] text-muted-foreground">Mutasi Desember 2026 · wajib lampirkan nota</p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                    {[
                        { id: 'semua', label: 'Semua' },
                        { id: 'masuk', label: 'Masuk' },
                        { id: 'keluar', label: 'Keluar' },
                    ].map((item) => (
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
                    <Button
                        size="sm"
                        className="h-7 px-2.5 text-[0.8125rem]"
                        onClick={() => setFormOpen((open) => !open)}
                    >
                        <Plus aria-hidden="true" />
                        Catat transaksi
                    </Button>
                </div>
            </div>

            {formOpen ? (
                <form onSubmit={simpan} className="mt-3 rounded-2xl border border-brand/30 bg-brand-soft/40 p-3">
                    <div className="grid gap-2 sm:grid-cols-3">
                        <label className="block">
                            <span className="text-[0.75rem] font-bold tracking-wide text-muted-foreground uppercase">
                                Jenis
                            </span>
                            <select
                                value={jenis}
                                onChange={(event) => setJenis(event.target.value)}
                                className="mt-1 h-8 w-full rounded-md border border-input bg-card px-2 text-[0.8125rem] outline-none focus-visible:border-ring"
                            >
                                <option value="masuk">Pemasukan</option>
                                <option value="keluar">Pengeluaran</option>
                            </select>
                        </label>
                        <label className="block sm:col-span-2">
                            <span className="text-[0.75rem] font-bold tracking-wide text-muted-foreground uppercase">
                                Keterangan
                            </span>
                            <input
                                value={keterangan}
                                onChange={(event) => setKeterangan(event.target.value)}
                                placeholder="Contoh: Perbaikan lampu jalan lintas RT"
                                className="mt-1 h-8 w-full rounded-md border border-input bg-card px-2 text-[0.8125rem] outline-none placeholder:text-muted-foreground/70 focus-visible:border-ring"
                            />
                        </label>
                        <label className="block">
                            <span className="text-[0.75rem] font-bold tracking-wide text-muted-foreground uppercase">
                                Nominal (Rp)
                            </span>
                            <input
                                inputMode="numeric"
                                value={nominal}
                                onChange={(event) => setNominal(event.target.value)}
                                placeholder="1500000"
                                className="mt-1 h-8 w-full rounded-md border border-input bg-card px-2 text-[0.8125rem] outline-none placeholder:text-muted-foreground/70 focus-visible:border-ring"
                            />
                        </label>
                        <label className="flex cursor-pointer items-center gap-1.5 self-end rounded-md border border-dashed bg-card px-2 py-1.5 text-[0.8125rem] text-muted-foreground">
                            <Upload className="size-3 shrink-0" aria-hidden="true" />
                            Foto nota / struk
                            <input type="file" className="sr-only" accept="image/*,.pdf" />
                        </label>
                        <Button type="submit" size="sm" className="h-8 self-end text-[0.8125rem]">
                            Simpan
                        </Button>
                    </div>
                </form>
            ) : null}

            {filtered.length ? (
                <ul className="mt-3 divide-y">
                    {filtered.map((item) => {
                        const masuk = item.type === 'masuk';

                        return (
                            <li key={item.id} className="flex items-center gap-3 py-2.5">
                                <span
                                    className={cn(
                                        'grid size-8 shrink-0 place-items-center rounded-lg',
                                        masuk ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700',
                                    )}
                                >
                                    {masuk ? (
                                        <ArrowDownRight className="size-4" aria-hidden="true" />
                                    ) : (
                                        <ArrowUpRight className="size-4" aria-hidden="true" />
                                    )}
                                </span>
                                <div className="min-w-0 flex-1">
                                    <p className="truncate text-[0.875rem] font-bold">{item.description}</p>
                                    <p className="truncate text-[0.8125rem] text-muted-foreground">
                                        {item.label} · {item.category} · {item.ref}
                                    </p>
                                </div>
                                <span
                                    className={cn(
                                        'shrink-0 text-[0.875rem] font-extrabold tabular-nums',
                                        masuk ? 'text-emerald-700' : 'text-amber-700',
                                    )}
                                >
                                    {masuk ? '+' : '−'}
                                    {formatRupiah(item.amount)}
                                </span>
                                <AdminStatusPill status={item.status} />
                            </li>
                        );
                    })}
                </ul>
            ) : (
                <div className="mt-3">
                    <EmptyState
                        icon={ArrowUpRight}
                        title="Belum ada mutasi"
                        description="Tambahkan transaksi pertama pada periode ini."
                    />
                </div>
            )}

            <InfoNote className="mt-3">
                Setiap transaksi kas RW wajib disertai kategori dan foto nota. Transaksi berstatus “verifikasi” belum
                masuk saldo final sampai diperiksa Ketua RW.
            </InfoNote>
        </section>
    );
}

export default KasTransaksi;
