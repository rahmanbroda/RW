import { BellRing, Download, Moon, RefreshCw } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AdminStatusPill, InfoNote, SectionCard } from '@/components/admin/ui/admin-widgets';
import { cn } from '@/lib/utils';
import { rondaAdmin } from '@/data/admin';

function RondaAdmin() {
    return (
        <div className="space-y-4">
            <SectionCard
                title="Regu ronda per wilayah"
                description={`Minggu ${rondaAdmin.week} · koordinator ${rondaAdmin.coordinator}`}
                action={
                    <Button size="sm" variant="outline" className="h-8 text-[0.8125rem]">
                        <RefreshCw aria-hidden="true" />
                        Rotasi regu
                    </Button>
                }
            >
                <ul className="space-y-2">
                    {rondaAdmin.groups.map((group) => (
                        <li key={group.gang} className="rounded-2xl border bg-background/60 p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <p className="text-[0.875rem] font-extrabold">{group.gang}</p>
                                <AdminStatusPill status={group.status} />
                            </div>
                            <p className="text-[0.8125rem] text-muted-foreground">
                                {group.jadwal} · {group.anggota}/{group.total} anggota terjadwal
                            </p>
                        </li>
                    ))}
                </ul>

                <InfoNote tone="amber" className="mt-3">
                    Regu Gang Melati masih kurang 2 anggota. Kirim pengingat WhatsApp ke warga terdekat atau minta
                    relawan tambahan.
                </InfoNote>
            </SectionCard>

            <SectionCard
                title="Jadwal ronda mingguan"
                description="Pengingat otomatis H-1 pukul 19.00 WIB"
                action={
                    <Button size="sm" variant="outline" className="h-8 text-[0.8125rem]">
                        <Download aria-hidden="true" />
                        Ekspor jadwal
                    </Button>
                }
            >
                <ul className="divide-y">
                    {rondaAdmin.jadwal.map((day) => {
                        const today = day.status === 'malam ini';

                        return (
                            <li
                                key={day.hari}
                                className={cn(
                                    'flex flex-wrap items-center gap-2 py-2.5',
                                    today && 'rounded-xl bg-amber-50/60 px-2',
                                )}
                            >
                                <span
                                    className={cn(
                                        'grid size-8 shrink-0 place-items-center rounded-lg',
                                        today ? 'bg-amber-100 text-amber-700' : 'bg-muted text-muted-foreground',
                                    )}
                                >
                                    <Moon className="size-4" aria-hidden="true" />
                                </span>
                                <div className="min-w-0 flex-1">
                                    <p className="text-[0.875rem] font-bold">
                                        {day.hari} · {day.tanggal}
                                    </p>
                                    <p className="truncate text-[0.75rem] text-muted-foreground">
                                        {day.anggota.join(', ')}
                                    </p>
                                    <p className="text-[0.75rem] text-muted-foreground">Cadangan: {day.backup}</p>
                                </div>
                                <AdminStatusPill status={day.status === 'selesai' ? 'selesai' : day.status === 'malam ini' ? 'menunggu' : 'selesai'} />
                            </li>
                        );
                    })}
                </ul>

                <Button variant="outline" size="sm" className="mt-3 h-8 w-full text-[0.8125rem]">
                    <BellRing aria-hidden="true" />
                    Kirim pengingat H-1 ke semua regu
                </Button>
            </SectionCard>

            <section className="rounded-3xl border border-sky-200 bg-sky-50 p-4">
                <p className="flex items-center gap-1.5 text-[0.875rem] font-extrabold text-sky-900">
                    <Moon className="size-3.5" aria-hidden="true" />
                    Siskamling RT-03
                </p>
                <p className="mt-1 text-[0.8125rem] leading-relaxed text-sky-900/85">
                    Ronda dimulai pukul 22.00 WIB dengan 3 orang per malam. Warga yang berhalangan wajib mencarikan
                    pengganti dan memberi tahu koordinator keamanan.
                </p>
            </section>
        </div>
    );
}

export default RondaAdmin;
