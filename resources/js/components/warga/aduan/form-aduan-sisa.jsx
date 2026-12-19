import { Camera, CheckCircle2, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';

function FormAduanSisa({ uraian, setUraian, foto, setFoto, valid, terkirim }) {
    return (
        <>
            <div className="space-y-1">
                <label htmlFor="aduan-uraian" className="text-[0.8125rem] font-bold text-foreground/80">
                    Uraian
                </label>
                <textarea
                    id="aduan-uraian"
                    rows={3}
                    value={uraian}
                    onChange={(event) => setUraian(event.target.value)}
                    placeholder="Jelaskan kondisi dan sejak kapan masalah terjadi (min. 15 karakter)."
                    className="w-full rounded-md border border-input bg-transparent px-2.5 py-2 text-xs shadow-xs outline-none placeholder:text-muted-foreground/70 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/30"
                />
            </div>

            <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed bg-background/60 px-3 py-2.5 text-[0.8125rem] text-muted-foreground">
                <Camera className="size-3.5 shrink-0 text-brand" aria-hidden="true" />
                {foto ?? 'Lampirkan foto kondisi (opsional)'}
                <input
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={(event) => setFoto(event.target.files?.[0]?.name ?? null)}
                />
            </label>

            <Button type="submit" size="sm" className="w-full" disabled={!valid}>
                <Send aria-hidden="true" />
                Kirim laporan
            </Button>

            {terkirim ? (
                <p
                    role="status"
                    className="flex items-start gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-[0.8125rem] leading-relaxed text-emerald-900"
                >
                    <CheckCircle2 className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                    Prototipe: laporan tercatat lokal. Sistem nyata menerbitkan nomor AD dan meneruskan ke pengurus
                    wilayah.
                </p>
            ) : null}
        </>
    );
}

export default FormAduanSisa;
