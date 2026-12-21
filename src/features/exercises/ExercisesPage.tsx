import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Sparkles, Zap } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { buttonClasses } from '@/components/ui/buttonStyles';
import { Card } from '@/components/ui/Card';
import { DemoNotice } from '@/components/ui/DemoNotice';
import { ArrowRightIcon, ChevronDownIcon, ClockIcon } from '@/components/ui/Icons';
import { Tabs, type TabItem } from '@/components/ui/Tabs';
import { Tag } from '@/components/ui/Tag';
import { InkDivider } from '@/components/illustration/InkDivider';
import { FEATURES } from '@/config/features';
import { exercisesMetaVi } from '@/content/vi/exercisesMeta';
import { exercisesMetaEn } from '@/content/en/exercisesMeta';
import {
  distortionsVi,
  type DistortionCategoryId,
} from '@/content/vi/distortions';
import { distortionsEn } from '@/content/en/distortions';
import { journalService } from '@/services/journalService';
import type { AppLanguage, ExerciseEntry, ExerciseId } from '@/types/domain';

const QUICK_EXERCISES: ExerciseId[] = ['emotion-awareness', 'distortion-spotter'];
const DEEP_EXERCISES: ExerciseId[] = ['thought-reframing', 'thought-record'];

export default function ExercisesPage() {
  const { t, i18n } = useTranslation();
  const lang: AppLanguage = i18n.language === 'en' ? 'en' : 'vi';
  const metaMap = (lang === 'en' ? exercisesMetaEn : exercisesMetaVi).items;
  const distortionsBundle = lang === 'en' ? distortionsEn : distortionsVi;

  const [entries, setEntries] = useState<ExerciseEntry[]>([]);
  const [distortionsOpen, setDistortionsOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<DistortionCategoryId>('self-criticism');

  const loadEntries = useCallback(async () => {
    const list = await journalService.getAll();
    setEntries(list);
  }, []);

  useEffect(() => {
    void loadEntries();
    const handleReset = () => {
      setEntries([]);
    };
    window.addEventListener('hoa:data-reset', handleReset);
    return () => {
      window.removeEventListener('hoa:data-reset', handleReset);
    };
  }, [loadEntries]);

  const visibleQuick = QUICK_EXERCISES.filter(
    (id) => id !== 'emotion-awareness' || FEATURES.emotionExercise
  );

  const categoryTabs: TabItem<DistortionCategoryId>[] = distortionsBundle.categories.map((cat) => ({
    id: cat.id,
    label: cat.label,
  }));

  const categoryItems = distortionsBundle.items.filter((item) => item.categoryId === activeCategory);
  const activeCategoryMeta = distortionsBundle.categories.find((c) => c.id === activeCategory);

  const renderExerciseCard = (id: ExerciseId, tone: 'surface' | 'sand') => {
    const meta = metaMap[id];
    const hasCompleted = entries.some((item) => item.exerciseId === id);
    const hasDraft = Boolean(journalService.getDraft(id));

    return (
      <Card key={id} tone={tone} className="flex flex-col justify-between gap-4">
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <Tag tone={meta.area === 'quick' ? 'primary' : 'secondary'}>
                {meta.area === 'quick' ? t('exercises.quickTag') : t('exercises.deepTag')}
              </Tag>
              {!hasCompleted && <Tag tone="neutral">{t('common.newTag')}</Tag>}
              {hasDraft && <Tag tone="primary">{t('exercises.draftFound')}</Tag>}
            </div>
            <span className="inline-flex items-center gap-1 text-xs text-muted">
              <ClockIcon size={13} />
              <span>{t('common.minutesShort', { minutes: meta.estimatedMinutes })}</span>
            </span>
          </div>

          <h3 className="font-serif text-xl font-semibold text-ink">{meta.title}</h3>
          <p className="text-sm leading-relaxed text-muted">{meta.shortDescription}</p>
          <p className="text-xs text-muted">{meta.notebookReference}</p>
        </div>

        <div>
          <Link to={`/bai-tap/${id}`} className={buttonClasses('primary')}>
            <span>{hasDraft ? t('exercises.continueDraft') : t('exercises.openExercise')}</span>
            <ArrowRightIcon size={16} />
          </Link>
        </div>
      </Card>
    );
  };

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="font-serif text-3xl font-semibold text-ink">
          {t('exercises.pageTitle')}
        </h1>
        <p className="max-w-2xl text-base text-muted">{t('exercises.pageIntro')}</p>
        <DemoNotice variant="disclaimer" />
      </header>

      {/* Area 1: Quick Practice (~30s - 1m) */}
      <section aria-labelledby="quick-practice-heading" className="space-y-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-primary" aria-hidden="true" />
            <h2 id="quick-practice-heading" className="font-serif text-2xl font-semibold text-ink">
              {t('exercises.quickAreaTitle')}
            </h2>
          </div>
          <p className="text-sm text-muted">{t('exercises.quickAreaSubtitle')}</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {visibleQuick.map((id) => renderExerciseCard(id, 'surface'))}
        </div>
      </section>

      {/* Area 2: Deep Practice (~4 - 8m) */}
      <section aria-labelledby="deep-practice-heading" className="space-y-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-secondary" aria-hidden="true" />
            <h2 id="deep-practice-heading" className="font-serif text-2xl font-semibold text-ink">
              {t('exercises.deepAreaTitle')}
            </h2>
          </div>
          <p className="text-sm text-muted">{t('exercises.deepAreaSubtitle')}</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {DEEP_EXERCISES.map((id) => renderExerciseCard(id, 'sand'))}
        </div>
      </section>

      <InkDivider />

      {/* 12 Cognitive Distortions Lookup (4 Tabs) */}
      <section aria-label={t('exercises.distortionListTitle')} className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="space-y-1">
            <h2 className="font-serif text-xl font-semibold text-ink">
              {t('exercises.distortionListTitle')}
            </h2>
            <p className="text-xs text-muted">{t('exercises.distortionListSubtitle')}</p>
          </div>
          <Button
            variant="secondary"
            aria-expanded={distortionsOpen}
            onClick={() => setDistortionsOpen((prev) => !prev)}
          >
            <span>
              {distortionsOpen ? t('exercises.hideDistortions') : t('exercises.showDistortions')}
            </span>
            <ChevronDownIcon size={16} rotated={distortionsOpen} />
          </Button>
        </div>

        {distortionsOpen && (
          <div className="space-y-4">
            <Tabs
              items={categoryTabs}
              activeId={activeCategory}
              onChange={setActiveCategory}
              ariaLabel={t('exercises.distortionListTitle')}
            />

            {activeCategoryMeta && (
              <p className="text-xs text-muted">{activeCategoryMeta.subtitle}</p>
            )}

            <div className="grid gap-3 md:grid-cols-3">
              {categoryItems.map((item) => (
                <Card key={item.id} tone="surface" className="flex flex-col justify-between gap-2.5 !p-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-serif text-base font-semibold text-ink">{item.name}</h3>
                      <span className="shrink-0 text-[11px] font-medium text-muted">
                        {item.pageRef}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-muted">{item.description}</p>
                    <p className="rounded-sm bg-paper px-2.5 py-2 text-xs italic text-ink">
                      {item.example}
                    </p>
                  </div>
                  <p className="border-t border-border-subtle pt-2 text-xs font-medium text-primary">
                    {item.promptQuestion}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
