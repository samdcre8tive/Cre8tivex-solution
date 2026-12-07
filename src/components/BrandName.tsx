import { type CSSProperties } from 'react';

interface BrandNameProps {
  /** Whether to append " SOLUTIONS" after the brand name. */
  withSolutions?: boolean;
  /** Override class for the X colour (defaults to Digital Teal). */
  xClassName?: string;
  className?: string;
  style?: CSSProperties;
}

/**
 * Renders the brand name in uppercase with the final X in Digital Teal.
 * A single accessible string "CRE8TIVEX" / "CRE8TIVEX SOLUTIONS" is exposed to
 * screen readers via aria-label, so the coloured span does not split the name.
 */
export default function BrandName({ withSolutions = false, xClassName = 'text-teal-brand', className, style }: BrandNameProps) {
  const label = withSolutions ? 'CRE8TIVEX SOLUTIONS' : 'CRE8TIVEX';

  return (
    <span role="text" aria-label={label} className={className} style={style}>
      <span aria-hidden="true">
        CRE8TIVE<span className={xClassName}>X</span>
        {withSolutions ? ' SOLUTIONS' : ''}
      </span>
    </span>
  );
}
