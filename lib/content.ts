import type { Bi } from './i18n';

export const metrics = [
  { value: '250+', label: { en: 'Projects delivered', ar: 'مشروع اتسلّم' } },
  { value: '12', label: { en: 'Years in practice', ar: 'سنة خبرة' } },
  { value: '98%', label: { en: 'Clients who stay', ar: 'عملاء بيكملوا' } },
  { value: '24', label: { en: 'People on the team', ar: 'شخص في الفريق' } },
];

export const services: { id: string; n: string; name: Bi; body: Bi; points: Bi[] }[] = [
  {
    id: 'strategy',
    n: '01',
    name: { en: 'Business strategy', ar: 'استراتيجية الأعمال' },
    body: {
      en: 'A clear plan for the next twelve months, built from your numbers rather than a template. We look at revenue, costs and capacity, then agree three moves and the order to do them in.',
      ar: 'خطة واضحة لـ ١٢ شهر جاي، مبنية على أرقامك مش على قالب. بنبص على الإيراد والتكاليف والطاقة، وبعدها بنتفق على ٣ خطوات وترتيبهم.',
    },
    points: [
      { en: 'Twelve-month plan with owners and dates', ar: 'خطة ١٢ شهر بمسؤولين ومواعيد' },
      { en: 'Unit economics review', ar: 'مراجعة اقتصاديات الوحدة' },
      { en: 'Quarterly review meetings', ar: 'اجتماعات مراجعة ربع سنوية' },
    ],
  },
  {
    id: 'accounting',
    n: '02',
    name: { en: 'Accounting and tax', ar: 'المحاسبة والضرائب' },
    body: {
      en: 'Books kept clean, returns filed on time, and a person who answers when the tax office calls. Monthly close within ten working days.',
      ar: 'دفاتر نظيفة، إقرارات في وقتها، وشخص بيرد لما مصلحة الضرايب تتصل. إقفال شهري في خلال ١٠ أيام عمل.',
    },
    points: [
      { en: 'Monthly close and reporting', ar: 'إقفال وتقارير شهرية' },
      { en: 'VAT and payroll filings', ar: 'إقرارات القيمة المضافة والرواتب' },
      { en: 'Audit preparation', ar: 'التحضير للمراجعة' },
    ],
  },
  {
    id: 'setup',
    n: '03',
    name: { en: 'Company setup', ar: 'تأسيس الشركات' },
    body: {
      en: 'Registration, licences and the first contracts, handled start to finish. We tell you the real timeline before you pay anything.',
      ar: 'تسجيل وتراخيص وأول العقود، من الأول للآخر. بنقولك المدة الحقيقية قبل ما تدفع أي حاجة.',
    },
    points: [
      { en: 'Commercial registration and tax card', ar: 'السجل التجاري والبطاقة الضريبية' },
      { en: 'Sector licences', ar: 'تراخيص النشاط' },
      { en: 'Founders agreement and articles', ar: 'اتفاق المؤسسين والنظام الأساسي' },
    ],
  },
  {
    id: 'operations',
    n: '04',
    name: { en: 'Operations', ar: 'التشغيل' },
    body: {
      en: 'Simpler workflows, fewer hand-offs and faster delivery. We sit with the team for a week, map what actually happens, then remove the steps nobody can justify.',
      ar: 'مسارات أبسط، تسليمات أقل، وتنفيذ أسرع. بنقعد مع الفريق أسبوع، نرسم اللي بيحصل فعلاً، ونشيل الخطوات اللي محدش يعرف يبررها.',
    },
    points: [
      { en: 'Process mapping', ar: 'رسم العمليات' },
      { en: 'SOPs the team will actually use', ar: 'إجراءات الفريق هيستخدمها فعلاً' },
      { en: 'Supplier and contract review', ar: 'مراجعة الموردين والعقود' },
    ],
  },
  {
    id: 'digital',
    n: '05',
    name: { en: 'Digital systems', ar: 'الأنظمة الرقمية' },
    body: {
      en: 'Websites, CRM and dashboards your team will open on a Monday morning. Built on tools you already pay for where possible.',
      ar: 'مواقع وCRM ولوحات بيانات فريقك هيفتحها صباح الاثنين. مبنية على أدوات بتدفع فيها بالفعل لو ينفع.',
    },
    points: [
      { en: 'Site and enquiry flow', ar: 'الموقع ومسار الطلبات' },
      { en: 'CRM setup and migration', ar: 'إعداد الـ CRM والترحيل' },
      { en: 'One dashboard for the numbers', ar: 'لوحة واحدة للأرقام' },
    ],
  },
  {
    id: 'hiring',
    n: '06',
    name: { en: 'Hiring support', ar: 'دعم التوظيف' },
    body: {
      en: 'Job profiles, structured interviews and onboarding for your first ten hires. We do not place candidates; we make sure you can choose well.',
      ar: 'وصف وظائف ومقابلات منظمة وتأهيل لأول ١٠ موظفين. مش بنوظف بدالك؛ بنضمن إنك تختار صح.',
    },
    points: [
      { en: 'Role scorecards', ar: 'كروت تقييم الوظائف' },
      { en: 'Interview scripts and scoring', ar: 'أسئلة مقابلات وتقييم' },
      { en: 'First-90-days plan', ar: 'خطة أول ٩٠ يوم' },
    ],
  },
];

