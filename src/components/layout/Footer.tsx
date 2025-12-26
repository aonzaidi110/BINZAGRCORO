'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';

interface FooterProps {
  locale: string;
}

export default function Footer({ locale }: FooterProps) {
  const t = useTranslations('footer');
  const tNav = useTranslations('nav');
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { href: `/${locale}`, label: tNav('home') },
    { href: `/${locale}/about`, label: tNav('about') },
    { href: `/${locale}/brands`, label: tNav('brands') },
    { href: `/${locale}/careers`, label: tNav('careers') },
    { href: `/${locale}/contact`, label: tNav('contact') },
  ];

  const legalLinks = [
    { href: `/${locale}/terms`, label: t('legal.terms') },
    { href: `/${locale}/privacy`, label: t('legal.privacy') },
    { href: `/${locale}/sitemap`, label: t('legal.sitemap') },
  ];

  return (
    <footer className="relative bg-brand-orange overflow-hidden">
      {/* Decorative Element - Right Side */}
      <div className="absolute right-0 top-0 bottom-0 opacity-30 pointer-events-none">
        <svg
          viewBox="0 0 200 300"
          className="h-full w-auto"
          fill="none"
        >
          <circle cx="150" cy="150" r="120" stroke="#FDB815" strokeWidth="40" />
          <path
            d="M180 50C180 50 200 20 230 30C220 50 200 60 180 50Z"
            fill="#FDB815"
          />
        </svg>
      </div>

      {/* Main Footer Content */}
      <div className="container-custom relative z-10 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-16">
          {/* Column 1 - Logo & Brands */}
          <div>
            {/* Main Logo */}
            <Link href={`/${locale}`} className="inline-block mb-6">
              <h2 className="text-3xl lg:text-4xl font-black text-white tracking-tight">
                BINZAGR C
                <span className="inline-block relative mx-0.5">
                  <svg
                    viewBox="0 0 40 40"
                    className="w-8 h-8 lg:w-10 lg:h-10 inline-block -mt-1"
                    aria-hidden="true"
                  >
                    <circle cx="20" cy="22" r="14" fill="white" />
                    <path
                      d="M20 10C26 10 30 14 30 20C30 24 27 28 23 29C19 30 15 28 13 25C11 22 12 17 15 15C17 13 20 13 22 15C23 16 24 18 23 20C22 22 20 23 18 22C17 21 17 19 18 18"
                      stroke="#F7941D"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <path d="M18 6C18 6 21 2 25 4C23 6 20 6 18 6Z" fill="#2D8B3D" />
                  </svg>
                </span>
                RO
              </h2>
            </Link>

            {/* Brand Logos */}
            <div className="flex items-center gap-4 mb-4">
              <Image
                src="/images/footer/suntop-logo.png"
                alt="Suntop"
                width={70}
                height={30}
                className="h-8 w-auto object-contain"
              />
              <Image
                src="/images/footer/sunquick-logo.png"
                alt="Sunquick"
                width={80}
                height={30}
                className="h-8 w-auto object-contain"
              />
              <Image
                src="/images/footer/suncola-logo.png"
                alt="Suncola"
                width={60}
                height={30}
                className="h-8 w-auto object-contain"
              />
            </div>

            {/* Tagline */}
            <p className="text-white/90 text-sm uppercase tracking-wide">
              {t('tagline')}
            </p>
          </div>

          {/* Column 2 - Navigation */}
          <div className="lg:text-center">
            <nav>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-white hover:text-brand-yellow transition-colors font-medium"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Column 3 - Follow Us & Contact */}
          <div>
            {/* Follow Us */}
            <div className="mb-8">
              <h4 className="text-white font-bold mb-4 uppercase tracking-wide">
                {t('followUs')}
              </h4>
              <div className="flex gap-3">
                <a
                  href="https://facebook.com/binzagrcoro"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-brand-orange hover:bg-brand-yellow hover:text-white transition-colors"
                  aria-label="Facebook"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                  </svg>
                </a>
                <a
                  href="https://instagram.com/binzagrcoro"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-brand-orange hover:bg-brand-yellow hover:text-white transition-colors"
                  aria-label="Instagram"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" />
                  </svg>
                </a>
                <a
                  href="https://linkedin.com/company/binzagrcoro"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-brand-orange hover:bg-brand-yellow hover:text-white transition-colors"
                  aria-label="LinkedIn"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Contact Us - Newsletter */}
            <div>
              <h4 className="text-white font-bold mb-4 uppercase tracking-wide">
                {t('contactUs')}
              </h4>
              <form className="flex">
                <input
                  type="email"
                  placeholder={t('newsletter.placeholder')}
                  className="flex-1 px-4 py-2.5 rounded-l-full bg-white text-neutral-dark placeholder:text-gray-400 focus:outline-none text-sm"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-brand-yellow rounded-r-full hover:bg-yellow-400 transition-colors"
                  aria-label="Subscribe"
                >
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-black/10 relative z-10">
        <div className="container-custom py-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <p className="text-white/80 text-sm">
              COPYRIGHT @ BINZAGR CO-RO LTD {currentYear}
            </p>

            {/* Legal Links */}
            <div className="flex items-center gap-6">
              {legalLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-white/80 text-sm hover:text-white transition-colors flex items-center gap-1"
                >
                  {link.label}
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              ))}
            </div>

            {/* Best Place to Work Badge */}
            <div className="flex-shrink-0">
              <Image
                src="/images/footer/best-place-to-work.png"
                alt="Great Place to Work - Best Workplaces Saudi Arabia"
                width={150}
                height={50}
                className="h-12 w-auto object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
