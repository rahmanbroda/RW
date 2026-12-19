import { Head } from '@inertiajs/react';
import { BadgeCheck, Database, FileSpreadsheet, Save, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import AdminRwLayout from '@/components/admin-rw/layout/admin-rw-layout';
import { PageHeader } from '@/components/warga/ui/dashboard-widgets';
import { ProfilRw, StrukturRw, preferensiAwal } from '@/components/admin-rw/pengaturan/pengaturan-panel';
import { SectionCard, InfoNote } from '@/components/admin/ui/admin-widgets';
import { Button } from '@/components/ui/button';
import Toggle from '@/components/warga/profil/toggle';
import { adminRwPengurus } from '@/data/admin-rw';

function Pengaturan() {
    const [preferensi, setPreferensi] = useState(preferensiAwal);

    const toggle = (id) => {
        setPreferensi((items) => items.map((item) => (item.id === id ? { ...item, active: !item.active } : item)));
    };

    return (
        <AdminRwLayout title="Pengaturan RW" subtitle={`${adminRwPengurus.rw} · ${adminRwPengurus.scope}`}>
            <Head title="Pengaturan RW" />

            <div className="mx-auto flex w-full max-w-6xl flex-col gap-4">
                <PageHeader
                    eyebrow="Organisasi & Akun Pengurus"
                    title="Kelola profil RW, pengurus, dan notifikasi"
                    description="Halaman ini menjadi acuan identitas RW pada kop surat, kuitansi, dan laporan ke Kelurahan. Perubahan susunan pengurus tercatat pada jejak audit."
                    action={<BadgeCheck className="size-5 text-emerald-600" aria-hidden="true" />}
                />

                <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr] lg:items-start">
                    <div className="space-y-4">
                        <ProfilRw />
                        <StrukturRw />
                    </div>
                    <div className="space-y-4">
                        <AkunPengurus />
                        <NotifikasiRw preferensi={preferensi} onToggle={toggle} />
                        <EksporPanel />
                        <section className="rounded-3xl border border-dashed bg-muted/30 p-4 text-[0.8125rem] leading-relaxed text-muted-foreground">
                            Prototipe SIWARGA: seluruh pengaturan pada halaman ini bersifat ilustratif. Data contoh
                            tersimpan di <code className="font-mono">resources/js/data/admin-rw/</code> dan belum
                            terhubung ke basis data.
                        </section>
                    </div>
                </div>
            </div>
        </AdminRwLayout>
    );
}

function AkunPengurus() {
    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs">
            <p className="text-sm font-extrabold">Akun pengurus RW</p>
            <div className="mt-3 flex items-center gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-teal-600 to-emerald-700 text-sm font-extrabold text-white">
                    {adminRwPengurus.initials}
                </span>
                <div className="min-w-0">
                    <p className="truncate text-[0.875rem] font-extrabold">{adminRwPengurus.name}</p>
                    <p className="truncate text-[0.8125rem] text-muted-foreground">
                        {adminRwPengurus.role} · {adminRwPengurus.email}
                    </p>
                </div>
            </div>
            <ul className="mt-3 space-y-1 text-[0.8125rem]">
                <li className="flex items-center justify-between gap-2">
                    <span className="text-muted-foreground">Login terakhir</span>
                    <span className="font-semibold">{adminRwPengurus.lastLogin}</span>
                </li>
                <li className="flex items-center justify-between gap-2">
                    <span className="text-muted-foreground">Cakupan akses</span>
                    <span className="font-semibold">Agregat 8 RT + kas RW</span>
                </li>
                <li className="flex items-center justify-between gap-2">
                    <span className="text-muted-foreground">WhatsApp</span>
                    <span className="font-semibold">{adminRwPengurus.phone}</span>
                </li>
            </ul>
            <div className="mt-3 grid gap-1.5 sm:grid-cols-2">
                <Button size="sm" variant="outline" className="h-8 text-[0.8125rem]">
                    Ubah kata sandi
                </Button>
                <Button size="sm" variant="ghost" className="h-8 text-[0.8125rem]">
                    Kelola sesi perangkat
                </Button>
            </div>
        </section>
    );
}

function NotifikasiRw({ preferensi, onToggle }) {
    return (
        <SectionCard title="Notifikasi WhatsApp pengurus" description="Ringkasan antrean lintas RT">
            <ul className="space-y-1.5">
                {preferensi.map((item) => (
                    <li
                        key={item.id}
                        className="flex items-start justify-between gap-2 rounded-xl border bg-background/60 px-2.5 py-2"
                    >
                        <div className="min-w-0">
                            <p className="text-[0.8125rem] font-bold">{item.label}</p>
                            <p className="text-[0.75rem] text-muted-foreground">{item.description}</p>
                        </div>
                        <Toggle active={item.active} label={item.label} onToggle={() => onToggle(item.id)} />
                    </li>
                ))}
            </ul>

            <Button size="sm" className="mt-3 h-8 w-full text-[0.8125rem]">
                <Save aria-hidden="true" />
                Simpan pengaturan
            </Button>
        </SectionCard>
    );
}

function EksporPanel() {
    return (
        <SectionCard title="Ekspor & pencadangan" description="Laporan fisik ke Kelurahan Sukamaju">
            <div className="grid gap-1.5">
                <Button size="sm" variant="outline" className="h-8 justify-start text-[0.8125rem]">
                    <FileSpreadsheet aria-hidden="true" />
                    Demografi multi-RT (Excel)
                </Button>
                <Button size="sm" variant="outline" className="h-8 justify-start text-[0.8125rem]">
                    <Database aria-hidden="true" />
                    Rekap bansos konsolidasi (Excel)
                </Button>
                <Button size="sm" variant="outline" className="h-8 justify-start text-[0.8125rem]">
                    <FileSpreadsheet aria-hidden="true" />
                    Laporan kas RW (PDF)
                </Button>
            </div>
            <InfoNote tone="emerald" className="mt-3">
                <span className="flex items-center gap-1.5">
                    <ShieldCheck className="size-3" aria-hidden="true" />
                    Ekspor memuat data agregat; NIK/KK tetap terisolasi di tingkat RT (UU PDP).
                </span>
            </InfoNote>
        </SectionCard>
    );
}

export default Pengaturan;

