import { MapPin, MessageCircle, UserRound, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { InfoNote, Timeline } from '@/components/admin/ui/admin-widgets';
import { RwStatusPill, RtTag } from '@/components/admin-rw/ui/rw-widgets';

function AduanRwDetail({ aduan, onUbahStatus }) {
    if (!aduan) {
        return (
            <div className="grid place-items-center rounded-3xl border border-dashed bg-card p-6 text-center">
                <MessageCircle className="size-6 text-muted-foreground" aria-hidden="true" />
                <p className="mt-2 text-[0.875rem] font-extrabold">Belum ada aduan dipilih</p>
                <p className="mt-0.5 text-[0.8125rem] text-muted-foreground">
                    Pilih salah satu laporan pada daftar untuk melihat tindak lanjut.
                </p>
            </div>
        );
    }

    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs">
            <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                    <p className="flex items-center gap-1.5 text-[0.875rem] font-extrabold">
                        <RtTag>{aduan.asal}</RtTag>
                        <span className="truncate">{aduan.title}</span>
                    </p>
                    <p className="truncate text-[0.8125rem] text-muted-foreground">
                        {aduan.id} · {aduan.category}
                    </p>
                </div>
                <RwStatusPill status={aduan.status} />
            </div>

            <div className="mt-3 rounded-2xl border bg-background/60 p-3">
                <p className="text-[0.8125rem] leading-relaxed text-muted-foreground">{aduan.description}</p>
                <ul className="mt-2 space-y-1 text-[0.8125rem]">
                    <li className="flex items-center justify-between gap-2">
                        <span className="flex items-center gap-1 text-muted-foreground">
                            <UserRound className="size-3" aria-hidden="true" />
                            Pelapor
                        </span>
                        <span className="font-semibold">
                            {aduan.reporter} · {aduan.asal}
                        </span>
                    </li>
                    <li className="flex items-start justify-between gap-2">
                        <span className="flex items-center gap-1 text-muted-foreground">
                            <MapPin className="size-3" aria-hidden="true" />
                            Lokasi
                        </span>
                        <span className="text-right font-semibold">{aduan.location}</span>
                    </li>
                    <li className="flex items-center justify-between gap-2">
                        <span className="text-muted-foreground">Penanggung jawab</span>
                        <span className="font-semibold">{aduan.handler ?? 'Belum ditugaskan'}</span>
                    </li>
                    <li className="flex items-center justify-between gap-2">
                        <span className="text-muted-foreground">Prioritas</span>
                        <RwStatusPill status={aduan.priority} />
                    </li>
                </ul>
            </div>

            <p className="mt-3 text-[0.75rem] font-bold tracking-wide text-muted-foreground uppercase">
                Riwayat tindak lanjut
            </p>
            <Timeline className="mt-1.5" steps={aduan.timeline} />

            <div className="mt-3 grid gap-1.5 sm:grid-cols-2">
                <Button
                    size="sm"
                    className="h-8 text-[0.8125rem]"
                    onClick={() => {
                        if (aduan.status === 'baru') {
                            onUbahStatus(aduan.id, 'diproses', 'verifikasi', 'Seksi Pembangunan RW');
                        } else if (aduan.status === 'diproses') {
                            onUbahStatus(aduan.id, 'selesai', 'selesai');
                        } else {
                            onUbahStatus(aduan.id, 'diproses', 'jadwal');
                        }
                    }}
                >
                    {aduan.status === 'baru'
                        ? 'Verifikasi laporan'
                        : aduan.status === 'diproses'
                          ? 'Tandai selesai'
                          : 'Buka kembali'}
                </Button>
                <Button size="sm" variant="outline" className="h-8 text-[0.8125rem]">
                    <X aria-hidden="true" />
                    Limpahkan ke RT asal
                </Button>
            </div>

            <InfoNote className="mt-3">
                Pelapor menerima notifikasi WhatsApp setiap status berubah. Aduan yang menyangkut satu RT saja
                dilimpahkan kembali ke pengurus RT terkait.
            </InfoNote>
        </section>
    );
}

export default AduanRwDetail;
