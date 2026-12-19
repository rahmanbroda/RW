import { Shield, Users } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { rondaSchedule, warga } from '@/data/warga';

function JadwalRonda() {
    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs">
            <div className="flex items-start justify-between gap-2">
                <div>
                    <p className="text-sm font-extrabold">Jadwal ronda</p>
                    <p className="text-[0.875rem] text-muted-foreground">{rondaSchedule.week}</p>
                </div>
                <Badge variant="soft" className="text-[0.75rem]">
                    <Shield className="size-2.5" aria-hidden="true" />
                    {warga.rt}
                </Badge>
            </div>

            <div className="mt-3 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 p-3 ring-1 ring-amber-200">
                <p className="text-[0.8125rem] font-bold tracking-wide text-amber-800 uppercase">Giliran Anda</p>
                <p className="mt-0.5 text-[0.875rem] font-extrabold text-amber-950">Minggu, 20 Des 2026</p>
                <p className="text-[0.8125rem] text-amber-800">22.00 – 04.00 WIB · Pos Ronda Gang Melati</p>
            </div>

            <ul className="mt-3 divide-y">
                {rondaSchedule.members.map((row) => (
                    <li key={row.slot} className="flex items-center justify-between gap-2 py-1.5 text-[0.8125rem]">
                        <span className="w-14 font-bold text-muted-foreground">{row.slot}</span>
                        <span className={cn('flex-1 truncate', row.me ? 'font-extrabold text-brand' : 'font-semibold')}>
                            {row.name}
                            {row.role === 'Koordinator' ? ' (Koordinator)' : ''}
                        </span>
                        {row.me ? (
                            <Badge variant="soft" className="px-1.5 py-0.5 text-[0.75rem]">
                                Anda
                            </Badge>
                        ) : null}
                    </li>
                ))}
            </ul>

            <p className="mt-2 flex items-center gap-1.5 rounded-xl bg-muted/60 px-2.5 py-1.5 text-[0.8125rem] text-muted-foreground">
                <Users className="size-3" aria-hidden="true" />
                Pengingat otomatis dikirim H-1 via WhatsApp.
            </p>
        </section>
    );
}

export default JadwalRonda;
