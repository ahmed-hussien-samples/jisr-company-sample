import Link from 'next/link';
import type { Metadata } from 'next';
import { cases } from '@/lib/content';
import { isLocale, type Locale } from '@/lib/i18n';

export const metadata: Metadata = {
  title: 'Case studies',
  description: 'Three engagements with the numbers: invoicing time, branch opening, and billable hours.',
};

const copy = {
  crumb: { en: 'Case studies', ar: 'حالات عملية' },
  title: { en: 'What changed, in numbers', ar: 'اللي اتغير، بالأرقام' },
  lead: {
    en: 'Three engagements, each with the situation we were handed and the number that moved. Client names are withheld in this template; the figures are illustrative.',
    ar: 'تلات تعاقدات، كل واحد فيه الوضع اللي استلمناه والرقم اللي اتحرك. أسماء العملاء محجوبة في القالب ده؛ الأرقام توضيحية.',
  },
  cta: { en: 'Talk about a similar problem', ar: 'اتكلم عن مشكلة شبه دي' },
};

export default async function CaseStudiesPage({ params }: { params: Promise<{ locale: string }> }) {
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
          {cases.map((item) => (
            <article
              key={item.id}
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(140px, 0.35fr) 1fr',
                gap: 'clamp(1.2rem, 3vw, 2.6rem)',
                padding: '1.8rem 0',
                borderTop: '1px solid var(--line)',
                alignItems: 'start',
              }}
            >
              <div>
                <div className="metric" dir="ltr" style={{ fontFamily: 'var(--font-display)', fontSize: '2.6rem', color: 'var(--gold)', lineHeight: 1 }}>
                  {item.metric}
                </div>
                <div className="muted" style={{ fontSize: '.84rem', marginTop: '.3rem' }}>
                  {item.metricLabel[locale]}
                </div>
                <div className="eyebrow" style={{ marginTop: '1rem' }}>
                  {item.sector[locale]}
                </div>
              </div>
              <div>
                <h2 style={{ fontSize: 'clamp(1.5rem, 2.6vw, 2.1rem)' }}>{item.headline[locale]}</h2>
                <p className="lead" style={{ marginTop: '.8rem' }}>
                  {item.body[locale]}
                </p>
              </div>
            </article>
          ))}
          <div style={{ marginTop: '2rem' }}>
            <Link className="btn" href={`/${locale}/contact`}>
              {copy.cta[locale]}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
