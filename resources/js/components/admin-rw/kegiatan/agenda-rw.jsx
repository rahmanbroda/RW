import { useState } from 'react';
import { CalendarPlus, Users } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { BarMeter, InfoNote, SectionCard } from '@/components/admin/ui/admin-widgets';
import { RwStatusPill } from '@/components/admin-rw/ui/rw-widgets';
import { cn, percent } from '@/lib/utils';
import { kegiatanRw, partisipasiRt } from '@/data/admin-rw';

function AgendaRw() {
    const [filter, setFilter] = useState('mendatang');
    const filtered = kegiatanRw.filter((item) => (filter === 'semua' ? true : item.status === filter));

    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-extrabold">Kalender kegiatan RW</p>
                    <p className="text-[0.875rem] text-muted-foreground">Agenda tingkat RW yang melibatkan 8 RT</p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                    {[
                        { id: 'mendatang', label: 'Mendatang' },
                        { id: 'selesai', label: 'Selesai' },
                        { id: 'semua', label: 'Semua' },
                    ].map((item) => (
                        <Button
                            key={item.id}
                            size="sm"
                            variant={filter === item.id ? 'default' : 'outline'}
                            className="h-7 px-2.5 text-[0.8125rem]"
                            onClick={() => setFilter(item.id)}
                        >
                            {item.label}
                        </Button>
                    ))}
                    <Button size="sm" className="h-7 px-2.5 text-[0.8125rem]">
                        <CalendarPlus aria-hidden="true" />
                        Agenda RW
                    </Button>
                </div>
            </div>

            <ul className="mt-3 space-y-2">
                {filtered.map((event) => {
                    const target = event.target ?? 0;
                    const hadir = event.rsvp ?? event.hadir ?? 0;

                    return (
                        <li
                            key={event.id}
                            className="flex flex-wrap items-start gap-3 rounded-2xl border bg-background/60 p-3"
                        >
                            <div className="flex h-12 w-11 shrink-0 flex-col items-center justify-center rounded-xl bg-gradient-to-b from-brand to-teal-800 text-brand-foreground">
                                <span className="text-sm leading-none font-extrabold">{event.day}</span>
                                <span className="text-[0.75rem] font-semibold tracking-wide uppercase">{event.month}</span>
                            </div>
                            <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    <Badge variant="secondary" className="text-[0.75rem]">
                                        {event.scope}
                                    </Badge>
                                    <span className="text-[0.75rem] text-muted-foreground">{event.category}</span>
                                    <RwStatusPill status={event.status} />
                                </div>
                                <p className="mt-0.5 truncate text-[0.875rem] font-extrabold">{event.title}</p>
                                <p className="truncate text-[0.8125rem] text-muted-foreground">
                                    {event.time} · {event.location}
                                </p>
                                <p className="truncate text-[0.75rem] text-muted-foreground">{event.peserta}</p>
                                {target ? (
                                    <div className="mt-1.5 flex items-center gap-2">
                                        <div className="h-1.5 w-24 overflow-hidden rounded-full bg-muted">
                                            <div
                                                className={cn(
                                                    'h-full rounded-full',
                                                    percent(hadir, target) >= 80 ? 'bg-emerald-500' : 'bg-brand',
                                                )}
                                                style={{ width: `${percent(hadir, target)}%` }}
                                            />
                                        </div>
                                        <span className="text-[0.75rem] text-muted-foreground">
                                            {hadir}/{target} peserta
                                        </span>
                                    </div>
                                ) : null}
                            </div>
                            <div className="flex shrink-0 flex-col items-end gap-1">
                                {event.reminder ? (
                                    <Badge className="border-transparent bg-amber-100 text-[0.75rem] text-amber-800">
                                        {event.reminder}
                                    </Badge>
                                ) : null}
                                <Button size="sm" variant="outline" className="h-6 px-2 text-[0.75rem]">
                                    <Users aria-hidden="true" />
                                    Peserta
                                </Button>
                            </div>
                        </li>
                    );
                })}
            </ul>
        </section>
    );
}

function PartisipasiRt() {
    const max = Math.max(...partisipasiRt.map((rt) => rt.target));

    return (
        <div className="space-y-4">
            <SectionCard title="Partisipasi tiap RT" description="Akumulasi kehadiran kegiatan RW">
                <ul className="space-y-2.5">
                    {partisipasiRt.map((rt) => (
                        <BarMeter
                            key={rt.rt}
                            label={`${rt.rt} · ${rt.kategori}`}
                            value={rt.hadir}
                            max={max}
                            hint={`${rt.hadir}/${rt.target}`}
                            tone={
                                rt.kategori === 'Perlu dorongan'
                                    ? 'bg-amber-500'
                                    : rt.kategori === 'Cukup'
                                      ? 'bg-sky-500'
                                      : 'bg-emerald-500'
                            }
                        />
                    ))}
                </ul>
            </SectionCard>

            <section className="rounded-3xl border border-sky-200 bg-sky-50 p-4">
                <p className="text-[0.875rem] font-extrabold text-sky-900">Koordinasi lintas RT</p>
                <p className="mt-1 text-[0.8125rem] leading-relaxed text-sky-900/85">
                    Undangan agenda RW otomatis diteruskan ke Ketua RT untuk diteruskan ke warganya. RT-04 dan RT-08
                    perlu dorongan agar partisipasi kerja bakti meningkat.
                </p>
                <InfoNote className="mt-2">
                    Rekap kehadiran dipakai sebagai bahan evaluasi program kerja tahunan.
                </InfoNote>
            </section>
        </div>
    );
}

export { AgendaRw, PartisipasiRt };
