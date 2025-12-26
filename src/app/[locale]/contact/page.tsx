import type { Metadata } from 'next';
import ContactPageClient from './ContactPageClient';

interface ContactPageProps {
  params: { locale: string };
}

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with Binzagr CO-RO for inquiries, partnerships, and support.',
};

export default function ContactPage({ params: { locale } }: ContactPageProps) {
  return <ContactPageClient locale={locale} />;
}
