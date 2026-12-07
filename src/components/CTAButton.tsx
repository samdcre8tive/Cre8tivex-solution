import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { type ReactNode } from 'react';

type Variant = 'primary' | 'secondary';

interface Props {
  to?: string;
  href?: string;
  onClick?: () => void;
  children: ReactNode;
  variant?: Variant;
  cursorLabel?: string;
  className?: string;
}

const base =
  'group inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 font-body text-sm font-semibold transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-brand';

const styles: Record<Variant, string> = {
  primary:
    'bg-teal-brand text-navy hover:bg-teal-soft hover:shadow-[0_0_32px_rgba(36,184,166,0.35)]',
  secondary:
    'border border-white/25 text-white hover:border-teal-brand hover:text-teal-brand',
};

export default function CTAButton({ to, href, onClick, children, variant = 'primary', cursorLabel, className = '' }: Props) {
  const cls = `${base} ${styles[variant]} ${className}`;
  const inner = (
    <>
      {children}
      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
    </>
  );

  if (to) {
    return (
      <Link to={to} className={cls} data-cursor={cursorLabel}>
        {inner}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={cls} data-cursor={cursorLabel} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}>
        {inner}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={cls} data-cursor={cursorLabel}>
      {inner}
    </button>
  );
}
