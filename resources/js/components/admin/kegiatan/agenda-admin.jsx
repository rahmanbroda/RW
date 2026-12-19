import { useState } from 'react';
import { CalendarPlus, Users } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AdminStatusPill } from '@/components/admin/ui/admin-widgets';
import { cn, percent } from '@/lib/utils';
import { agendaAdmin } from '@/data/admin';

function AgendaAdmin() {
    const [rows, setRows] = useState(agendaAdmin);
    const [filter, setFilter] = useState('mendatang');

    const filtered = rows.filter((item) => (filter === 'semua' ? true : item.status === filter));

    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-extrabold">Kalender kegiatan</p>
                    <p className="text-[0.875rem] text-muted-foreground">
                        Agenda RT-03 dan lintas RT di RW 05
                    </p>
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
                        Agenda baru
                    </Button>
                </div>
            </div>

            <ul className="mt-3 space-y-2">
                {filtered.map((event) => {
                    const filled = percent(event.rsvp, event.capacity);

                    return (
                        <li key={event.id} className="flex flex-wrap items-start gap-3 rounded-2xl border bg-background/60 p-3">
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
                                    <AdminStatusPill status={event.status} />
                                </div>
                                <p className="mt-0.5 truncate text-[0.875rem] font-extrabold">{event.title}</p>
                                <p className="truncate text-[0.8125rem] text-muted-foreground">
                                    {event.time} · {event.location}
                                </p>
                                <div className="mt-1.5 flex items-center gap-2">
                                    <div className="h-1.5 w-24 overflow-hidden rounded-full bg-muted">
                                        <div
                                            className={cn('h-full rounded-full', filled >= 80 ? 'bg-emerald-500' : 'bg-brand')}
                                            style={{ width: `${filled}%` }}
                                        />
                                    </div>
                                    <span className="text-[0.75rem] text-muted-foreground">
                                        RSVP {event.rsvp}/{event.capacity}
                                        {event.hadir ? ` · hadir ${event.hadir}` : ''}
                                    </span>
                                </div>
                            </div>
                            <div className="flex shrink-0 flex-col gap-1">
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

export default AgendaAdmin;
