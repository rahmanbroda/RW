import { useState } from 'react';
import { PhoneCall, Save } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { InfoNote, SectionCard } from '@/components/admin/ui/admin-widgets';
import Toggle from '@/components/warga/profil/toggle';
import { adminNotifikasiWa, adminPengurusRt, adminRtProfile } from '@/data/admin';

function ProfilWilayah() {
    return (
        <SectionCard title="Profil wilayah RT" description="Data acuan seluruh modul kependudukan & keuangan">
            <dl className="grid gap-2 text-[0.8125rem] sm:grid-cols-2">
                {[
                    ['Kode RT', adminRtProfile.code],
                    ['Nama wilayah', `${adminRtProfile.name} · Gang Mawar`],
                    ['RW induk', adminRtProfile.rw],
                    ['Kelurahan', adminRtProfile.kelurahan],
                    ['Kecamatan', adminRtProfile.kecamatan],
                    ['Kota', adminRtProfile.kota],
                    ['Sekretariat', adminRtProfile.sekretariat],
                    ['Jam layanan', adminRtProfile.layanan],
                ].map(([label, value]) => (
                    <div key={label} className="rounded-xl border bg-background/60 px-2.5 py-2">
                        <dt className="text-[0.75rem] tracking-wide text-muted-foreground uppercase">{label}</dt>
                        <dd className="font-semibold">{value}</dd>
                    </div>
                ))}
            </dl>

            <div className="mt-3">
                <p className="text-[0.75rem] font-bold tracking-wide text-muted-foreground uppercase">
                    Wilayah cakupan
                </p>
                <div className="mt-1 flex flex-wrap gap-1.5">
                    {adminRtProfile.wilayah.map((item) => (
                        <Badge key={item} variant="soft" className="text-[0.75rem]">
                            {item}
                        </Badge>
                    ))}
                </div>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                {[
                    ['KK', adminRtProfile.totalKK],
                    ['Jiwa', adminRtProfile.totalJiwa],
                    ['Rumah', adminRtProfile.totalRumah],
                ].map(([label, value]) => (
                    <div key={label} className="rounded-xl border bg-background/60 p-2">
                        <p className="text-[0.875rem] font-extrabold tabular-nums">{value}</p>
                        <p className="text-[0.75rem] text-muted-foreground">{label}</p>
                    </div>
                ))}
            </div>

            <InfoNote className="mt-3">
                Perubahan data wilayah hanya dapat dilakukan Admin RW. Hubungi Sekretariat RW 05 bila terdapat
                pemekaran atau perubahan kode RT.
            </InfoNote>
        </SectionCard>
    );
}

function StrukturPengurus() {
    return (
        <SectionCard title="Susunan pengurus RT-03" description="Periode 2025–2028">
            <ul className="divide-y">
                {adminPengurusRt.map((person) => (
                    <li key={person.role} className="flex items-center gap-2.5 py-2">
                        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-teal-600 to-emerald-700 text-[0.8125rem] font-extrabold text-white">
                            {person.name
                                .split(' ')
                                .slice(0, 2)
                                .map((part) => part[0])
                                .join('')}
                        </span>
                        <div className="min-w-0 flex-1">
                            <p className="truncate text-[0.875rem] font-bold">{person.name}</p>
                            <p className="truncate text-[0.75rem] text-muted-foreground">{person.role}</p>
                        </div>
                        <a
                            href={`https://wa.me/${person.wa}`}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-1 rounded-full bg-brand-soft px-2 py-1 text-[0.75rem] font-bold text-brand"
                        >
                            <PhoneCall className="size-2.5" aria-hidden="true" />
                            {person.phone}
                        </a>
                    </li>
                ))}
            </ul>
            <Button size="sm" variant="outline" className="mt-3 h-8 w-full text-[0.8125rem]">
                Ubah susunan pengurus
            </Button>
        </SectionCard>
    );
}

function NotifikasiPanel() {
    const [rows, setRows] = useState(adminNotifikasiWa);

    const toggle = (id) => {
        setRows((items) => items.map((item) => (item.id === id ? { ...item, active: !item.active } : item)));
    };

    return (
        <SectionCard title="Notifikasi WhatsApp pengurus" description="Ringkasan antrean disimpan ke perangkat">
            <ul className="space-y-1.5">
                {rows.map((item) => (
                    <li
                        key={item.id}
                        className="flex items-start justify-between gap-2 rounded-xl border bg-background/60 px-2.5 py-2"
                    >
                        <div className="min-w-0">
                            <p className="text-[0.8125rem] font-bold">{item.label}</p>
                            <p className="text-[0.75rem] text-muted-foreground">{item.description}</p>
                        </div>
                        <Toggle active={item.active} label={item.label} onToggle={() => toggle(item.id)} />
                    </li>
                ))}
            </ul>

            <div className="mt-3 rounded-xl border bg-card p-2.5">
                <p className="text-[0.8125rem] font-bold">Rekening kas RT</p>
                <p className="mt-0.5 text-[0.8125rem] text-muted-foreground">
                    {adminRtProfile.bank.nama} {adminRtProfile.bank.nomor} · {adminRtProfile.bank.atasNama}
                </p>
            </div>

            <Button size="sm" className="mt-3 h-8 w-full text-[0.8125rem]">
                <Save aria-hidden="true" />
                Simpan pengaturan
            </Button>
        </SectionCard>
    );
}

export { ProfilWilayah, StrukturPengurus, NotifikasiPanel };

