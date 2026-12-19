import { Head } from '@inertiajs/react';
import { BadgeCheck, Database, FileSpreadsheet, ShieldCheck } from 'lucide-react';
import AdminLayout from '@/components/admin/layout/admin-layout';
import { PageHeader } from '@/components/warga/ui/dashboard-widgets';
import { NotifikasiPanel, ProfilWilayah, StrukturPengurus } from '@/components/admin/pengaturan/pengaturan-panel';
import { InfoNote, SectionCard } from '@/components/admin/ui/admin-widgets';
import { Button } from '@/components/ui/button';
import { adminPengurus } from '@/data/admin';

function Pengaturan() {
    return (
        <AdminLayout title="Pengaturan RT" subtitle={`${adminPengurus.rt} · ${adminPengurus.rw}`}>
            <Head title="Pengaturan RT" />

            <div className="mx-auto flex w-full max-w-6xl flex-col gap-4">
                <PageHeader
                    eyebrow="Wilayah & Akun Pengurus"
                    title="Atur profil RT, pengurus, dan notifikasi"
                    description="Halaman ini menjadi acuan identitas RT-03 pada kop surat, kuitansi, dan laporan. Perubahan susunan pengurus tercatat pada jejak audit."
                    action={<BadgeCheck className="size-5 text-emerald-600" aria-hidden="true" />}
                />

                <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr] lg:items-start">
                    <div className="space-y-4">
                        <ProfilWilayah />
                        <StrukturPengurus />
                    </div>
                    <div className="space-y-4">
                        <AkunPengurus />
                        <NotifikasiPanel />
                        <EksporPanel />
                        <section className="rounded-3xl border border-dashed bg-muted/30 p-4 text-[0.8125rem] leading-relaxed text-muted-foreground">
                            Prototipe SIWARGA: seluruh pengaturan pada halaman ini bersifat ilustratif. Data contoh
                            tersimpan di <code className="font-mono">resources/js/data/admin/</code> dan belum
                            terhubung ke basis data. Wilayah RT-03 dipakai sebagai contoh isolasi data antar-RT.
                        </section>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}

function AkunPengurus() {
    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs">
            <p className="text-sm font-extrabold">Akun pengurus</p>
            <div className="mt-3 flex items-center gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-teal-600 to-emerald-700 text-sm font-extrabold text-white">
                    {adminPengurus.initials}
                </span>
                <div className="min-w-0">
                    <p className="truncate text-[0.875rem] font-extrabold">{adminPengurus.name}</p>
                    <p className="truncate text-[0.8125rem] text-muted-foreground">
                        {adminPengurus.role} {adminPengurus.rt} · {adminPengurus.email}
                    </p>
                </div>
            </div>
            <ul className="mt-3 space-y-1 text-[0.8125rem]">
                <li className="flex items-center justify-between gap-2">
                    <span className="text-muted-foreground">Login terakhir</span>
                    <span className="font-semibold">{adminPengurus.lastLogin}</span>
                </li>
                <li className="flex items-center justify-between gap-2">
                    <span className="text-muted-foreground">Cakupan akses</span>
                    <span className="font-semibold">{adminPengurus.rt} saja (terisolasi)</span>
                </li>
                <li className="flex items-center justify-between gap-2">
                    <span className="text-muted-foreground">WhatsApp</span>
                    <span className="font-semibold">{adminPengurus.phone}</span>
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

function EksporPanel() {
    return (
        <SectionCard title="Ekspor & pencadangan" description="Persyaratan laporan fisik ke kelurahan">
            <div className="grid gap-1.5">
                <Button size="sm" variant="outline" className="h-8 justify-start text-[0.8125rem]">
                    <FileSpreadsheet aria-hidden="true" />
                    Ekspor kependudukan (Excel)
                </Button>
                <Button size="sm" variant="outline" className="h-8 justify-start text-[0.8125rem]">
                    <Database aria-hidden="true" />
                    Ekspor rekap bansos (Excel)
                </Button>
                <Button size="sm" variant="outline" className="h-8 justify-start text-[0.8125rem]">
                    <FileSpreadsheet aria-hidden="true" />
                    Laporan keuangan (PDF)
                </Button>
            </div>
            <InfoNote tone="emerald" className="mt-3">
                <span className="flex items-center gap-1.5">
                    <ShieldCheck className="size-3" aria-hidden="true" />
                    NIK dan nomor KK dienkripsi pada basis data (UU PDP). Ekspor memerlukan persetujuan Ketua RT.
                </span>
            </InfoNote>
        </SectionCard>
    );
}

export default Pengaturan;
