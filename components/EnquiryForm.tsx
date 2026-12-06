'use client';

import { useState } from 'react';
import type { Locale } from '@/lib/i18n';

export function EnquiryForm({ locale, compact = false }: { locale: Locale; compact?: boolean }) {
  const [sent, setSent] = useState(false);
  const ar = locale === 'ar';
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
    >
      <div className="field">
        <label htmlFor={`name-${compact ? 'c' : 'p'}`}>{ar ? 'الاسم' : 'Name'}</label>
        <input id={`name-${compact ? 'c' : 'p'}`} required placeholder={ar ? 'الاسم الكامل' : 'Full name'} />
      </div>
      <div className="field">
        <label htmlFor={`email-${compact ? 'c' : 'p'}`}>{ar ? 'إيميل العمل' : 'Work email'}</label>
        <input id={`email-${compact ? 'c' : 'p'}`} type="email" required placeholder="you@company.com" dir="ltr" />
      </div>
      {compact ? null : (
        <div className="field">
          <label htmlFor="company">{ar ? 'الشركة' : 'Company'}</label>
          <input id="company" placeholder={ar ? 'اسم الشركة' : 'Company name'} />
        </div>
      )}
      <div className="field">
        <label htmlFor={`topic-${compact ? 'c' : 'p'}`}>{ar ? 'محتاج مساعدة في' : 'I need help with'}</label>
        <select id={`topic-${compact ? 'c' : 'p'}`}>
          {(ar
            ? ['استراتيجية', 'محاسبة وضرائب', 'تأسيس شركة', 'تشغيل', 'أنظمة رقمية', 'توظيف']
            : ['Strategy', 'Accounting and tax', 'Company setup', 'Operations', 'Digital systems', 'Hiring']
          ).map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </div>
      {compact ? null : (
        <div className="field">
          <label htmlFor="message">{ar ? 'المشكلة في سطرين' : 'The problem, in two lines'}</label>
          <textarea id="message" rows={4} required placeholder={ar ? 'إيه اللي بيحصل دلوقتي وإيه اللي محتاجه' : 'What happens today and what you need'} />
        </div>
      )}
      <button className={compact ? 'btn btn--gold' : 'btn'} type="submit" style={{ width: compact ? '100%' : undefined }}>
        {ar ? 'احجز مكالمة مجانية' : 'Book a free call'}
      </button>
      {sent ? (
        <p className="form-ok show" role="status">
          {ar ? 'وصل الطلب. بنرد في يوم عمل. (نموذج تجريبي، مفيش بيانات اتبعتت.)' : 'Request received. We reply within one working day. (Sample form: nothing was sent.)'}
        </p>
      ) : null}
    </form>
  );
}
