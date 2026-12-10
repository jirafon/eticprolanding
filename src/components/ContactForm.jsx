import React, { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { track } from '../analytics';

const endpoint = 'https://formsubmit.co/ajax/hello@eticpro.com';
const empty = { name: '', email: '', phone: '', company: '', industry: '', message: '', website: '' };
const fields = [
  ['name', 'text', 'name', 120, true],
  ['email', 'email', 'email', 254, true],
  ['phone', 'tel', 'tel', 50, true],
  ['company', 'text', 'organization', 160, true],
  ['industry', 'text', 'off', 160, false],
];

const ContactForm = ({ isFullPage = false, hideHeader = false }) => {
  const { t, i18n } = useTranslation();
  const [formData, setFormData] = useState(empty);
  const [status, setStatus] = useState('idle');
  const busy = useRef(false);
  const isSubmitting = status === 'sending';
  const change = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    if (status === 'invalid') setStatus('idle');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (busy.current) return;
    const payload = Object.fromEntries(Object.entries(formData).map(([key, value]) => [key, value.trim()]));
    if (fields.some(([key, , , , required]) => required && !payload[key]) ||
        !payload.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
      setStatus('invalid');
      return;
    }
    // Same honeypot convention as Unbiax: never send a filled trap.
    if (payload.website) { setStatus('invalid'); return; }
    busy.current = true;
    setStatus('sending');
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000);
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: payload.name, email: payload.email, _replyto: payload.email,
          _subject: 'Eticpro · Nueva consulta comercial', _template: 'table',
          _captcha: 'false', _honey: payload.website,
          Nombre: payload.name, Correo: payload.email, Teléfono: payload.phone,
          Empresa: payload.company, Industria: payload.industry || '—',
          Mensaje: payload.message, Origen: 'Eticpro.com', Idioma: i18n?.language || 'es',
        }),
        signal: controller.signal,
      });
      const result = await response.json();
      // A first submission may trigger mailbox activation instead of delivery.
      if (/activat|confirmation email|confirm your (?:email|form)/i.test(String(result?.message || ''))) {
        setStatus('activation');
        return;
      }
      if (!response.ok || String(result?.success) !== 'true') throw new Error('Unconfirmed contact request');
      setStatus('success');
      setFormData(empty);
      track('demo_submit', { source: 'contact-form' });
    } catch {
      setStatus('error');
    } finally {
      clearTimeout(timeout);
      busy.current = false;
    }
  };

  const inputClass = 'w-full rounded-md border border-slate-300 bg-white px-3 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50';

  return (
    <div className={isFullPage ? 'min-h-screen bg-slate-50 flex items-center justify-center p-4' : 'w-full'}>
      <div className={hideHeader ? 'w-full' : 'w-full max-w-2xl rounded-lg border border-slate-200 bg-white p-6 sm:p-8'}>
        {!hideHeader && (
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-slate-900">{t('contact.alternativeTitle')}</h1>
            <p className="mt-2 text-slate-600">{t('contact.subtitle')}</p>
          </div>
        )}
        {status === 'success' ? (
          <div role="status" className="rounded-lg border border-green-200 bg-green-50 p-6 text-green-900">
            <h3 className="text-xl font-bold">{t('contact.successTitle')}</h3>
            <p className="mt-2 text-sm">{t('contact.successMessage')}</p>
            <button type="button" onClick={() => setStatus('idle')} className="mt-4 text-sm font-semibold text-blue-700 underline">{t('contact.sendAnother')}</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" aria-busy={isSubmitting}>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {fields.map(([key, type, autoComplete, maxLength, required]) => (
                <label key={key} className="block min-w-0">
                  <span className="mb-1.5 block text-sm font-semibold text-slate-700">
                    {t('contact.labels.' + key)}{required ? ' *' : ''}
                  </span>
                  <input className={inputClass} name={key} type={type}
                    autoComplete={autoComplete} maxLength={maxLength} required={required}
                    placeholder={t('contact.' + key)} value={formData[key]} disabled={isSubmitting} onChange={change(key)} />
                </label>
              ))}
            </div>
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-slate-700">{t('contact.labels.message')} *</span>
              <textarea className={inputClass + ' resize-y'} name="message" rows={4} required
                maxLength={5000} placeholder={t('contact.message')} value={formData.message}
                disabled={isSubmitting} onChange={change('message')} />
            </label>
            <div className="absolute left-[-10000px]" aria-hidden="true">
              <label>Website<input name="_honey" autoComplete="off" tabIndex={-1}
                value={formData.website} onChange={change('website')} /></label>
            </div>
            <p className="text-xs text-slate-500">{t('contact.privacyNote')}</p>
            {status === 'invalid' && <p role="alert" className="text-sm text-red-700">{t('contact.invalid')}</p>}
            {status === 'activation' && (
              <p role="alert" className="rounded-md bg-amber-50 p-3 text-sm text-amber-900">
                {t('contact.activationRequired')}{' '}
                <a href="mailto:hello@eticpro.com" className="font-semibold underline">hello@eticpro.com</a>.
              </p>
            )}
            {status === 'error' && (
              <p role="alert" className="rounded-md bg-red-50 p-3 text-sm text-red-800">
                {t('contact.sendError')}{' '}
                <a href="mailto:hello@eticpro.com" className="font-semibold underline">hello@eticpro.com</a>.
              </p>
            )}
            <button type="submit" disabled={isSubmitting}
              className="w-full rounded-md bg-[#285ee8] px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-wait disabled:opacity-60">
              {t(isSubmitting ? 'contact.sending' : 'contact.sendButton')}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default ContactForm;
