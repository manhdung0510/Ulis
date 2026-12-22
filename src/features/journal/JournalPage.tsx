import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Download, FileDown, Palette, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { buttonClasses } from '@/components/ui/buttonStyles';
import { Card } from '@/components/ui/Card';
import { Dialog } from '@/components/ui/Dialog';
import { EmptyState } from '@/components/ui/EmptyState';
import { EyeIcon, TrashIcon } from '@/components/ui/Icons';
import { Tabs, type TabItem } from '@/components/ui/Tabs';
import { Tag } from '@/components/ui/Tag';
import { useToast } from '@/components/ui/useToast';
import { EmotionIcon } from '@/components/illustration/EmotionIcons';
import { InkDivider } from '@/components/illustration/InkDivider';
import { DeleteAllDataDialog } from '@/components/layout/DeleteAllDataDialog';
import { ColoringSvgTemplate } from '@/components/experience/ColoringSvgTemplate';
import { JournalAnalyticsSection } from '@/components/journal/JournalAnalyticsSection';
import { MonthlyColorGrid } from '@/components/journal/MonthlyColorGrid';
import { exercisesMetaVi } from '@/content/vi/exercisesMeta';
import { exercisesMetaEn } from '@/content/en/exercisesMeta';
import { plutchikContentEn } from '@/content/en/plutchik';
import { plutchikContentVi } from '@/content/vi/plutchik';
import { ExerciseSummaryView } from '@/features/exercises/engine/ExerciseSummaryView';
import { demoSeedService } from '@/services/demoSeedService';
import { experienceService } from '@/services/experienceService';
import { journalService } from '@/services/journalService';
import { moodService } from '@/services/moodService';
import { clearAllUserDataInStorage } from '@/services/storage';
import { formatDisplayDate } from '@/utils/date';
import { exportSvgArtworkTo916Png } from '@/utils/exportArtworkPng';
import { mapLegacyEmotionToPlutchik } from '@/utils/plutchik';
import type {
  AppLanguage,
  ColoringArtworkEntry,
  ExerciseEntry,
  MoodCheckin,
} from '@/types/domain';

type JournalFilter = 'all' | 'checkin' | 'exercise';

type TimelineItem =
  | { kind: 'checkin'; id: string; sortDate: string; data: MoodCheckin }
  | { kind: 'exercise'; id: string; sortDate: string; data: ExerciseEntry };

