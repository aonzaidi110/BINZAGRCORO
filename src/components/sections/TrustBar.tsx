'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface TrustBarProps {
  className?: string;
}

export default function TrustBar({ className }: TrustBarProps) {
  const t = useTranslations('trust');

  const certifications = [
    {
      id: 'iso',
      name: t('iso'),
      image: '/images/trust/iso-22000.png',
    },
    {
      id: 'haccp',
      name: t('haccp'),
      image: '/images/trust/haccp.png',
    },
    {
      id: 'sfda',
      name: t('sfda'),
      image: '/images/trust/sfda.png',
    },
    {
      id: 'workplace',
      name: t('workplace'),
      image: '/images/trust/best-place-to-work.png',
    },
  ];

  return (
    <section className={cn('bg-neutral-light py-8 lg:py-12', className)}>
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <h2 className="text-sm font-semibold text-neutral-gray uppercase tracking-wide">
            {t('title')}
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="trust-badge"
            >
              <div className="h-16 flex items-center justify-center mb-3">
                <Image
                  src={cert.image}
                  alt={cert.name}
                  width={80}
                  height={80}
                  className="object-contain h-full w-auto"
                />
              </div>
              <span className="text-sm font-medium text-neutral-dark text-center">
                {cert.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
