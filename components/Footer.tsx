import Link from 'next/link';
import type { Locale } from '@/lib/i18n';

const copy = {
  blurb: {
    en: 'Jisr helps founders and family businesses make decisions with numbers. Fixed prices, one named contact, no rotating account managers.',
    ar: 'جسر بيساعد المؤسسين وشركات العيلة ياخدوا قرارات بأرقام. أسعار ثابتة، شخص معروف بيتابعك، ومن غير مديرين حساب بيتغيروا.',
  },
  company: { en: 'Firm', ar: 'الشركة' },
  services: { en: 'Services', ar: 'الخدمات' },
  about: { en: 'About', ar: 'عننا' },
  cases: { en: 'Case studies', ar: 'حالات عملية' },
  contact: { en: 'Contact', ar: 'تواصل' },
  credits: { en: 'Licences', ar: 'التراخيص' },
  reach: { en: 'Contact', ar: 'تواصل' },
  address: { en: 'Address', ar: 'العنوان' },
  addressV: { en: '12 Sample Tower, Garden Quarter, Alexandria (fictional)', ar: '١٢ برج تجريبي، حي الجنينة، الإسكندرية (خيالي)' },
  note: {
    en: 'Sample template: business names, people, prices, client quotes and figures are fictional. Photos are real and openly licensed.',
    ar: 'قالب تجريبي: أسماء الشركات والأشخاص والأسعار وآراء العملاء والأرقام خيالية. الصور حقيقية بترخيص مفتوح.',
  },
};

export function Footer({ locale }: { locale: Locale }) {
  const l = (key: keyof typeof copy) => copy[key][locale];
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="foot">
          <div>
            <div className="brand" style={{ marginBottom: '.8rem' }}>
              <strong>Jisr</strong>
            </div>
            <p style={{ maxWidth: '34ch' }}>{l('blurb')}</p>
          </div>
          <div>
            <h4>{l('company')}</h4>
            <ul>
              <li>
                <Link href={`/${locale}/about`}>{l('about')}</Link>
              </li>
              <li>
                <Link href={`/${locale}/case-studies`}>{l('cases')}</Link>
              </li>
              <li>
                <Link href={`/${locale}/credits`}>{l('credits')}</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>{l('services')}</h4>
            <ul>
              <li>
                <Link href={`/${locale}/services#strategy`}>{locale === 'ar' ? 'استراتيجية' : 'Strategy'}</Link>
              </li>
              <li>
                <Link href={`/${locale}/services#accounting`}>{locale === 'ar' ? 'محاسبة وضرائب' : 'Accounting and tax'}</Link>
              </li>
              <li>
                <Link href={`/${locale}/services#setup`}>{locale === 'ar' ? 'تأسيس' : 'Company setup'}</Link>
              </li>
              <li>
                <Link href={`/${locale}/services`}>{locale === 'ar' ? 'كل الخدمات' : 'All services'}</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>{l('reach')}</h4>
            <ul>
              <li>
                <a href="mailto:hello@example.com">hello@example.com</a>
              </li>
              <li>
                <a href="tel:+201000000002" dir="ltr">
                  +20 100 000 0002
                </a>
              </li>
              <li>{l('addressV')}</li>
            </ul>
          </div>
        </div>
        <div className="sample-note">{l('note')}</div>
        <div className="foot-bottom">
          <span>© 2026 Jisr Business Services</span>
          <span>{locale === 'ar' ? 'قالب من صنع أحمد حسين' : 'Template by Ahmed Hussien'}</span>
        </div>
      </div>
    </footer>
  );
}
