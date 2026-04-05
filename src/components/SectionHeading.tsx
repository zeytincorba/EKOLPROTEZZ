import React from 'react';

type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
};

export default function SectionHeading({ eyebrow, title, description, className = '' }: Props) {
  return (
    <div className={`max-w-2xl mx-auto text-center mb-14 md:mb-20 ${className}`}>
      <p className="text-gold text-[11px] font-semibold uppercase tracking-[0.28em] mb-4">{eyebrow}</p>
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-off-white tracking-tight leading-tight">{title}</h2>
      {description ? (
        <p className="mt-5 text-off-white/55 text-base md:text-lg leading-relaxed max-w-xl mx-auto">{description}</p>
      ) : null}
    </div>
  );
}
