import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { maskNik } from '@/lib/utils';
import { warga } from '@/data/warga';

const tujuanUmum = ['Sekolah / Pendidikan', 'Pekerjaan', 'Perbankan', 'Kesehatan', 'KUA / Kelurahan', 'Lainnya'];

function LangkahPermohonan({ tujuan, setTujuan, keperluan, setKeperluan, onNext }) {
    return (
        <div className="mt-4 space-y-3">
            <div className="rounded-xl border bg-background/60 p-3">
                <p className="text-[0.8125rem] font-bold tracking-wide text-muted-foreground uppercase">
                    Data pemohon (otomatis)
                </p>
                <p className="mt-1 text-xs font-extrabold">{warga.name}</p>
                <p className="font-mono text-[0.8125rem] text-muted-foreground">NIK {maskNik(warga.nik)}</p>
                <p className="text-[0.8125rem] text-muted-foreground">
                    {warga.address} · {warga.rt}/{warga.rw}
                </p>
            </div>

            <div className="space-y-1">
                <label htmlFor="tujuan" className="text-[0.8125rem] font-bold text-foreground/80">
                    Tujuan penggunaan
                </label>
                <select
                    id="tujuan"
                    value={tujuan}
                    onChange={(event) => setTujuan(event.target.value)}
                    className="h-9 w-full rounded-md border border-input bg-transparent px-2.5 text-xs shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/30"
                >
                    {tujuanUmum.map((option) => (
                        <option key={option}>{option}</option>
                    ))}
                </select>
            </div>

            <div className="space-y-1">
                <label htmlFor="keperluan" className="text-[0.8125rem] font-bold text-foreground/80">
                    Keperluan surat
                </label>
                <textarea
                    id="keperluan"
                    rows={3}
                    value={keperluan}
                    onChange={(event) => setKeperluan(event.target.value)}
                    placeholder="Jelaskan keperluan secara singkat, misal: persyaratan pendaftaran sekolah anak."
                    className="w-full rounded-md border border-input bg-transparent px-2.5 py-2 text-xs shadow-xs outline-none placeholder:text-muted-foreground/70 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/30"
                />
                <p className="text-[0.75rem] text-muted-foreground">Minimal 10 karakter.</p>
            </div>

            <Button size="sm" className="w-full" onClick={onNext} disabled={keperluan.trim().length < 10}>
                Lanjut ke lampiran
                <ArrowRight aria-hidden="true" />
            </Button>
        </div>
    );
}

export default LangkahPermohonan;
