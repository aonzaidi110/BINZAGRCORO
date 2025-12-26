'use client';

import { motion } from 'framer-motion';
import { TrustBar } from '@/components/sections';

export default function SustainabilityPage() {
  const initiatives = [
    {
      icon: '♻️',
      title: 'Sustainable Packaging',
      description: 'We are committed to reducing our plastic footprint through recyclable packaging and exploring bio-based alternatives.',
      stats: '30% recycled content by 2025',
    },
    {
      icon: '💧',
      title: 'Water Conservation',
      description: 'Our manufacturing processes are optimized to minimize water usage and implement water recycling systems.',
      stats: '20% reduction in water usage',
    },
    {
      icon: '⚡',
      title: 'Energy Efficiency',
      description: 'Investing in renewable energy sources and energy-efficient equipment across our facilities.',
      stats: '15% solar energy by 2025',
    },
    {
      icon: '🌱',
      title: 'Responsible Sourcing',
      description: 'Working with certified suppliers who share our commitment to environmental and social responsibility.',
      stats: '100% certified fruit suppliers',
    },
  ];

  const goals = [
    { year: '2025', goal: 'Achieve 30% recycled content in all packaging' },
    { year: '2027', goal: 'Carbon neutral manufacturing operations' },
    { year: '2030', goal: '100% recyclable or reusable packaging' },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-success-green to-green-700 py-20 lg:py-28">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Sustainability
            </h1>
            <p className="text-xl text-white/90">
              Our commitment to a greener future for generations to come.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Initiatives */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-h2-mobile lg:text-h2 text-neutral-dark mb-4">
              Our Environmental Initiatives
            </h2>
            <p className="text-lg text-neutral-gray max-w-2xl mx-auto">
              We believe in doing business responsibly, protecting our environment while delivering quality products.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {initiatives.map((initiative, index) => (
              <motion.div
                key={initiative.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-neutral-light rounded-xl p-8"
              >
                <div className="text-5xl mb-4">{initiative.icon}</div>
                <h3 className="text-xl font-bold text-neutral-dark mb-3">
                  {initiative.title}
                </h3>
                <p className="text-neutral-gray mb-4">
                  {initiative.description}
                </p>
                <div className="inline-block px-4 py-2 bg-success-green/10 text-success-green rounded-full text-sm font-medium">
                  {initiative.stats}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Goals Timeline */}
      <section className="section-padding bg-neutral-light">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-h2-mobile lg:text-h2 text-neutral-dark mb-4">
              Our Sustainability Roadmap
            </h2>
          </motion.div>

          <div className="max-w-2xl mx-auto">
            {goals.map((goal, index) => (
              <motion.div
                key={goal.year}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="flex gap-6 mb-8 last:mb-0"
              >
                <div className="flex-shrink-0 w-20 h-20 bg-success-green rounded-full flex items-center justify-center text-white font-bold text-xl">
                  {goal.year}
                </div>
                <div className="flex-1 bg-white rounded-xl p-6 shadow-sm">
                  <p className="text-neutral-dark font-medium">{goal.goal}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <TrustBar />
    </>
  );
}
