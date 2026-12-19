import { BadgeCheck, MapPin, Phone } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { maskNik } from '@/lib/utils';
import { warga } from '@/data/warga';

function ProfilAkun() {
    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs">
            <div className="flex items-center gap-3">
                <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-teal-600 to-emerald-700 text-lg font-extrabold text-white">
                    {warga.initials}
                </span>
                <div className="min-w-0">
                    <p className="truncate text-sm font-extrabold">{warga.name}</p>
                    <p className="text-[0.8125rem] text-muted-foreground">
                        {warga.role} · {warga.rt}
                    </p>
                    <Badge className="mt-1 border-transparent bg-emerald-100 text-[0.75rem] text-emerald-700">
                        <BadgeCheck className="size-2.5" aria-hidden="true" />
                        Terverifikasi Ketua {warga.rt}
                    </Badge>
                </div>
            </div>

            <dl className="mt-4 space-y-1.5">
                {[
                    { label: 'NIK', value: maskNik(warga.nik) },
                    { label: 'No. Kartu Keluarga', value: maskNik(warga.kk) },
                    { label: 'Email', value: warga.email },
                    { label: 'No. WhatsApp', value: warga.phone },
                    { label: 'Tempat/Tanggal Lahir', value: warga.birth },
                    { label: 'Pekerjaan', value: warga.occupation },
                    { label: 'Status Perkawinan', value: warga.maritalStatus },
                    { label: 'Status Tempat Tinggal', value: warga.residenceStatus },
                    { label: 'Golongan Darah', value: warga.bloodType },
                ].map((item) => (
                    <div
                        key={item.label}
                        className="flex items-start justify-between gap-2 rounded-lg border bg-background/60 px-2.5 py-1.5 text-[0.8125rem]"
                    >
                        <dt className="shrink-0 text-muted-foreground">{item.label}</dt>
                        <dd className="text-right font-bold">{item.value}</dd>
                    </div>
                ))}
            </dl>

            <div className="mt-3 rounded-xl bg-brand-soft/60 p-3 text-[0.8125rem] leading-relaxed text-brand">
                <p className="flex items-center gap-1.5 font-extrabold">
                    <MapPin className="size-3" aria-hidden="true" />
                    {warga.address}
                </p>
                <p className="mt-0.5">
                    {warga.rt} / {warga.rw} · {warga.kelurahan}, {warga.kota}
                </p>
            </div>

            <p className="mt-3 flex items-center gap-1.5 text-[0.8125rem] text-muted-foreground">
                <Phone className="size-3" aria-hidden="true" />
                Akun aktif sejak {warga.joined}
            </p>
        </section>
    );
}

export default ProfilAkun;
