import Link from 'next/link';
import type { Metadata } from 'next';
import { isLocale, type Locale } from '@/lib/i18n';

export const metadata: Metadata = {
  title: 'Sample content and licences',
  description: 'What is fictional in this template, and where the photography comes from.',
};

const copy = {
  crumb: { en: 'Sample content and licences', ar: 'المحتوى والتراخيص' },
  title: { en: 'Sample content and licences', ar: 'المحتوى والتراخيص' },
  lead: {
    en: 'This is a template, not a real firm. Everything that looks like a business record is invented, and the photography is openly licensed stock.',
    ar: 'ده قالب، مش شركة حقيقية. كل حاجة شكلها سجل أعمال هي مخترعة، والصور ستوك بترخيص مفتوح.',
  },
  fictionalHead: { en: 'What is fictional', ar: 'اللي خيالي' },
  fictional: [
    { en: 'The firm name, its history since 2013, and every person on the team.', ar: 'اسم الشركة وتاريخها من ٢٠١٣ وكل شخص في الفريق.' },
    { en: 'All client quotes, client names and the three case studies.', ar: 'كل آراء العملاء وأسماءهم والحالات التلاتة.' },
    { en: 'Every figure, price, retention rate and percentage on the site.', ar: 'كل رقم وسعر ونسبة احتفاظ ونسبة مئوية على الموقع.' },
    { en: 'The address, phone number and email address.', ar: 'العنوان والتليفون والإيميل.' },
  ],
  photosHead: { en: 'Photography', ar: 'الصور' },
  photosBody: {
    en: 'The photographs in this build are openly licensed stock images (Wikimedia Commons and similar sources), used as placeholders for a client’s own photography. When the template is sold or deployed for a real business, the buyer replaces these files with their own images; the per-file licence list travels with the project source rather than being published on the site.',
    ar: 'الصور في البناء ده ستوك بترخيص مفتوح (ويكيميديا كومنز ومصادر مشابهة)، مستخدمة كبديل لصور العميل. لما القالب يتباع أو يتنشر لشركة حقيقية، المشتري بيستبدلها بصوره؛ وقائمة تراخيص كل ملف بتفضل مع مصدر المشروع مش منشورة على الموقع.',
  },
  fontsHead: { en: 'Fonts', ar: 'الخطوط' },
  fontsBody: {
    en: 'DM Serif Display, Source Sans 3 and Noto Kufi Arabic, served from Google Fonts under the SIL Open Font License.',
    ar: 'DM Serif Display وSource Sans 3 وNoto Kufi Arabic، من جوجل فونتس تحت رخصة SIL Open Font.',
  },
  back: { en: 'Back to home', ar: 'رجوع للرئيسية' },
};

export default async function CreditsPage({ params }: { params: Promise<{ locale: string }> }) {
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
        <div className="wrap" style={{ maxWidth: '860px' }}>
          <h2 style={{ marginBottom: '1rem' }}>{copy.fictionalHead[locale]}</h2>
          <div className="qa">
            {copy.fictional.map((item) => (
              <div key={item.en} style={{ borderBottom: '1px solid var(--line)', padding: '.7rem 0', display: 'flex', gap: '.7rem' }}>
                <span style={{ color: 'var(--gold)' }}>—</span>
                <span style={{ color: 'var(--ink-2)', fontSize: '.96rem' }}>{item[locale]}</span>
              </div>
            ))}
          </div>
          <h2 style={{ margin: '2.2rem 0 .8rem' }}>{copy.photosHead[locale]}</h2>
          <p className="lead">{copy.photosBody[locale]}</p>
          <h2 style={{ margin: '2.2rem 0 .8rem' }}>{copy.fontsHead[locale]}</h2>
          <p className="lead">{copy.fontsBody[locale]}</p>
          <Link className="btn btn--line" href={`/${locale}`} style={{ marginTop: '1.6rem' }}>
            {copy.back[locale]}
          </Link>
        </div>
      </section>
    </>
  );
}
