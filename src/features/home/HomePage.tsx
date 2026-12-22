import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { BookOpen, ExternalLink, Laptop, Share2, Sparkles } from 'lucide-react';
import coverBack from '@/assets/brand/cover-back.webp';
import coverFrontBoy from '@/assets/brand/cover-front-boy.webp';
import coverFrontGirl from '@/assets/brand/cover-front-girl.webp';
import notebookFront01 from '@/assets/brand/notebook-front-01.webp';
import { buttonClasses } from '@/components/ui/buttonStyles';
import { Card } from '@/components/ui/Card';
import { ArrowRightIcon, ClockIcon } from '@/components/ui/Icons';
import { EmotionIcon } from '@/components/illustration/EmotionIcons';
import { InkDivider } from '@/components/illustration/InkDivider';
import { PeerColorMosaic } from '@/components/home/PeerColorMosaic';
import { FANPAGE_URL } from '@/config/app';
import { guideContentVi } from '@/content/vi/guide';
import { guideContentEn } from '@/content/en/guide';
import { exercisesMetaVi } from '@/content/vi/exercisesMeta';
import { exercisesMetaEn } from '@/content/en/exercisesMeta';
import { getSuggestedExercisesForEmotion, moodService } from '@/services/moodService';
import type { MoodCheckin } from '@/types/domain';

