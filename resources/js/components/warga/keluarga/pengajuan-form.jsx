import { useState } from 'react';
import { Plus, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { keluarga, warga } from '@/data/warga';

const opsiJenis = [
    'Kelahiran',
    'Pindah masuk',
    'Pindah keluar',
    'Perubahan pekerjaan',
    'Perubahan status perkawinan',
    'Kematian',
];

function PengajuanForm() {
    const [submitted, setSubmitted] = useState(false);

    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs">
            <p className="text-sm font-extrabold">Ajukan pembaruan data</p>
            <p className="mt-0.5 text-[0.875rem] text-muted-foreground">
                Perubahan aktif setelah diverifikasi Ketua {warga.rt}.
            </p>

            <form
                className="mt-4 space-y-3"
                onSubmit={(event) => {
                    event.preventDefault();
                    setSubmitted(true);
                }}
            >
                <div className="space-y-1">
                    <label htmlFor="jenis-pembaruan" className="text-[0.8125rem] font-bold text-foreground/80">
                        Jenis pembaruan
                    </label>
                    <select
                        id="jenis-pembaruan"
                        className="h-9 w-full rounded-md border border-input bg-transparent px-2.5 text-xs shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/30"
                        defaultValue="Kelahiran"
                    >
                        {opsiJenis.map((option) => (
                            <option key={option}>{option}</option>
                        ))}
                    </select>
                </div>

                <div className="space-y-1">
                    <label htmlFor="anggota-pembaruan" className="text-[0.8125rem] font-bold text-foreground/80">
                        Anggota keluarga
                    </label>
                    <select
                        id="anggota-pembaruan"
                        className="h-9 w-full rounded-md border border-input bg-transparent px-2.5 text-xs shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/30"
                    >
                        {keluarga.map((member) => (
                            <option key={member.id}>{member.name}</option>
                        ))}
                    </select>
                </div>

                <div className="space-y-1">
                    <label htmlFor="catatan-pembaruan" className="text-[0.8125rem] font-bold text-foreground/80">
                        Keterangan perubahan
                    </label>
                    <textarea
                        id="catatan-pembaruan"
                        rows={3}
                        placeholder="Contoh: perubahan pekerjaan dari staf admin menjadi supervisor."
                        className="w-full rounded-md border border-input bg-transparent px-2.5 py-2 text-xs shadow-xs outline-none placeholder:text-muted-foreground/70 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/30"
                    />
                </div>

                <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed bg-background/60 px-3 py-2.5 text-[0.8125rem] text-muted-foreground">
                    <Upload className="size-3.5 shrink-0" aria-hidden="true" />
                    Unggah foto KTP / KK (JPG, PNG, maks. 2 MB)
                    <input type="file" className="sr-only" accept="image/*,.pdf" />
                </label>

                <Button type="submit" size="sm" className="w-full">
                    <Plus aria-hidden="true" />
                    Kirim ke Ketua RT
                </Button>

                {submitted ? (
                    <p
                        role="status"
                        className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-[0.8125rem] leading-relaxed text-emerald-900"
                    >
                        Prototipe: pengajuan dicatat secara lokal. Pada sistem nyata, pengajuan masuk ke antrean
                        verifikasi {warga.rt}.
                    </p>
                ) : null}
            </form>
        </section>
    );
}

export default PengajuanForm;
