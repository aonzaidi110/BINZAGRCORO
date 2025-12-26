import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/lib/routing';
import { isRTL } from '@/lib/utils';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import TopBar from '@/components/layout/TopBar';
import '@/app/globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: {
    template: '%s | Binzagr CO-RO',
    default: 'Binzagr CO-RO | Premium Beverages Saudi Arabia',
  },
  description:
    'Official manufacturer of Suntop, Suncola, and Sunquick beverages in Saudi Arabia. Quality refreshment since 1976.',
  keywords: [
    'Binzagr',
    'CO-RO',
    'Suntop',
    'Suncola',
    'Sunquick',
    'beverages',
    'Saudi Arabia',
    'juice',
    'drinks',
  ],
  authors: [{ name: 'Binzagr CO-RO' }],
  openGraph: {
    type: 'website',
    siteName: 'Binzagr CO-RO',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
  },
  robots: {
    index: true,
    follow: true,
  },
};

interface RootLayoutProps {
  children: React.ReactNode;
  params: { locale: string };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params: { locale },
}: RootLayoutProps) {
  if (!routing.locales.includes(locale as typeof routing.locales[number])) {
    notFound();
  }

  const messages = await getMessages();
  const rtl = isRTL(locale);

  return (
    <html lang={locale} dir={rtl ? 'rtl' : 'ltr'} className={inter.variable}>
      <body className="flex min-h-screen flex-col">
        <NextIntlClientProvider messages={messages}>
          <a href="#main-content" className="skip-nav">
            Skip to main content
          </a>
          <TopBar locale={locale} />
          <Header locale={locale} />
          <main id="main-content" className="flex-grow">
            {children}
          </main>
          <Footer locale={locale} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
