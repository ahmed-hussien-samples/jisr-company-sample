import Link from 'next/link';
import type { Metadata } from 'next';
import { EnquiryForm } from '@/components/EnquiryForm';
import { cases, metrics, services, steps, testimonials } from '@/lib/content';
import { isLocale, type Locale } from '@/lib/i18n';

export const metadata: Metadata = {
  title: 'Jisr Business Services — Strategy, accounting and setup',
  description: 'We help growing businesses make decisions with numbers: strategy, accounting, company setup, operations and digital systems.',
};

const copy = {
  eyebrow: { en: 'Business services · Alexandria', ar: 'خدمات أعمال · الإسكندرية' },
  h1: { en: 'We help you cross from where you are to where you want to be', ar: 'نساعدك تعدّي من مكانك لمكانك اللي عايزه' },
  lead: {
    en: 'Strategy, accounting, company setup and digital systems for growing businesses. Fixed prices, one named contact, and a plan you can read in ten minutes.',
    ar: 'استراتيجية ومحاسبة وتأسيس وأنظمة رقمية للشركات النامية. أسعار ثابتة، شخص واحد معروف بيتابعك، وخطة تقدر تقراها في ١٠ دقايق.',
  },
  cta1: { en: 'Book a free call', ar: 'احجز مكالمة مجانية' },
  cta2: { en: 'See services', ar: 'شوف الخدمات' },
  facts: [
    { s: { en: 'Fixed prices', ar: 'أسعار ثابتة' }, l: { en: 'Quoted before we start', ar: 'بنقولها قبل ما نبدأ' } },
    { s: { en: 'One contact', ar: 'شخص واحد' }, l: { en: 'No account managers', ar: 'من غير مديري حسابات' } },
    { s: { en: 'Arabic and English', ar: 'عربي وإنجليزي' }, l: { en: 'Documents in both', ar: 'مستندات بالاتنين' } },
  ],
  formTitle: { en: 'Book a free 30-minute call', ar: 'احجز مكالمة ٣٠ دقيقة مجانية' },
  formSub: {
    en: 'We listen first. If we are not the right firm for the job, we say so on the call.',
    ar: 'بنسمع الأول. لو إحنا مش الشركة المناسبة للشغل، بنقول في المكالمة.',
  },
  svcHead: { en: 'Six ways we can help', ar: 'ست طرق نساعدك بيها' },
  allServices: { en: 'All services and prices', ar: 'كل الخدمات والأسعار' },
  stepsHead: { en: 'How we work', ar: 'بنشتغل إزاي' },
  casesHead: { en: 'Work we are proud of', ar: 'شغل بنفتخر بيه' },
  allCases: { en: 'All case studies', ar: 'كل الحالات' },
  quotesHead: { en: 'What clients say', ar: 'العملاء بيقولوا إيه' },
  ctaHead: { en: 'Have a problem you cannot price?', ar: 'عندك مشكلة مش عارف تحسبها؟' },
  ctaBody: {
    en: 'That is usually where we start. Send two lines about the situation and we will tell you on the call whether it is a numbers problem, a process problem, or neither.',
    ar: 'ده غالباً مكان بدايتنا. ابعت سطرين عن الوضع وإحنا نقولك في المكالمة لو المشكلة في الأرقام ولا في العمليات ولا مش الاتنين.',
  },
};

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  const l = (key: keyof typeof copy) => (copy[key] as { en: string; ar: string })[locale];

  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">{l('eyebrow')}</p>
            <h1>{l('h1')}</h1>
            <p className="lead">{l('lead')}</p>
            <div className="hero-actions">
              <Link className="btn btn--gold" href={`/${locale}/contact`}>
                {l('cta1')}
              </Link>
              <Link className="btn btn--onDark" href={`/${locale}/services`}>
                {l('cta2')}
              </Link>
            </div>
            <div className="hero-facts">
              {copy.facts.map((fact) => (
                <div key={fact.s.en}>
                  <strong>{fact.s[locale]}</strong>
                  <span>{fact.l[locale]}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="card-form">
            <h3>{l('formTitle')}</h3>
            <p>{l('formSub')}</p>
            <EnquiryForm locale={locale} compact />
          </div>
        </div>
      </section>

      <div className="metrics">
        {metrics.map((metric) => (
          <div className="metric" key={metric.label.en}>
            <strong dir="ltr">{metric.value}</strong>
            <span>{metric.label[locale]}</span>
          </div>
        ))}
      </div>

      <section className="section">
        <div className="wrap">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '1rem', marginBottom: '1.4rem', flexWrap: 'wrap' }}>
            <div>
              <p className="eyebrow">{locale === 'ar' ? 'خدماتنا' : 'Services'}</p>
              <h2 style={{ marginTop: '.5rem' }}>{l('svcHead')}</h2>
            </div>
            <Link className="btn btn--line" href={`/${locale}/services`}>
              {l('allServices')}
            </Link>
          </div>
          <div className="svc-list">
            {services.map((service) => (
              <div className="svc" key={service.id}>
                <span className="n">{service.n}</span>
                <div>
                  <h3>{service.name[locale]}</h3>
                  <p style={{ marginTop: '.5rem' }}>{service.body[locale]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--sand">
        <div className="wrap">
          <p className="eyebrow">{locale === 'ar' ? 'طريقتنا' : 'Our process'}</p>
          <h2 style={{ margin: '.5rem 0 1.8rem' }}>{l('stepsHead')}</h2>
          <div className="steps">
            {steps.map((step) => (
              <div className="step" key={step.n}>
                <span className="n">{step.n}</span>
                <h3>{step.name[locale]}</h3>
                <p>{step.body[locale]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '1rem', marginBottom: '1.4rem', flexWrap: 'wrap' }}>
            <div>
              <p className="eyebrow">{locale === 'ar' ? 'نتائج' : 'Results'}</p>
              <h2 style={{ marginTop: '.5rem' }}>{l('casesHead')}</h2>
            </div>
            <Link className="btn btn--line" href={`/${locale}/case-studies`}>
              {l('allCases')}
            </Link>
          </div>
          <div className="cases">
            {cases.map((item) => (
              <article className="case" key={item.id}>
                <span className="sector">{item.sector[locale]}</span>
                <div className="metric" dir="ltr">
                  {item.metric}
                  <small>{item.metricLabel[locale]}</small>
                </div>
                <h3>{item.headline[locale]}</h3>
                <p>{item.body[locale]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--sand">
        <div className="wrap">
          <p className="eyebrow">{locale === 'ar' ? 'آراء' : 'Testimonials'}</p>
          <h2 style={{ margin: '.5rem 0 1.8rem' }}>{l('quotesHead')}</h2>
          <div className="quotes">
            {testimonials.map((item) => (
              <blockquote className="quote" key={item.who.en}>
                <p>{item.quote[locale]}</p>
                <cite>{item.who[locale]}</cite>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--navy">
        <div className="wrap two">
          <div>
            <h2>{l('ctaHead')}</h2>
            <p className="lead" style={{ marginTop: '.9rem' }}>{l('ctaBody')}</p>
          </div>
          <div style={{ display: 'grid', gap: '1rem', justifyItems: 'start' }}>
            <Link className="big-link" href={`/${locale}/contact`} style={{ color: '#f4f1ea' }}>
              {locale === 'ar' ? 'احجز المكالمة' : 'Book the call'} →
            </Link>
            <a href="tel:+201000000002" dir="ltr" style={{ color: '#c9d4dd' }}>
              +20 100 000 0002
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
