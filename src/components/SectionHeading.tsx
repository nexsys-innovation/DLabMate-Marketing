import type { ReactNode } from 'react';
import { Eyebrow } from './ui';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  centered?: boolean;
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
  className = '',
}: SectionHeadingProps) {
  return (
    <div className={`max-w-2xl ${centered ? 'mx-auto text-center' : ''} mb-12 ${className}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="text-3xl sm:text-[2.5rem] font-bold text-text-primary leading-[1.15]">{title}</h2>
      {description && <p className="mt-4 text-lg text-text-muted leading-relaxed">{description}</p>}
    </div>
  );
}
