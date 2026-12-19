import { Check, Download, FileText, ImagePlus, Printer, Stamp, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AdminStatusPill, InfoNote, Timeline } from '@/components/admin/ui/admin-widgets';
import { maskNik } from '@/lib/utils';

function SuratDetail({ surat, catatan, onCatatan, onVerifikasi, onTolak }) {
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

    const menungguRt = surat.status === 'menunggu_rt';

    return (
        <div className="rounded-2xl border bg-background/60 p-3">
            <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="min-w-0">
                    <p className="flex flex-wrap items-center gap-1.5 text-[0.875rem] font-extrabold">
                        <span className="truncate">{surat.title}</span>
                        <Badge variant="secondary" className="font-mono text-[0.75rem]">
                            {surat.code}
                        </Badge>
                    </p>
                    <p className="truncate text-[0.8125rem] text-muted-foreground">
                        {surat.id} · {surat.submitted}
                    </p>
                </div>
                <AdminStatusPill status={surat.status} />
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
                <div>
                    <dt className="text-muted-foreground">No. KK</dt>
                    <dd className="font-mono font-semibold">{surat.kk}</dd>
                </div>
                <div>
                    <dt className="text-muted-foreground">Wilayah</dt>
                    <dd className="font-semibold">RT-03 · Gang Mawar</dd>
                </div>
                <div className="sm:col-span-2">
                    <dt className="text-muted-foreground">Alamat</dt>
                    <dd className="font-semibold">{surat.alamat}</dd>
                </div>
                <div className="sm:col-span-2">
                    <dt className="text-muted-foreground">Keperluan</dt>
                    <dd className="font-semibold">{surat.keperluan}</dd>
                </div>
            </dl>

            <p className="mt-3 text-[0.75rem] font-bold tracking-wide text-muted-foreground uppercase">Dokumen lampiran</p>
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
                    { label: 'Diajukan warga', at: surat.submitted, done: true },
                    {
                        label: 'Verifikasi & TTD Ketua RT',
                        at: surat.status === 'menunggu_rt' ? 'Menunggu keputusan' : 'Diverifikasi RT-03',
                        done: surat.status !== 'menunggu_rt',
                    },
                    {
                        label: 'Pengesahan RW (bila diperlukan)',
                        at: surat.requiresRw
                            ? surat.status === 'menunggu_rw'
                                ? 'Antrean Ketua RW'
                                : 'Selesai'
                            : 'Tidak diperlukan',
                        done: surat.requiresRw ? surat.status === 'selesai' : surat.status !== 'menunggu_rt',
                    },
                    {
                        label: 'Terbit & ditandatangani manual',
                        at: surat.status === 'selesai' ? 'PDF siap dicetak' : '—',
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

            {menungguRt ? (
                <>
                    <label className="mt-3 block">
                        <span className="text-[0.75rem] font-bold tracking-wide text-muted-foreground uppercase">
                            Catatan verifikasi (opsional)
                        </span>
                        <textarea
                            rows={2}
                            value={catatan}
                            onChange={(event) => onCatatan(event.target.value)}
                            placeholder="Contoh: data KK sesuai, keperluan jelas."
                            className="mt-1 w-full rounded-md border border-input bg-card px-2.5 py-2 text-[0.8125rem] shadow-xs outline-none placeholder:text-muted-foreground/70 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/30"
                        />
                    </label>

                    <div className="mt-2 grid gap-1.5 sm:grid-cols-2">
                        <Button size="sm" className="h-8 text-[0.8125rem]" onClick={() => onVerifikasi(surat.id)}>
                            <Stamp aria-hidden="true" />
                            Verifikasi & siapkan TTD
                        </Button>
                        <Button
                            size="sm"
                            variant="outline"
                            className="h-8 text-[0.8125rem]"
                            onClick={() => onTolak(surat.id)}
                        >
                            <X aria-hidden="true" />
                            Tolak & minta revisi
                        </Button>
                    </div>
                </>
            ) : null}

            {surat.status === 'menunggu_rw' ? (
                <InfoNote tone="sky" className="mt-3">
                    <span className="flex items-center gap-1.5">
                        <Check className="size-3" aria-hidden="true" />
                        Sudah diverifikasi RT. Surat menunggu pengesahan Ketua RW.
                    </span>
                </InfoNote>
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

export default SuratDetail;

