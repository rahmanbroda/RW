import { MapPin } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AdminStatusPill } from '@/components/admin/ui/admin-widgets';

function KKDetail({ kk }) {
    return (
        <div className="space-y-4">
            <section className="rounded-3xl border bg-card p-5 shadow-xs">
                <p className="text-sm font-extrabold">Kartu keluarga terpilih</p>
                {kk ? (
                    <>
                        <div className="mt-3 flex items-center gap-3 rounded-2xl border bg-background/60 p-3">
                            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-teal-600 to-emerald-700 text-[0.875rem] font-extrabold text-white">
                                {kk.head
                                    .split(' ')
                                    .slice(0, 2)
                                    .map((part) => part[0])
                                    .join('')}
                            </span>
                            <div className="min-w-0">
                                <p className="truncate text-[0.875rem] font-extrabold">{kk.head}</p>
                                <p className="font-mono text-[0.8125rem] text-muted-foreground">{kk.id}</p>
                            </div>
                            <AdminStatusPill status={kk.status} className="ml-auto" />
                        </div>

                        <ul className="mt-3 space-y-1.5 text-[0.8125rem]">
                            <li className="flex items-start justify-between gap-2">
                                <span className="text-muted-foreground">Alamat</span>
                                <span className="text-right font-semibold">{kk.address}</span>
                            </li>
                            <li className="flex items-center justify-between gap-2">
                                <span className="text-muted-foreground">Jumlah anggota</span>
                                <span className="font-semibold">{kk.members} jiwa</span>
                            </li>
                            <li className="flex items-center justify-between gap-2">
                                <span className="text-muted-foreground">Status tempat tinggal</span>
                                <span className="font-semibold">{kk.tinggal}</span>
                            </li>
                            <li className="flex items-center justify-between gap-2">
                                <span className="text-muted-foreground">Iuran Desember</span>
                                <AdminStatusPill status={kk.iuran} />
                            </li>
                        </ul>

                        {kk.tags.length ? (
                            <div className="mt-3 flex flex-wrap gap-1.5 border-t pt-3">
                                {kk.tags.map((tag) => (
                                    <Badge key={tag} variant="soft" className="text-[0.75rem]">
                                        {tag}
                                    </Badge>
                                ))}
                            </div>
                        ) : null}

                        <div className="mt-3 grid gap-1.5 sm:grid-cols-2">
                            <Button size="sm" className="h-8 text-[0.8125rem]">
                                Lihat detail KK
                            </Button>
                            <Button size="sm" variant="outline" className="h-8 text-[0.8125rem]">
                                Kirim pengingat WA
                            </Button>
                            <Button size="sm" variant="outline" className="h-8 text-[0.8125rem]">
                                Tandai kandidat bansos
                            </Button>
                            <Button size="sm" variant="ghost" className="h-8 text-[0.8125rem]">
                                Ekspor data KK
                            </Button>
                        </div>
                    </>
                ) : (
                    <p className="mt-2 text-[0.8125rem] text-muted-foreground">
                        Pilih salah satu baris kartu keluarga untuk melihat ringkasan dan tindakan pengurus.
                    </p>
                )}
            </section>

            <section className="rounded-3xl border border-sky-200 bg-sky-50 p-4">
                <p className="flex items-center gap-1.5 text-[0.875rem] font-extrabold text-sky-900">
                    <MapPin className="size-3.5" aria-hidden="true" />
                    Wilayah RT-03
                </p>
                <p className="mt-1 text-[0.8125rem] leading-relaxed text-sky-900/85">
                    Data kependudukan RT-03 terisolasi dari RT lain. Perubahan status warga wajib disertai dokumen
                    pendukung dan persetujuan Ketua RT.
                </p>
            </section>
        </div>
    );
}

export default KKDetail;
