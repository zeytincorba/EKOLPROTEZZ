import React from 'react';
import { motion } from 'motion/react';
import SectionHeading from './SectionHeading';
import BeforeAfterSlider from './BeforeAfterSlider';
import { TRANSFORMATIONS } from '../constants';

type Lang = 'tr' | 'en' | 'de' | 'fr' | 'ar';

type GalleryCopy = {
  title: string;
  subtitle: string;
  before: string;
  after: string;
  dragHint: string;
};

type Props = {
  lang: Lang;
  copy: GalleryCopy;
};

export default function TransformationSection({ lang, copy }: Props) {
  const isRtl = lang === 'ar';

  return (
    <section id="transformations" className="scroll-mt-24 py-20 md:py-28 bg-gradient-to-b from-white/[0.02] to-transparent border-t border-white/[0.04]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8" dir={isRtl ? 'rtl' : 'ltr'}>
        <SectionHeading eyebrow={copy.subtitle} title={copy.title} />

        <div className="grid gap-12 md:gap-16 lg:grid-cols-2">
          {TRANSFORMATIONS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
            >
              <BeforeAfterSlider
                beforeSrc={item.before}
                afterSrc={item.after}
                beforeLabel={copy.before}
                afterLabel={copy.after}
                dragHint={copy.dragHint}
                alt={`${copy.before} ${copy.after} ${item.id}`}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
