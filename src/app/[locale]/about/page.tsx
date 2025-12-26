import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import AboutPageClient from './AboutPageClient';

interface AboutPageProps {
  params: { locale: string };
}

export async function generateMetadata({ params: { locale } }: AboutPageProps): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'about' });

  return {
    title: 'About Us',
    description: t('subtitle'),
  };
}

export default function AboutPage({ params: { locale } }: AboutPageProps) {
  return <AboutPageClient locale={locale} />;
}
