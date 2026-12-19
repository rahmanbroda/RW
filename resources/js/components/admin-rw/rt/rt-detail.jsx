import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { InfoNote } from '@/components/admin/ui/admin-widgets';
import { RwStatusPill } from '@/components/admin-rw/ui/rw-widgets';
import { perubahanWilayah } from '@/data/admin-rw';

function RtDetail({ rt }) {
    if (!rt) {
        return null;
    }

    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs">
            <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                    <p className="text-sm font-extrabold">
                        {rt.code} · {rt.name}
                    </p>
                    <p className="truncate text-[0.8125rem] text-muted-foreground">Ketua {rt.head}</p>
                </div>
                <RwStatusPill status={rt.layanan} />
            </div>

            <ul className="mt-3 space-y-1.5 text-[0.8125rem]">
                <li className="flex items-center justify-between gap-2">
                    <span className="text-muted-foreground">KK / Jiwa</span>
                    <span className="font-semibold tabular-nums">
                        {rt.families} / {rt.households}
                    </span>
                </li>
                <li className="flex items-center justify-between gap-2">
                    <span className="text-muted-foreground">Admin RT aktif</span>
                    <span className="font-semibold">{rt.admins} akun</span>
                </li>
                <li className="flex items-center justify-between gap-2">
                    <span className="text-muted-foreground">Kolektibilitas iuran</span>
                    <span className="font-semibold text-emerald-700 tabular-nums">{rt.iuranCollection}%</span>
                </li>
                <li className="flex items-center justify-between gap-2">
                    <span className="text-muted-foreground">Usulan bansos</span>
                    <span className="font-semibold tabular-nums">{rt.bansosUsulan} KK</span>
                </li>
                <li className="flex items-center justify-between gap-2">
                    <span className="text-muted-foreground">Kontak Ketua</span>
                    <a
                        href={`https://wa.me/${rt.wa}`}
                        target="_blank"
                        rel="noreferrer"
                        className="font-semibold text-brand hover:underline"
                    >
                        {rt.phone}
                    </a>
                </li>
            </ul>

            <div className="mt-3 border-t pt-3">
                <p className="text-[0.75rem] font-bold tracking-wide text-muted-foreground uppercase">
                    Wilayah cakupan
                </p>
                <div className="mt-1 flex flex-wrap gap-1">
                    {rt.gangs.map((gang) => (
                        <Badge key={gang} variant="soft" className="text-[0.75rem]">
                            {gang}
                        </Badge>
                    ))}
                </div>
            </div>

            <div className="mt-3 grid gap-1.5 sm:grid-cols-2">
                <Button size="sm" className="h-8 text-[0.8125rem]">
                    Kelola admin RT
                </Button>
                <Button size="sm" variant="outline" className="h-8 text-[0.8125rem]">
                    Lihat demografi
                </Button>
            </div>
        </section>
    );
}

function PerubahanWilayah() {
    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs">
            <p className="text-sm font-extrabold">Usulan perubahan wilayah</p>
            <p className="text-[0.875rem] text-muted-foreground">Diajukan pengurus RT, disahkan RW</p>

            <ul className="mt-3 space-y-2">
                {perubahanWilayah.map((item) => (
                    <li key={item.id} className="rounded-2xl border bg-background/60 p-3">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                            <div className="min-w-0">
                                <p className="text-[0.875rem] font-extrabold">
                                    {item.rt} · {item.jenis}
                                </p>
                                <p className="text-[0.8125rem] text-muted-foreground">{item.usulan}</p>
                            </div>
                            <RwStatusPill status={item.status} />
                        </div>
                        <p className="mt-1 text-[0.75rem] text-muted-foreground">
                            {item.id} · {item.diajukan} · {item.dampak}
                        </p>
                    </li>
                ))}
            </ul>

            <InfoNote tone="amber" className="mt-3">
                Perubahan kode RT atau pemekaran wilayah memengaruhi penomoran surat, data kependudukan, dan kas RT.
                Wajib dibahas pada rapat pleno sebelum disahkan.
            </InfoNote>
        </section>
    );
}

export { RtDetail, PerubahanWilayah };
