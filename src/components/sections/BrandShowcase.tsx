'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';

interface BrandShowcaseProps {
  locale: string;
}

export default function BrandShowcase({ locale }: BrandShowcaseProps) {
  const t = useTranslations('brands');
  const tCommon = useTranslations('common');

  const brands = [
    {
      id: 'suntop',
      name: t('suntop.name'),
      description: 'Suntop is a juice drink enrich with vitamin C available in Orange, Berry Mix, Apple, Mango, Mixed Fruit, pineapple, and black current flavors.',
      image: '/images/brands/suntop.png',
    },
    {
      id: 'suncola',
      name: t('suncola.name'),
      description: 'Suncola is a non-carbonated drink with a delicious and refreshing taste of cola.',
      image: '/images/brands/suncola.png',
    },
    {
      id: 'sunquick',
      name: t('sunquick.name'),
      description: 'Sunquick is a high quality cordial fruit drink with a refreshing and unique fruit taste.',
      image: '/images/brands/sunquick.png',
    },
  ];

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 lg:mb-12"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-brand-orange">
            {t('title')}
          </h2>
        </motion.div>

        {/* Brand Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {brands.map((brand, index) => (
            <motion.div
              key={brand.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="flex flex-col"
            >
              {/* Brand Image Card */}
              <Link href={`/${locale}/brands/${brand.id}`} className="block group">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-lg mb-4 group-hover:shadow-xl transition-shadow duration-300">
                  <Image
                    src={brand.image}
                    alt={brand.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
              </Link>

              {/* Description */}
              <p className="text-neutral-gray text-sm leading-relaxed mb-3 flex-grow">
                {brand.description}
              </p>

              {/* Learn More Link */}
              <Link
                href={`/${locale}/brands/${brand.id}`}
                className="inline-flex items-center gap-2 text-brand-orange font-medium text-sm hover:gap-3 transition-all duration-200 group"
              >
                {tCommon('learnMore')}
                <svg
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
