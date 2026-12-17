import { cn } from '@/lib/utils';

export const preferensiAwal = [
    {
        id: 'darurat',
        label: 'Pengumuman darurat & penting',
        description: 'Notifikasi prioritas tinggi via WhatsApp.',
        active: true,
    },
    {
        id: 'iuran',
        label: 'Tagihan iuran bulanan',
        description: 'Ringkasan tagihan tanggal 1 setiap bulan.',
        active: true,
    },
    {
        id: 'surat',
        label: 'Status surat pengantar',
        description: 'Info saat diverifikasi RT atau disahkan RW.',
        active: true,
    },
    {
        id: 'kegiatan',
        label: 'Pengingat kegiatan & ronda',
        description: 'Pengingat H-1 jadwal ronda dan agenda RT/RW.',
        active: false,
    },
];

function Toggle({ active, onToggle, label }) {
    return (
        <button
            type="button"
            role="switch"
            aria-checked={active}
            aria-label={label}
            onClick={onToggle}
            className={cn(
                'relative h-5 w-9 shrink-0 rounded-full transition-colors',
                active ? 'bg-brand' : 'bg-muted-foreground/30',
            )}
        >
            <span
                aria-hidden="true"
                className={cn(
                    'absolute top-0.5 size-4 rounded-full bg-white shadow-sm transition-all',
                    active ? 'left-[1.15rem]' : 'left-0.5',
                )}
            />
        </button>
    );
}

export default Toggle;
