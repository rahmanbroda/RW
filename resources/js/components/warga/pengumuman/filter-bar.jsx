import { useState } from 'react';
import { Clock, Megaphone } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { pengumumanWarga } from '@/data/warga';

export const urgencyConfig = {
    darurat: {
        label: 'Darurat',
        badge: 'bg-red-100 text-red-700',
        ring: 'border-red-200 bg-red-50/60',
        icon: 'bg-red-100 text-red-700',
    },
    penting: {
        label: 'Penting',
        badge: 'bg-amber-100 text-amber-800',
        ring: 'border-amber-200 bg-amber-50/60',
        icon: 'bg-amber-100 text-amber-700',
    },
    umum: {
        label: 'Info Umum',
        badge: 'bg-teal-100 text-teal-800',
        ring: 'border bg-card',
        icon: 'bg-teal-100 text-teal-700',
    },
};

const filters = [
    { id: 'semua', label: 'Semua' },
    { id: 'darurat', label: 'Darurat' },
    { id: 'penting', label: 'Penting' },
    { id: 'umum', label: 'Info Umum' },
];

const scopes = [
    { id: 'semua', label: 'Semua wilayah' },
    { id: 'RW 05', label: 'RW 05' },
    { id: 'RT-03', label: 'RT-03' },
];

function FilterBar({ filter, setFilter, scope, setScope }) {
    return (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border bg-card p-3 shadow-xs">
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter urgensi">
                {filters.map((item) => (
                    <Button
                        key={item.id}
                        size="sm"
                        variant={filter === item.id ? 'default' : 'outline'}
                        className="h-7 px-3 text-[0.8125rem]"
                        onClick={() => setFilter(item.id)}
                    >
                        {item.label}
                    </Button>
                ))}
            </div>
            <div className="flex gap-1.5" role="group" aria-label="Filter wilayah">
                {scopes.map((item) => (
                    <Button
                        key={item.id}
                        size="sm"
                        variant={scope === item.id ? 'secondary' : 'ghost'}
                        className="h-7 px-2.5 text-[0.8125rem]"
                        onClick={() => setScope(item.id)}
                    >
                        {item.label}
                    </Button>
                ))}
            </div>
        </div>
    );
}

function PengumumanItem({ item, open, onToggle }) {
    const config = urgencyConfig[item.urgency];

    return (
        <li className={cn('rounded-2xl border p-4 shadow-xs', config.ring)}>
            <div className="flex items-start gap-3">
                <span className={cn('grid size-9 shrink-0 place-items-center rounded-xl', config.icon)}>
                    <Megaphone className="size-4" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                        <Badge className={cn('border-transparent text-[0.75rem]', config.badge)}>{config.label}</Badge>
                        <Badge variant="secondary" className="text-[0.75rem]">
                            {item.scope}
                        </Badge>
                        {!item.read ? (
                            <span className="rounded-full bg-brand px-1.5 py-0.5 text-[0.75rem] font-extrabold text-brand-foreground">
                                Baru
                            </span>
                        ) : null}
                        <span className="ml-auto flex items-center gap-1 text-[0.8125rem] text-muted-foreground">
                            <Clock className="size-2.5" aria-hidden="true" />
                            {item.time}
                        </span>
                    </div>
                    <button
                        type="button"
                        onClick={onToggle}
                        aria-expanded={open}
                        className="mt-1 block w-full text-left"
                    >
                        <span className="text-[0.875rem] leading-snug font-extrabold">{item.title}</span>
                    </button>
                    <p
                        className={cn(
                            'mt-1 text-[0.8125rem] leading-relaxed text-muted-foreground',
                            !open && 'line-clamp-2',
                        )}
                    >
                        {item.body}
                    </p>
                    <p className="mt-1.5 text-[0.75rem] font-semibold text-muted-foreground/80">
                        Dikirim oleh {item.sender}
                    </p>
                </div>
            </div>
        </li>
    );
}

export { FilterBar, PengumumanItem, filters, scopes };