export default function JournalPage() {
  const { t, i18n } = useTranslation();
  const { showToast } = useToast();
  const lang: AppLanguage = i18n.language === 'en' ? 'en' : 'vi';
  const exercisesMeta = (lang === 'en' ? exercisesMetaEn : exercisesMetaVi).items;
  const plutchikContent = lang === 'en' ? plutchikContentEn : plutchikContentVi;

  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<JournalFilter>('all');
  const [checkins, setCheckins] = useState<MoodCheckin[]>([]);
  const [exercises, setExercises] = useState<ExerciseEntry[]>([]);
  const [artworks, setArtworks] = useState<ColoringArtworkEntry[]>([]);
  const [waterDrops, setWaterDrops] = useState(0);
  const [selectedItem, setSelectedItem] = useState<TimelineItem | null>(null);
  const [itemToDelete, setItemToDelete] = useState<TimelineItem | null>(null);
  const [deletingItem, setDeletingItem] = useState(false);
  const [deleteAllOpen, setDeleteAllOpen] = useState(false);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [moodList, exerciseList, artList] = await Promise.all([
        moodService.getAll(),
        journalService.getAll(),
        experienceService.getArtworks(),
      ]);
      setCheckins(moodList);
      setExercises(exerciseList);
      setArtworks(artList);
      setWaterDrops(experienceService.getGardenState().waterDrops);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadAll();
    const handleReset = () => {
      setCheckins([]);
      setExercises([]);
      setArtworks([]);
      setWaterDrops(0);
      setSelectedItem(null);
      setItemToDelete(null);
    };
    window.addEventListener('hoa:data-reset', handleReset);
    return () => {
      window.removeEventListener('hoa:data-reset', handleReset);
    };
  }, [loadAll]);

  const timeline: TimelineItem[] = [
    ...checkins.map((item) => ({
      kind: 'checkin' as const,
      id: item.id,
      sortDate: item.createdAt,
      data: item,
    })),
    ...exercises.map((item) => ({
      kind: 'exercise' as const,
      id: item.id,
      sortDate: item.createdAt,
      data: item,
    })),
  ]
    .filter((item) => filter === 'all' || item.kind === filter)
    .sort((a, b) => b.sortDate.localeCompare(a.sortDate));

  const filterTabs: TabItem<JournalFilter>[] = [
    { id: 'all', label: t('journal.filterAll') },
    { id: 'checkin', label: t('journal.filterCheckin') },
    { id: 'exercise', label: t('journal.filterExercise') },
  ];

  const handleDeleteSingle = async () => {
    if (!itemToDelete) return;
    setDeletingItem(true);
    try {
      if (itemToDelete.kind === 'checkin') {
        await moodService.deleteById(itemToDelete.id);
        setCheckins((prev) => prev.filter((item) => item.id !== itemToDelete.id));
      } else {
        await journalService.deleteEntry(itemToDelete.id);
        setExercises((prev) => prev.filter((item) => item.id !== itemToDelete.id));
      }
      if (selectedItem?.id === itemToDelete.id) {
        setSelectedItem(null);
      }
      setItemToDelete(null);
      showToast(t('journal.deletedItemToast'));
    } finally {
      setDeletingItem(false);
    }
  };

  const handleDeleteArtwork = async (artId: string) => {
    await experienceService.deleteArtwork(artId);
    setArtworks((prev) => prev.filter((item) => item.id !== artId));
    showToast(t('journal.deletedArtworkToast'));
  };

  const handleDownloadArtwork = async (artId: string) => {
    const svgEl = document.getElementById(`artwork-svg-${artId}`);
    if (!(svgEl instanceof SVGSVGElement)) return;
    const exported = await exportSvgArtworkTo916Png(svgEl);
    if (!exported) {
      showToast(t('experience.coloringExportFallbackToast'));
      return;
    }
    const link = document.createElement('a');
    link.href = exported.dataUrl;
    link.download = exported.filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    showToast(t('experience.coloringExportedToast', { title: exported.title }));
  };

  const handleDeleteAll = () => {
    clearAllUserDataInStorage();
    setCheckins([]);
    setExercises([]);
    setArtworks([]);
    setWaterDrops(0);
    setSelectedItem(null);
    showToast(t('journal.deleteAllSuccessToast'));
    window.dispatchEvent(new CustomEvent('hoa:data-reset'));
  };

  const handleLoadShowcaseData = async () => {
    demoSeedService.seedSevenDays();
    await loadAll();
    showToast(t('journal.loadShowcaseSuccessToast'));
  };

  return (
    <div className="space-y-8">
      <div className="hidden print-only border-b border-border-subtle pb-3">
        <p className="font-serif text-xl font-semibold text-ink">{t('journal.printHeading')}</p>
        <p className="text-xs text-muted">{t('demo.disclaimer')}</p>
      </div>

      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2">
          <h1 className="font-serif text-3xl font-semibold text-ink">{t('journal.pageTitle')}</h1>
          <p className="max-w-2xl text-base text-muted">{t('journal.pageIntro')}</p>
        </div>

        <Button
          variant="primary"
          onClick={() => window.print()}
          className="no-print shrink-0"
        >
          <FileDown className="h-4 w-4" aria-hidden="true" />
          <span>{t('journal.exportPdfBtn')}</span>
        </Button>
      </header>

      {/* Analytics Modules: Delta %, Plutchik + Top 3 Distortions, Weekly Insight Letter */}
      {!loading && (
        <JournalAnalyticsSection
          checkins={checkins}
          exercises={exercises}
          waterDrops={waterDrops}
          lang={lang}
        />
      )}

      {/* 31-day monthly mood coloring log */}
      {!loading && <MonthlyColorGrid checkins={checkins} lang={lang} />}

      {/* Coloring Artwork Gallery */}
      {!loading && (
        <section aria-label={t('journal.artworkGalleryTitle')} className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Palette className="h-5 w-5 text-primary" aria-hidden="true" />
              <h2 className="font-serif text-xl font-semibold text-ink">
                {t('journal.artworkGalleryTitle')}
              </h2>
            </div>
            <Link to="/trai-nghiem" className={`${buttonClasses('quiet')} no-print`}>
              <span>{t('journal.openColoringLink')}</span>
            </Link>
          </div>

          {artworks.length === 0 ? (
            <Card tone="paper" className="print-card text-sm text-muted">
              {t('journal.artworkGalleryEmpty')}
            </Card>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {artworks.map((art) => (
                <Card key={art.id} tone="surface" className="print-card flex flex-col justify-between gap-3">
                  <div className="space-y-2">
                    <div className="overflow-hidden rounded-sm border border-border-subtle bg-paper p-2">
                      <ColoringSvgTemplate
                        svgId={`artwork-svg-${art.id}`}
                        templateId={art.templateId}
                        regionColors={art.regionColors}
                        brushStrokes={art.brushStrokes}
                        customSliceLabel={art.customLabels?.['slice-5']}
                        readOnly
                        className="mx-auto max-h-48"
                      />
                    </div>
                    <h3 className="font-serif text-base font-semibold text-ink">{art.title}</h3>
                    <p className="text-xs text-muted">
                      {formatDisplayDate(art.createdAt, lang, true)}
                    </p>
                  </div>

                  <div className="no-print flex flex-wrap gap-2 border-t border-border-subtle pt-3">
                    <Button
                      variant="secondary"
                      onClick={() => void handleDownloadArtwork(art.id)}
                      className="!px-3 text-xs"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t('journal.downloadArtworkBtn')}</span>
                    </Button>
                    <Button
                      variant="quiet"
                      onClick={() => void handleDeleteArtwork(art.id)}
                      className="!px-3 text-xs"
                    >
                      <TrashIcon size={15} />
                      <span>{t('common.delete')}</span>
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </section>
      )}

      <InkDivider />

      <div className="no-print">
        <Tabs
          items={filterTabs}
          activeId={filter}
          onChange={setFilter}
          ariaLabel={t('journal.pageTitle')}
        />
      </div>

      {loading ? (
        <Card tone="sand">
          <p className="text-sm text-muted" role="status">
            {t('common.loading')}
          </p>
        </Card>
      ) : timeline.length === 0 ? (
        <EmptyState
          title={t('journal.emptyTitle')}
          body={t('journal.emptyBody')}
          action={
            <Link to="/check-in" className={buttonClasses('primary')}>
              {t('journal.emptyAction')}
            </Link>
          }
        />
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {timeline.map((item) => {
            if (item.kind === 'checkin') {
              const mood = item.data;
              const mapped = mood.plutchik ?? mapLegacyEmotionToPlutchik(mood.emotion, mood.intensity);
              const nuanceLabel = plutchikContent.branches[mapped.primaryBranch].levels[mapped.level].label;
              const dyadName = mapped.dyadId ? plutchikContent.dyads[mapped.dyadId].name : null;
              return (
                <li key={item.id}>
                  <Card tone="surface" className="print-card flex h-full flex-col justify-between gap-3">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-border-subtle bg-sand text-primary">
                            <EmotionIcon
                              emotion={mood.emotion}
                              label={nuanceLabel}
                              size={22}
                            />
                          </div>
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <Tag tone="secondary">{t('journal.typeCheckin')}</Tag>
                              {dyadName && <Tag tone="primary">{dyadName}</Tag>}
                              <span className="text-xs text-muted">
                                {formatDisplayDate(mood.dateKey, lang)}
                              </span>
                            </div>
                            <h2 className="font-serif text-lg font-semibold text-ink">
                              {nuanceLabel} ·{' '}
                              <span className="font-sans text-sm font-normal text-muted">
                                {plutchikContent.branches[mapped.primaryBranch].name} ({t('home.todayIntensity', { level: mood.intensity })})
                              </span>
                            </h2>
                          </div>
                        </div>
                      </div>

                      {mood.note && <p className="line-clamp-2 text-sm text-muted">{mood.note}</p>}
                    </div>

                    <div className="no-print flex flex-wrap gap-2 border-t border-border-subtle pt-3">
                      <Button
                        variant="secondary"
                        onClick={() => setSelectedItem(item)}
                        className="!px-3 text-xs"
                      >
                        <EyeIcon size={15} />
                        <span>{t('journal.viewDetail')}</span>
                      </Button>
                      <Button
                        variant="quiet"
                        onClick={() => setItemToDelete(item)}
                        className="!px-3 text-xs"
                      >
                        <TrashIcon size={15} />
                        <span>{t('journal.deleteItem')}</span>
                      </Button>
                    </div>
                  </Card>
                </li>
              );
            }

            const entry = item.data;
            const meta = exercisesMeta[entry.exerciseId];
            const preview =
              entry.summary.balancedThought ??
              entry.summary.summarySentence ??
              entry.summary.initialThought ??
              '';

            return (
              <li key={item.id}>
                <Card tone="surface" className="print-card flex h-full flex-col justify-between gap-3">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <Tag tone="primary">{t('journal.typeExercise')}</Tag>
                      <span className="text-xs text-muted">
                        {formatDisplayDate(entry.createdAt, lang, true)}
                      </span>
                    </div>
                    <h2 className="font-serif text-lg font-semibold text-ink">{meta.title}</h2>
                    {preview && <p className="line-clamp-2 text-sm text-muted">{preview}</p>}
                  </div>

                  <div className="no-print flex flex-wrap gap-2 border-t border-border-subtle pt-3">
                    <Button
                      variant="secondary"
                      onClick={() => setSelectedItem(item)}
                      className="!px-3 text-xs"
                    >
                      <EyeIcon size={15} />
                      <span>{t('journal.viewDetail')}</span>
                    </Button>
                    <Button
                      variant="quiet"
                      onClick={() => setItemToDelete(item)}
                      className="!px-3 text-xs"
                    >
                      <TrashIcon size={15} />
                      <span>{t('journal.deleteItem')}</span>
                    </Button>
                  </div>
                </Card>
              </li>
            );
          })}
        </ul>
      )}

      <InkDivider className="no-print" />

      <section aria-label={t('journal.dangerZoneTitle')} className="no-print">
        <Card tone="sand" className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="min-w-0 flex-1 space-y-1">
            <h2 className="font-serif text-lg font-semibold text-ink">
              {t('journal.dangerZoneTitle')}
            </h2>
            <p className="max-w-xl text-sm text-muted">{t('journal.dangerZoneBody')}</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2.5 sm:flex-nowrap">
            <Button
              variant="quiet"
              onClick={() => void handleLoadShowcaseData()}
              className="shrink-0 whitespace-nowrap !border-border-strong !bg-surface font-semibold shadow-soft hover:!bg-primary-soft"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>{t('journal.loadShowcaseButton')}</span>
            </Button>
            <Button
              variant="quiet"
              onClick={() => setDeleteAllOpen(true)}
              className="shrink-0 whitespace-nowrap !border-border-strong !bg-surface font-semibold shadow-soft hover:!bg-primary-soft"
            >
              {t('journal.deleteAllButton')}
            </Button>
          </div>
        </Card>
      </section>

      <Dialog
        open={Boolean(selectedItem)}
        onClose={() => setSelectedItem(null)}
        title={t('journal.detailTitle')}
      >
        {selectedItem?.kind === 'checkin' && (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-sm border border-border-subtle bg-sand text-primary">
                <EmotionIcon
                  emotion={selectedItem.data.emotion}
                  label={t(`emotions.${selectedItem.data.emotion}`)}
                  size={28}
                />
              </div>
              <div>
                <p className="font-serif text-lg font-semibold text-ink">
                  {t(`emotions.${selectedItem.data.emotion}`)}
                </p>
                <p className="text-xs text-muted">
                  {formatDisplayDate(selectedItem.data.dateKey, lang)} ·{' '}
                  {t(`checkin.intensityDescriptions.${selectedItem.data.intensity}`)}
                </p>
              </div>
            </div>
            {selectedItem.data.note && (
              <div className="rounded-sm border border-border-subtle bg-paper p-3.5 text-sm text-ink">
                {selectedItem.data.note}
              </div>
            )}
          </div>
        )}

        {selectedItem?.kind === 'exercise' && (
          <ExerciseSummaryView
            exerciseId={selectedItem.data.exerciseId}
            answers={selectedItem.data.answers}
            summary={selectedItem.data.summary}
            lang={lang}
            saved
            readOnly
          />
        )}
      </Dialog>

      <Dialog
        open={Boolean(itemToDelete)}
        onClose={() => {
          if (!deletingItem) setItemToDelete(null);
        }}
        title={t('journal.deleteItemTitle')}
        footer={
          <>
            <Button
              variant="quiet"
              onClick={() => setItemToDelete(null)}
              disabled={deletingItem}
            >
              {t('common.cancel')}
            </Button>
            <Button variant="primary" onClick={handleDeleteSingle} loading={deletingItem}>
              {t('common.delete')}
            </Button>
          </>
        }
      >
        <p className="text-muted">{t('journal.deleteItemBody')}</p>
      </Dialog>

      <DeleteAllDataDialog
        open={deleteAllOpen}
        onClose={() => setDeleteAllOpen(false)}
        onConfirmedDelete={handleDeleteAll}
      />
    </div>
  );
}
