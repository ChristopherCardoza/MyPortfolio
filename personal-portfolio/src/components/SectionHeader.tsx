/**
 * @copyright 2026 Christopher Cardoza
 * @license Apache-2.0
 */

import { cn } from '@/lib/utils';

type SectionHeaderProps = {
  title: string;
  subtitle?: string;
  className?: string;
};

export const SectionHeader = ({
  title,
  subtitle,
  className,
}: SectionHeaderProps) => {
  return (
    <div className={cn('mb-8', className)}>
      {subtitle ? (
        <p className="mb-2 text-sm uppercase tracking-widest text-neutral-400">
          {subtitle}
        </p>
      ) : null}
      <h2 className="text-3xl font-bold text-white md:text-4xl">{title}</h2>
    </div>
  );
};
