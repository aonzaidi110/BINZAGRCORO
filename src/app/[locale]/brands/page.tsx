import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import BrandsPageClient from './BrandsPageClient';

interface BrandsPageProps {
  params: { locale: string };
}

export async function generateMetadata({ params: { locale } }: BrandsPageProps): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'brands' });

  return {
    title: t('title'),
    description: t('subtitle'),
  };
}

export default function BrandsPage({ params: { locale } }: BrandsPageProps) {
  return <BrandsPageClient locale={locale} />;
}
