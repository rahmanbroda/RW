import { MapPin } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { StatusBadge } from '@/components/warga/ui/dashboard-widgets';
import { cn } from '@/lib/utils';

function AduanItem({ item }) {
    return (
        <li className="rounded-2xl border bg-background/60 p-3.5">
            <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                    <p className="text-[0.875rem] font-extrabold leading-snug">{item.title}</p>
                    <p className="mt-0.5 flex items-center gap-1 text-[0.8125rem] text-muted-foreground">
                        <MapPin className="size-3 shrink-0" aria-hidden="true" />
                        <span className="truncate">{item.location}</span>
                    </p>
                </div>
                <StatusBadge status={item.status} />
            </div>

            <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-muted-foreground">{item.description}</p>

            <div className="mt-2 flex flex-wrap gap-1.5 text-[0.75rem]">
                <Badge variant="secondary" className="text-[0.75rem]">
                    {item.category}
                </Badge>
                <Badge variant="secondary" className="text-[0.75rem]">
                    {item.id}
                </Badge>
                <Badge variant="secondary" className="text-[0.75rem]">
                    {item.scope}
                </Badge>
                <span className="ml-auto text-muted-foreground">Diperbarui {item.updatedAt}</span>
            </div>

            <ol className="mt-2.5 border-t pt-2.5">
                {item.timeline.map((step, index) => {
                    const last = index === item.timeline.length - 1;

                    return (
                        <li key={step.label} className="relative flex gap-2.5 pb-2.5 last:pb-0">
                            {!last ? (
                                <span
                                    aria-hidden="true"
                                    className={cn(
                                        'absolute top-3.5 left-[0.28rem] h-full w-px',
                                        step.done ? 'bg-brand/40' : 'bg-border',
                                    )}
                                />
                            ) : null}
                            <span
                                className={cn(
                                    'relative z-10 mt-1 size-2.5 shrink-0 rounded-full border-2',
                                    step.done ? 'border-brand bg-brand' : 'border-border bg-card',
                                )}
                                aria-hidden="true"
                            />
                            <div className="-mt-0.5">
                                <p
                                    className={cn(
                                        'text-[0.8125rem] font-bold',
                                        step.done ? 'text-foreground' : 'text-muted-foreground',
                                    )}
                                >
                                    {step.label}
                                </p>
                                <p className="text-[0.75rem] text-muted-foreground">{step.at}</p>
                            </div>
                        </li>
                    );
                })}
            </ol>

            <p className="mt-1 rounded-lg bg-muted/60 px-2 py-1 text-[0.75rem] text-muted-foreground">
                Penanggung jawab: {item.handler}
            </p>
        </li>
    );
}

export default AduanItem;
