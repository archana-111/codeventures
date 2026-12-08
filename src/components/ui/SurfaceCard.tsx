import React from 'react';
import { cn } from '@/lib/cn';

export default function SurfaceCard({
  as: Tag = 'div',
  featured = false,
  className,
  children,
}: {
  as?: 'div' | 'article';
  featured?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Tag className={cn('cv-surface-card', featured && 'cv-surface-card--featured', className)}>
      {children}
    </Tag>
  );
}
