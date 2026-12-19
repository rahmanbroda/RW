import { Head } from '@inertiajs/react';
import { BadgeCheck, Bell, LockKeyhole, ShieldCheck, Smartphone } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import WargaLayout from '@/components/warga/layout/warga-layout';
import { PageHeader } from '@/components/warga/ui/dashboard-widgets';
import ProfilAkun from '@/components/warga/profil/profil-akun';
import PengaturanNotifikasi from '@/components/warga/profil/pengaturan-notifikasi';
import KeamananAkun from '@/components/warga/profil/keamanan-akun';
import { warga } from '@/data/warga';

function Profil() {
    return (
        <WargaLayout title="Profil & Keamanan" subtitle={`${warga.rt} · Warga`}>
            <Head title="Profil & Keamanan" />

            <div className="mx-auto flex w-full max-w-6xl flex-col gap-4">
                <PageHeader
                    eyebrow="Akun Warga"
                    title="Kelola data akun & preferensi"
                    description="Perbarui kontak, atur jenis notifikasi WhatsApp, dan kelola keamanan akun. Perubahan data kependudukan dilakukan melalui menu Data Keluarga agar diverifikasi RT."
                    action={
                        <Badge className="border-transparent bg-emerald-100 text-[0.8125rem] text-emerald-700">
                            <BadgeCheck className="size-3" aria-hidden="true" />
                            Akun terverifikasi
                        </Badge>
                    }
                />

                <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                    <div className="rounded-2xl border bg-card p-4 shadow-xs">
                        <Smartphone className="size-4 text-brand" aria-hidden="true" />
                        <p className="mt-2 text-[0.875rem] font-bold">{warga.phone}</p>
                        <p className="text-[0.8125rem] text-muted-foreground">WhatsApp terdaftar</p>
                    </div>
                    <div className="rounded-2xl border bg-card p-4 shadow-xs">
                        <Bell className="size-4 text-amber-600" aria-hidden="true" />
                        <p className="mt-2 text-[0.875rem] font-bold">3 jenis notifikasi</p>
                        <p className="text-[0.8125rem] text-muted-foreground">aktif via WhatsApp</p>
                    </div>
                    <div className="rounded-2xl border bg-card p-4 shadow-xs">
                        <LockKeyhole className="size-4 text-sky-600" aria-hidden="true" />
                        <p className="mt-2 text-[0.875rem] font-bold">Kata sandi kuat</p>
                        <p className="text-[0.8125rem] text-muted-foreground">terakhir diubah 3 Nov 2026</p>
                    </div>
                    <div className="rounded-2xl border bg-card p-4 shadow-xs">
                        <ShieldCheck className="size-4 text-emerald-600" aria-hidden="true" />
                        <p className="mt-2 text-[0.875rem] font-bold">Data terenkripsi</p>
                        <p className="text-[0.8125rem] text-muted-foreground">sesuai UU PDP</p>
                    </div>
                </div>

                <div className="grid gap-4 lg:grid-cols-[1fr_1.3fr] lg:items-start">
                    <ProfilAkun />
                    <div className="space-y-4">
                        <PengaturanNotifikasi />
                        <KeamananAkun />
                    </div>
                </div>
            </div>
        </WargaLayout>
    );
}

export default Profil;
