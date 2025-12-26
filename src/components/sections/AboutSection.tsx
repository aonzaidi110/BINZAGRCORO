'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';

interface AboutSectionProps {
  locale: string;
}

export default function AboutSection({ locale }: AboutSectionProps) {
  const t = useTranslations('aboutSection');

  return (
    <section className="relative py-16 lg:py-24 bg-[#FDF8F3] overflow-hidden">
      {/* Decorative Leaves - Left Side */}
      <div className="absolute left-0 top-12 lg:top-16">
        <svg
          width="80"
          height="200"
          viewBox="0 0 80 200"
          fill="none"
          className="w-16 lg:w-20"
        >
          {/* Top leaf */}
          <ellipse
            cx="30"
            cy="40"
            rx="25"
            ry="35"
            transform="rotate(-20 30 40)"
            fill="#F7941D"
          />
          {/* Middle leaf */}
          <ellipse
            cx="35"
            cy="100"
            rx="22"
            ry="32"
            transform="rotate(-15 35 100)"
            fill="#FDB815"
          />
          {/* Bottom leaf */}
          <ellipse
            cx="30"
            cy="160"
            rx="20"
            ry="28"
            transform="rotate(-25 30 160)"
            fill="#F7941D"
          />
        </svg>
      </div>

      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="ps-8 lg:ps-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-brand-orange mb-8">
              {t('title')}
            </h2>

            <div className="space-y-6 text-neutral-gray leading-relaxed">
              <p>
                {t('paragraph1')}
              </p>
              <p>
                {t('paragraph2')}
              </p>
              <p>
                {t('paragraph3')}
              </p>
            </div>
          </motion.div>

          {/* Right Video - Looping */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-video">
              <video
                className="w-full h-full object-cover"
                autoPlay
                muted
                loop
                playsInline
              >
                <source src="/videos/about_binzagr.mp4" type="video/mp4" />
              </video>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
