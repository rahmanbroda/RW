import SuratItem from '@/components/warga/surat/surat-item';
import { suratList } from '@/data/warga';

function DaftarSurat() {
    const proses = suratList.filter((item) => item.status !== 'selesai' && item.status !== 'ditolak');
    const riwayat = suratList.filter((item) => item.status === 'selesai' || item.status === 'ditolak');

    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs">
            <div className="flex items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-extrabold">Pengajuan saya</p>
                    <p className="text-[0.875rem] text-muted-foreground">Klik untuk melihat alur berjenjang</p>
                </div>
                <span className="rounded-full bg-muted px-2 py-0.5 text-[0.8125rem] font-bold text-muted-foreground">
                    {suratList.length} pengajuan
                </span>
            </div>

            <p className="mt-4 text-[0.8125rem] font-bold tracking-wide text-muted-foreground uppercase">Sedang diproses</p>
            <ul className="mt-1.5 space-y-2">
                {proses.map((surat) => (
                    <SuratItem key={surat.id} surat={surat} defaultOpen />
                ))}
            </ul>

            <p className="mt-4 text-[0.8125rem] font-bold tracking-wide text-muted-foreground uppercase">Riwayat</p>
            <ul className="mt-1.5 space-y-2">
                {riwayat.map((surat) => (
                    <SuratItem key={surat.id} surat={surat} />
                ))}
            </ul>
        </section>
    );
}

export default DaftarSurat;
