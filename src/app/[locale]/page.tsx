import type { Metadata } from 'next';
import { Hero, TrustBar, BrandShowcase, ProductBanner, AboutSection, StatsSection, CareerTeaser, GetInTouch } from '@/components/sections';

interface HomePageProps {
  params: { locale: string };
}

export const metadata: Metadata = {
  title: 'Home',
  description:
    'Binzagr CO-RO - Official manufacturer of Suntop, Suncola, and Sunquick beverages in Saudi Arabia. Quality refreshment since 1976.',
};

export default function HomePage({ params: { locale } }: HomePageProps) {
  return (
    <>
      <Hero locale={locale} />
      <TrustBar />
      <BrandShowcase locale={locale} />
      <ProductBanner locale={locale} />
      <AboutSection locale={locale} />
      <StatsSection />
      <CareerTeaser locale={locale} />
      <GetInTouch locale={locale} />
    </>
  );
}
