import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { BookMarked, Compass, Sparkles } from 'lucide-react';
import { buttonClasses } from '@/components/ui/buttonStyles';
import { Card } from '@/components/ui/Card';
import { ArrowRightIcon } from '@/components/ui/Icons';
import { Tag } from '@/components/ui/Tag';
import { Illustration } from '@/components/illustration/Illustration';
import { InkDivider } from '@/components/illustration/InkDivider';
import { guideContentVi } from '@/content/vi/guide';
import { guideContentEn } from '@/content/en/guide';

export default function GuidePage() {
  const { t, i18n } = useTranslation();
  const isEn = i18n.language === 'en';
  const guide = isEn ? guideContentEn : guideContentVi;

  return (
    <div className="space-y-8">
      <header className="grid items-center gap-6 md:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-2">
          <h1 className="font-serif text-3xl font-semibold text-ink">{t('guide.pageTitle')}</h1>
          <p className="max-w-2xl text-base text-muted">{t('guide.pageIntro')}</p>
        </div>
        <Illustration
          name="notebook-desk"
          alt={t('guide.coverAlt')}
          aspect="16/9"
        />
      </header>

      {/* 4 parts of the physical Họa handbook */}
      <section aria-labelledby="handbook-parts-heading" className="space-y-4">
        <div className="flex items-center gap-2">
          <BookMarked className="h-5 w-5 text-primary" aria-hidden="true" />
          <h2 id="handbook-parts-heading" className="font-serif text-2xl font-semibold text-ink">
            {t('guide.partsSectionTitle')}
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {guide.handbookParts.map((part) => (
            <Card key={part.partNumber} tone="surface" className="flex flex-col justify-between gap-3">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <Tag tone="primary">{part.partNumber}</Tag>
                  <span className="text-xs font-medium text-muted">{part.pageRef}</span>
                </div>
                <h3 className="font-serif text-lg font-semibold text-ink">{part.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{part.subtitle}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* 3 principles */}
      <section aria-labelledby="principles-heading" className="space-y-3">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-secondary" aria-hidden="true" />
          <h2 id="principles-heading" className="font-serif text-xl font-semibold text-ink">
            {t('guide.principlesTitle')}
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {guide.principles.map((item) => (
            <Card key={item.title} tone="surface" className="space-y-1.5">
              <h3 className="font-serif text-lg font-semibold text-ink">{item.title}</h3>
              <p className="text-sm leading-relaxed text-muted">{item.detail}</p>
            </Card>
          ))}
        </div>
      </section>

      <InkDivider />

      <section className="grid gap-4 md:grid-cols-2">
        <Card tone="surface" className="space-y-3">
          <h2 className="font-serif text-xl font-semibold text-ink">
            {t('home.paperColumnTitle')}
          </h2>
          <ul className="space-y-2.5 text-sm leading-relaxed text-muted">
            {guide.paperItems.map((item) => (
              <li key={item} className="flex gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card tone="surface" className="space-y-3">
          <h2 className="font-serif text-xl font-semibold text-ink">
            {t('home.webColumnTitle')}
          </h2>
          <ul className="space-y-2.5 text-sm leading-relaxed text-muted">
            {guide.webItems.map((item) => (
              <li key={item} className="flex gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Card>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {guide.rhythmSteps.map((step) => (
          <Card key={step.title} tone="surface" className="space-y-2">
            <h2 className="font-serif text-lg font-semibold text-ink">{step.title}</h2>
            <p className="text-sm leading-relaxed text-muted">{step.detail}</p>
          </Card>
        ))}
      </section>

      <InkDivider />

      {/* CBT scientific foundation & references */}
      <section aria-labelledby="cbt-science-heading" className="space-y-4">
        <Card tone="surface" className="space-y-4">
          <div className="flex items-center gap-2">
            <Compass className="h-5 w-5 text-primary" aria-hidden="true" />
            <h2 id="cbt-science-heading" className="font-serif text-2xl font-semibold text-ink">
              {guide.cbtFoundation.title}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-muted sm:text-base">
            {guide.cbtFoundation.summary}
          </p>

          <div className="space-y-2 pt-2">
            <h3 className="font-serif text-base font-semibold text-ink">
              {guide.cbtFoundation.triangleTitle}
            </h3>
            <div className="grid gap-3 md:grid-cols-3">
              {guide.cbtFoundation.triangleNodes.map((node) => (
                <div
                  key={node.label}
                  className="rounded-sm border border-border-subtle bg-paper p-3.5"
                >
                  <p className="font-serif text-sm font-semibold text-primary">{node.label}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">{node.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2 border-t border-border-subtle pt-4">
            <h3 className="font-serif text-base font-semibold text-ink">
              {guide.cbtFoundation.referencesTitle}
            </h3>
            <ul className="space-y-1.5 text-xs leading-relaxed text-muted">
              {guide.cbtFoundation.references.map((ref) => (
                <li key={ref} className="flex gap-2">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-border-strong" aria-hidden="true" />
                  <span>{ref}</span>
                </li>
              ))}
            </ul>
          </div>
        </Card>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link to="/check-in" className={buttonClasses('primary')}>
          <span>{t('home.primaryCta')}</span>
          <ArrowRightIcon size={16} />
        </Link>
        <Link to="/bai-tap" className={buttonClasses('secondary')}>
          <span>{t('home.entryExercisesAction')}</span>
          <ArrowRightIcon size={16} />
        </Link>
      </div>
    </div>
  );
}
