import Link from 'next/link';
import type { Metadata } from 'next';
import { EnquiryForm } from '@/components/EnquiryForm';
import { isLocale, type Locale } from '@/lib/i18n';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Book a free 30-minute call. One office in Alexandria, Sunday to Thursday.',
};

const copy = {
  crumb: { en: 'Contact', ar: 'تواصل' },
  title: { en: 'Book a free 30-minute call', ar: 'احجز مكالمة ٣٠ دقيقة مجانية' },
  lead: {
    en: 'No discovery deck, no sales script. A partner listens to the problem and tells you whether we are the right firm for it.',
    ar: 'من غير عرض تقديمي ولا سكريبت بيع. شريك بيسمع المشكلة وبيقلك لو إحنا الشركة المناسبة ليها.',
  },
  formHead: { en: 'Tell us about the business', ar: 'قولنا عن الشركة' },
  detailsHead: { en: 'The office', ar: 'المكتب' },
  phone: { en: 'Phone', ar: 'تليفون' },
  email: { en: 'Email', ar: 'إيميل' },
  hours: { en: 'Hours', ar: 'المواعيد' },
  hoursV: { en: 'Sunday to Thursday, 9:00 - 18:00', ar: 'السبت للخميس، ٩:٠٠ - ١٨:٠٠' },
  address: { en: 'Address', ar: 'العنوان' },
  addressV: { en: '12 Sample Tower, Garden Quarter, Alexandria (fictional)', ar: '١٢ برج تجريبي، حي الجنينة، الإسكندرية (خيالي)' },
  nextHead: { en: 'What happens after you send this', ar: 'بيحصل إيه بعد ما تبعت' },
  next: [
    { en: 'A partner replies within one working day.', ar: 'شريك بيرد في خلال يوم عمل.' },
    { en: 'A 30-minute call, usually the same week.', ar: 'مكالمة ٣٠ دقيقة، عادةً في نفس الأسبوع.' },
    { en: 'If it fits, a fixed-price proposal within three days.', ar: 'لو مناسب، عرض بسعر ثابت في خلال ٣ أيام.' },
  ],
};

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="crumbs">
            <Link href={`/${locale}`}>{locale === 'ar' ? 'الرئيسية' : 'Home'}</Link> / {copy.crumb[locale]}
          </p>
          <h1>{copy.title[locale]}</h1>
          <p className="lead">{copy.lead[locale]}</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap two">
          <div>
            <h2 style={{ marginBottom: '1rem' }}>{copy.formHead[locale]}</h2>
            <EnquiryForm locale={locale} />
          </div>
          <div>
            <h2 style={{ marginBottom: '1rem' }}>{copy.detailsHead[locale]}</h2>
            <div className="stack">
              <div>
                <div className="eyebrow">{copy.phone[locale]}</div>
                <a className="big-link" href="tel:+201000000002" dir="ltr">
                  +20 100 000 0002
                </a>
              </div>
              <div>
                <div className="eyebrow">{copy.email[locale]}</div>
                <a href="mailto:hello@example.com">hello@example.com</a>
              </div>
              <div>
                <div className="eyebrow">{copy.hours[locale]}</div>
                <p>{copy.hoursV[locale]}</p>
              </div>
              <div>
                <div className="eyebrow">{copy.address[locale]}</div>
                <p>{copy.addressV[locale]}</p>
              </div>
            </div>
            <div style={{ marginTop: '2rem' }}>
              <h3 style={{ marginBottom: '.7rem' }}>{copy.nextHead[locale]}</h3>
              <ol style={{ margin: 0, paddingInlineStart: '1.1rem', color: 'var(--ink-2)', display: 'grid', gap: '.4rem' }}>
                {copy.next.map((step) => (
                  <li key={step.en}>{step[locale]}</li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
