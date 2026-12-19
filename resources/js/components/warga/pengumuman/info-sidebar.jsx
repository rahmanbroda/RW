import { MessageCircle, PhoneCall } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { emergencyContacts } from '@/data/landing';
import { warga } from '@/data/warga';

function InfoSidebar() {
    return (
        <div className="space-y-4">
            <section className="rounded-3xl border bg-card p-5 shadow-xs">
                <p className="flex items-center gap-1.5 text-sm font-extrabold">
                    <MessageCircle className="size-4 text-brand" aria-hidden="true" />
                    Preferensi notifikasi
                </p>
                <p className="mt-1 text-[0.8125rem] leading-relaxed text-muted-foreground">
                    Pengumuman penting dikirim ringkas ke WhatsApp {warga.phone}. Atur jenis pesan yang ingin diterima
                    dari menu Profil.
                </p>
                <div className="mt-3 space-y-1.5">
                    {[
                        { label: 'Pengumuman darurat', active: true },
                        { label: 'Tagihan iuran bulanan', active: true },
                        { label: 'Status surat pengantar', active: true },
                        { label: 'Pengingat kegiatan & ronda', active: false },
                    ].map((item) => (
                        <div
                            key={item.label}
                            className="flex items-center justify-between gap-2 rounded-xl border bg-background/60 px-3 py-2 text-[0.8125rem]"
                        >
                            <span className="font-semibold">{item.label}</span>
                            <Badge
                                className={
                                    item.active
                                        ? 'border-transparent bg-emerald-100 text-[0.75rem] text-emerald-700'
                                        : 'border-transparent bg-muted text-[0.75rem] text-muted-foreground'
                                }
                            >
                                {item.active ? 'Aktif' : 'Nonaktif'}
                            </Badge>
                        </div>
                    ))}
                </div>
            </section>

            <section className="rounded-3xl border border-red-200 bg-red-50 p-5">
                <p className="text-sm font-extrabold text-red-900">Kontak darurat lingkungan</p>
                <ul className="mt-2 space-y-1.5">
                    {emergencyContacts.slice(0, 3).map((contact) => (
                        <li key={contact.label}>
                            <a
                                href={`tel:${contact.phone.replace(/[^0-9+]/g, '')}`}
                                className="flex items-center justify-between gap-2 rounded-xl bg-white/80 px-3 py-2 text-[0.8125rem] transition-colors hover:bg-white"
                            >
                                <span>
                                    <span className="block font-bold text-red-950">{contact.label}</span>
                                    <span className="text-red-800/80">{contact.phone}</span>
                                </span>
                                <span className="grid size-7 place-items-center rounded-full bg-red-100 text-red-700">
                                    <PhoneCall className="size-3.5" aria-hidden="true" />
                                </span>
                            </a>
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    );
}

export default InfoSidebar;
