import type { Metadata } from 'next';
import CareersPageClient from './CareersPageClient';

interface CareersPageProps {
  params: { locale: string };
}

export const metadata: Metadata = {
  title: 'Careers',
  description: 'Join Binzagr CO-RO - Explore career opportunities and be part of our team.',
};

export default function CareersPage({ params: { locale } }: CareersPageProps) {
  return <CareersPageClient locale={locale} />;
}
