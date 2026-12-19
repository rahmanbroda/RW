import { useState } from 'react';
import { FileText } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/admin/ui/admin-widgets';
import { RwStatusPill, RtTag } from '@/components/admin-rw/ui/rw-widgets';
import { cn } from '@/lib/utils';
import { suratRwAntrean } from '@/data/admin-rw';
import SuratRwDetail from '@/components/admin-rw/surat/surat-detail';

const tabConfig = [
    { id: 'menunggu_rw', label: 'Perlu pengesahan' },
    { id: 'selesai', label: 'Selesai' },
    { id: 'ditolak', label: 'Dikembalikan' },
];

function PengesahanSurat() {
    const [rows, setRows] = useState(suratRwAntrean);
    const [tab, setTab] = useState('menunggu_rw');
    const [aktif, setAktif] = useState(suratRwAntrean[0]?.id ?? null);
    const [catatan, setCatatan] = useState('');

    const filtered = rows.filter((item) => item.status === tab);
    const terpilih = rows.find((item) => item.id === aktif) ?? filtered[0] ?? null;

    const setujui = (id) => {
        setRows((items) =>
            items.map((item, index) =>
                item.id === id
                    ? {
                          ...item,
                          status: 'selesai',
                          nomorRw: `0${180 + index}/RW05/XII/2026`,
                          catatan: catatan || 'Disahkan Ketua RW, surat siap dicetak untuk tanda tangan manual.',
                      }
                    : item,
            ),
        );
        setCatatan('');
    };

    const kembalikan = (id) => {
        setRows((items) =>
            items.map((item) =>
                item.id === id
                    ? {
                          ...item,
                          status: 'ditolak',
                          catatan: catatan || 'Dikembalikan ke RT: data pendukung belum sesuai.',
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
                    <p className="text-sm font-extrabold">Antrean pengesahan surat</p>
                    <p className="text-[0.875rem] text-muted-foreground">
                        Sudah diverifikasi RT, menunggu nomor &amp; tanda tangan RW
                    </p>
                </div>
                <Badge variant="secondary" className="text-[0.8125rem]">
                    {rows.filter((item) => item.status === 'menunggu_rw').length} menunggu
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

            <div className="mt-3 grid gap-3 lg:grid-cols-[1fr_1.1fr]">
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
                                            <RwStatusPill status={item.status} />
                                        </div>
                                        <p className="flex items-center gap-1.5 truncate text-[0.8125rem] text-muted-foreground">
                                            <RtTag>{item.rt}</RtTag>
                                            <span className="truncate">{item.pemohon}</span>
                                        </p>
                                        <p className="truncate text-[0.75rem] text-muted-foreground">
                                            {item.id} · {item.diteruskanRt}
                                        </p>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <EmptyState
                            icon={FileText}
                            title="Tidak ada surat di tab ini"
                            description="Antrean muncul saat RT meneruskan surat ke RW."
                        />
                    )}
                </div>

                <SuratRwDetail
                    surat={terpilih}
                    catatan={catatan}
                    onCatatan={setCatatan}
                    onSetujui={setujui}
                    onKembalikan={kembalikan}
                />
            </div>
        </section>
    );
}

export default PengesahanSurat;

