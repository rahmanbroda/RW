import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AdminRwMobileNav from '@/components/admin-rw/layout/admin-rw-mobile-nav';
import AdminRwSidebar from '@/components/admin-rw/layout/admin-rw-sidebar';
import AdminRwTopbar from '@/components/admin-rw/layout/admin-rw-topbar';
import { cn } from '@/lib/utils';

function AdminRwLayout({ children, title, subtitle, contentClassName }) {
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        document.body.style.overflow = menuOpen ? 'hidden' : '';

        return () => {
            document.body.style.overflow = '';
        };
    }, [menuOpen]);

    return (
        <div className="min-h-svh bg-background">
            <aside className="fixed inset-y-0 left-0 z-40 hidden w-[17rem] border-r lg:block">
                <AdminRwSidebar />
            </aside>

            {menuOpen ? (
                <div className="fixed inset-0 z-50 lg:hidden">
                    <button
                        type="button"
                        aria-label="Tutup menu"
                        className="absolute inset-0 bg-foreground/40 backdrop-blur-sm"
                        onClick={() => setMenuOpen(false)}
                    />
                    <div className="relative h-full w-[18rem] max-w-[85vw] overflow-y-auto border-r bg-card shadow-2xl">
                        <Button
                            variant="ghost"
                            size="icon"
                            className="absolute top-4 right-3 z-10"
                            aria-label="Tutup menu"
                            onClick={() => setMenuOpen(false)}
                        >
                            <X className="size-5" />
                        </Button>
                        <AdminRwSidebar onNavigate={() => setMenuOpen(false)} />
                    </div>
                </div>
            ) : null}

            <div className="lg:pl-[17rem]">
                <AdminRwTopbar title={title} subtitle={subtitle} onOpenMenu={() => setMenuOpen(true)} />
                <main className={cn('flex-1 px-3 pt-4 pb-24 sm:px-5 lg:px-8 lg:pb-10', contentClassName)}>
                    {children}
                </main>
                <footer className="hidden px-8 pb-6 text-[0.8125rem] text-muted-foreground lg:block">
                    Prototipe antarmuka pengurus RW — data bersifat ilustratif dan tidak terhubung ke backend.
                </footer>
            </div>

            <AdminRwMobileNav />
        </div>
    );
}

export default AdminRwLayout;