export default function HomePage() {
  const { t, i18n } = useTranslation();
  const isEn = i18n.language === 'en';
  const guide = isEn ? guideContentEn : guideContentVi;
  const exercisesMeta = isEn ? exercisesMetaEn : exercisesMetaVi;

  const [todayCheckin, setTodayCheckin] = useState<MoodCheckin | null>(null);

  const loadToday = useCallback(async () => {
    const record = await moodService.getToday();
    setTodayCheckin(record);
  }, []);

  useEffect(() => {
    void loadToday();
    const handleReset = () => {
      setTodayCheckin(null);
    };
    window.addEventListener('hoa:data-reset', handleReset);
    return () => {
      window.removeEventListener('hoa:data-reset', handleReset);
    };
  }, [loadToday]);

  const suggestedIds = todayCheckin
    ? getSuggestedExercisesForEmotion(todayCheckin.emotion)
    : [];

  return (
    <div className="space-y-8">
      {/* Navy Blue atmospheric hero banner */}
      <section className="bg-night-sea relative overflow-hidden rounded-md border border-border-strong/50 p-6 text-white shadow-lifted sm:p-8">
        <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_270px]">
          <div className="min-w-0 space-y-4">
            <p className="inline-flex items-center rounded-full border border-[#4C7CDC]/70 bg-navy/70 px-3 py-1 text-xs font-medium tracking-wide text-white/95">
              {t('home.heroBadge')}
            </p>
            <h1 className="font-serif text-2xl font-semibold leading-tight text-white sm:text-3xl lg:text-[31px] xl:text-[34px]">
              {t('home.title')}
            </h1>
            <p className="max-w-3xl text-base leading-relaxed text-white/90">
              {t('home.subtitle')}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {!todayCheckin && (
                <Link
                  to="/check-in"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-white bg-white px-6 py-2.5 text-base font-semibold text-[#111D67] shadow-lifted transition-colors hover:border-[#F7E8B5] hover:bg-[#F7E8B5] focus-visible:outline-white"
                >
                  <span>{t('home.primaryCta')}</span>
                  <ArrowRightIcon size={17} />
                </Link>
              )}
              <Link
                to="/bai-tap"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-white bg-white px-4 py-2.5 text-sm font-semibold text-[#111D67] shadow-lifted transition-colors hover:border-[#F7E8B5] hover:bg-[#F7E8B5] focus-visible:outline-white"
              >
                <span>{t('home.entryExercisesAction')}</span>
              </Link>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('hoa:replay-splash'))}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-sm border border-white bg-white px-3.5 py-2 text-xs font-semibold text-[#111D67] shadow-lifted transition-colors hover:border-[#F7E8B5] hover:bg-[#F7E8B5] focus-visible:outline-white"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t('home.replaySplash')}</span>
              </button>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="w-full max-w-[230px] overflow-hidden rounded-md border border-[#4C7CDC]/60 bg-[#111D67] p-2 shadow-lifted sm:max-w-[270px]">
              <img
                src={notebookFront01}
                alt={t('home.heroNotebookAlt')}
                className="aspect-[5/7] w-full rounded-sm object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Ecosystem overview + physical notebook artwork spreads near the top of HomePage */}
      <Card
        tone="surface"
        tabIndex={0}
        className="group/about transition-colors duration-300 hover:border-[#4C7CDC] focus:outline-none focus-visible:border-primary motion-reduce:transition-none"
      >
        <div className="grid items-center gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-2.5">
            <h2 className="font-serif text-xl font-semibold text-ink">{t('home.aboutTitle')}</h2>
            <p className="text-sm leading-relaxed text-muted sm:text-base">
              {t('home.aboutPrefix')}
              <span className="rounded-sm px-1 -mx-0.5 font-semibold italic text-ink underline decoration-[#4C7CDC]/70 decoration-2 underline-offset-4 transition-all duration-300 group-hover/about:bg-[#F7E8B5] group-hover/about:text-[#111D67] group-hover/about:decoration-[#2344DC] group-focus-within/about:bg-[#F7E8B5] group-focus-within/about:text-[#111D67] hover:bg-[#FFE082] motion-reduce:transition-none">
                {t('home.aboutHighlight1')}
              </span>
              {t('home.aboutMiddle')}
              <span className="rounded-sm px-1 -mx-0.5 font-semibold italic text-ink underline decoration-[#4C7CDC]/70 decoration-2 underline-offset-4 transition-all duration-300 group-hover/about:bg-[#F7E8B5] group-hover/about:text-[#111D67] group-hover/about:decoration-[#2344DC] group-focus-within/about:bg-[#F7E8B5] group-focus-within/about:text-[#111D67] hover:bg-[#FFE082] motion-reduce:transition-none">
                {t('home.aboutHighlight2')}
              </span>
              {t('home.aboutSuffix')}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            <img
              src={coverFrontGirl}
              alt={t('home.ecoNotebookArtAlt1')}
              className="aspect-[5/7] w-full rounded-sm border border-border-subtle object-cover object-top shadow-soft transition-transform duration-300 group-hover/about:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
            />
            <img
              src={coverBack}
              alt={t('home.ecoNotebookArtAlt2')}
              className="aspect-[5/7] w-full rounded-sm border border-border-subtle object-cover object-top shadow-soft transition-transform duration-300 group-hover/about:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
            />
            <img
              src={coverFrontBoy}
              alt={t('home.ecoNotebookArtAlt3')}
              className="aspect-[5/7] w-full rounded-sm border border-border-subtle object-cover object-top shadow-soft transition-transform duration-300 group-hover/about:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
            />
          </div>
        </div>
      </Card>

      {/* Today's check-in summary if already completed */}
      {todayCheckin && (
        <section aria-label={t('home.todayCheckedInTitle')}>
          <Card tone="surface" className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm border border-border-subtle bg-paper text-primary">
                  <EmotionIcon
                    emotion={todayCheckin.emotion}
                    label={t(`emotions.${todayCheckin.emotion}`)}
                    size={28}
                  />
                </div>
                <div>
                  <p className="text-xs font-medium text-muted">
                    {t('home.todayCheckedInTitle')}
                  </p>
                  <p className="font-serif text-lg font-semibold text-ink">
                    {t(`emotions.${todayCheckin.emotion}`)}{' '}
                    <span className="font-sans text-sm font-normal text-muted">
                      · {t('home.todayIntensity', { level: todayCheckin.intensity })}
                    </span>
                  </p>
                </div>
              </div>

              <Link to="/check-in" className={buttonClasses('secondary')}>
                {t('home.updateCheckin')}
              </Link>
            </div>

            {todayCheckin.note && (
              <p className="rounded-sm border border-border-subtle bg-paper px-3.5 py-2.5 text-sm text-ink">
                {todayCheckin.note}
              </p>
            )}

            {suggestedIds.length > 0 && (
              <div className="space-y-2.5 border-t border-border-subtle pt-3">
                <p className="text-xs font-medium text-muted">
                  {t('home.suggestedExercisesTitle')}
                </p>
                <div className="grid gap-3 md:grid-cols-2">
                  {suggestedIds.map((exId) => {
                    const meta = exercisesMeta.items[exId];
                    return (
                      <div
                        key={exId}
                        className="flex flex-col justify-between gap-3 rounded-sm border border-border-subtle bg-paper p-4"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="font-serif text-base font-semibold text-ink">
                              {meta.title}
                            </h3>
                            <span className="inline-flex shrink-0 items-center gap-1 text-xs text-muted">
                              <ClockIcon size={13} />
                              <span>{t('common.minutesShort', { minutes: meta.estimatedMinutes })}</span>
                            </span>
                          </div>
                          <p className="text-xs leading-relaxed text-muted">
                            {meta.shortDescription}
                          </p>
                        </div>
                        <div>
                          <Link
                            to={`/bai-tap/${exId}`}
                            className={buttonClasses('primary', '!px-3.5 text-xs')}
                          >
                            <span>{t('home.startExercise')}</span>
                            <ArrowRightIcon size={15} />
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </Card>
        </section>
      )}

      {/* 3 Ecosystem Cards: Physical Notebook -> Web App -> Fanpage */}
      <section aria-labelledby="ecosystem-heading" className="space-y-4">
        <h2 id="ecosystem-heading" className="font-serif text-2xl font-semibold text-ink">
          {t('home.ecosystemTitle')}
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          <Card tone="surface" className="flex flex-col justify-between gap-4">
            <div className="space-y-2.5">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border-subtle bg-primary-soft text-primary">
                <BookOpen className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-ink">
                {t('home.ecoNotebookTitle')}
              </h3>
              <p className="text-sm leading-relaxed text-muted">{t('home.ecoNotebookDesc')}</p>
            </div>
            <div>
              <Link to="/huong-dan" className={buttonClasses('secondary')}>
                <span>{t('home.ecoNotebookAction')}</span>
                <ArrowRightIcon size={16} />
              </Link>
            </div>
          </Card>

          <Card tone="surface" className="flex flex-col justify-between gap-4">
            <div className="space-y-2.5">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border-subtle bg-primary-soft text-primary">
                <Laptop className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-ink">
                {t('home.ecoWebTitle')}
              </h3>
              <p className="text-sm leading-relaxed text-muted">{t('home.ecoWebDesc')}</p>
            </div>
            <div>
              <Link to="/check-in" className={buttonClasses('secondary')}>
                <span>{t('home.ecoWebAction')}</span>
                <ArrowRightIcon size={16} />
              </Link>
            </div>
          </Card>

          <Card tone="surface" className="flex flex-col justify-between gap-4">
            <div className="space-y-2.5">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border-subtle bg-primary-soft text-primary">
                <Share2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-ink">
                {t('home.ecoFanpageTitle')}
              </h3>
              <p className="text-sm leading-relaxed text-muted">{t('home.ecoFanpageDesc')}</p>
            </div>
            <div>
              <a
                href={FANPAGE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses('secondary')}
              >
                <span>{t('home.ecoFanpageAction')}</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </Card>
        </div>
      </section>

      <InkDivider />

      {/* ULIS Peer Color Mosaic */}
      <PeerColorMosaic />

      <InkDivider />

      {/* Quick portal & journal entry points */}
      <section aria-label={t('nav.home')} className="grid gap-4 lg:grid-cols-3">
        <Card tone="surface" className="flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <h2 className="font-serif text-xl font-semibold text-ink">
              {t('home.entryExercisesTitle')}
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              {t('home.entryExercisesDesc')}
            </p>
          </div>
          <div>
            <Link to="/bai-tap" className={buttonClasses('secondary')}>
              <span>{t('home.entryExercisesAction')}</span>
              <ArrowRightIcon size={16} />
            </Link>
          </div>
        </Card>

        <Card tone="surface" className="flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <h2 className="font-serif text-xl font-semibold text-ink">
              {t('home.entryConsultTitle')}
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              {t('home.entryConsultDesc')}
            </p>
          </div>
          <div>
            <Link to="/tham-van" className={buttonClasses('secondary')}>
              <span>{t('home.entryConsultAction')}</span>
              <ArrowRightIcon size={16} />
            </Link>
          </div>
        </Card>

        <Card tone="surface" className="flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <h2 className="font-serif text-xl font-semibold text-ink">
              {t('home.entryJournalTitle')}
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              {t('home.entryJournalDesc')}
            </p>
          </div>
          <div>
            <Link to="/nhat-ky" className={buttonClasses('secondary')}>
              <span>{t('home.entryJournalAction')}</span>
              <ArrowRightIcon size={16} />
            </Link>
          </div>
        </Card>
      </section>

      {/* Notebook + Web companion block */}
      <section className="space-y-4 pt-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-serif text-2xl font-semibold text-ink">
            {t('home.notebookBlockTitle')}
          </h2>
          <Link to="/huong-dan" className={buttonClasses('quiet')}>
            <span>{t('home.notebookBlockLink')}</span>
            <ArrowRightIcon size={15} />
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Card tone="surface" className="space-y-3">
            <h3 className="font-serif text-lg font-semibold text-ink">
              {t('home.paperColumnTitle')}
            </h3>
            <ul className="space-y-2 text-sm text-muted">
              {guide.paperItems.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card tone="surface" className="space-y-3">
            <h3 className="font-serif text-lg font-semibold text-ink">
              {t('home.webColumnTitle')}
            </h3>
            <ul className="space-y-2 text-sm text-muted">
              {guide.webItems.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </section>
    </div>
  );
}
