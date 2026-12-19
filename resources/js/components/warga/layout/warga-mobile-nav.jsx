import { Link, usePage } from '@inertiajs/react';
import { wargaMobileNav, isActivePath } from '@/components/warga/layout/nav-config';
import { cn } from '@/lib/utils';

function WargaMobileNav() {
    const { url } = usePage();

    return (
        <nav
            aria-label="Navigasi cepat warga"
            className="fixed inset-x-0 bottom-0 z-40 border-t bg-card/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden"
        >
            <ul className="grid grid-cols-5">
                {[...wargaMobileNav, { label: 'Lainnya', href: '/warga/profil', icon: null }].map((item) => {
                    const active = isActivePath(url, item.href);
                    const Icon = item.icon;

                    return (
                        <li key={item.href + item.label}>
                            <Link
                                href={item.href}
                                aria-current={active ? 'page' : undefined}
                                className={cn(
                                    'flex flex-col items-center gap-0.5 px-1 py-2 text-[0.8125rem] font-bold transition-colors',
                                    active ? 'text-brand' : 'text-muted-foreground',
                                )}
                            >
                                {Icon ? (
                                    <Icon className="size-5" aria-hidden="true" />
                                ) : (
                                    <span className="grid size-5 place-items-center text-base leading-none" aria-hidden="true">
                                        ⋯
                                    </span>
                                )}
                                {item.label}
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}

export default WargaMobileNav;
