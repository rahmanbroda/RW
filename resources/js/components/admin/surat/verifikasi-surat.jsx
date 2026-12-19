import { useMemo, useState } from 'react';
import { FileText } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AdminStatusPill, EmptyState } from '@/components/admin/ui/admin-widgets';
import { cn } from '@/lib/utils';
import { suratAntrean } from '@/data/admin';
import SuratDetail from '@/components/admin/surat/surat-detail';

const tabConfig = [
    { id: 'menunggu_rt', label: 'Perlu verifikasi RT' },
    { id: 'menunggu_rw', label: 'Menunggu RW' },
    { id: 'selesai', label: 'Selesai' },
    { id: 'ditolak', label: 'Ditolak' },
];

function VerifikasiSurat() {
    const [rows, setRows] = useState(suratAntrean);
    const [tab, setTab] = useState('menunggu_rt');
    const [aktif, setAktif] = useState(suratAntrean[0]?.id ?? null);
    const [catatan, setCatatan] = useState('');

    const filtered = useMemo(() => rows.filter((item) => item.status === tab), [rows, tab]);
    const terpilih = rows.find((item) => item.id === aktif) ?? filtered[0] ?? null;

    const verifikasi = (id) => {
        setRows((items) =>
            items.map((item) =>
                item.id === id
                    ? {
                          ...item,
                          status: item.requiresRw ? 'menunggu_rw' : 'selesai',
                          catatan: item.requiresRw
                              ? 'Diverifikasi Ketua RT-03 & disiapkan untuk tanda tangan manual, diteruskan ke Ketua RW untuk pengesahan.'
                              : 'Diverifikasi Ketua RT-03. Surat dicetak untuk ditandatangani basah oleh Ketua RT.',
                      }
                    : item,
            ),
        );
        setCatatan('');
    };

    const tolak = (id) => {
        setRows((items) =>
            items.map((item) =>
                item.id === id
                    ? {
                          ...item,
                          status: 'ditolak',
                          catatan: catatan || 'Lampiran belum lengkap. Mohon unggah dokumen pendukung.',
                      }
                    : item,
            ),
        );
        setCatatan('');
    };

    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-extrabold">Antrean surat pengantar</p>
                    <p className="text-[0.875rem] text-muted-foreground">
                        Verifikasi keabsahan warga, lalu tandatangani digital
                    </p>
                </div>
                <Badge variant="secondary" className="text-[0.8125rem]">
                    {rows.filter((item) => item.status === 'menunggu_rt').length} menunggu RT
                </Badge>
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="Filter status surat">
                {tabConfig.map((item) => (
                    <Button
                        key={item.id}
                        size="sm"
                        variant={tab === item.id ? 'default' : 'outline'}
                        className="h-8 px-2.5 text-[0.8125rem]"
                        onClick={() => setTab(item.id)}
                    >
                        {item.label}
                        <span className="font-mono text-[0.75rem] opacity-70">
                            {rows.filter((row) => row.status === item.id).length}
                        </span>
                    </Button>
                ))}
            </div>

            <div className="mt-3 grid gap-3 lg:grid-cols-[1fr_1.15fr]">
                <div>
                    {filtered.length ? (
                        <ul className="space-y-1.5">
                            {filtered.map((item) => (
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
                                            <span className="flex min-w-0 items-center gap-1.5">
                                                <span className="truncate text-[0.875rem] font-extrabold">
                                                    {item.title}
                                                </span>
                                                <Badge variant="secondary" className="font-mono text-[0.75rem]">
                                                    {item.code}
                                                </Badge>
                                            </span>
                                            <AdminStatusPill status={item.status} />
                                        </div>
                                        <p className="truncate text-[0.8125rem] text-muted-foreground">
                                            {item.pemohon} · {item.id}
                                        </p>
                                        <p className="truncate text-[0.75rem] text-muted-foreground">
                                            {item.submitted} · SLA {item.sla}
                                        </p>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <EmptyState
                            icon={FileText}
                            title="Tidak ada surat di tab ini"
                            description="Antrean akan muncul saat warga mengajukan surat baru."
                        />
                    )}
                </div>

                <SuratDetail
                    surat={terpilih}
                    catatan={catatan}
                    onCatatan={setCatatan}
                    onVerifikasi={verifikasi}
                    onTolak={tolak}
                />
            </div>
        </section>
    );
}

export default VerifikasiSurat;

