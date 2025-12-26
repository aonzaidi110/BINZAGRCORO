import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import BrandDetailClient from './BrandDetailClient';

interface BrandPageProps {
  params: { locale: string; brand: string };
}

const validBrands = ['suntop', 'suncola', 'sunquick'];

export function generateStaticParams() {
  return validBrands.flatMap((brand) => [
    { locale: 'en', brand },
    { locale: 'ar', brand },
  ]);
}

export async function generateMetadata({ params }: BrandPageProps): Promise<Metadata> {
  const brandName = params.brand.charAt(0).toUpperCase() + params.brand.slice(1);

  return {
    title: `${brandName} - Our Brands`,
    description: `Discover ${brandName} - a refreshing beverage from Binzagr CO-RO.`,
  };
}

export default function BrandPage({ params }: BrandPageProps) {
  if (!validBrands.includes(params.brand)) {
    notFound();
  }

  return <BrandDetailClient locale={params.locale} brandSlug={params.brand} />;
}
