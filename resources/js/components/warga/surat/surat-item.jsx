import { useState } from 'react';
import { ChevronDown, Download, FileText, Printer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/warga/ui/dashboard-widgets';
import { cn } from '@/lib/utils';

function SuratItem({ surat, defaultOpen = false }) {
    const [open, setOpen] = useState(defaultOpen);

    return (
        <li className="overflow-hidden rounded-2xl border bg-background/60">
            <button
                type="button"
                onClick={() => setOpen((value) => !value)}
                aria-expanded={open}
                className="flex w-full items-start gap-3 p-3 text-left"
            >
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">
                    <FileText className="size-4" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[0.875rem] font-extrabold">{surat.title}</span>
                        <StatusBadge status={surat.status} />
                    </span>
                    <span className="mt-0.5 block truncate text-[0.8125rem] text-muted-foreground">
                        {surat.id} · diajukan {surat.submitted}
                    </span>
                    <span className="block truncate text-[0.8125rem] text-muted-foreground">{surat.purpose}</span>
                </span>
                <ChevronDown
                    className={cn(
                        'mt-1 size-4 shrink-0 text-muted-foreground transition-transform',
                        open && 'rotate-180',
                    )}
                    aria-hidden="true"
                />
            </button>

            {open ? (
                <div className="border-t bg-card px-3 py-3">
                    {surat.number ? (
                        <p className="mb-2 font-mono text-[0.8125rem] text-muted-foreground">No. {surat.number}</p>
                    ) : null}

                    <ol>
                        {surat.timeline.map((step, index) => {
                            const last = index === surat.timeline.length - 1;

                            return (
                                <li key={step.stage} className="relative flex gap-2.5 pb-3 last:pb-0">
                                    {!last ? (
                                        <span
                                            aria-hidden="true"
                                            className={cn(
                                                'absolute top-4 left-[0.32rem] h-full w-px',
                                                step.done ? 'bg-brand/40' : 'bg-border',
                                            )}
                                        />
                                    ) : null}
                                    <span
                                        className={cn(
                                            'relative z-10 mt-1 size-3 shrink-0 rounded-full border-2',
                                            step.done ? 'border-brand bg-brand' : 'border-border bg-card',
                                        )}
                                        aria-hidden="true"
                                    />
                                    <div className="-mt-0.5 min-w-0">
                                        <p
                                            className={cn(
                                                'text-[0.875rem] font-bold',
                                                step.done ? 'text-foreground' : 'text-muted-foreground',
                                            )}
                                        >
                                            {step.stage}
                                        </p>
                                        <p className="text-[0.8125rem] text-muted-foreground">{step.at}</p>
                                        {step.note ? (
                                            <p className="text-[0.8125rem] text-emerald-700">{step.note}</p>
                                        ) : null}
                                    </div>
                                </li>
                            );
                        })}
                    </ol>

                    {surat.status === 'selesai' ? (
                        <div className="mt-2 flex flex-wrap gap-2 border-t pt-2.5">
                            <Button size="sm" className="h-8 text-[0.8125rem]">
                                <Download aria-hidden="true" />
                                Unduh PDF
                            </Button>
                            <Button size="sm" variant="outline" className="h-8 text-[0.8125rem]">
                                <Printer aria-hidden="true" />
                                Cetak surat
                            </Button>
                        </div>
                    ) : null}
                </div>
            ) : null}
        </li>
    );
}

export default SuratItem;
