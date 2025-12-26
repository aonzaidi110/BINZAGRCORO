'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';

interface ProductBannerProps {
  locale: string;
}

export default function ProductBanner({ locale }: ProductBannerProps) {
  const t = useTranslations('productBanner');

  return (
    <section className="relative bg-success-green overflow-visible">
      <div className="container-custom relative">
        <div className="flex flex-col lg:flex-row items-center lg:items-end py-8 lg:py-0 lg:min-h-[200px]">
          {/* Left Content - Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-white lg:w-2/5 lg:py-12"
          >
            <p className="text-lg lg:text-xl leading-relaxed max-w-md">
              {t('description')}
            </p>
          </motion.div>

          {/* Right Content - Products and Mascot */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:w-3/5 flex items-end justify-center lg:justify-end relative lg:absolute lg:right-0 lg:bottom-0"
          >
            {/* Product Boxes */}
            <div className="flex items-end gap-2 lg:gap-3">
              {/* Product 1 - Berry (back left) */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="relative mb-4 lg:mb-6"
              >
                <Image
                  src="/images/banner/product-1.png"
                  alt="Suntop Berry"
                  width={90}
                  height={140}
                  className="object-contain w-16 h-24 lg:w-[90px] lg:h-[140px]"
                />
              </motion.div>

              {/* Product 2 - Strawberry (middle, higher) */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="relative mb-8 lg:mb-12 -mx-2 lg:-mx-3 z-10"
              >
                <Image
                  src="/images/banner/product-2.png"
                  alt="Suntop Strawberry"
                  width={100}
                  height={155}
                  className="object-contain w-20 h-28 lg:w-[100px] lg:h-[155px]"
                />
              </motion.div>

              {/* Product 3 - Mango (back right) */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="relative mb-4 lg:mb-6"
              >
                <Image
                  src="/images/banner/product-3.png"
                  alt="Suntop Mango"
                  width={90}
                  height={140}
                  className="object-contain w-16 h-24 lg:w-[90px] lg:h-[140px]"
                />
              </motion.div>
            </div>

            {/* Mascot */}
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="relative ml-2 lg:ml-4"
            >
              <Image
                src="/images/banner/mascot.png"
                alt="Suntop Mascot"
                width={160}
                height={200}
                className="object-contain w-24 h-32 lg:w-[160px] lg:h-[200px]"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Decorative Ellipse - Right Side */}
      <div className="absolute right-0 top-0 bottom-0 flex items-center pointer-events-none">
        <Image
          src="/images/banner/ellipse.png"
          alt=""
          width={150}
          height={150}
          className="w-24 lg:w-36 opacity-30"
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
