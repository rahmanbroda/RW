import { useState } from 'react';
import { Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { InfoNote } from '@/components/admin/ui/admin-widgets';
import { cn } from '@/lib/utils';

const urgencyOptions = [
    { id: 'umum', label: 'Info Umum', hint: 'Informasi rutin', tone: 'border-teal-300 bg-teal-50 text-teal-900' },
    { id: 'penting', label: 'Penting', hint: 'Perlu tindakan', tone: 'border-amber-300 bg-amber-50 text-amber-900' },
    { id: 'darurat', label: 'Darurat', hint: 'Push prioritas tinggi', tone: 'border-red-300 bg-red-50 text-red-900' },
];

const targetOptions = ['Warga RT-03', 'Pengurus RT-03', 'Regu Ronda Gang Mawar', 'Ketua RT (koordinasi RW)'];

function FormPengumuman({ onKirim }) {
    const [urgency, setUrgency] = useState('umum');
    const [target, setTarget] = useState(targetOptions[0]);
    const [judul, setJudul] = useState('');
    const [isi, setIsi] = useState('');
    const [wa, setWa] = useState(true);

    const kirim = (event) => {
        event.preventDefault();

        if (!judul.trim() || !isi.trim()) {
            return;
        }

        onKirim({
            urgency,
            target,
            title: judul.trim(),
            body: isi.trim(),
            channel: wa ? ['Aplikasi', 'WhatsApp'] : ['Aplikasi'],
        });
        setJudul('');
        setIsi('');
    };

    return (
        <form onSubmit={kirim} className="rounded-3xl border bg-card p-5 shadow-xs">
            <p className="text-sm font-extrabold">Siarkan pengumuman</p>
            <p className="text-[0.875rem] text-muted-foreground">Admin RT hanya dapat mengirim ke warga RT-03</p>

            <div className="mt-3 space-y-1.5">
                <span className="text-[0.75rem] font-bold tracking-wide text-muted-foreground uppercase">Urgensi</span>
                <div className="grid gap-1.5 sm:grid-cols-3">
                    {urgencyOptions.map((item) => (
                        <button
                            key={item.id}
                            type="button"
                            onClick={() => setUrgency(item.id)}
                            aria-pressed={urgency === item.id}
                            className={cn(
                                'rounded-xl border px-2.5 py-2 text-left transition-all',
                                urgency === item.id
                                    ? `${item.tone} ring-2 ring-brand/30 ring-offset-1`
                                    : 'bg-background/60',
                            )}
                        >
                            <span className="block text-[0.8125rem] font-extrabold">{item.label}</span>
                            <span className="block text-[0.75rem] opacity-75">{item.hint}</span>
                        </button>
                    ))}
                </div>
            </div>

            <div className="mt-3 space-y-2">
                <label className="block">
                    <span className="text-[0.75rem] font-bold tracking-wide text-muted-foreground uppercase">
                        Target penerima
                    </span>
                    <select
                        value={target}
                        onChange={(event) => setTarget(event.target.value)}
                        className="mt-1 h-9 w-full rounded-md border border-input bg-card px-2.5 text-xs outline-none focus-visible:border-ring"
                    >
                        {targetOptions.map((item) => (
                            <option key={item}>{item}</option>
                        ))}
                    </select>
                </label>

                <label className="block">
                    <span className="text-[0.75rem] font-bold tracking-wide text-muted-foreground uppercase">Judul</span>
                    <input
                        value={judul}
                        onChange={(event) => setJudul(event.target.value)}
                        placeholder="Contoh: Kerja bakti Minggu pagi"
                        className="mt-1 h-9 w-full rounded-md border border-input bg-card px-2.5 text-xs outline-none placeholder:text-muted-foreground/70 focus-visible:border-ring"
                    />
                </label>

                <label className="block">
                    <span className="text-[0.75rem] font-bold tracking-wide text-muted-foreground uppercase">
                        Isi pengumuman
                    </span>
                    <textarea
                        rows={4}
                        value={isi}
                        onChange={(event) => setIsi(event.target.value)}
                        placeholder="Tuliskan informasi lengkap: waktu, lokasi, dan hal yang perlu disiapkan warga."
                        className="mt-1 w-full rounded-md border border-input bg-card px-2.5 py-2 text-xs outline-none placeholder:text-muted-foreground/70 focus-visible:border-ring"
                    />
                </label>

                <label className="flex items-center gap-2 rounded-xl border bg-background/60 px-3 py-2 text-[0.8125rem]">
                    <input
                        type="checkbox"
                        checked={wa}
                        onChange={(event) => setWa(event.target.checked)}
                        className="size-3.5 accent-teal-700"
                    />
                    Kirim ringkasan melalui WhatsApp Gateway
                </label>
            </div>

            <Button type="submit" size="sm" className="mt-3 w-full">
                <Send aria-hidden="true" />
                Siarkan sekarang
            </Button>

            <InfoNote className="mt-2">
                Pengumuman berurgensi <span className="font-bold">Darurat</span> memicu push notification prioritas
                tinggi dan ditandai merah pada portal warga.
            </InfoNote>
        </form>
    );
}

export default FormPengumuman;
