import { ArrowRight, CheckCircle2, Loader2, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

function LangkahLampiran({ surat, lampiran, setLampiran, submitting, canSubmit, onSubmit, onBack }) {
    return (
        <form className="mt-4 space-y-3" onSubmit={onSubmit}>
            <div className="rounded-xl border border-dashed bg-background/60 p-3">
                <p className="text-[0.8125rem] font-bold">Dokumen yang diminta</p>
                <ul className="mt-1.5 space-y-1">
                    {surat.documents.map((doc) => (
                        <li key={doc} className="flex items-center gap-1.5 text-[0.8125rem] text-muted-foreground">
                            <CheckCircle2
                                className={cn(
                                    'size-3 shrink-0',
                                    lampiran.length >= surat.documents.length ? 'text-emerald-600' : 'text-border',
                                )}
                                aria-hidden="true"
                            />
                            {doc}
                        </li>
                    ))}
                </ul>
            </div>

            <label className="flex cursor-pointer flex-col items-center gap-1.5 rounded-xl border border-dashed bg-background/60 px-3 py-5 text-center text-[0.8125rem] text-muted-foreground transition-colors hover:border-brand/50 hover:bg-brand-soft/30">
                <Upload className="size-5 text-brand" aria-hidden="true" />
                <span className="font-bold text-foreground">Unggah dokumen pendukung</span>
                <span>JPG, PNG, atau PDF · maks. 2 MB per file</span>
                <input
                    type="file"
                    multiple
                    className="sr-only"
                    accept="image/*,.pdf"
                    onChange={(event) => {
                        const names = Array.from(event.target.files ?? []).map((file) => file.name);
                        setLampiran((prev) => [...new Set([...prev, ...names])]);
                    }}
                />
            </label>

            {lampiran.length > 0 ? (
                <ul className="space-y-1">
                    {lampiran.map((name) => (
                        <li
                            key={name}
                            className="flex items-center justify-between gap-2 rounded-lg bg-muted/60 px-2.5 py-1.5 text-[0.8125rem]"
                        >
                            <span className="truncate font-semibold">{name}</span>
                            <button
                                type="button"
                                className="shrink-0 font-bold text-destructive"
                                onClick={() => setLampiran((prev) => prev.filter((item) => item !== name))}
                            >
                                Hapus
                            </button>
                        </li>
                    ))}
                </ul>
            ) : null}

            <div className="flex gap-2">
                <Button type="button" variant="outline" size="sm" className="flex-1" onClick={onBack}>
                    Kembali
                </Button>
                <Button type="submit" size="sm" className="flex-1" disabled={!canSubmit || submitting}>
                    {submitting ? (
                        <>
                            <Loader2 className="animate-spin" aria-hidden="true" />
                            Mengirim…
                        </>
                    ) : (
                        <>
                            Kirim pengajuan
                            <ArrowRight aria-hidden="true" />
                        </>
                    )}
                </Button>
            </div>
        </form>
    );
}

export default LangkahLampiran;
