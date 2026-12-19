import { Badge } from '@/components/ui/badge';
import { maskNik } from '@/lib/utils';
import { keluarga } from '@/data/warga';

const relationTone = {
    'Kepala Keluarga': 'bg-brand-soft text-brand',
    Istri: 'bg-rose-100 text-rose-700',
    Anak: 'bg-sky-100 text-sky-700',
    Ibu: 'bg-amber-100 text-amber-700',
};

function AnggotaTable() {
    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs">
            <div className="flex items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-extrabold">Anggota keluarga</p>
                    <p className="text-[0.875rem] text-muted-foreground">Data aktif per Desember 2026</p>
                </div>
                <Badge variant="secondary" className="text-[0.8125rem]">
                    {keluarga.length} orang
                </Badge>
            </div>

            <ul className="mt-3 divide-y">
                {keluarga.map((member) => (
                    <li key={member.id} className="flex flex-wrap items-center gap-3 py-3">
                        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-teal-600 to-emerald-700 text-[0.8125rem] font-extrabold text-white">
                            {member.name
                                .split(' ')
                                .slice(0, 2)
                                .map((part) => part[0])
                                .join('')}
                        </span>
                        <div className="min-w-0 flex-1">
                            <p className="flex items-center gap-1.5 text-[0.875rem] font-bold">
                                <span className="truncate">{member.name}</span>
                                {member.me ? (
                                    <span className="rounded-full bg-brand-soft px-1.5 py-0.5 text-[0.75rem] font-extrabold text-brand">
                                        Anda
                                    </span>
                                ) : null}
                            </p>
                            <p className="truncate font-mono text-[0.8125rem] text-muted-foreground">
                                NIK {maskNik(member.nik)}
                            </p>
                            <p className="truncate text-[0.8125rem] text-muted-foreground">
                                {member.birth} · {member.occupation}
                            </p>
                            <p className="truncate text-[0.8125rem] text-muted-foreground">
                                {member.religion} · {member.maritalStatus} · {member.residenceStatus}
                            </p>
                        </div>
                        <Badge
                            className={`border-transparent text-[0.75rem] ${
                                relationTone[member.relation] ?? 'bg-muted text-muted-foreground'
                            }`}
                        >
                            {member.relation}
                        </Badge>
                        <div className="text-right">
                            <p className="text-[0.8125rem] font-bold tabular-nums">{member.age} th</p>
                            <p className="text-[0.75rem] text-emerald-700">{member.status}</p>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default AnggotaTable;
