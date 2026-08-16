import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center' | 'right';
  className?: string;
}

export function SectionHeading({ title, subtitle, align = 'left', className }: SectionHeadingProps) {
  return (
    <div className={cn('flex flex-col gap-2', {
      'text-left': align === 'left',
      'text-center items-center': align === 'center',
      'text-right items-end': align === 'right',
    }, className)}>
      <h2 className="text-3xl md:text-4xl font-serif text-stone-900 tracking-tight">{title}</h2>
      {subtitle && <p className="text-stone-500 font-light max-w-2xl">{subtitle}</p>}
    </div>
  );
}
