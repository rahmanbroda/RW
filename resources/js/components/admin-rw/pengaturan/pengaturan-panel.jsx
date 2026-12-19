import { PhoneCall } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { InfoNote, SectionCard } from '@/components/admin/ui/admin-widgets';
import { rwPengurusInti, rwProfil, rwSeksi } from '@/data/admin-rw';

function ProfilRw() {
    return (
        <SectionCard title="Profil wilayah RW" description="Acuan kop surat, kuitansi, dan laporan resmi">
            <dl className="grid gap-2 text-[0.8125rem] sm:grid-cols-2">
                {[
                    ['Nama RW', rwProfil.name],
                    ['Tahun berdiri', rwProfil.established],
                    ['Kelurahan', rwProfil.kelurahan],
                    ['Kecamatan', rwProfil.kecamatan],
                    ['Kota', rwProfil.kota],
                    ['Jumlah RT', `${rwProfil.totalRt} RT`],
                    ['Sekretariat', rwProfil.sekretariat],
                    ['Jam layanan', rwProfil.layanan],
                ].map(([label, value]) => (
                    <div key={label} className="rounded-xl border bg-background/60 px-2.5 py-2">
                        <dt className="text-[0.75rem] tracking-wide text-muted-foreground uppercase">{label}</dt>
                        <dd className="font-semibold">{value}</dd>
                    </div>
                ))}
            </dl>

            <div className="mt-3 grid grid-cols-2 gap-2 text-center sm:grid-cols-4">
                {[
                    ['RT', rwProfil.totalRt],
                    ['KK', rwProfil.totalKk],
                    ['Jiwa', rwProfil.totalJiwa],
                    ['Rumah', rwProfil.totalRumah],
                ].map(([label, value]) => (
                    <div key={label} className="rounded-xl border bg-background/60 p-2">
                        <p className="text-[0.875rem] font-extrabold tabular-nums">{value}</p>
                        <p className="text-[0.75rem] text-muted-foreground">{label}</p>
                    </div>
                ))}
            </div>

            <div className="mt-3 rounded-xl border bg-card p-2.5">
                <p className="text-[0.8125rem] font-bold">Rekening kas RW</p>
                <p className="mt-0.5 text-[0.8125rem] text-muted-foreground">
                    {rwProfil.bank.nama} {rwProfil.bank.nomor} · {rwProfil.bank.atasNama}
                </p>
            </div>

            <InfoNote className="mt-3">
                Perubahan nama atau kode RW hanya dapat dilakukan oleh Kelurahan. RW dapat menyesuaikan sekretariat dan
                jam layanan.
            </InfoNote>
        </SectionCard>
    );
}

function StrukturRw() {
    return (
        <SectionCard title="Susunan pengurus RW" description="Periode 2025–2028">
            <p className="text-[0.75rem] font-bold tracking-wide text-muted-foreground uppercase">Pengurus inti</p>
            <ul className="mt-1 divide-y">
                {rwPengurusInti.map((person) => (
                    <li key={person.role} className="flex items-center gap-2.5 py-2">
                        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-teal-600 to-emerald-700 text-[0.8125rem] font-extrabold text-white">
                            {person.initials}
                        </span>
                        <div className="min-w-0 flex-1">
                            <p className="truncate text-[0.875rem] font-bold">{person.name}</p>
                            <p className="truncate text-[0.75rem] text-muted-foreground">{person.role}</p>
                        </div>
                        <a
                            href={`https://wa.me/${person.phone.replace(/[^0-9]/g, '').replace(/^0/, '62')}`}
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

            <p className="mt-3 text-[0.75rem] font-bold tracking-wide text-muted-foreground uppercase">
                Seksi &amp; koordinator
            </p>
            <ul className="mt-1 space-y-1">
                {rwSeksi.map((seksi) => (
                    <li
                        key={seksi.name}
                        className="flex items-center justify-between gap-2 rounded-lg border bg-background/60 px-2 py-1.5 text-[0.8125rem]"
                    >
                        <span className="min-w-0">
                            <span className="block truncate font-semibold">{seksi.name}</span>
                            <span className="block truncate text-[0.75rem] text-muted-foreground">
                                {seksi.coordinator}
                            </span>
                        </span>
                        <span className="shrink-0 text-[0.75rem] text-muted-foreground">{seksi.phone}</span>
                    </li>
                ))}
            </ul>

            <Button size="sm" variant="outline" className="mt-3 h-8 w-full text-[0.8125rem]">
                Ubah susunan pengurus
            </Button>
        </SectionCard>
    );
}

const preferensiAwal = [
    {
        id: 'setoran',
        label: 'Setoran iuran RT',
        description: 'Notifikasi saat kas RT menyetor iuran terpadu.',
        active: true,
    },
    {
        id: 'surat',
        label: 'Surat menunggu pengesahan',
        description: 'Ringkasan antrean surat dari 8 RT.',
        active: true,
    },
    {
        id: 'bansos',
        label: 'Rekap usulan bansos',
        description: 'Pemberitahuan usulan baru dari pengurus RT.',
        active: true,
    },
    {
        id: 'aduan',
        label: 'Aduan lintas RT',
        description: 'Aduan yang dilimpahkan RT ke RW.',
        active: false,
    },
];

export { ProfilRw, StrukturRw, preferensiAwal };

