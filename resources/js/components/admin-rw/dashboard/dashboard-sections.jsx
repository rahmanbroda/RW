import { Link } from '@inertiajs/react';
import { BadgeCheck, Building2, FileSignature, ShieldCheck, Users, Wallet } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { StatTile } from '@/components/warga/ui/dashboard-widgets';
import { formatNumber } from '@/lib/utils';
import { adminRwPengurus, bansosRwRingkas, iuranRwRingkas, rwRingkasan, suratRwRingkas } from '@/data/admin-rw';

function RwGreeting() {
    return (
        <section className="relative overflow-hidden rounded-3xl border bg-gradient-to-br from-teal-900 via-teal-800 to-emerald-900 p-5 text-white shadow-lg shadow-teal-900/20 sm:p-7">
            <div aria-hidden="true" className="absolute inset-0 bg-grid-soft opacity-15" />
            <div aria-hidden="true" className="absolute -top-20 -right-16 size-56 rounded-full bg-emerald-400/20 blur-3xl" />

            <div className="relative">
                <Badge className="border-white/25 bg-white/15 text-emerald-50 backdrop-blur" variant="outline">
                    <span className="size-1.5 rounded-full bg-emerald-300" />
                    {adminRwPengurus.role} · {adminRwPengurus.rw}
                </Badge>
                <h2 className="mt-3 text-xl leading-snug font-extrabold sm:text-2xl">
                    Selamat pagi, {adminRwPengurus.name.split(' ')[0]} 👋
                </h2>
                <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-emerald-50/85 sm:text-sm">
                    {rwRingkasan.suratMenunggu} surat menunggu pengesahan RW dan {rwRingkasan.setoranKurang} RT belum
                    melunasi setoran iuran terpadu. Konsolidasi bansos tahap 1 juga menunggu keputusan.
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                    <Badge className="border-white/20 bg-white/10 text-emerald-50" variant="outline">
                        <BadgeCheck className="size-3" aria-hidden="true" />
                        {adminRwPengurus.scope}
                    </Badge>
                    <Badge className="border-white/20 bg-white/10 text-emerald-50" variant="outline">
                        <ShieldCheck className="size-3" aria-hidden="true" />
                        Akses agregat 8 RT
                    </Badge>
                    <Badge className="border-white/20 bg-white/10 text-emerald-50" variant="outline">
                        <Building2 className="size-3" aria-hidden="true" />
                        {adminRwPengurus.kelurahan}
                    </Badge>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {[
                        { label: 'Sahkan surat', icon: FileSignature, href: '/admin-rw/surat' },
                        { label: 'Cek setoran RT', icon: Wallet, href: '/admin-rw/iuran' },
                        { label: 'Demografi', icon: Users, href: '/admin-rw/kependudukan' },
                        { label: 'Master RT', icon: Building2, href: '/admin-rw/rt' },
                    ].map((action) => (
                        <Button
                            key={action.label}
                            asChild
                            variant="outline"
                            className="h-auto justify-start gap-2 border-white/20 bg-white/10 px-3 py-2.5 text-left text-[0.875rem] font-bold text-white hover:bg-white/20 hover:text-white"
                        >
                            <Link href={action.href}>
                                <action.icon className="size-4 shrink-0" aria-hidden="true" />
                                <span className="truncate">{action.label}</span>
                            </Link>
                        </Button>
                    ))}
                </div>
            </div>
        </section>
    );
}

function RwQuickStats() {
    return (
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <StatTile
                icon={FileSignature}
                label="Surat menunggu pengesahan"
                value={suratRwRingkas.menungguRw}
                hint="antrean RW"
                tone="violet"
            />
            <StatTile
                icon={Wallet}
                label="RT belum lunas setoran"
                value={iuranRwRingkas.rtBelum}
                hint="dari 8 RT"
                tone="amber"
            />
            <StatTile
                icon={Users}
                label="Usulan bansos masuk"
                value={formatNumber(bansosRwRingkas.totalUsulan)}
                hint={`${bansosRwRingkas.totalKuota} kuota`}
                tone="brand"
            />
            <StatTile
                icon={Building2}
                label="Agenda lintas RT"
                value={rwRingkasan.agendaMendatang}
                hint="mendatang"
                tone="sky"
            />
        </div>
    );
}

export { RwGreeting, RwQuickStats };
