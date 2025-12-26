import type { Metadata } from 'next';
import ProductsPageClient from './ProductsPageClient';

interface ProductsPageProps {
  params: { locale: string };
}

export const metadata: Metadata = {
  title: 'Products',
  description: 'Explore our complete range of refreshing beverages including Suntop, Suncola, and Sunquick.',
};

export default function ProductsPage({ params: { locale } }: ProductsPageProps) {
  return <ProductsPageClient locale={locale} />;
}
