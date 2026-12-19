import { useMemo, useState } from 'react';
import { Check, Clock, Download, FileText, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AdminStatusPill, InfoNote, Timeline } from '@/components/admin/ui/admin-widgets';
import { cn } from '@/lib/utils';
import { pengajuanKependudukan } from '@/data/admin';

function PengajuanKependudukan() {
    const [rows, setRows] = useState(pengajuanKependudukan);
    const [aktif, setAktif] = useState(pengajuanKependudukan[0]?.id ?? null);
    const terpilih = useMemo(() => rows.find((item) => item.id === aktif) ?? rows[0], [rows, aktif]);

    const putuskan = (id, status) => {
        setRows((items) =>
            items.map((item) =>
                item.id === id
                    ? {
                          ...item,
                          status,
                          catatan:
                              status === 'diverifikasi'
                                  ? 'Diverifikasi pengurus RT dan data kependudukan diperbarui.'
                                  : 'Ditolak pengurus RT. Warga diminta melengkapi lampiran.',
                      }
                    : item,
            ),
        );
    };

    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-extrabold">Pengajuan pembaruan data</p>
                    <p className="text-[0.875rem] text-muted-foreground">
                        Perubahan aktif setelah diverifikasi Ketua RT
                    </p>
                </div>
                <Badge variant="secondary" className="text-[0.8125rem]">
                    {rows.filter((item) => item.status === 'menunggu').length} menunggu
                </Badge>
            </div>

            <div className="mt-3 grid gap-3 lg:grid-cols-2">
                <ul className="space-y-1.5">
                    {rows.map((item) => (
                        <li key={item.id}>
                            <button
                                type="button"
                                onClick={() => setAktif(item.id)}
                                className={cn(
                                    'w-full rounded-2xl border px-3 py-2.5 text-left transition-colors',
                                    terpilih?.id === item.id
                                        ? 'border-brand/40 bg-brand-soft/60'
                                        : 'bg-background/60 hover:bg-accent/50',
                                )}
                            >
                                <div className="flex items-center justify-between gap-2">
                                    <span className="truncate text-[0.875rem] font-extrabold">{item.jenis}</span>
                                    <AdminStatusPill status={item.status} />
                                </div>
                                <p className="truncate text-[0.8125rem] text-muted-foreground">
                                    {item.subjek} · {item.kk}
                                </p>
                                <p className="truncate text-[0.75rem] text-muted-foreground">
                                    {item.id} · {item.diajukan}
                                </p>
                            </button>
                        </li>
                    ))}
                </ul>

                <PengajuanDetail terpilih={terpilih} onPutuskan={putuskan} />
            </div>
        </section>
    );
}

function PengajuanDetail({ terpilih, onPutuskan }) {
    if (!terpilih) {
        return (
            <div className="rounded-2xl border border-dashed bg-background/60 p-4 text-[0.8125rem] text-muted-foreground">
                Pilih salah satu pengajuan untuk melihat lampiran dan memutuskan verifikasi.
            </div>
        );
    }

    return (
        <div className="rounded-2xl border bg-background/60 p-3">
            <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                    <p className="truncate text-[0.875rem] font-extrabold">{terpilih.jenis}</p>
                    <p className="truncate text-[0.8125rem] text-muted-foreground">
                        {terpilih.subjek} · KK {terpilih.head}
                    </p>
                </div>
                <AdminStatusPill status={terpilih.status} />
            </div>

            <p className="mt-2 text-[0.8125rem] leading-relaxed text-muted-foreground">{terpilih.catatan}</p>

            <p className="mt-2 text-[0.75rem] font-bold tracking-wide text-muted-foreground uppercase">Lampiran</p>
            <ul className="mt-1 space-y-1">
                {terpilih.lampiran.map((file) => (
                    <li
                        key={file}
                        className="flex items-center justify-between gap-2 rounded-lg border bg-card px-2 py-1.5 text-[0.8125rem]"
                    >
                        <span className="flex min-w-0 items-center gap-1.5">
                            <FileText className="size-3 shrink-0 text-brand" aria-hidden="true" />
                            <span className="truncate">{file}</span>
                        </span>
                        <Button size="icon-sm" variant="ghost" aria-label={`Unduh ${file}`}>
                            <Download className="size-3" aria-hidden="true" />
                        </Button>
                    </li>
                ))}
            </ul>

            <Timeline
                className="mt-3"
                steps={[
                    { label: 'Diajukan warga via portal', at: terpilih.diajukan, done: true },
                    {
                        label:
                            terpilih.status === 'menunggu'
                                ? 'Menunggu verifikasi Ketua RT'
                                : terpilih.status === 'diverifikasi'
                                  ? 'Diverifikasi Ketua RT'
                                  : 'Ditolak Ketua RT',
                        at: terpilih.status === 'menunggu' ? 'Antrean RT-03' : '18 Des 2026 · 09.30',
                        done: terpilih.status !== 'menunggu',
                    },
                    {
                        label: 'Data kependudukan diperbarui',
                        at: terpilih.status === 'diverifikasi' ? 'Selesai' : 'Belum',
                        done: terpilih.status === 'diverifikasi',
                    },
                ]}
            />

            {terpilih.status === 'menunggu' ? (
                <div className="mt-3 grid gap-1.5 sm:grid-cols-2">
                    <Button
                        size="sm"
                        className="h-8 text-[0.8125rem]"
                        onClick={() => onPutuskan(terpilih.id, 'diverifikasi')}
                    >
                        <Check aria-hidden="true" />
                        Verifikasi data
                    </Button>
                    <Button
                        size="sm"
                        variant="outline"
                        className="h-8 text-[0.8125rem]"
                        onClick={() => onPutuskan(terpilih.id, 'ditolak')}
                    >
                        <X aria-hidden="true" />
                        Tolak & minta revisi
                    </Button>
                </div>
            ) : (
                <InfoNote tone={terpilih.status === 'diverifikasi' ? 'emerald' : 'rose'} className="mt-3">
                    <span className="flex items-center gap-1.5">
                        <Clock className="size-3" aria-hidden="true" />
                        {terpilih.status === 'diverifikasi'
                            ? 'Pengajuan selesai dan tercatat pada riwayat kependudukan RT-03.'
                            : 'Warga telah menerima catatan revisi melalui notifikasi WhatsApp.'}
                    </span>
                </InfoNote>
            )}
        </div>
    );
}

export default PengajuanKependudukan;
