// Small shared building blocks for the marketing pages.
// The look: plain-text eyebrows, left-aligned headings, hairline dividers
// instead of shadowed cards, and one button style used everywhere.
import Link from 'next/link';
import type { ReactNode } from 'react';

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`max-w-6xl mx-auto px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <p className={`text-[13px] font-semibold text-primary tracking-wide mb-3 ${className}`}>{children}</p>
  );
}

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'inverse' | 'inverse-outline';

const buttonBase =
  'inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg transition-colors';

const buttonVariants: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-white hover:bg-primary-deep',
  secondary: 'bg-white text-text-primary border border-border hover:border-text-primary/30',
  ghost: 'text-primary hover:text-primary-deep px-0 py-0',
  inverse: 'bg-white text-ink hover:bg-primary-soft',
  'inverse-outline': 'text-white border border-white/25 hover:border-white/60',
};

export function buttonClass(variant: ButtonVariant = 'primary', extra = '') {
  return `${buttonBase} ${buttonVariants[variant]} ${extra}`;
}

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  arrow?: boolean;
}

/** Internal routes use next/link; app URLs and mailto/tel use a plain anchor. */
export function ButtonLink({ href, children, variant = 'primary', className = '', arrow = false }: ButtonLinkProps) {
  const content = (
    <>
      {children}
      {arrow && <ArrowRight />}
    </>
  );
  const cls = buttonClass(variant, className);
  if (href.startsWith('/')) {
    return (
      <Link href={href} className={cls}>
        {content}
      </Link>
    );
  }
  return (
    <a href={href} className={cls}>
      {content}
    </a>
  );
}

export function ArrowRight({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function Check({ className = 'text-primary' }: { className?: string }) {
  return (
    <svg className={`mt-1 shrink-0 ${className}`} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export function CheckList({ items, className = '' }: { items: ReactNode[]; className?: string }) {
  return (
    <ul className={`space-y-2.5 text-[15px] text-text-primary/85 ${className}`}>
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3">
          <Check />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  body?: string;
  actions?: ReactNode;
  aside?: ReactNode;
}

/** Top of every inner page: left-aligned, separated from the content by a rule. */
export function PageHero({ eyebrow, title, body, actions, aside }: PageHeroProps) {
  return (
    <section className="pt-32 pb-14 sm:pb-16 border-b border-border bg-white">
      <Container>
        <div className={aside ? 'grid lg:grid-cols-2 gap-10 lg:gap-14 items-center' : ''}>
          <div className="max-w-3xl">
            {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
            <h1 className="text-4xl sm:text-5xl font-bold text-text-primary leading-[1.1]">{title}</h1>
            {body && <p className="mt-5 text-lg text-text-muted leading-relaxed">{body}</p>}
            {actions && <div className="mt-8 flex flex-wrap items-center gap-3">{actions}</div>}
          </div>
          {aside}
        </div>
      </Container>
    </section>
  );
}

export interface ListFeature {
  title: string;
  description: string;
  icon?: ReactNode;
  tag?: string;
}

/** Borderless two-column list: icon in the margin, title, one or two lines of text. */
export function FeatureList({ items, columns = 2 }: { items: ListFeature[]; columns?: 2 | 3 }) {
  return (
    <dl className={`grid gap-x-12 gap-y-9 sm:grid-cols-2 ${columns === 3 ? 'lg:grid-cols-3' : ''}`}>
      {items.map((item) => (
        <div key={item.title} className="flex gap-4">
          {item.icon && <div className="text-primary shrink-0 mt-0.5 [&_svg]:w-5 [&_svg]:h-5">{item.icon}</div>}
          <div>
            <dt className="font-semibold text-text-primary">
              {item.title}
              {item.tag && <span className="ml-2 text-xs font-semibold text-primary">{item.tag}</span>}
            </dt>
            <dd className="mt-1.5 text-[15px] text-text-muted leading-relaxed">{item.description}</dd>
          </div>
        </div>
      ))}
    </dl>
  );
}

interface CtaBandProps {
  title: string;
  body?: string;
  children: ReactNode;
}

/** Closing call to action: dark band, text on the left, buttons on the right. */
export function CtaBand({ title, body, children }: CtaBandProps) {
  return (
    <section className="bg-ink text-white">
      <Container className="py-16 sm:py-20 grid lg:grid-cols-[3fr_2fr] gap-8 items-center">
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold leading-tight">{title}</h2>
          {body && <p className="mt-4 text-white/70 leading-relaxed max-w-xl">{body}</p>}
        </div>
        <div className="flex flex-wrap gap-3 lg:justify-end">{children}</div>
      </Container>
    </section>
  );
}
