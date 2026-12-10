import React from 'react';
import { useTranslation } from 'react-i18next';
import CamilaPhoto from '../assets/camila-alvear-vargas.jpeg';

export default function Team() {
  const { t } = useTranslation();

  return (
    <section
      id="equipo"
      className="scroll-mt-24 bg-slate-50 px-4 py-12 md:py-16"
      aria-labelledby="team-heading"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-7 text-center">
          <div className="mb-3 inline-flex rounded-full border border-blue-100 bg-blue-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-blue-700">
            {t('team.eyebrow')}
          </div>
          <h2 id="team-heading" className="mb-2 text-3xl font-extrabold text-slate-900 md:text-4xl">
            {t('team.title')}
          </h2>
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-slate-600">
            {t('team.description')}
          </p>
        </div>

        <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_18px_50px_rgba(15,32,74,0.08)] md:p-7">
          <div className="flex flex-col items-center gap-4 border-b border-slate-100 pb-5 text-center sm:flex-row sm:text-left">
            <img
              src={CamilaPhoto}
              alt={t('team.camilaPhotoAlt')}
              loading="lazy"
              className="h-20 w-20 shrink-0 rounded-full object-cover object-top shadow-lg ring-4 ring-blue-50"
            />
            <div>
              <h3 className="text-2xl font-bold text-slate-900">{t('team.camilaName')}</h3>
              <p className="mt-2 max-w-2xl text-sm font-semibold leading-relaxed text-blue-700">
                {t('team.camilaRole')}
              </p>
            </div>
          </div>

          <div className="grid gap-4 pt-5 md:grid-cols-[2fr_3fr]">
            <section className="rounded-2xl border border-blue-100 bg-blue-50/50 p-4">
              <h4 className="text-sm font-bold uppercase tracking-wide text-blue-900">
                {t('team.expertiseTitle')}
              </h4>
              <ul className="mt-3 grid gap-2">
                {t('team.camilaExpertise', { returnObjects: true }).map((expertise) => (
                  <li
                    key={expertise}
                    className="flex items-start gap-2 text-sm font-medium leading-5 text-slate-700"
                  >
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                    {expertise}
                  </li>
                ))}
              </ul>
            </section>
            <div className="flex items-center rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm leading-6 text-slate-700">{t('team.camilaBio')}</p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
