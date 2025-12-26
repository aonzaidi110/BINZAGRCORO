'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { PageHero } from '@/components/sections';

interface AboutPageClientProps {
  locale: string;
}

export default function AboutPageClient({ locale }: AboutPageClientProps) {
  const t = useTranslations('about');

  const productionStats = [
    { value: '1.4 Billion', label: 'Packs Annually' },
    { value: '280 Million', label: 'Liters Annually' },
    { value: '180,000', label: 'Bottles Daily' },
    { value: '50 Million', label: 'Bottles Yearly' },
  ];

  const fillingMachines = [
    { name: 'P10 A3 Speed', value: '24,000 bricks/hour' },
    { name: '1L A3 Speed', value: '7,500 bricks/hour' },
    { name: 'Dream Cap Machine', value: '9,000 bricks/hour' },
    { name: 'TCA Machine', value: '17,000 bricks/hour' },
  ];

  const productionLines = [
    { size: '125ml', lines: 6 },
    { size: '180ml', lines: 1 },
    { size: '250ml', lines: 3 },
    { size: '330ml', lines: 1 },
    { size: '1L', lines: 1 },
    { size: '700ml', lines: 1 },
    { size: '350ml', lines: 1 },
  ];

  const certifications = [
    {
      name: 'HACCP CERTIFIED',
      year: '2011',
      image: '/images/about/haccp-badge.png'
    },
    {
      name: 'FOOD SAFETY MANAGEMENT SYSTEM',
      subtitle: 'ISO 22000:2005\nISO 22000:2018',
      year: '2014\n2018',
      image: '/images/about/iso-22000.png'
    },
    {
      name: 'AWARDED THE MOST EFFICIENT TETRA FACTORY IN THE WORLD',
      year: '2017',
      image: '/images/about/tetra-pack.png'
    },
    {
      name: 'OCCUPATION HEALTH & SAFETY MANAGEMENT SYSTEM',
      subtitle: 'ISO 45001:2018',
      year: '2019',
      image: '/images/about/iso-45001.png'
    },
    {
      name: 'SFDA EVALUATION A+',
      year: '2020\n2021',
      image: '/images/about/sfda.png'
    },
  ];

  const productionLineImages = [
    { size: '125ml', lines: '6 Lines', image: '/images/about/products/125ml.png' },
    { size: '180ml', lines: '1 Line', image: '/images/about/products/180ml.png' },
    { size: '250ml', lines: '3 Lines', image: '/images/about/products/250ml.png' },
    { size: '330ml', lines: '1 Line', image: '/images/about/products/330ml.png' },
    { size: '1L', lines: '1 Line', image: '/images/about/products/1L.png' },
    { size: '700ml', lines: '1 Line', image: '/images/about/products/700ml.png' },
    { size: '350ml', lines: '1 Line', image: '/images/about/products/350ml.png' },
  ];

  return (
    <>
      {/* Hero Section */}
      <PageHero title="About Us" />

      {/* Our Company Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl lg:text-4xl font-bold text-brand-orange mb-6">
                Our Company
              </h2>
              <p className="text-neutral-gray mb-4 leading-relaxed">
                Every day, our products quench the thirst of thousands of people worldwide. The organization manufactures Sunquick, Suntop, and Suncola brands.
              </p>
              <p className="text-neutral-gray mb-4 leading-relaxed">
                Danish brothers Flemming and Jep Petersen established CO-RO in 1942 from a small Copenhagen kitchen. Today, our brands are present in over 80 countries and provide more than 3.5 billion servings of high-quality fruit-based beverages and ice lollies yearly.
              </p>
              <p className="text-neutral-gray leading-relaxed">
                Headquarters, innovation center, and primary factory remain in Denmark. Regional offices operate in Dubai and Kuala Lumpur. Facilities exist in Saudi Arabia, China, Malaysia, Sri Lanka, Kenya, and Iraq.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <Image
                src="/images/about/about-below.png"
                alt="Binzagr CO-RO Facility"
                width={600}
                height={400}
                className="rounded-2xl shadow-lg w-full"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Purpose and Strategy */}
      <section className="section-padding bg-neutral-light">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="order-2 lg:order-1"
            >
              <Image
                src="/images/about/mission.png"
                alt="Our Purpose"
                width={600}
                height={400}
                className="rounded-2xl shadow-lg w-full"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="order-1 lg:order-2"
            >
              <h2 className="text-3xl lg:text-4xl font-bold text-brand-orange mb-6">
                Our Purpose and Strategy
              </h2>
              <p className="text-neutral-gray mb-4 leading-relaxed">
                The CO-RO group is financially strong with 1200 highly engaged employees worldwide. Our business has more than doubled over ten years.
              </p>
              <p className="text-neutral-gray mb-4 leading-relaxed">
                Our goal is to be a growth company. We will stay true to our purpose – to Refresh and Delight – bringing the 'WOW' to consumers through great tastes and amazing experiences.
              </p>
              <p className="text-neutral-gray leading-relaxed">
                We remain committed to sustainable growth and innovation while maintaining the highest standards of quality and safety.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quality Focus */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-brand-orange mb-4">
              Quality Focus
            </h2>
            <p className="text-neutral-gray max-w-3xl mx-auto">
              At Binzagr CO-RO, quality is at the heart of everything we do. We maintain the highest international standards to ensure our products meet and exceed customer expectations.
            </p>
          </motion.div>

          {/* Certifications Timeline */}
          <div className="space-y-4 max-w-5xl mx-auto">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-4"
              >
                {/* Yellow Badge Circle */}
                <div className="flex-shrink-0 w-16 h-16 bg-brand-yellow rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-success-green" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15l-5-5 1.41-1.41L11 14.17l7.59-7.59L20 8l-9 9z"/>
                  </svg>
                </div>

                {/* Orange Bar - Certification Name */}
                <div className="flex-1 bg-brand-orange text-white py-4 px-6 rounded-sm">
                  <p className="font-semibold text-sm lg:text-base whitespace-pre-line">
                    {cert.name}
                    {cert.subtitle && (
                      <span className="block text-white/90 text-sm mt-1">{cert.subtitle}</span>
                    )}
                  </p>
                </div>

                {/* Green Bar - Year */}
                <div className="w-24 lg:w-32 bg-success-green text-white py-4 px-4 rounded-sm text-center">
                  <p className="font-bold text-lg whitespace-pre-line">{cert.year}</p>
                </div>

                {/* Badge Image */}
                <div className="flex-shrink-0 w-16 h-16 hidden md:flex items-center justify-center">
                  <Image
                    src={cert.image}
                    alt={cert.name}
                    width={60}
                    height={60}
                    className="object-contain"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Automation And Technology */}
      <section className="section-padding bg-corporate-blue text-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Automation And Technology Development
            </h2>
            <p className="text-gray-300 max-w-3xl mx-auto">
              Our state-of-the-art facilities are equipped with the latest technology to ensure efficient production and consistent quality.
            </p>
          </motion.div>

          {/* Production Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {productionStats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/10 rounded-xl p-6 text-center backdrop-blur-sm"
              >
                <div className="text-3xl lg:text-4xl font-bold text-brand-yellow mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-300 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Filling Machines */}
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xl font-bold mb-4 text-brand-yellow">Filling Machine Specifications</h3>
              <div className="space-y-3">
                {fillingMachines.map((machine) => (
                  <div key={machine.name} className="flex justify-between items-center bg-white/5 rounded-lg p-3">
                    <span className="text-gray-300">{machine.name}</span>
                    <span className="text-white font-semibold">{machine.value}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xl font-bold mb-4 text-brand-yellow">Production Lines by Size</h3>
              <div className="grid grid-cols-2 gap-3">
                {productionLines.map((line) => (
                  <div key={line.size} className="flex justify-between items-center bg-white/5 rounded-lg p-3">
                    <span className="text-gray-300">{line.size}</span>
                    <span className="text-white font-semibold">{line.lines} {line.lines > 1 ? 'lines' : 'line'}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Production Lines Visual */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-brand-orange mb-4">
              Production Lines
            </h2>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-4 lg:gap-6">
            {productionLineImages.map((product, index) => (
              <motion.div
                key={product.size}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col items-center"
              >
                <div className="h-32 lg:h-40 flex items-end justify-center mb-2">
                  <Image
                    src={product.image}
                    alt={`${product.size} Product`}
                    width={100}
                    height={140}
                    className="object-contain h-full w-auto"
                  />
                </div>
                <div className="bg-success-green text-white py-2 px-4 rounded-sm text-center min-w-[80px]">
                  <p className="font-bold text-lg">{product.size}</p>
                  <p className="text-sm">{product.lines}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Did You Know */}
      <section className="section-padding bg-[#f8f5f0]">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl lg:text-4xl font-bold text-brand-orange mb-6 italic">
                Did You Know?
              </h2>
              <p className="text-neutral-dark text-lg leading-relaxed">
                Our refreshing premium products might be known all over the world, but few know CO-RO's product development and main production takes place in Denmark.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <Image
                src="/images/about/denmark-factory.png"
                alt="Original CO-RO Factory in Denmark"
                width={600}
                height={400}
                className="rounded-lg shadow-lg w-full"
              />
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
