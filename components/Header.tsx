import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import { LocaleSwitch } from './LocaleSwitch';
import { ThemeToggle } from './ThemeToggle';

const copy = {
  services: { en: 'Services', ar: 'الخدمات' },
  cases: { en: 'Case studies', ar: 'حالات عملية' },
  about: { en: 'About', ar: 'عننا' },
  contact: { en: 'Contact', ar: 'تواصل' },
  cta: { en: 'Book a call', ar: 'احجز مكالمة' },
  sub: { en: 'Business Services', ar: 'خدمات الأعمال' },
  tagline: { en: 'Strategy, accounting and setup for growing businesses', ar: 'استراتيجية ومحاسبة وتأسيس للشركات النامية' },
  dark: { en: 'Dark', ar: 'ليلي' },
  light: { en: 'Light', ar: 'نهاري' },
  switchTo: { en: 'ع', ar: 'EN' },
  hours: { en: 'Sun–Thu, 9:00–18:00', ar: 'السبت–الخميس، ٩:٠٠–١٨:٠٠' },
};

export function Header({ locale }: { locale: Locale }) {
  const l = (key: keyof typeof copy) => copy[key][locale];
  return (
    <>
      <div className="topline">
        <div className="wrap">
          <span>{l('tagline')}</span>
          <span style={{ display: 'flex', gap: '1.2rem' }}>
            <span className="hide-sm">{l('hours')}</span>
            <a href="tel:+201000000002" dir="ltr">
              +20 100 000 0002
            </a>
          </span>
        </div>
      </div>
      <header className="header">
        <div className="wrap header-inner">
          <Link className="brand" href={`/${locale}`}>
            <strong>Jisr</strong>
            <span>{l('sub')}</span>
          </Link>
          <nav className="nav" aria-label="Main">
            <Link href={`/${locale}/services`}>{l('services')}</Link>
            <Link href={`/${locale}/case-studies`}>{l('cases')}</Link>
            <Link href={`/${locale}/about`}>{l('about')}</Link>
            <Link href={`/${locale}/contact`}>{l('contact')}</Link>
          </nav>
          <div className="tools">
            <LocaleSwitch locale={locale} label={l('switchTo')} />
            <ThemeToggle dark={l('dark')} light={l('light')} />
            <Link className="btn" href={`/${locale}/contact`}>
              {l('cta')}
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
