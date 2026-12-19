import { useState } from 'react';
import {
    Building2,
    Minus,
    Phone,
    Plus,
    Search,
    UserRound,
    Users,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import SectionHeading from '@/components/landing/section-heading';
import { formatNumber } from '@/lib/utils';
import { rwProfile, rtList } from '@/data/landing';

function RTCard({ rt }) {
    const [open, setOpen] = useState(false);

    return (
        <div className="group overflow-hidden rounded-2xl border bg-card transition-shadow hover:shadow-md">
            <button
                type="button"
                onClick={() => setOpen((value) => !value)}
                aria-expanded={open}
                className="flex w-full items-center gap-3 p-4 text-left"
            >
                <span className={`grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${rt.color} text-sm font-extrabold text-white shadow-sm`}>
                    {rt.code.replace('RT-', '')}
                </span>
                <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2">
                        <span className="text-sm font-extrabold">{rt.name}</span>
                        <Badge variant="secondary" className="text-[0.8125rem]">
                            {rt.families} KK
                        </Badge>
                    </span>
                    <span className="mt-0.5 block truncate text-xs text-muted-foreground">
                        Ketua: {rt.head}
                    </span>
                </span>
                <span className="grid size-7 place-items-center rounded-full bg-muted text-muted-foreground transition-transform group-hover:bg-brand-soft group-hover:text-brand">
                    {open ? <Minus className="size-3.5" /> : <Plus className="size-3.5" />}
                </span>
            </button>
            {open ? (
                <div className="grid grid-cols-2 gap-2 border-t bg-muted/40 px-4 py-3 text-xs">
                    <div>
                        <p className="text-muted-foreground">Jumlah jiwa</p>
                        <p className="font-bold">{formatNumber(rt.households)} jiwa</p>
                    </div>
                    <div>
                        <p className="text-muted-foreground">Kontak RT</p>
                        <a
                            href={`https://wa.me/${rt.phone.replace(/[^0-9]/g, '')}`}
                            target="_blank"
                            rel="noreferrer"
                            className="font-bold text-teal-700 underline-offset-2 hover:underline"
                        >
                            {rt.phone}
                        </a>
                    </div>
                </div>
            ) : null}
        </div>
    );
}

function RosterSection() {
    return (
        <section id="wilayah" className="section-anchor border-y bg-card/60 py-16 sm:py-20 lg:py-24">
            <div className="container-page">
                <SectionHeading
                    eyebrow="8 Rukun Tetangga"
                    title="Satu RW, delapan RT yang saling menguatkan"
                    description="Setiap RT mengelola warganya secara mandiri dengan data yang terisolasi, namun tetap terhubung ke layanan RW."
                    align="center"
                />

                <div className="mt-4 flex flex-wrap justify-center gap-2">
                    <Badge variant="outline" className="gap-1.5">
                        <Building2 className="size-3.5" aria-hidden="true" />
                        {rwProfile.stats[3].value} (berdiri)
                    </Badge>
                    <Badge variant="outline" className="gap-1.5">
                        <Users className="size-3.5" aria-hidden="true" />
                        {formatNumber(rtList.reduce((sum, rt) => sum + rt.families, 0))} KK
                    </Badge>
                    <Badge variant="outline" className="gap-1.5">
                        <UserRound className="size-3.5" aria-hidden="true" />
                        {formatNumber(rtList.reduce((sum, rt) => sum + rt.households, 0))} jiwa
                    </Badge>
                </div>

                <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-start">
                    <Card className="w-full lg:max-w-sm">
                        <CardContent className="space-y-4 px-6">
                            <label className="flex items-center gap-2 rounded-xl border bg-background px-3">
                                <Search className="size-4 text-muted-foreground" aria-hidden="true" />
                                <Input
                                    type="search"
                                    placeholder="Cari RT atau nama ketua"
                                    aria-label="Cari RT atau nama ketua"
                                    className="border-0 bg-transparent px-0 shadow-none focus-visible:ring-0"
                                />
                            </label>
                            <div className="space-y-2">
                                <p className="text-xs font-bold tracking-wide text-muted-foreground uppercase">
                                    Kontak cepat pengurus
                                </p>
                                {[
                                    { label: 'Pos Keamanan RW', phone: '0813-2000-1199' },
                                    { label: 'Sekretariat RW', phone: '0813-2000-1102' },
                                ].map((contact) => (
                                    <a
                                        key={contact.label}
                                        href={`tel:${contact.phone.replace(/[^0-9+]/g, '')}`}
                                        className="flex items-center justify-between rounded-xl border bg-background px-3 py-2.5 text-xs transition-colors hover:bg-accent"
                                    >
                                        <span>
                                            <span className="block font-bold">{contact.label}</span>
                                            <span className="text-muted-foreground">{contact.phone}</span>
                                        </span>
                                        <span className="grid size-7 place-items-center rounded-full bg-brand-soft text-brand">
                                            <Phone className="size-3.5" aria-hidden="true" />
                                        </span>
                                    </a>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    <div className="grid flex-1 gap-3 sm:grid-cols-2">
                        {rtList.map((rt) => (
                            <RTCard key={rt.code} rt={rt} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default RosterSection;

