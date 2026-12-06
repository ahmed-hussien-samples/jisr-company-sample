import Link from 'next/link';
import type { Metadata } from 'next';
import { services } from '@/lib/content';
import { isLocale, type Locale } from '@/lib/i18n';

export const metadata: Metadata = {
  title: 'Services',
  description: 'Strategy, accounting and tax, company setup, operations, digital systems and hiring support, with fixed prices.',
};

const copy = {
  crumb: { en: 'Services', ar: 'الخدمات' },
  title: { en: 'Six services, priced up front', ar: 'ست خدمات بسعر معلن' },
  lead: {
    en: 'Each service below lists what you actually get and what it costs. Engagements are monthly or fixed-scope, and you can stop at the end of any month.',
    ar: 'كل خدمة تحت مكتوب فيها اللي بتاخده فعلاً وبكام. التعاقد شهري أو بنطاق ثابت، وتقدر توقف في آخر أي شهر.',
  },
  priceHead: { en: 'Indicative prices', ar: 'أسعار استرشادية' },
  th: { svc: { en: 'Service', ar: 'الخدمة' }, model: { en: 'Model', ar: 'نظام التعاقد' }, price: { en: 'From', ar: 'يبدأ من' } },
  rows: [
    { s: { en: 'Business strategy', ar: 'استراتيجية الأعمال' }, m: { en: 'Fixed scope, 3 weeks', ar: 'نطاق ثابت، ٣ أسابيع' }, p: 'EGP 45,000' },
    { s: { en: 'Accounting and tax', ar: 'المحاسبة والضرائب' }, m: { en: 'Monthly', ar: 'شهري' }, p: 'EGP 8,500 / mo' },
    { s: { en: 'Company setup', ar: 'تأسيس الشركات' }, m: { en: 'Fixed scope', ar: 'نطاق ثابت' }, p: 'EGP 22,000' },
    { s: { en: 'Operations review', ar: 'مراجعة التشغيل' }, m: { en: 'Fixed scope, 2 weeks', ar: 'نطاق ثابت، أسبوعين' }, p: 'EGP 30,000' },
    { s: { en: 'Digital systems', ar: 'الأنظمة الرقمية' }, m: { en: 'Fixed scope', ar: 'نطاق ثابت' }, p: 'EGP 38,000' },
    { s: { en: 'Hiring support', ar: 'دعم التوظيف' }, m: { en: 'Per role', ar: 'لكل وظيفة' }, p: 'EGP 12,000' },
  ],
  faqHead: { en: 'Before you call', ar: 'قبل ما تتصل' },
  faq: [
    { q: { en: 'Do you work with very small businesses?', ar: 'بتشتغلوا مع شركات صغيرة جداً؟' }, a: { en: 'Yes, from about ten employees upward. Below that, a monthly bookkeeping plan is usually the honest answer and we say so.', ar: 'أه، من حوالي ١٠ موظفين وطالع. أقل من كده، خطة محاسبة شهرية عادةً هي الإجابة الصادقة وإحنا بنقولها.' } },
    { q: { en: 'Are you auditors?', ar: 'إنتوا مراجعين حسابات؟' }, a: { en: 'No. We prepare you for an audit and work with the auditor, but the audit opinion has to come from an independent firm.', ar: 'لأ. بنجهزك للمراجعة وبنشتغل مع المراجع، لكن الرأي لازم يجي من مكتب مستقل.' } },
    { q: { en: 'Can we start with one service?', ar: 'نقدر نبدأ بخدمة واحدة؟' }, a: { en: 'That is the normal way. Most clients start with accounting, then add strategy once the books are trustworthy.', ar: 'ده الطبيعي. أغلب العملاء بيبدأوا بالمحاسبة، وبعدين يضيفوا الاستراتيجية لما الدفاتر تبقى موثوقة.' } },
  ],
  cta: { en: 'Book a free call', ar: 'احجز مكالمة مجانية' },
};

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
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
        <div className="wrap">
          <div className="svc-list">
            {services.map((service) => (
              <div className="svc" key={service.id} id={service.id}>
                <span className="n">{service.n}</span>
                <div>
                  <h3>{service.name[locale]}</h3>
                  <p style={{ marginTop: '.5rem' }}>{service.body[locale]}</p>
                  <ul>
                    {service.points.map((point) => (
                      <li key={point.en}>{point[locale]}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--sand">
        <div className="wrap">
          <p className="eyebrow">{locale === 'ar' ? 'الأسعار' : 'Pricing'}</p>
          <h2 style={{ margin: '.5rem 0 1.4rem' }}>{copy.priceHead[locale]}</h2>
          <table className="table">
            <thead>
              <tr>
                <th>{copy.th.svc[locale]}</th>
                <th>{copy.th.model[locale]}</th>
                <th>{copy.th.price[locale]}</th>
              </tr>
            </thead>
            <tbody>
              {copy.rows.map((row) => (
                <tr key={row.s.en}>
                  <td>{row.s[locale]}</td>
                  <td>{row.m[locale]}</td>
                  <td dir="ltr">{row.p}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="muted" style={{ marginTop: '.9rem', fontSize: '.86rem' }}>
            {locale === 'ar'
              ? 'الأسعار استرشادية لحجم شركة من ١٠ لـ ٥٠ موظف. العرض النهائي بيثبت بعد المكالمة الأولى.'
              : 'Indicative prices for a company of 10 to 50 people. The final quote is fixed after the first call.'}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap two">
          <h2>{copy.faqHead[locale]}</h2>
          <div className="qa">
            {copy.faq.map((item) => (
              <details key={item.q.en}>
                <summary>{item.q[locale]}</summary>
                <p>{item.a[locale]}</p>
              </details>
            ))}
            <div style={{ marginTop: '1.4rem' }}>
              <Link className="btn" href={`/${locale}/contact`}>
                {copy.cta[locale]}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
