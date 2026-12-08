import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/cn';

type Variant = 'primary' | 'secondary';
type Size = 'sm' | 'md' | 'lg';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  withArrow?: boolean;
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  withArrow = true,
  className,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        variant === 'primary' ? 'cv-btn-primary' : 'cv-btn-secondary',
        size === 'sm' && 'cv-btn--sm',
        size === 'lg' && 'cv-btn--lg',
        className
      )}
      {...props}
    >
      <span>{children}</span>
      {withArrow ? (
        <span className="cv-btn-icon" aria-hidden>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </span>
      ) : null}
    </button>
  );
}
