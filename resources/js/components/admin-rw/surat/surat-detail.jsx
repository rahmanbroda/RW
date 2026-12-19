import { Download, FileText, ImagePlus, Printer, Stamp, Undo2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { InfoNote, Timeline } from '@/components/admin/ui/admin-widgets';
import { RwStatusPill, RtTag } from '@/components/admin-rw/ui/rw-widgets';
import { maskNik } from '@/lib/utils';

function SuratRwDetail({ surat, catatan, onCatatan, onSetujui, onKembalikan }) {
    if (!surat) {
        return (
            <div className="grid place-items-center rounded-2xl border border-dashed bg-background/60 p-6 text-center">
                <FileText className="size-6 text-muted-foreground" aria-hidden="true" />
                <p className="mt-2 text-[0.875rem] font-extrabold">Belum ada surat dipilih</p>
                <p className="mt-0.5 text-[0.8125rem] text-muted-foreground">
                    Pilih pengajuan pada daftar antrean untuk memeriksa detail.
                </p>
            </div>
        );
    }

    return (
        <div className="rounded-2xl border bg-background/60 p-3">
            <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="min-w-0">
                    <p className="flex flex-wrap items-center gap-1.5 text-[0.875rem] font-extrabold">
                        <span className="truncate">{surat.title}</span>
                        <Badge variant="secondary" className="font-mono text-[0.75rem]">
                            {surat.code}
                        </Badge>
                        <RtTag>{surat.rt}</RtTag>
                    </p>
                    <p className="truncate text-[0.8125rem] text-muted-foreground">
                        {surat.id} · diteruskan {surat.diteruskanRt}
                    </p>
                </div>
                <RwStatusPill status={surat.status} />
            </div>

            <dl className="mt-3 grid gap-1.5 text-[0.8125rem] sm:grid-cols-2">
                <div>
                    <dt className="text-muted-foreground">Pemohon</dt>
                    <dd className="font-semibold">{surat.pemohon}</dd>
                </div>
                <div>
                    <dt className="text-muted-foreground">NIK</dt>
                    <dd className="font-mono font-semibold">{maskNik(surat.nik)}</dd>
                </div>
                <div className="sm:col-span-2">
                    <dt className="text-muted-foreground">Keperluan</dt>
                    <dd className="font-semibold">{surat.keperluan}</dd>
                </div>
                <div className="sm:col-span-2">
                    <dt className="text-muted-foreground">Verifikator RT</dt>
                    <dd className="font-semibold">{surat.verifikatorRt}</dd>
                </div>
                {surat.nomorRw ? (
                    <div className="sm:col-span-2">
                        <dt className="text-muted-foreground">Nomor surat RW</dt>
                        <dd className="font-mono font-semibold">{surat.nomorRw}</dd>
                    </div>
                ) : null}
                {surat.nomorRt ? (
                    <div className="sm:col-span-2">
                        <dt className="text-muted-foreground">Nomor surat RT (cukup RT)</dt>
                        <dd className="font-mono font-semibold">{surat.nomorRt}</dd>
                    </div>
                ) : null}
            </dl>

            <p className="mt-3 text-[0.75rem] font-bold tracking-wide text-muted-foreground uppercase">
                Lampiran dari RT
            </p>
            <ul className="mt-1 space-y-1">
                {surat.lampiran.map((file) => (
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
                    { label: 'Diajukan warga', at: 'Diterima sistem pengajuan', done: true },
                    { label: 'Verifikasi & TTD Ketua RT', at: surat.verifikatorRt, done: true },
                    {
                        label: 'Pengesahan Ketua RW',
                        at: surat.status === 'menunggu_rw' ? 'Menunggu keputusan' : 'Diputuskan RW',
                        done: surat.status !== 'menunggu_rw',
                    },
                    {
                        label: 'Terbit & ditandatangani manual',
                        at: surat.status === 'selesai' ? 'PDF siap diunduh' : '—',
                        done: surat.status === 'selesai',
                    },
                ]}
            />

            {surat.catatan ? (
                <InfoNote
                    tone={surat.status === 'ditolak' ? 'rose' : surat.status === 'selesai' ? 'emerald' : 'sky'}
                    className="mt-3"
                >
                    {surat.catatan}
                </InfoNote>
            ) : null}

            {surat.status === 'menunggu_rw' ? (
                <>
                    <label className="mt-3 block">
                        <span className="text-[0.75rem] font-bold tracking-wide text-muted-foreground uppercase">
                            Catatan pengesahan (opsional)
                        </span>
                        <textarea
                            rows={2}
                            value={catatan}
                            onChange={(event) => onCatatan(event.target.value)}
                            placeholder="Contoh: data RT sesuai, disahkan untuk keperluan sekolah."
                            className="mt-1 w-full rounded-md border border-input bg-card px-2.5 py-2 text-[0.8125rem] shadow-xs outline-none placeholder:text-muted-foreground/70 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/30"
                        />
                    </label>
                    <div className="mt-2 grid gap-1.5 sm:grid-cols-2">
                        <Button size="sm" className="h-8 text-[0.8125rem]" onClick={() => onSetujui(surat.id)}>
                            <Stamp aria-hidden="true" />
                            Sahkan &amp; siapkan tanda tangan
                        </Button>
                        <Button
                            size="sm"
                            variant="outline"
                            className="h-8 text-[0.8125rem]"
                            onClick={() => onKembalikan(surat.id)}
                        >
                            <Undo2 aria-hidden="true" />
                            Kembalikan ke {surat.rt}
                        </Button>
                    </div>
                </>
            ) : null}

            {surat.status === 'selesai' ? (
                <div className="mt-3 grid gap-1.5 sm:grid-cols-2">
                    <Button size="sm" variant="outline" className="h-8 text-[0.8125rem]">
                        <Printer aria-hidden="true" />
                        Cetak untuk TTD
                    </Button>
                    <Button size="sm" variant="outline" className="h-8 text-[0.8125rem]">
                        <ImagePlus aria-hidden="true" />
                        Unggah scan bertanda tangan
                    </Button>
                </div>
            ) : null}
        </div>
    );
}

export default SuratRwDetail;

