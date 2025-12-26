'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

interface LanguageToggleProps {
  locale: string;
}

export default function LanguageToggle({ locale }: LanguageToggleProps) {
  const pathname = usePathname();

  // Get the path without the locale prefix
  const pathWithoutLocale = pathname.replace(/^\/(en|ar)/, '') || '/';

  // Determine the target locale
  const targetLocale = locale === 'en' ? 'ar' : 'en';
  const targetPath = `/${targetLocale}${pathWithoutLocale}`;

  return (
    <Link
      href={targetPath}
      className={cn(
        'flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
        'text-neutral-dark hover:bg-neutral-light hover:text-corporate-blue',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow focus-visible:ring-offset-2'
      )}
      aria-label={`Switch to ${targetLocale === 'en' ? 'English' : 'Arabic'}`}
    >
      <svg
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
        />
      </svg>
      <span>{targetLocale === 'en' ? 'English' : 'العربية'}</span>
    </Link>
  );
}
