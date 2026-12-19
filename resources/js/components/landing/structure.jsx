import {
    BookOpen,
    Building2,
    Flower2,
    Hammer,
    HeartHandshake,
    Megaphone,
    Shield,
    Trophy,
    Users,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import SectionHeading from '@/components/landing/section-heading';
import { cn } from '@/lib/utils';
import { orgStructure, rtList } from '@/data/landing';

const sectionIcons = {
    shield: Shield,
    hammer: Hammer,
    'heart-handshake': HeartHandshake,
    book: BookOpen,
    megaphone: Megaphone,
    trophy: Trophy,
    flower: Flower2,
};

function Avatar({ initials, className }) {
    return (
        <span
            className={cn(
                'grid size-11 shrink-0 place-items-center rounded-full bg-gradient-to-br text-sm font-extrabold text-white shadow-sm',
                className,
            )}
            aria-hidden="true"
        >
            {initials}
        </span>
    );
}

function LevelLabel({ children }) {
    return (
        <div className="mb-3 flex items-center gap-2">
            <span className="h-px flex-1 bg-border" />
            <span className="rounded-full border bg-card px-3 py-1 text-[0.8125rem] font-bold tracking-wide text-muted-foreground uppercase">
                {children}
            </span>
            <span className="h-px flex-1 bg-border" />
        </div>
    );
}

function Connector() {
    return <div aria-hidden="true" className="mx-auto h-6 w-px bg-border" />;
}

function RwLevel() {
    return (
        <div className="rounded-3xl border bg-card p-4 shadow-xs sm:p-6">
            <LevelLabel>Tingkat RW</LevelLabel>
            <div className="grid gap-3 sm:grid-cols-3">
                {orgStructure.rw.map((officer, index) => (
                    <div
                        key={officer.role}
                        className={cn(
                            'flex items-center gap-3 rounded-2xl border p-3.5',
                            index === 0
                                ? 'border-brand/30 bg-brand-soft/70'
                                : 'bg-background',
                        )}
                    >
                        <Avatar
                            initials={officer.initials}
                            className={
                                index === 0
                                    ? 'from-teal-700 to-emerald-800'
                                    : 'from-teal-500 to-emerald-600'
                            }
                        />
                        <div className="min-w-0">
                            <p className="text-[0.875rem] font-bold tracking-wide text-brand uppercase">
                                {officer.role}
                            </p>
                            <p className="truncate text-sm font-extrabold">{officer.name}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

function RtLevel() {
    return (
        <div className="rounded-3xl border bg-card p-4 shadow-xs sm:p-6">
            <LevelLabel>Tingkat RT · RT 01 – RT 08</LevelLabel>
            <div className="grid gap-3 sm:grid-cols-3">
                {orgStructure.rtRoles.map((role, index) => (
                    <div
                        key={role}
                        className="flex items-center gap-3 rounded-2xl border bg-background p-3.5"
                    >
                        <span
                            className={cn(
                                'grid size-11 shrink-0 place-items-center rounded-full text-white shadow-sm',
                                index === 0 ? 'bg-sky-600' : 'bg-sky-500/80',
                            )}
                            aria-hidden="true"
                        >
                            <Building2 className="size-5" />
                        </span>
                        <div>
                            <p className="text-[0.875rem] font-bold tracking-wide text-sky-700 uppercase">
                                {role} RT
                            </p>
                            <p className="text-sm font-extrabold">Di setiap RT 01 – 08</p>
                        </div>
                    </div>
                ))}
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
                {rtList.map((rt) => (
                    <Badge key={rt.code} variant="secondary" className="text-[0.8125rem]">
                        {rt.name}
                    </Badge>
                ))}
            </div>
        </div>
    );
}

function SectionsLevel() {
    return (
        <div className="rounded-3xl border bg-card p-4 shadow-xs sm:p-6">
            <LevelLabel>Seksi-Seksi</LevelLabel>
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {orgStructure.sections.map((section) => {
                    const Icon = sectionIcons[section.icon] ?? Users;

                    return (
                        <div
                            key={section.name}
                            className="flex items-start gap-3 rounded-2xl border bg-background p-3.5"
                        >
                            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">
                                <Icon className="size-4.5" aria-hidden="true" />
                            </span>
                            <div className="min-w-0">
                                <p className="text-xs leading-snug font-extrabold">{section.name}</p>
                                <p className="mt-0.5 text-[0.875rem] text-muted-foreground">
                                    Koordinator: {section.coordinator}
                                </p>
                            </div>
                        </div>
                    );
                })}
                <div className="flex items-center justify-center rounded-2xl border border-dashed p-3.5 text-center text-[0.875rem] text-muted-foreground">
                    Seksi lain dibentuk melalui musyawarah warga
                </div>
            </div>
        </div>
    );
}

function StructureSection() {
    return (
        <section id="profil" className="section-anchor py-16 sm:py-20 lg:py-24">
            <div className="container-page">
                <SectionHeading
                    eyebrow="Profil & Susunan Pengurus"
                    title="Struktur kepengurusan RW 05 Sukamaju"
                    description="Kepengurusan berjenjang dari tingkat RW, RT, hingga seksi-seksi yang bekerja bersama untuk pelayanan warga."
                    align="center"
                />

                <div className="mt-10 space-y-0">
                    <RwLevel />
                    <Connector />
                    <RtLevel />
                    <Connector />
                    <SectionsLevel />
                </div>
            </div>
        </section>
    );
}

export default StructureSection;
