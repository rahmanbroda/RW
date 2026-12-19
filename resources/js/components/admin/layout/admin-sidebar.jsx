import { Link, usePage } from '@inertiajs/react';
import { ArrowUpRight, LifeBuoy, PhoneCall, ShieldCheck } from 'lucide-react';
import { cn } from '@/lib/utils';
import { adminNavGroups, isAdminPath } from '@/components/admin/layout/nav-config';
import { adminPengurus } from '@/data/admin';

function AdminSidebar({ onNavigate }) {
    const { url } = usePage();

    return (
        <div className="flex h-full flex-col gap-6 bg-card/80 backdrop-blur-xl">
            <div className="flex items-center gap-3 px-5 pt-5">
                <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-brand text-brand-foreground shadow-md shadow-brand/25">
                    <ShieldCheck className="size-5" aria-hidden="true" />
                </span>
                <div className="min-w-0 leading-tight">
                    <p className="truncate text-sm font-extrabold tracking-tight">SIWARGA</p>
                    <p className="truncate text-[0.875rem] font-medium text-muted-foreground">Ruang Pengurus RT</p>
                </div>
            </div>

            <div className="mx-4 flex items-center gap-3 rounded-2xl border border-brand/20 bg-brand-soft/70 px-3 py-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-teal-600 to-emerald-700 text-xs font-extrabold text-white">
                    {adminPengurus.initials}
                </span>
                <div className="min-w-0">
                    <p className="truncate text-xs font-extrabold">{adminPengurus.name}</p>
                    <p className="truncate text-[0.8125rem] text-muted-foreground">
                        {adminPengurus.role} · {adminPengurus.rt}
                    </p>
                </div>
            </div>

            <nav aria-label="Navigasi portal pengurus RT" className="flex-1 overflow-y-auto px-3 pb-4">
                {adminNavGroups.map((group) => (
                    <div key={group.label} className="mb-5">
                        <p className="px-2.5 pb-1.5 text-[0.8125rem] font-bold tracking-wider text-muted-foreground uppercase">
                            {group.label}
                        </p>
                        <ul className="space-y-0.5">
                            {group.items.map((item) => {
                                const active = isAdminPath(url, item.href);
                                const Icon = item.icon;

                                return (
                                    <li key={item.href}>
                                        <Link
                                            href={item.href}
                                            onClick={onNavigate}
                                            aria-current={active ? 'page' : undefined}
                                            className={cn(
                                                'flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-sm font-semibold transition-colors',
                                                active
                                                    ? 'bg-brand text-brand-foreground shadow-sm shadow-brand/25'
                                                    : 'text-foreground/75 hover:bg-accent hover:text-foreground',
                                            )}
                                        >
                                            <Icon className="size-4 shrink-0" aria-hidden="true" />
                                            <span className="truncate">{item.label}</span>
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                ))}
            </nav>

            <div className="mx-4 mb-4 space-y-2">
                <div className="rounded-2xl border bg-background/70 p-3">
                    <p className="flex items-center gap-1.5 text-[0.875rem] font-extrabold">
                        <LifeBuoy className="size-3.5 text-brand" aria-hidden="true" />
                        Pendamping RW
                    </p>
                    <p className="mt-1 text-[0.8125rem] leading-relaxed text-muted-foreground">
                        Sekretariat RW 05 siap membantu pengurus RT setiap hari kerja.
                    </p>
                    <a
                        href="tel:081320001102"
                        className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-2.5 py-1 text-[0.8125rem] font-bold text-brand"
                    >
                        <PhoneCall className="size-3" aria-hidden="true" />
                        0813-2000-1102
                    </a>
                </div>
                <Link
                    href="/warga"
                    className="flex items-center justify-between rounded-xl px-2.5 py-2 text-[0.875rem] font-semibold text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                >
                    Lihat tampilan warga
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </Link>
            </div>
        </div>
    );
}

export default AdminSidebar;
