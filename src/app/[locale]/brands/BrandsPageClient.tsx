'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui';
import { PageHero } from '@/components/sections';

interface BrandsPageClientProps {
  locale: string;
}

export default function BrandsPageClient({ locale }: BrandsPageClientProps) {
  const t = useTranslations('brands');
  const tCommon = useTranslations('common');

  const brands = [
    {
      id: 'suntop',
      name: t('suntop.name'),
      tagline: t('suntop.tagline'),
      description: t('suntop.description'),
      image: '/images/brands/suntop.png',
      bgGradient: 'from-yellow-50 to-yellow-100',
      features: ['7 Delicious Flavors', 'Vitamin C Enriched', 'No Preservatives', 'Perfect for Kids'],
      flavors: ['Orange', 'Berry Mix', 'Apple', 'Mango', 'Mixed Fruit', 'Pineapple', 'Black Currant'],
    },
    {
      id: 'suncola',
      name: t('suncola.name'),
      tagline: t('suncola.tagline'),
      description: t('suncola.description'),
      image: '/images/brands/suncola.png',
      bgGradient: 'from-red-50 to-red-100',
      features: ['Classic Cola Taste', 'Non-Carbonated', 'Smooth & Refreshing', 'Family Favorite'],
      flavors: ['Original Cola'],
    },
    {
      id: 'sunquick',
      name: t('sunquick.name'),
      tagline: t('sunquick.tagline'),
      description: t('sunquick.description'),
      image: '/images/brands/sunquick.png',
      bgGradient: 'from-orange-50 to-orange-100',
      features: ['Concentrated Formula', 'Premium Quality', 'Mix Your Way', 'Long Lasting'],
      flavors: ['Orange', 'Mango', 'Mixed Fruit', 'Tropical'],
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <PageHero title={t('title')} subtitle={t('subtitle')} />

      {/* Brands Showcase */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="space-y-24">
            {brands.map((brand, index) => (
              <motion.div
                key={brand.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Visual Side */}
                <div className={`relative ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className={`aspect-square bg-gradient-to-br ${brand.bgGradient} rounded-3xl overflow-hidden relative flex items-center justify-center p-8`}>
                    <Image
                      src={brand.image}
                      alt={brand.name}
                      width={400}
                      height={400}
                      className="object-contain w-full h-full max-w-[350px]"
                    />
                  </div>
                </div>

                {/* Content Side */}
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <motion.div
                    initial={{ opacity: 0, x: index % 2 === 0 ? 30 : -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                  >
                    <h2 className="text-3xl lg:text-4xl font-bold text-neutral-dark mb-2">
                      {brand.name}
                    </h2>
                    <p className={`text-lg font-medium mb-4 ${
                      brand.id === 'suntop' ? 'text-brand-yellow' :
                      brand.id === 'suncola' ? 'text-brand-red' : 'text-brand-orange'
                    }`}>
                      {brand.tagline}
                    </p>
                    <p className="text-neutral-gray mb-6">
                      {brand.description}
                    </p>

                    {/* Features */}
                    <div className="grid grid-cols-2 gap-3 mb-6">
                      {brand.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-2">
                          <svg className="w-5 h-5 text-success-green flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-sm text-neutral-dark">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* Flavors */}
                    <div className="mb-8">
                      <h4 className="text-sm font-semibold text-neutral-gray uppercase mb-3">
                        Available Flavors
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {brand.flavors.map((flavor) => (
                          <span
                            key={flavor}
                            className={`px-3 py-1 text-sm rounded-full ${
                              brand.id === 'suntop' ? 'bg-brand-yellow/10 text-brand-yellow' :
                              brand.id === 'suncola' ? 'bg-brand-red/10 text-brand-red' :
                              'bg-brand-orange/10 text-brand-orange'
                            }`}
                          >
                            {flavor}
                          </span>
                        ))}
                      </div>
                    </div>

                    <Link href={`/${locale}/brands/${brand.id}`}>
                      <Button
                        variant={brand.id === 'suntop' ? 'primary' : brand.id === 'suncola' ? 'brand-red' : 'brand-orange'}
                        size="lg"
                      >
                        Explore {brand.name}
                      </Button>
                    </Link>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-corporate-blue py-16 lg:py-20">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              Want to Stock Our Products?
            </h2>
            <p className="text-gray-300 mb-8 max-w-xl mx-auto">
              Partner with us and bring refreshing beverages to your customers.
            </p>
            <Link href={`/${locale}/distributors`}>
              <Button size="lg" variant="primary">
                {tCommon('partnerWithUs')}
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
