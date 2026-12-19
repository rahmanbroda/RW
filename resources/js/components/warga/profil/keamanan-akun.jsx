import { KeyRound, LogOut, ShieldCheck, UserPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';

const rows = [
    { icon: KeyRound, label: 'Ubah kata sandi', hint: 'Terakhir 3 Nov 2026' },
    { icon: UserPlus, label: 'Tambah anggota keluarga', hint: 'Tautkan akun anggota' },
    { icon: ShieldCheck, label: 'Riwayat perangkat', hint: '2 perangkat aktif' },
];

function KeamananAkun() {
    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs">
            <p className="flex items-center gap-1.5 text-sm font-extrabold">
                <KeyRound className="size-4 text-sky-600" aria-hidden="true" />
                Keamanan akun
            </p>
            <ul className="mt-2 divide-y">
                {rows.map((row) => (
                    <li key={row.label}>
                        <button
                            type="button"
                            className="flex w-full items-center gap-2.5 py-2.5 text-left transition-colors hover:text-brand"
                        >
                            <row.icon className="size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
                            <span className="flex-1 text-[0.875rem] font-bold">{row.label}</span>
                            <span className="text-[0.75rem] text-muted-foreground">{row.hint}</span>
                        </button>
                    </li>
                ))}
            </ul>
            <Button variant="outline" size="sm" className="mt-2 w-full text-destructive" asChild>
                <a href="/">
                    <LogOut aria-hidden="true" />
                    Keluar dari portal
                </a>
            </Button>
        </section>
    );
}

export default KeamananAkun;
