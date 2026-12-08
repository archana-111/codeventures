import React from 'react';
import { cn } from '@/lib/cn';

type HeadingTag = 'h1' | 'h2' | 'h3';
type Align = 'left' | 'center' | 'split';
type Size = 'default' | 'compact';

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  as: Tag = 'h2',
  size = 'default',
  className,
}: {
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: Align;
  as?: HeadingTag;
  size?: Size;
  className?: string;
}) {
  const headingBlock = (
    <>
      {eyebrow ? <p className="cv-kicker">{eyebrow}</p> : null}
      <Tag className={cn('cv-heading', size === 'compact' && 'cv-heading--compact')}>{title}</Tag>
    </>
  );

  if (align === 'split') {
    return (
      <header className={cn('cv-section-head cv-section-head--split', className)}>
        <div className="cv-section-head__title">{headingBlock}</div>
        {description ? <p className="cv-lede cv-section-head__lede">{description}</p> : null}
      </header>
    );
  }

  return (
    <header
      className={cn(
        'cv-section-head',
        align === 'center' && 'cv-section-head--center',
        className
      )}
    >
      {headingBlock}
      {description ? <p className="cv-lede">{description}</p> : null}
    </header>
  );
}
