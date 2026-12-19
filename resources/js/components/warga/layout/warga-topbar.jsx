import { useEffect, useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { Bell, ChevronRight, CircleHelp, Menu, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { isActivePath, wargaNavItems } from '@/components/warga/layout/nav-config';
import { notifikasiWarga, warga } from '@/data/warga';

function WargaTopbar({ title, subtitle, onOpenMenu }) {
    const { url } = usePage();
    const [notifOpen, setNotifOpen] = useState(false);
    const active = wargaNavItems.find((item) => isActivePath(url, item.href));
    const unread = notifikasiWarga.filter((item) => item.unread).length;

    useEffect(() => {
        const onKey = (event) => {
            if (event.key === 'Escape') {
                setNotifOpen(false);
            }
        };

        window.addEventListener('keydown', onKey);

        return () => window.removeEventListener('keydown', onKey);
    }, []);

    return (
        <header className="sticky top-0 z-30 border-b border-border/70 bg-background/85 backdrop-blur-xl">
            <div className="flex h-16 items-center gap-2 px-3 sm:px-5 lg:px-8">
                <Button variant="outline" size="icon" className="lg:hidden" aria-label="Buka menu" onClick={onOpenMenu}>
                    <Menu className="size-5" />
                </Button>

                <div className="min-w-0 flex-1">
                    <nav
                        aria-label="Breadcrumb"
                        className="flex items-center gap-1 text-[0.875rem] font-semibold text-muted-foreground"
                    >
                        <Link href="/warga" className="hover:text-foreground">
                            Portal Warga
                        </Link>
                        <ChevronRight className="size-3" aria-hidden="true" />
                        <span className="truncate text-brand">{active?.label ?? title}</span>
                    </nav>
                    <h1 className="truncate text-base leading-tight font-extrabold sm:text-lg">{title}</h1>
                    {subtitle ? <p className="truncate text-[0.875rem] text-muted-foreground">{subtitle}</p> : null}
                </div>

                <label className="relative hidden xl:block">
                    <span className="sr-only">Cari layanan</span>
                    <Search
                        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                        aria-hidden="true"
                    />
                    <input
                        type="search"
                        placeholder="Cari surat, tagihan, kegiatan…"
                        className="h-9 w-64 rounded-full border border-input bg-card pr-3 pl-9 text-xs shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/30"
                    />
                </label>

                <Button variant="ghost" size="icon" className="hidden sm:inline-flex" aria-label="Panduan penggunaan">
                    <CircleHelp className="size-5" />
                </Button>

                <div className="relative">
                    <Button
                        variant="ghost"
                        size="icon"
                        aria-label={`Notifikasi, ${unread} belum dibaca`}
                        aria-expanded={notifOpen}
                        onClick={() => setNotifOpen((value) => !value)}
                    >
                        <Bell className="size-5" />
                        {unread > 0 ? (
                            <span className="absolute top-1.5 right-1.5 grid size-4 place-items-center rounded-full bg-destructive text-[0.75rem] font-extrabold text-white">
                                {unread}
                            </span>
                        ) : null}
                    </Button>
                    {notifOpen ? <NotificationPanel onClose={() => setNotifOpen(false)} /> : null}
                </div>

                <div className="ml-1 hidden items-center gap-2 border-l pl-3 sm:flex">
                    <span className="grid size-9 place-items-center rounded-full bg-gradient-to-br from-teal-600 to-emerald-700 text-xs font-extrabold text-white">
                        {warga.initials}
                    </span>
                    <div className="hidden leading-tight md:block">
                        <p className="max-w-32 truncate text-xs font-extrabold">{warga.name}</p>
                        <p className="text-[0.8125rem] text-muted-foreground">{warga.rt} · Warga</p>
                    </div>
                </div>
            </div>
        </header>
    );
}

const notifTone = {
    surat: 'bg-sky-100 text-sky-700',
    iuran: 'bg-emerald-100 text-emerald-700',
    kegiatan: 'bg-amber-100 text-amber-700',
    aduan: 'bg-rose-100 text-rose-700',
    pengumuman: 'bg-teal-100 text-teal-700',
};

function NotificationPanel({ onClose }) {
    return (
        <>
            <button
                type="button"
                aria-label="Tutup notifikasi"
                className="fixed inset-0 z-30 cursor-default"
                onClick={onClose}
            />
            <div className="absolute right-0 z-40 mt-2 w-[min(20rem,calc(100vw-1.5rem))] overflow-hidden rounded-2xl border bg-card shadow-2xl shadow-teal-900/10">
                <div className="flex items-center justify-between border-b px-4 py-3">
                    <p className="text-xs font-extrabold">Notifikasi</p>
                    <button
                        type="button"
                        className="text-[0.8125rem] font-semibold text-brand hover:underline"
                        onClick={onClose}
                    >
                        Tutup
                    </button>
                </div>
                <ul className="max-h-80 divide-y overflow-y-auto">
                    {notifikasiWarga.map((item) => (
                        <li key={item.id}>
                            <NotificationRow item={item} onClose={onClose} />
                        </li>
                    ))}
                </ul>
                <div className="border-t bg-muted/40 px-4 py-2.5 text-[0.8125rem] text-muted-foreground">
                    Ringkasan juga dikirim ke WhatsApp {warga.phone}.
                </div>
            </div>
        </>
    );
}

export default WargaTopbar;
