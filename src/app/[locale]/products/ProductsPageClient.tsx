'use client';

import { useState, useMemo } from 'react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Button, Badge } from '@/components/ui';

interface ProductsPageClientProps {
  locale: string;
}

interface Product {
  id: string;
  name: string;
  brand: 'suntop' | 'suncola' | 'sunquick';
  flavor: string;
  size: string;
  description: string;
  isNew?: boolean;
}

export default function ProductsPageClient({ locale }: ProductsPageClientProps) {
  const tCommon = useTranslations('common');

  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [selectedSize, setSelectedSize] = useState<string>('all');

  const products: Product[] = [
    // Suntop products
    { id: 'suntop-orange-125', name: 'Suntop Orange', brand: 'suntop', flavor: 'Orange', size: '125ml', description: 'Classic orange juice with Vitamin C' },
    { id: 'suntop-berry-125', name: 'Suntop Berry Mix', brand: 'suntop', flavor: 'Berry Mix', size: '125ml', description: 'Delicious blend of berries' },
    { id: 'suntop-apple-125', name: 'Suntop Apple', brand: 'suntop', flavor: 'Apple', size: '125ml', description: 'Crisp and refreshing apple' },
    { id: 'suntop-mango-125', name: 'Suntop Mango', brand: 'suntop', flavor: 'Mango', size: '125ml', description: 'Tropical mango goodness' },
    { id: 'suntop-mixed-125', name: 'Suntop Mixed Fruit', brand: 'suntop', flavor: 'Mixed Fruit', size: '125ml', description: 'A blend of various fruits' },
    { id: 'suntop-pineapple-125', name: 'Suntop Pineapple', brand: 'suntop', flavor: 'Pineapple', size: '125ml', description: 'Sweet pineapple flavor' },
    { id: 'suntop-blackcurrant-125', name: 'Suntop Black Currant', brand: 'suntop', flavor: 'Black Currant', size: '125ml', description: 'Rich black currant taste' },

    // Suncola products
    { id: 'suncola-original-250', name: 'Suncola Original', brand: 'suncola', flavor: 'Cola', size: '250ml', description: 'Classic cola taste without the fizz' },
    { id: 'suncola-original-330', name: 'Suncola Original', brand: 'suncola', flavor: 'Cola', size: '330ml', description: 'Classic cola taste without the fizz' },
    { id: 'suncola-original-1000', name: 'Suncola Family', brand: 'suncola', flavor: 'Cola', size: '1L', description: 'Family size classic cola' },

    // Sunquick products
    { id: 'sunquick-orange-840', name: 'Sunquick Orange', brand: 'sunquick', flavor: 'Orange', size: '840ml', description: 'Premium orange cordial', isNew: true },
    { id: 'sunquick-mango-840', name: 'Sunquick Mango', brand: 'sunquick', flavor: 'Mango', size: '840ml', description: 'Rich mango cordial' },
    { id: 'sunquick-mixed-840', name: 'Sunquick Mixed Fruit', brand: 'sunquick', flavor: 'Mixed Fruit', size: '840ml', description: 'Tropical fruit blend' },
    { id: 'sunquick-tropical-840', name: 'Sunquick Tropical', brand: 'sunquick', flavor: 'Tropical', size: '840ml', description: 'Exotic tropical blend' },
  ];

  const brands = [
    { value: 'all', label: 'All Brands' },
    { value: 'suntop', label: 'Suntop', color: 'bg-brand-yellow' },
    { value: 'suncola', label: 'Suncola', color: 'bg-brand-orange' },
    { value: 'sunquick', label: 'Sunquick', color: 'bg-brand-red' },
  ];

  const sizes = [
    { value: 'all', label: 'All Sizes' },
    { value: '125ml', label: '125ml' },
    { value: '250ml', label: '250ml' },
    { value: '330ml', label: '330ml' },
    { value: '840ml', label: '840ml' },
    { value: '1L', label: '1L' },
  ];

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesBrand = selectedBrand === 'all' || product.brand === selectedBrand;
      const matchesSize = selectedSize === 'all' || product.size === selectedSize;
      return matchesBrand && matchesSize;
    });
  }, [selectedBrand, selectedSize]);

  const getBrandColor = (brand: string) => {
    switch (brand) {
      case 'suntop': return 'from-yellow-400 to-brand-yellow';
      case 'suncola': return 'from-orange-400 to-brand-orange';
      case 'sunquick': return 'from-red-400 to-brand-red';
      default: return 'from-gray-400 to-gray-500';
    }
  };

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
              Our Products
            </h1>
            <p className="text-xl text-gray-300">
              Discover our complete range of refreshing beverages
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters & Products */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          {/* Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap gap-4 mb-8 p-4 bg-neutral-light rounded-xl"
          >
            {/* Brand Filter */}
            <div className="flex-1 min-w-[200px]">
              <label className="block text-sm font-medium text-neutral-gray mb-2">
                Filter by Brand
              </label>
              <div className="flex flex-wrap gap-2">
                {brands.map((brand) => (
                  <button
                    key={brand.value}
                    onClick={() => setSelectedBrand(brand.value)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      selectedBrand === brand.value
                        ? 'bg-corporate-blue text-white'
                        : 'bg-white text-neutral-dark hover:bg-gray-100'
                    }`}
                  >
                    {brand.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Filter */}
            <div className="flex-1 min-w-[200px]">
              <label className="block text-sm font-medium text-neutral-gray mb-2">
                Filter by Size
              </label>
              <div className="flex flex-wrap gap-2">
                {sizes.map((size) => (
                  <button
                    key={size.value}
                    onClick={() => setSelectedSize(size.value)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      selectedSize === size.value
                        ? 'bg-corporate-blue text-white'
                        : 'bg-white text-neutral-dark hover:bg-gray-100'
                    }`}
                  >
                    {size.label}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Results Count */}
          <div className="mb-6 text-neutral-gray">
            Showing {filteredProducts.length} of {products.length} products
          </div>

          {/* Products Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: index * 0.03 }}
                  className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow border border-gray-100"
                >
                  {/* Product Image */}
                  <div className={`h-44 bg-gradient-to-br ${getBrandColor(product.brand)} flex items-center justify-center relative`}>
                    {product.isNew && (
                      <Badge variant="success" className="absolute top-3 end-3">
                        New
                      </Badge>
                    )}
                    <div className="w-20 h-32 bg-white/30 rounded-xl flex items-center justify-center backdrop-blur-sm">
                      <span className="text-white text-sm font-bold rotate-[-90deg] whitespace-nowrap">
                        {product.flavor}
                      </span>
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="font-semibold text-neutral-dark">
                        {product.name}
                      </h3>
                      <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                        product.brand === 'suntop' ? 'bg-brand-yellow/10 text-brand-yellow' :
                        product.brand === 'suncola' ? 'bg-brand-orange/10 text-brand-orange' :
                        'bg-brand-red/10 text-brand-red'
                      }`}>
                        {product.size}
                      </span>
                    </div>
                    <p className="text-sm text-neutral-gray mb-3">
                      {product.description}
                    </p>
                    <Link
                      href={`/${locale}/brands/${product.brand}`}
                      className="text-sm font-medium text-corporate-blue hover:underline"
                    >
                      View Brand →
                    </Link>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* No Results */}
          {filteredProducts.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <p className="text-neutral-gray mb-4">
                No products match your current filters.
              </p>
              <Button
                variant="secondary"
                onClick={() => {
                  setSelectedBrand('all');
                  setSelectedSize('all');
                }}
              >
                Clear Filters
              </Button>
            </motion.div>
          )}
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
              Looking for Specific Products?
            </h2>
            <p className="text-neutral-gray mb-6">
              Contact us for wholesale inquiries or distribution partnerships.
            </p>
            <Link href={`/${locale}/contact`}>
              <Button size="lg">Contact Sales</Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
