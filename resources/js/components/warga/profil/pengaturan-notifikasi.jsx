import { useState } from 'react';
import { BellRing, CheckCircle2, MessageCircle, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Toggle, { preferensiAwal } from '@/components/warga/profil/toggle';
import { warga } from '@/data/warga';

function PengaturanNotifikasi() {
    const [items, setItems] = useState(preferensiAwal);
    const [saved, setSaved] = useState(false);
    const [phone, setPhone] = useState(warga.phone);

    const toggle = (id) => {
        setItems((prev) => prev.map((item) => (item.id === id ? { ...item, active: !item.active } : item)));
        setSaved(false);
    };

    return (
        <div className="space-y-4">
            <section className="rounded-3xl border bg-card p-5 shadow-xs">
                <p className="flex items-center gap-1.5 text-sm font-extrabold">
                    <MessageCircle className="size-4 text-brand" aria-hidden="true" />
                    Nomor WhatsApp aktif
                </p>
                <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                    <input
                        type="tel"
                        value={phone}
                        onChange={(event) => {
                            setPhone(event.target.value);
                            setSaved(false);
                        }}
                        aria-label="Nomor WhatsApp"
                        className="h-9 flex-1 rounded-md border border-input bg-transparent px-2.5 text-xs shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/30"
                    />
                    <Button size="sm" className="sm:w-auto" onClick={() => setSaved(true)}>
                        <Save aria-hidden="true" />
                        Simpan
                    </Button>
                </div>
                <p className="mt-1.5 text-[0.8125rem] text-muted-foreground">
                    Nomor diverifikasi melalui kode OTP WhatsApp saat diubah.
                </p>
            </section>

            <section className="rounded-3xl border bg-card p-5 shadow-xs">
                <p className="flex items-center gap-1.5 text-sm font-extrabold">
                    <BellRing className="size-4 text-amber-600" aria-hidden="true" />
                    Preferensi notifikasi
                </p>
                <ul className="mt-3 space-y-2">
                    {items.map((item) => (
                        <li
                            key={item.id}
                            className="flex items-start justify-between gap-3 rounded-xl border bg-background/60 px-3 py-2"
                        >
                            <div className="min-w-0">
                                <p className="text-[0.875rem] font-bold">{item.label}</p>
                                <p className="text-[0.75rem] leading-snug text-muted-foreground">{item.description}</p>
                            </div>
                            <Toggle active={item.active} onToggle={() => toggle(item.id)} label={item.label} />
                        </li>
                    ))}
                </ul>
                {saved ? (
                    <p
                        role="status"
                        className="mt-2 flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-[0.8125rem] text-emerald-900"
                    >
                        <CheckCircle2 className="size-3.5 shrink-0" aria-hidden="true" />
                        Prototipe: preferensi tersimpan lokal dan belum dikirim ke server.
                    </p>
                ) : null}
            </section>
        </div>
    );
}

export default PengaturanNotifikasi;
