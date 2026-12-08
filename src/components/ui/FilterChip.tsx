import React from 'react';
import { cn } from '@/lib/cn';

export default function FilterChip({
  active,
  children,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { active?: boolean }) {
  return (
    <button
      type="button"
      className={cn('cv-filter', active && 'is-active', className)}
      aria-pressed={active}
      {...props}
    >
      {children}
    </button>
  );
}
