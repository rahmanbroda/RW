import { useState } from 'react';
import { ArrowUpRight, Bell, Clock, Megaphone, Pin } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import SectionHeading from '@/components/landing/section-heading';
import { cn } from '@/lib/utils';
import { announcements, newsPosts } from '@/data/landing';

const filters = ['Semua', 'Berita', 'Prestasi', 'Edukasi', 'Agenda'];

const urgencyLabel = {
    darurat: 'Darurat',
    penting: 'Penting',
    umum: 'Info Umum',
};

const urgencyClass = {
    darurat: 'bg-red-100 text-red-700',
    penting: 'bg-amber-100 text-amber-800',
    umum: 'bg-teal-100 text-teal-800',
};

function NewsCard({ post }) {
    return (
        <article className="group flex flex-col overflow-hidden rounded-3xl border bg-card shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-lg">
            <div
                className={cn(
                    'relative flex items-end overflow-hidden bg-gradient-to-br p-5',
                    post.tint,
                    post.featured ? 'aspect-[16/9]' : 'aspect-[16/10]',
                )}
            >
                <div aria-hidden="true" className="absolute inset-0 bg-grid-soft opacity-20" />
                <Badge className="absolute top-4 left-4 border-white/30 bg-white/20 text-white backdrop-blur">
                    {post.type}
                </Badge>
                <p className="relative text-lg leading-snug font-extrabold text-white drop-shadow-sm">
                    {post.title}
                </p>
            </div>
            <div className="flex flex-1 flex-col gap-3 p-5">
                <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                    {post.excerpt}
                </p>
                <div className="mt-auto flex items-center justify-between gap-3 pt-1">
                    <div className="min-w-0 text-xs text-muted-foreground">
                        <p className="truncate font-semibold text-foreground/80">{post.author}</p>
                        <p>
                            {post.date} · {post.readTime}
                        </p>
                    </div>
                    <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Baca selengkapnya: ${post.title}`}
                        className="shrink-0 rounded-full bg-brand-soft text-brand hover:bg-brand hover:text-brand-foreground"
                    >
                        <ArrowUpRight className="size-3.5" />
                    </Button>
                </div>
            </div>
        </article>
    );
}

function NewsSection() {
    const [active, setActive] = useState('Semua');
    const visible = active === 'Semua' ? newsPosts : newsPosts.filter((post) => post.type === active);

    return (
        <section id="berita" className="section-anchor py-16 sm:py-20 lg:py-24">
            <div className="container-page">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                    <SectionHeading
                        eyebrow="Portal Berita"
                        title="Kabar terbaru dari lingkungan kita"
                        description="Dokumentasi kegiatan, prestasi warga, dan edukasi yang dikelola oleh Sekretariat RW."
                    />
                    <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter kategori berita">
                        {filters.map((filter) => (
                            <Button
                                key={filter}
                                role="tab"
                                aria-selected={active === filter}
                                variant={active === filter ? 'default' : 'outline'}
                                size="sm"
                                onClick={() => setActive(filter)}
                            >
                                {filter}
                            </Button>
                        ))}
                    </div>
                </div>

                <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-2">
                    {visible.length > 0 ? (
                        visible.map((post) => (
                            <div key={post.id} className={post.featured ? 'sm:col-span-2 lg:col-span-1 lg:row-span-2' : ''}>
                                <NewsCard post={post} />
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full rounded-3xl border border-dashed bg-card p-10 text-center">
                            <p className="text-sm font-semibold">Belum ada artikel untuk kategori ini.</p>
                        </div>
                    )}
                </div>

                <div className="mt-8 flex justify-center">
                    <Button variant="outline">
                        Muat berita lainnya
                        <ArrowUpRight aria-hidden="true" />
                    </Button>
                </div>
            </div>
        </section>
    );
}

function AnnouncementSection() {
    return (
        <section id="pengumuman" className="section-anchor border-y bg-gradient-to-b from-card/70 to-background py-16 sm:py-20">
            <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-14">
                <div>
                    <SectionHeading
                        eyebrow="Pengumuman Resmi"
                        title="Satu kanal, tidak ada info yang tenggelam"
                        description="Pengumuman penting, tagihan iuran, dan status surat pengantar dikirim ringkas via WhatsApp — tidak lagi hilang di grup percakapan."
                    />
                    <div className="mt-6 grid gap-3 sm:grid-cols-3">
                        {[
                            { label: 'Darurat', dot: 'bg-red-500' },
                            { label: 'Penting', dot: 'bg-amber-500' },
                            { label: 'Info Umum', dot: 'bg-teal-500' },
                        ].map((item) => (
                            <div key={item.label} className="flex items-center gap-2 rounded-xl border bg-card px-3 py-2.5">
                                <span className={cn('size-2 rounded-full', item.dot)} />
                                <span className="text-xs font-semibold">{item.label}</span>
                            </div>
                        ))}
                    </div>
                    <Button variant="link" className="mt-4 h-auto px-0 text-sm" asChild>
                        <a href="#masuk">
                            Aktifkan notifikasi WhatsApp
                            <ArrowUpRight aria-hidden="true" />
                        </a>
                    </Button>
                </div>

                <div className="space-y-3">
                    {announcements.map((item) => (
                        <article
                            key={item.id}
                            className="flex gap-3 rounded-2xl border bg-card p-4 shadow-xs"
                        >
                            <span
                                className={cn(
                                    'grid h-9 w-9 shrink-0 place-items-center rounded-xl',
                                    urgencyClass[item.urgency],
                                )}
                            >
                                {item.urgency === 'darurat' ? (
                                    <Bell className="size-4" aria-hidden="true" />
                                ) : (
                                    <Megaphone className="size-4" aria-hidden="true" />
                                )}
                            </span>
                            <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-2">
                                    <Badge className={urgencyClass[item.urgency]}>{urgencyLabel[item.urgency]}</Badge>
                                    <span className="flex items-center gap-1 text-[0.875rem] text-muted-foreground">
                                        <Clock className="size-3" aria-hidden="true" />
                                        {item.time}
                                    </span>
                                </div>
                                <h3 className="mt-1.5 text-sm font-bold leading-snug">{item.title}</h3>
                                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{item.body}</p>
                            </div>
                        </article>
                    ))}
                    <div className="flex items-center gap-2 rounded-2xl border border-dashed px-4 py-3 text-xs text-muted-foreground">
                        <Pin className="size-3.5 shrink-0" aria-hidden="true" />
                        Arsip pengumuman 2026 tersedia lengkap setelah login portal warga.
                    </div>
                </div>
            </div>
        </section>
    );
}

export { NewsSection, AnnouncementSection };
