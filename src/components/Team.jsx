import React from 'react';
import { useTranslation } from 'react-i18next';
import CamilaPhoto from '../assets/camila-alvear-vargas.jpeg';

export default function Team() {
  const { t } = useTranslation();

  return (
    <section
      id="equipo"
      className="scroll-mt-24 bg-slate-50 px-4 py-20 md:py-24"
      aria-labelledby="team-heading"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 text-center">
          <div className="mb-4 inline-flex rounded-full border border-blue-100 bg-blue-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-blue-700">
            {t('team.eyebrow')}
          </div>
          <h2 id="team-heading" className="mb-4 text-3xl font-extrabold text-slate-900 md:text-4xl">
            {t('team.title')}
          </h2>
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-slate-600">
            {t('team.description')}
          </p>
        </div>

        <article className="grid gap-8 rounded-3xl border border-slate-200 bg-white p-7 shadow-[0_18px_50px_rgba(15,32,74,0.08)] md:grid-cols-[200px_1fr] md:gap-10 md:p-10">
          <div className="flex flex-col items-center text-center">
            <img
              src={CamilaPhoto}
              alt={t('team.camilaPhotoAlt')}
              loading="lazy"
              className="mb-5 h-32 w-32 rounded-full object-cover object-top shadow-lg ring-4 ring-blue-50"
            />
            <h3 className="text-xl font-bold text-slate-900">{t('team.camilaName')}</h3>
            <p className="mt-2 text-sm font-semibold leading-relaxed text-blue-700">
              {t('team.camilaRole')}
            </p>
            <h4 className="mt-6 text-xs font-semibold uppercase tracking-wide text-slate-500">
              {t('team.expertiseTitle')}
            </h4>
            <ul className="mt-3 flex flex-wrap justify-center gap-2">
              {t('team.camilaExpertise', { returnObjects: true }).map((expertise) => (
                <li key={expertise} className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                  {expertise}
                </li>
              ))}
            </ul>
          </div>
          <div className="border-t border-slate-100 pt-6 md:border-l md:border-t-0 md:pl-10 md:pt-0">
            <p className="text-base leading-7 text-slate-700">{t('team.camilaBio')}</p>
          </div>
        </article>
      </div>
    </section>
  );
}
