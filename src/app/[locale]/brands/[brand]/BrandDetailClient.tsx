'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui';

interface BrandDetailClientProps {
  locale: string;
  brandSlug: string;
}

export default function BrandDetailClient({ locale, brandSlug }: BrandDetailClientProps) {
  const t = useTranslations('brands');

  const brandData: Record<string, {
    name: string;
    tagline: string;
    description: string;
    color: string;
    gradient: string;
    heroGradient: string;
    heroImage: string;
    products: Array<{
      name: string;
      flavor: string;
      size: string;
      description: string;
    }>;
    nutritionFacts: {
      servingSize: string;
      calories: number;
      sugar: string;
      vitaminC?: string;
    };
  }> = {
    suntop: {
      name: t('suntop.name'),
      tagline: t('suntop.tagline'),
      description: t('suntop.description'),
      color: 'brand-yellow',
      gradient: 'from-yellow-400 to-brand-yellow',
      heroGradient: 'from-yellow-500 via-brand-yellow to-orange-400',
      heroImage: '/images/brands/suntop.png',
      products: [
        { name: 'Orange', flavor: 'Orange', size: '125ml', description: 'Classic orange flavor with Vitamin C' },
        { name: 'Berry Mix', flavor: 'Berry', size: '125ml', description: 'Delicious blend of berries' },
        { name: 'Apple', flavor: 'Apple', size: '125ml', description: 'Crisp and refreshing apple taste' },
        { name: 'Mango', flavor: 'Mango', size: '125ml', description: 'Tropical mango goodness' },
        { name: 'Mixed Fruit', flavor: 'Mixed', size: '125ml', description: 'A blend of various fruits' },
        { name: 'Pineapple', flavor: 'Pineapple', size: '125ml', description: 'Sweet pineapple flavor' },
        { name: 'Black Currant', flavor: 'Black Currant', size: '125ml', description: 'Rich black currant taste' },
      ],
      nutritionFacts: {
        servingSize: '125ml',
        calories: 55,
        sugar: '12g',
        vitaminC: '30%',
      },
    },
    suncola: {
      name: t('suncola.name'),
      tagline: t('suncola.tagline'),
      description: t('suncola.description'),
      color: 'brand-red',
      gradient: 'from-red-400 to-brand-red',
      heroGradient: 'from-red-500 via-brand-red to-pink-500',
      heroImage: '/images/brands/suncola.png',
      products: [
        { name: 'Suncola Original', flavor: 'Cola', size: '250ml', description: 'Classic cola taste without the fizz' },
        { name: 'Suncola Original', flavor: 'Cola', size: '330ml', description: 'Classic cola taste without the fizz' },
        { name: 'Suncola Original', flavor: 'Cola', size: '1L', description: 'Family size classic cola' },
      ],
      nutritionFacts: {
        servingSize: '250ml',
        calories: 110,
        sugar: '27g',
      },
    },
    sunquick: {
      name: t('sunquick.name'),
      tagline: t('sunquick.tagline'),
      description: t('sunquick.description'),
      color: 'brand-orange',
      gradient: 'from-orange-400 to-brand-orange',
      heroGradient: 'from-orange-500 via-brand-orange to-yellow-500',
      heroImage: '/images/brands/sunquick.png',
      products: [
        { name: 'Orange Concentrate', flavor: 'Orange', size: '840ml', description: 'Premium orange cordial' },
        { name: 'Mango Concentrate', flavor: 'Mango', size: '840ml', description: 'Rich mango cordial' },
        { name: 'Mixed Fruit Concentrate', flavor: 'Mixed Fruit', size: '840ml', description: 'Blend of tropical fruits' },
        { name: 'Tropical Concentrate', flavor: 'Tropical', size: '840ml', description: 'Exotic tropical blend' },
      ],
      nutritionFacts: {
        servingSize: '25ml (diluted)',
        calories: 45,
        sugar: '10g',
      },
    },
  };

  const brand = brandData[brandSlug];

  if (!brand) return null;

  return (
    <>
      {/* Hero Section */}
      <section className={`bg-gradient-to-br ${brand.heroGradient} py-20 lg:py-28 relative overflow-hidden`}>
        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 start-1/4 w-64 h-64 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 end-1/4 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>

        <div className="container-custom relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Link
                href={`/${locale}/brands`}
                className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Back to All Brands
              </Link>

              <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
                {brand.name}
              </h1>
              <p className="text-2xl text-white/90 mb-6">
                {brand.tagline}
              </p>
              <p className="text-lg text-white/80 max-w-lg">
                {brand.description}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex justify-center"
            >
              <Image
                src={brand.heroImage}
                alt={brand.name}
                width={350}
                height={350}
                className="object-contain drop-shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-h2-mobile lg:text-h2 text-neutral-dark mb-4">
              Available Products
            </h2>
            <p className="text-lg text-neutral-gray">
              Explore our range of {brand.name} products
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {brand.products.map((product, index) => (
              <motion.div
                key={`${product.flavor}-${product.size}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-neutral-light rounded-xl overflow-hidden hover:shadow-lg transition-shadow"
              >
                {/* Product Image */}
                <div className={`h-40 bg-gradient-to-br ${brand.gradient} flex items-center justify-center p-4`}>
                  <Image
                    src={brand.heroImage}
                    alt={product.name}
                    width={120}
                    height={120}
                    className="object-contain h-full w-auto drop-shadow-lg"
                  />
                </div>

                <div className="p-4">
                  <h3 className="font-semibold text-neutral-dark mb-1">
                    {product.name}
                  </h3>
                  <p className="text-sm text-neutral-gray mb-2">
                    {product.description}
                  </p>
                  <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full bg-${brand.color}/10 text-${brand.color}`}>
                    {product.size}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Nutrition Facts */}
      <section className="section-padding bg-neutral-light">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl p-8 shadow-sm"
            >
              <h3 className="text-2xl font-bold text-neutral-dark mb-6">
                Nutrition Facts
              </h3>
              <p className="text-sm text-neutral-gray mb-6">
                Serving Size: {brand.nutritionFacts.servingSize}
              </p>

              <div className="space-y-4">
                <div className="flex justify-between py-3 border-b border-gray-200">
                  <span className="font-medium text-neutral-dark">Calories</span>
                  <span className="text-neutral-gray">{brand.nutritionFacts.calories}</span>
                </div>
                <div className="flex justify-between py-3 border-b border-gray-200">
                  <span className="font-medium text-neutral-dark">Sugar</span>
                  <span className="text-neutral-gray">{brand.nutritionFacts.sugar}</span>
                </div>
                {brand.nutritionFacts.vitaminC && (
                  <div className="flex justify-between py-3 border-b border-gray-200">
                    <span className="font-medium text-neutral-dark">Vitamin C</span>
                    <span className="text-neutral-gray">{brand.nutritionFacts.vitaminC} Daily Value</span>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-corporate-blue py-16">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              Where to Buy
            </h2>
            <p className="text-gray-300 mb-8">
              Find {brand.name} at supermarkets and retailers across Saudi Arabia and the GCC.
            </p>
            <Link href={`/${locale}/contact`}>
              <Button size="lg" variant="primary">
                Contact Us
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
