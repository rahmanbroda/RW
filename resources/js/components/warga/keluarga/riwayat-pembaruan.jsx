import { FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/warga/ui/dashboard-widgets';
import { pembaruanData } from '@/data/warga';

function RiwayatPembaruan() {
    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs">
            <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-extrabold">Riwayat pengajuan</p>
                <Button variant="ghost" size="sm" className="h-7 px-2 text-[0.8125rem]">
                    <FileText aria-hidden="true" />
                    Ekspor
                </Button>
            </div>
            <ul className="mt-3 divide-y">
                {pembaruanData.map((item) => (
                    <li key={item.id} className="py-2.5">
                        <div className="flex flex-wrap items-center gap-2">
                            <p className="text-[0.875rem] font-bold">{item.jenis}</p>
                            <StatusBadge status={item.status} />
                            <span className="ml-auto text-[0.8125rem] text-muted-foreground">{item.diajukan}</span>
                        </div>
                        <p className="mt-0.5 text-[0.8125rem] text-muted-foreground">
                            {item.subjek} · {item.id} · {item.lampiran}
                        </p>
                        <p className="mt-0.5 text-[0.8125rem] text-foreground/70">{item.catatan}</p>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default RiwayatPembaruan;
