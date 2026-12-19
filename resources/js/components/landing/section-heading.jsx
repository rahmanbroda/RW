import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

function SectionHeading({ eyebrow, title, description, align = 'left', className, children }) {
    return (
        <div
            className={cn(
                'flex flex-col gap-3',
                align === 'center' && 'items-center text-center',
                className,
            )}
        >
            {eyebrow ? (
                <Badge variant="soft" className="px-3 py-1 text-[0.875rem] tracking-wide uppercase">
                    {eyebrow}
                </Badge>
            ) : null}
            <h2 className="text-2xl font-bold sm:text-3xl lg:text-[2rem]">{title}</h2>
            {description ? (
                <p
                    className={cn(
                        'max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base',
                        align === 'center' && 'mx-auto',
                    )}
                >
                    {description}
                </p>
            ) : null}
            {children}
        </div>
    );
}

export default SectionHeading;
