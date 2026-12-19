import { useEffect, useState } from 'react';
import {
    Landmark,
    LayoutDashboard,
    LogIn,
    Megaphone,
    Menu,
    PhoneCall,
    ShieldCheck,
    X,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn, scrollToSection } from '@/lib/utils';

const navLinks = [
    { label: 'Pengurus', hash: '#profil' },
    { label: 'Wilayah RT', hash: '#wilayah' },
    { label: 'Berita', hash: '#berita' },
    { label: 'Transparansi', hash: '#transparansi' },
    { label: 'Kegiatan', hash: '#kegiatan' },
    { label: 'Darurat', hash: '#darurat' },
];

function Navbar({ rw }) {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 12);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });

        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const go = (event, hash) => {
        event.preventDefault();
        setOpen(false);
        scrollToSection(hash);
    };

    return (
        <header
            className={cn(
                'fixed inset-x-0 top-0 z-50 transition-all duration-300',
                scrolled ? 'border-b border-border/70 bg-background/85 shadow-sm backdrop-blur-xl' : 'bg-transparent',
            )}
        >
            <div className="container-page flex h-16 items-center justify-between gap-4 lg:h-[4.5rem]">
                <a
                    href="#beranda"
                    onClick={(event) => go(event, '#beranda')}
                    className="flex min-w-0 items-center gap-2.5"
                >
                    <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-brand text-brand-foreground shadow-md shadow-brand/25">
                        <Landmark className="size-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 leading-tight">
                        <span className="block truncate text-sm font-extrabold tracking-tight sm:text-base">
                            {rw.name}
                        </span>
                        <span className="block truncate text-[0.875rem] font-medium text-muted-foreground">
                            {rw.kelurahan} · {rw.kecamatan}
                        </span>
                    </span>
                </a>

                <nav aria-label="Navigasi utama" className="hidden items-center gap-1 lg:flex">
                    {navLinks.map((link) => (
                        <a
                            key={link.hash}
                            href={link.hash}
                            onClick={(event) => go(event, link.hash)}
                            className="rounded-full px-3.5 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:bg-accent/70 hover:text-foreground"
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>

                <div className="flex items-center gap-2">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="lg:hidden"
                        aria-label="Buka kontak darurat"
                        onClick={() => scrollToSection('#darurat')}
                    >
                        <PhoneCall className="size-5" />
                    </Button>
                    <Button asChild size="sm" className="hidden sm:inline-flex">
                        <a href="#masuk" onClick={(event) => go(event, '#masuk')}>
                            <LogIn aria-hidden="true" />
                            Masuk Warga
                        </a>
                    </Button>
                    <Button asChild size="sm" variant="outline" className="hidden md:inline-flex">
                        <a href="/admin-rw">
                            <ShieldCheck aria-hidden="true" />
                            Portal RW
                        </a>
                    </Button>
                    <Button
                        variant="outline"
                        size="icon"
                        className="lg:hidden"
                        aria-expanded={open}
                        aria-controls="mobile-menu"
                        aria-label={open ? 'Tutup menu' : 'Buka menu'}
                        onClick={() => setOpen((value) => !value)}
                    >
                        {open ? <X className="size-5" /> : <Menu className="size-5" />}
                    </Button>
                </div>
            </div>

            {open ? (
                <div id="mobile-menu" className="border-t bg-background/95 backdrop-blur-xl lg:hidden">
                    <nav aria-label="Navigasi seluler" className="container-page grid gap-1 py-4">
                        {navLinks.map((link) => (
                            <a
                                key={link.hash}
                                href={link.hash}
                                onClick={(event) => go(event, link.hash)}
                                className="flex items-center justify-between rounded-xl px-3 py-3 text-sm font-semibold text-foreground/90 hover:bg-accent"
                            >
                                {link.label}
                            </a>
                        ))}
                        <div className="mt-2 grid grid-cols-2 gap-2">
                            <Button asChild>
                                <a href="#masuk" onClick={(event) => go(event, '#masuk')}>
                                    <LogIn aria-hidden="true" />
                                    Masuk Warga
                                </a>
                            </Button>
                            <Button variant="outline" asChild>
                                <a href="/admin-rw">
                                    <ShieldCheck aria-hidden="true" />
                                    Pengurus RW
                                </a>
                            </Button>
                        </div>
                        <Button variant="ghost" size="sm" className="mt-1 justify-start text-xs" asChild>
                            <a href="/admin">
                                <LayoutDashboard aria-hidden="true" />
                                Masuk portal pengurus RT
                            </a>
                        </Button>
                    </nav>
                </div>
            ) : null}
        </header>
    );
}

export default Navbar;
