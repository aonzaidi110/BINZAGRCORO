'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui';

interface FAQPageProps {
  params: { locale: string };
}

export default function FAQPage({ params: { locale } }: FAQPageProps) {
  const tNav = useTranslations('nav');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'Where can I buy Binzagr CO-RO products?',
      answer: 'Our products are available at major supermarkets, grocery stores, and retailers across Saudi Arabia and the GCC region. This includes Tamimi Markets, Panda, Carrefour, Lulu Hypermarket, and many more.',
    },
    {
      question: 'Are your products halal certified?',
      answer: 'Yes, all our products are halal certified. We maintain strict quality and compliance standards to ensure our products meet halal requirements.',
    },
    {
      question: 'What is the shelf life of your products?',
      answer: 'Shelf life varies by product. Suntop juice drinks typically have a 12-month shelf life, Suncola has 18 months, and Sunquick concentrates can last up to 24 months when stored properly in a cool, dry place.',
    },
    {
      question: 'Do your products contain artificial preservatives?',
      answer: 'We use minimal artificial preservatives in our products. Our Suntop range is made with no artificial preservatives, relying instead on aseptic packaging technology to maintain freshness.',
    },
    {
      question: 'How can I become a distributor?',
      answer: 'We welcome distribution partnerships. Please visit our For Distributors page or contact our sales team directly. We evaluate potential partners based on market coverage, logistics capabilities, and alignment with our brand values.',
    },
    {
      question: 'Do you offer product samples for businesses?',
      answer: 'Yes, we can provide product samples for qualified business inquiries. Please contact our sales team with details about your business and requirements.',
    },
    {
      question: 'Are your packaging materials recyclable?',
      answer: 'We are committed to sustainability. Our Tetra Pak cartons are recyclable, and we are actively working on increasing recycled content in all our packaging. Please check local recycling guidelines in your area.',
    },
    {
      question: 'How do I apply for a job at Binzagr CO-RO?',
      answer: 'Visit our Careers page to see current job openings. You can apply directly through our website. We also accept general applications - send your CV to our HR team even if there is no current opening that matches your profile.',
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="bg-corporate-blue py-16 lg:py-20">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {tNav('faq')}
            </h1>
            <p className="text-xl text-gray-300">
              Find answers to commonly asked questions about our products and services.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="border-b border-gray-200 last:border-0"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full py-6 flex items-center justify-between text-start focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow focus-visible:ring-offset-2 rounded"
                  aria-expanded={openIndex === index}
                >
                  <span className="text-lg font-medium text-neutral-dark pe-4">
                    {faq.question}
                  </span>
                  <span className={`flex-shrink-0 w-6 h-6 flex items-center justify-center transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}>
                    <svg className="w-5 h-5 text-neutral-gray" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </button>

                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 text-neutral-gray">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-neutral-light py-16">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl font-bold text-neutral-dark mb-4">
              Still Have Questions?
            </h2>
            <p className="text-neutral-gray mb-6">
              Our team is here to help. Get in touch with us.
            </p>
            <Link href={`/${locale}/contact`}>
              <Button size="lg">Contact Us</Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
