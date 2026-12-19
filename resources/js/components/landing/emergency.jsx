import { ArrowUpRight, Siren } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import SectionHeading from '@/components/landing/section-heading';
import { emergencyContacts } from '@/data/landing';

const tones = {
    brand: 'bg-brand-soft text-brand',
    emerald: 'bg-emerald-100 text-emerald-700',
    blue: 'bg-blue-100 text-blue-700',
    red: 'bg-red-100 text-red-700',
    rose: 'bg-rose-100 text-rose-700',
    amber: 'bg-amber-100 text-amber-700',
};

function EmergencyGlyph({ type, className }) {
    const paths = {
        shield: 'M12 3l7 3v5c0 4.4-3 8.4-7 10-4-1.6-7-5.6-7-10V6l7-3z',
        heart: 'M12 20s-7-4.3-7-9a4 4 0 017-2.6A4 4 0 0119 11c0 4.7-7 9-7 9z',
        police: 'M12 3l2.5 2 3 .5.5 3-2 2.5 1 3-2.5 2-2.5 2-2.5-2L7 14l1-3-2-2.5.5-3 3-.5L12 3z',
        fire: 'M12 3c1.5 3 5 5.2 5 9a5 5 0 01-10 0c0-1.6.7-3 1.6-4.3C9.6 6.5 11 5 12 3z',
        ambulance: 'M4 15V9a2 2 0 012-2h9l3 4v4M7 16a2 2 0 104 0 2 2 0 10-4 0zM15 16a2 2 0 104 0 2 2 0 10-4 0zM13 9v4m-2-2h4',
        bolt: 'M13 3L5 14h5l-1 7 8-11h-5l1-7z',
    };

    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
            aria-hidden="true"
        >
            <path d={paths[type] ?? paths.shield} />
        </svg>
    );
}

function ContactCard({ contact }) {
    return (
        <article className="flex flex-col gap-3 rounded-2xl border bg-card p-4 shadow-xs transition-shadow hover:shadow-md">
            <div className="flex items-start justify-between gap-2">
                <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${tones[contact.tone]}`}>
                    <EmergencyGlyph type={contact.icon} className="size-5" />
                </span>
                <Badge variant="outline" className="text-[0.8125rem] text-muted-foreground">
                    {contact.hours}
                </Badge>
            </div>
            <div>
                <p className="text-sm font-extrabold">{contact.label}</p>
                <p className="text-[0.875rem] text-muted-foreground">{contact.person}</p>
            </div>
            <div className="mt-auto flex flex-wrap gap-1.5">
                <Button size="sm" className="h-8 gap-1.5 px-3 text-xs" asChild>
                    <a href={`tel:${contact.phone.replace(/[^0-9+]/g, '')}`}>
                        {contact.phone}
                        <ArrowUpRight className="size-3" />
                    </a>
                </Button>
                {contact.wa ? (
                    <Button size="sm" variant="outline" className="h-8 px-3 text-xs" asChild>
                        <a href={`https://wa.me/${contact.wa}`} target="_blank" rel="noreferrer">
                            WhatsApp
                        </a>
                    </Button>
                ) : null}
            </div>
        </article>
    );
}

function EmergencySection() {
    return (
        <section id="darurat" className="section-anchor py-16 sm:py-20 lg:py-24">
            <div className="container-page">
                <div className="rounded-3xl border bg-gradient-to-br from-red-50 via-background to-background p-6 sm:p-8">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <SectionHeading
                            eyebrow="Kontak Darurat"
                            title="Butuh bantuan cepat di lingkungan?"
                            description="Tombol panggil cepat untuk keamanan RW, kesehatan, polisi, dan pemadam kebakaran. Simpan halaman ini di layar utama ponsel Anda."
                        />
                        <Button className="animate-pulse-ring shrink-0 bg-destructive text-white hover:bg-destructive/90" size="lg" asChild>
                            <a href="tel:081320001199">
                                <Siren aria-hidden="true" />
                                Panggil Keamanan RW
                            </a>
                        </Button>
                    </div>

                    <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {emergencyContacts.map((contact) => (
                            <ContactCard key={contact.label} contact={contact} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default EmergencySection;
