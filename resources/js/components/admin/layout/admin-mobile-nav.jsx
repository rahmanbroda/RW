import { Link, usePage } from '@inertiajs/react';
import { cn } from '@/lib/utils';
import { adminMobileNav, isAdminPath } from '@/components/admin/layout/nav-config';

function AdminMobileNav() {
    const { url } = usePage();

    return (
        <nav
            aria-label="Navigasi cepat pengurus"
            className="fixed inset-x-0 bottom-0 z-40 border-t bg-card/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden"
        >
            <ul className="grid grid-cols-5">
                {adminMobileNav.map((item) => {
                    const active = isAdminPath(url, item.href);
                    const Icon = item.icon;

                    return (
                        <li key={item.href}>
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

export default AdminMobileNav;
