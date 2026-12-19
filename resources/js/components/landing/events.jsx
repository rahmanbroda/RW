import { CalendarDays, Clock, HeartPulse, MapPin, Megaphone, Shield, Sparkles, Users } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import SectionHeading from '@/components/landing/section-heading';
import { cn } from '@/lib/utils';
import { events } from '@/data/landing';

const scopeStyle = {
    RW: 'bg-brand-soft text-brand',
    'RT-01': 'bg-sky-100 text-sky-700',
    'RT-03': 'bg-emerald-100 text-emerald-700',
};

const categoryIcon = {
    Kesehatan: HeartPulse,
    Keamanan: Shield,
    Lingkungan: Sparkles,
    Sosial: Users,
};

function EventCard({ event }) {
    const Icon = categoryIcon[event.category] ?? CalendarDays;
    const full = event.rsvp >= event.capacity;

    return (
        <article className="flex gap-3.5 rounded-2xl border bg-card p-4 shadow-xs transition-shadow hover:shadow-md">
            <div className="flex h-16 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-gradient-to-b from-brand to-teal-800 text-brand-foreground">
                <span className="text-lg leading-none font-extrabold">{event.day}</span>
                <span className="text-[0.8125rem] font-semibold tracking-wide uppercase">{event.month}</span>
            </div>
            <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-1.5">
                    <Badge className={cn('text-[0.8125rem]', scopeStyle[event.scope])}>{event.scope}</Badge>
                    <Badge variant="secondary" className="gap-1 text-[0.8125rem]">
                        <Icon className="size-2.5" aria-hidden="true" />
                        {event.category}
                    </Badge>
                </div>
                <h3 className="mt-1.5 text-sm font-bold leading-snug">{event.title}</h3>
                <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-[0.875rem] text-muted-foreground">
                    <span className="flex items-center gap-1">
                        <Clock className="size-3" aria-hidden="true" />
                        {event.time}
                    </span>
                    <span className="flex items-center gap-1">
                        <MapPin className="size-3" aria-hidden="true" />
                        {event.location}
                    </span>
                </div>
                <div className="mt-2.5 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                        <div className="flex -space-x-1.5">
                            {[0, 1, 2].map((index) => (
                                <span
                                    key={index}
                                    className="grid size-5 place-items-center rounded-full border-2 border-card bg-brand-soft text-[0.75rem] font-bold text-brand"
                                >
                                    {String.fromCharCode(65 + index)}
                                </span>
                            ))}
                        </div>
                        <span className="text-[0.8125rem] font-semibold text-muted-foreground">
                            {event.rsvp}/{event.capacity} konfirmasi
                        </span>
                      </div>
                    <Button size="sm" variant={full ? 'secondary' : 'outline'} disabled={full} className="h-7 px-3 text-[0.875rem]">
                        {full ? 'Penuh' : 'Hadir'}
                    </Button>
                </div>
            </div>
        </article>
    );
}

function EventsSection() {
    return (
        <section id="kegiatan" className="section-anchor border-y bg-card/60 py-16 sm:py-20 lg:py-24">
            <div className="container-page grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-14">
                <div>
                    <SectionHeading
                        eyebrow="Kalender Kegiatan"
                        title="Agenda lingkungan yang selalu ter-update"
                        description="Dari Posyandu hingga ronda malam — jadwal RT dan RW dalam satu kalender terpadu, lengkap dengan pengingat H-1."
                    />
                    <div className="mt-6 space-y-3">
                        {[
                            {
                                icon: Shield,
                                title: 'Jadwal ronda / siskamling',
                                body: 'Pembagian regu per blok dengan pengingat otomatis sehari sebelum bertugas.',
                            },
                            {
                                icon: BellIcon,
                                title: 'Reminder WhatsApp',
                                body: 'Pengingat kegiatan dan RSVP dikirim ringkas tanpa membuka banyak aplikasi.',
                            },
                            {
                                icon: CalendarDays,
                                title: 'Kalender lintas RT',
                                body: 'Agenda RW dan RT terlihat bersamaan, terfilter sesuai wilayah Anda.',
                            },
                        ].map((item) => (
                            <div key={item.title} className="flex gap-3 rounded-2xl border bg-card p-4">
                                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">
                                    <item.icon className="size-4" aria-hidden="true" />
                                </span>
                                <div>
                                    <p className="text-sm font-bold">{item.title}</p>
                                    <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{item.body}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <Button className="mt-6" variant="outline">
                        <CalendarDays aria-hidden="true" />
                        Buka kalender lengkap
                    </Button>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                    {events.map((event) => (
                        <EventCard key={event.id} event={event} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function BellIcon(props) {
    return <Megaphone aria-hidden="true" {...props} />;
}

export default EventsSection;
