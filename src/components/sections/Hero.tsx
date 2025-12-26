'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui';

interface HeroProps {
  locale: string;
}

export default function Hero({ locale }: HeroProps) {
  const t = useTranslations('hero');

  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/videos/intro.mp4" type="video/mp4" />
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div className="container-custom relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          {/* Welcome Text */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-brand-yellow font-medium text-lg mb-4 tracking-wider"
          >
            {t('welcome')}
          </motion.p>

          {/* Logo/Brand Name */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-6"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white tracking-tight">
              <span className="text-white">BINZAGR C</span>
              {/* Orange fruit icon inline */}
              <span className="inline-block relative mx-1">
                <svg
                  viewBox="0 0 40 40"
                  className="w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 inline-block -mt-2"
                  aria-hidden="true"
                >
                  {/* Leaves */}
                  <path
                    d="M20 4C20 4 24 0 29 3C26 6 22 5 20 4Z"
                    fill="#2D8B3D"
                  />
                  <path
                    d="M24 6C24 6 29 4 33 8C29 10 25 8 24 6Z"
                    fill="#4CAF50"
                  />
                  <path
                    d="M21 7C21 7 20 2 23 0"
                    stroke="#2D8B3D"
                    strokeWidth="2"
                    strokeLinecap="round"
                    fill="none"
                  />
                  {/* Orange circle */}
                  <circle cx="20" cy="24" r="15" fill="#F7941D" />
                  {/* Orange spiral */}
                  <path
                    d="M20 12C27 12 32 17 32 24C32 28 29 32 25 34C21 36 16 34 13 30C10 26 11 20 15 17C18 14 22 14 25 17C27 19 28 22 26 25C24 28 21 29 18 27C16 25 16 22 18 20"
                    stroke="#FDB815"
                    strokeWidth="3"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
              </span>
              <span className="text-white">RO</span>
            </h1>
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-lg md:text-xl text-gray-200 mb-8 tracking-wide"
          >
            {t('tagline')}
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Link href={`/${locale}/brands`}>
              <Button size="lg" variant="primary" className="px-8 py-3 text-base font-semibold">
                {t('cta')}
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </div>

    </section>
  );
}
