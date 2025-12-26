'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button, Card, CardContent } from '@/components/ui';

interface DistributorsPageProps {
  params: { locale: string };
}

export default function DistributorsPage({ params: { locale } }: DistributorsPageProps) {
  const tNav = useTranslations('nav');

  const benefits = [
    {
      icon: '📦',
      title: 'Established Brands',
      description: 'Partner with Suntop, Suncola, and Sunquick - trusted names in the GCC.',
    },
    {
      icon: '🚚',
      title: 'Reliable Supply Chain',
      description: 'Consistent product availability with efficient logistics support.',
    },
    {
      icon: '📈',
      title: 'Marketing Support',
      description: 'Access to marketing materials, promotions, and brand campaigns.',
    },
    {
      icon: '💼',
      title: 'Dedicated Support',
      description: 'Assigned account managers and dedicated customer service.',
    },
    {
      icon: '📊',
      title: 'Competitive Margins',
      description: 'Attractive pricing structures with volume incentives.',
    },
    {
      icon: '🌍',
      title: 'Regional Exclusivity',
      description: 'Territory-based distribution opportunities available.',
    },
  ];

  const regions = [
    { name: 'Saudi Arabia', status: 'Active' },
    { name: 'UAE', status: 'Active' },
    { name: 'Qatar', status: 'Active' },
    { name: 'Kuwait', status: 'Active' },
    { name: 'Bahrain', status: 'Active' },
    { name: 'Oman', status: 'Active' },
    { name: 'Egypt', status: 'Expanding' },
    { name: 'Jordan', status: 'Expanding' },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="bg-corporate-blue py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute bottom-0 start-1/4 w-96 h-96 bg-brand-orange rounded-full blur-3xl" />
        </div>

        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              {tNav('distributors')}
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Join our network of successful distribution partners across the GCC and beyond.
            </p>
            <Link href={`/${locale}/contact`}>
              <Button size="lg" variant="primary">
                Become a Partner
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-h2-mobile lg:text-h2 text-neutral-dark mb-4">
              Why Partner With Us
            </h2>
            <p className="text-lg text-neutral-gray max-w-2xl mx-auto">
              We provide comprehensive support to help our distribution partners succeed.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full">
                  <CardContent className="p-6">
                    <div className="text-4xl mb-4">{benefit.icon}</div>
                    <h3 className="text-lg font-semibold text-neutral-dark mb-2">
                      {benefit.title}
                    </h3>
                    <p className="text-neutral-gray">
                      {benefit.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Regions */}
      <section className="section-padding bg-neutral-light">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-h2-mobile lg:text-h2 text-neutral-dark mb-4">
              Our Distribution Network
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {regions.map((region, index) => (
              <motion.div
                key={region.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-white p-4 rounded-lg text-center"
              >
                <div className="font-medium text-neutral-dark">{region.name}</div>
                <div className={`text-xs mt-1 ${
                  region.status === 'Active' ? 'text-success-green' : 'text-brand-orange'
                }`}>
                  {region.status}
                </div>
              </motion.div>
            ))}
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
              Ready to Get Started?
            </h2>
            <p className="text-gray-300 mb-8 max-w-xl mx-auto">
              Contact us today to discuss distribution opportunities in your region.
            </p>
            <Link href={`/${locale}/contact`}>
              <Button size="lg" variant="primary">
                Contact Our Team
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
