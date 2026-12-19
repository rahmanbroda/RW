import { CheckCircle2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { maskNik } from '@/lib/utils';
import { warga, keluargaRingkas } from '@/data/warga';

function KartuKeluarga() {
    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-extrabold">Kartu Keluarga</p>
                    <p className="font-mono text-[0.875rem] text-muted-foreground">No. KK {maskNik(warga.kk)}</p>
                </div>
                <Badge className="border-transparent bg-emerald-100 text-[0.8125rem] text-emerald-700">
                    <CheckCircle2 className="size-3" aria-hidden="true" />
                    Terverifikasi {warga.rt}
                </Badge>
            </div>

            <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                {[
                    { label: 'Kepala Keluarga', value: warga.name },
                    { label: 'Alamat', value: warga.address },
                    { label: 'RT / RW', value: `${warga.rt} / ${warga.rw}` },
                    { label: 'Kelurahan', value: `${warga.kelurahan}, ${warga.kota}` },
                    { label: 'Status Tempat Tinggal', value: 'Milik sendiri (Tetap)' },
                    { label: 'Jumlah Anggota', value: `${keluargaRingkas.totalJiwa} jiwa` },
                ].map((item) => (
                    <div key={item.label} className="rounded-xl border bg-background/60 px-3 py-2">
                        <dt className="text-[0.8125rem] font-semibold text-muted-foreground">{item.label}</dt>
                        <dd className="mt-0.5 text-xs font-bold">{item.value}</dd>
                    </div>
                ))}
            </dl>
        </section>
    );
}

export default KartuKeluarga;
