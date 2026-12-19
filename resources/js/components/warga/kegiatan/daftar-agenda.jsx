import { useState } from 'react';
import { Check, Clock, MapPin } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { agendaWarga } from '@/data/warga';

const scopeTone = {
    'RW 05': 'bg-brand-soft text-brand',
    'RT-03': 'bg-sky-100 text-sky-700',
};

const categoryTone = {
    Kesehatan: 'bg-emerald-100 text-emerald-700',
    Keamanan: 'bg-amber-100 text-amber-700',
    Sosial: 'bg-violet-100 text-violet-700',
    Lingkungan: 'bg-teal-100 text-teal-700',
    Pemerintahan: 'bg-sky-100 text-sky-700',
};

function DaftarAgenda() {
    const [items, setItems] = useState(agendaWarga);

    const toggle = (id) => {
        setItems((prev) =>
            prev.map((item) => (item.id === id ? { ...item, attending: !item.attending } : item)),
        );
    };

    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-extrabold">Kalender kegiatan</p>
                    <p className="text-[0.875rem] text-muted-foreground">Agenda RT dan RW dalam satu tampilan</p>
                </div>
                <Badge variant="secondary" className="text-[0.8125rem]">
                    {items.filter((item) => item.attending).length} dikonfirmasi
                </Badge>
            </div>

            <ul className="mt-3 space-y-2.5">
                {items.map((event) => (
                    <li key={event.id} className="rounded-2xl border bg-background/60 p-3">
                        <div className="flex gap-3">
                            <div className="flex h-14 w-12 shrink-0 flex-col items-center justify-center rounded-xl bg-gradient-to-b from-brand to-teal-800 text-brand-foreground">
                                <span className="text-base leading-none font-extrabold">{event.day}</span>
                                <span className="text-[0.75rem] font-semibold tracking-wide uppercase">
                                    {event.month}
                                </span>
                            </div>
                            <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    <Badge className={cn('border-transparent text-[0.75rem]', scopeTone[event.scope])}>
                                        {event.scope}
                                    </Badge>
                                    <Badge variant="secondary" className={cn('text-[0.75rem]', categoryTone[event.category])}>
                                        {event.category}
                                    </Badge>
                                    {event.reminder ? (
                                        <span className="text-[0.75rem] font-bold text-amber-700">{event.reminder}</span>
                                    ) : null}
                                </div>
                                <p className="mt-1 text-[0.875rem] font-extrabold">{event.title}</p>
                                <div className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-[0.8125rem] text-muted-foreground">
                                    <span className="flex items-center gap-1">
                                        <Clock className="size-3" aria-hidden="true" />
                                        {event.time}
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <MapPin className="size-3" aria-hidden="true" />
                                        {event.location}
                                    </span>
                                </div>
                                <div className="mt-2 flex flex-wrap items-center gap-2">
                                    <span className="text-[0.8125rem] font-semibold text-muted-foreground">
                                        {event.rsvp}/{event.capacity} konfirmasi
                                    </span>
                                    <div className="h-1 w-20 overflow-hidden rounded-full bg-muted">
                                        <div
                                            className="h-full rounded-full bg-emerald-500"
                                            style={{ width: `${Math.min((event.rsvp / event.capacity) * 100, 100)}%` }}
                                        />
                                    </div>
                                    <Button
                                        size="sm"
                                        variant={event.attending ? 'default' : 'outline'}
                                        className="ml-auto h-7 px-3 text-[0.8125rem]"
                                        onClick={() => toggle(event.id)}
                                        aria-pressed={Boolean(event.attending)}
                                    >
                                        {event.attending ? (
                                            <>
                                                <Check aria-hidden="true" />
                                                Hadir
                                            </>
                                        ) : (
                                            'Konfirmasi hadir'
                                        )}
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default DaftarAgenda;
