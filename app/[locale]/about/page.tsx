import Link from 'next/link';
import type { Metadata } from 'next';
import { metrics } from '@/lib/content';
import { isLocale, type Locale } from '@/lib/i18n';

export const metadata: Metadata = {
  title: 'About',
  description: 'Who Jisr is, how the firm works, and the standards we hold ourselves to.',
};

const copy = {
  crumb: { en: 'About', ar: 'عننا' },
  title: { en: 'A firm built around the monthly close', ar: 'شركة مبنية حول الإقفال الشهري' },
  lead: {
    en: 'Jisr began in 2013 doing bookkeeping for four family shops in Alexandria. Twelve years later we do strategy, setup and systems for 60 businesses, and the monthly close is still the thing we are judged on.',
    ar: 'جسر بدأ سنة ٢٠١٣ بمسك دفاتر أربع محلات عائلية في الإسكندرية. بعد ١٢ سنة بنعمل استراتيجية وتأسيس وأنظمة لـ ٦٠ شركة، والإقفال الشهري لسه هو الحاجة اللي بيتحاكموا عليها.',
  },
  storyHead: { en: 'Why we work this way', ar: 'بنشتغل كده ليه' },
  story: {
    en: 'Most advice fails because the books are wrong. We will not write a growth plan on top of numbers nobody trusts, so every engagement starts with the accounts. When the accounts are clean, the decisions get easier and cheaper.',
    ar: 'أغلب النصايح بتفشل لأن الدفاتر غلط. مش بنكتب خطة نمو فوق أرقام محدش واثق فيها، فكل تعاقد بيبدأ بالحسابات. لما الحسابات تبقى نظيفة، القرارات تبقى أسهل وأرخص.',
  },
  standardsHead: { en: 'Our standards', ar: 'معاييرنا' },
  standards: [
    { en: 'The monthly close lands within ten working days, every month.', ar: 'الإقفال الشهري بيتم في خلال ١٠ أيام عمل، كل شهر.' },
    { en: 'You get a named person, not a shared inbox.', ar: 'بتاخد شخص بالاسم، مش بريد مشترك.' },
    { en: 'We write our fee before the work starts and do not revise it upward.', ar: 'بنكتب أتعابنا قبل الشغل ومبنرفعهاش بعدين.' },
    { en: 'If a job needs a specialist we do not have, we say so and introduce one.', ar: 'لو الشغل محتاج متخصص مش عندنا، بنقول وبنعرفك على حد.' },
  ],
  teamHead: { en: 'Who you will work with', ar: 'هتشتغل مع مين' },
  team: [
    { n: 'Hala Mansour', r: { en: 'Managing partner, strategy', ar: 'شريك مدير، استراتيجية' }, b: { en: 'Fifteen years in operations before consulting. Reads a P&L faster than most read a menu.', ar: '١٥ سنة في التشغيل قبل الاستشارات. بتقرا قائمة الأرباح والخسائر أسرع من قراية المنيو.' } },
    { n: 'Omar Selim', r: { en: 'Partner, accounting and tax', ar: 'شريك، محاسبة وضرائب' }, b: { en: 'Licensed accountant. Handles the tax office so you do not have to learn its language.', ar: 'محاسب مرخص. بيتعامل مع المصلحة عشان إنت متحتاجش تتعلم لغتها.' } },
    { n: 'Dina Rashad', r: { en: 'Head of systems', ar: 'مديرة الأنظمة' }, b: { en: 'Builds the dashboards and the CRM. Will delete a report nobody opens.', ar: 'بتبني لوحات البيانات والـ CRM. وبتحذف أي تقرير محدش بيفتحه.' } },
  ],
  numbersHead: { en: 'The firm', ar: 'الشركة' },
  cta: { en: 'Book a free call', ar: 'احجز مكالمة مجانية' },
};

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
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

      <div className="metrics">
        {metrics.map((metric) => (
          <div className="metric" key={metric.label.en}>
            <strong dir="ltr">{metric.value}</strong>
            <span>{metric.label[locale]}</span>
          </div>
        ))}
      </div>

      <section className="section">
        <div className="wrap two">
          <div>
            <p className="eyebrow">{locale === 'ar' ? 'القصة' : 'The story'}</p>
            <h2 style={{ margin: '.5rem 0 .9rem' }}>{copy.storyHead[locale]}</h2>
            <p className="lead">{copy.story[locale]}</p>
          </div>
          <div>
            <p className="eyebrow">{locale === 'ar' ? 'المعايير' : 'Standards'}</p>
            <h2 style={{ margin: '.5rem 0 .9rem' }}>{copy.standardsHead[locale]}</h2>
            <div className="qa">
              {copy.standards.map((item) => (
                <div key={item.en} style={{ borderBottom: '1px solid var(--line)', padding: '.7rem 0', display: 'flex', gap: '.7rem' }}>
                  <span style={{ color: 'var(--gold)' }}>—</span>
                  <span style={{ color: 'var(--ink-2)', fontSize: '.96rem' }}>{item[locale]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section--sand">
        <div className="wrap">
          <p className="eyebrow">{locale === 'ar' ? 'الفريق' : 'The team'}</p>
          <h2 style={{ margin: '.5rem 0 1.6rem' }}>{copy.teamHead[locale]}</h2>
          <div className="cases">
            {copy.team.map((person) => (
              <div className="case" key={person.n}>
                <h3>{person.n}</h3>
                <p style={{ color: 'var(--gold)', fontSize: '.86rem' }}>{person.r[locale]}</p>
                <p>{person.b[locale]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap" style={{ display: 'grid', gap: '1rem', justifyItems: 'start' }}>
          <h2>{copy.numbersHead[locale]}</h2>
          <p className="lead">
            {locale === 'ar'
              ? '٦٠ شركة تحت المتابعة الشهرية، ٢٤ شخص، ومكتب واحد في الإسكندرية. مش بنشتغل عن بعد في المحاسبة.'
              : 'Sixty businesses on monthly close, twenty-four people, one office in Alexandria. We do not do accounting remotely.'}
          </p>
          <Link className="btn" href={`/${locale}/contact`}>
            {copy.cta[locale]}
          </Link>
        </div>
      </section>
    </>
  );
}