export const steps: { n: string; name: Bi; body: Bi }[] = [
  { n: '1', name: { en: 'Listen', ar: 'نسمع' }, body: { en: 'A free 30-minute call to understand the problem, not to sell a package.', ar: 'مكالمة ٣٠ دقيقة مجانية لفهم المشكلة، مش لبيع باقة.' } },
  { n: '2', name: { en: 'Plan', ar: 'نخطط' }, body: { en: 'A fixed-price proposal with scope, dates and what is not included.', ar: 'عرض بسعر ثابت فيه النطاق والمواعيد واللي مش داخل.' } },
  { n: '3', name: { en: 'Deliver', ar: 'ننفذ' }, body: { en: 'Weekly updates from one named contact, no jargon, no rotating account managers.', ar: 'تحديثات أسبوعية من شخص واحد معروف، من غير كلام مبهم ولا مدير حساب بيتغير.' } },
  { n: '4', name: { en: 'Hand over', ar: 'نسلّم' }, body: { en: 'Documents and training so your team can run it without us.', ar: 'مستندات وتدريب عشان فريقك يديرها من غيرنا.' } },
];

export const cases: { id: string; sector: Bi; headline: Bi; metric: string; metricLabel: Bi; body: Bi }[] = [
  {
    id: 'logistics',
    sector: { en: 'Logistics', ar: 'لوجستيات' },
    headline: { en: 'Cut invoicing time from nine days to two', ar: 'قللنا وقت الفوترة من ٩ أيام لـ ٢' },
    metric: '-78%',
    metricLabel: { en: 'invoice delay', ar: 'تأخير الفواتير' },
    body: {
      en: 'A 40-truck carrier was invoicing by hand from paper delivery notes. We rebuilt the flow around a single sheet the driver fills on his phone, and the finance team closes in two days.',
      ar: 'شركة نقل بـ ٤٠ عربية كانت بتفوتر بالإيد من بونات ورقية. أعدنا بناء المسار حول شيت واحد السواق بيملاه على موبايله، والمالية بتقفل في يومين.',
    },
  },
  {
    id: 'clinic',
    sector: { en: 'Healthcare', ar: 'رعاية صحية' },
    headline: { en: 'Opened a second branch in ten weeks', ar: 'افتتحنا فرع تاني في ١٠ أسابيع' },
    metric: '10',
    metricLabel: { en: 'weeks to open', ar: 'أسبوع للافتتاح' },
    body: {
      en: 'Licences, hiring and the patient system for a second clinic, sequenced so the branch could open before the lease started charging rent.',
      ar: 'تراخيص وتوظيف ونظام مرضى لعيادة تانية، بترتيب خلّى الفرع يفتح قبل ما الإيجار يبدأ.',
    },
  },
  {
    id: 'studio',
    sector: { en: 'Design', ar: 'تصميم' },
    headline: { en: 'One dashboard for every project', ar: 'لوحة واحدة لكل المشاريع' },
    metric: '+31%',
    metricLabel: { en: 'billable hours', ar: 'ساعات قابلة للفوترة' },
    body: {
      en: 'A ten-person studio was tracking projects in three places. One board, one weekly number, and the team stopped losing billable time to status meetings.',
      ar: 'استوديو من ١٠ أشخاص كان بيتابع المشاريع في تلات أماكن. لوحة واحدة ورقم أسبوعي واحد، والفريق بطّل يخسر ساعات مدفوعة في اجتماعات متابعة.',
    },
  },
];

export const testimonials: { quote: Bi; who: Bi }[] = [
  {
    quote: {
      en: 'They explained our tax position in plain words and filed everything early. The first accountant who did not make me feel stupid.',
      ar: 'شرحوا موقفنا الضريبي بكلام بسيط وقدّموا كل حاجة بدري. أول محاسب مخلّانيش أحس إني مش فاهم.',
    },
    who: { en: 'Sample client A, retail founder', ar: 'عميل تجريبي أ، مؤسس متجر' },
  },
  {
    quote: {
      en: 'One contact, weekly updates, and the branch opened on the date they promised. That has not happened to us before.',
      ar: 'نقطة تواصل واحدة، تحديثات أسبوعية، والفرع فتح في الميعاد اللي وعدوا بيه. ده محصلناش قبل كده.',
    },
    who: { en: 'Sample client B, clinic director', ar: 'عميل تجريبي ب، مدير عيادة' },
  },
];
