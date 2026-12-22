import { useCallback, useEffect, useId, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { buttonClasses } from '@/components/ui/buttonStyles';
import { Card } from '@/components/ui/Card';
import { ArrowRightIcon, ClockIcon } from '@/components/ui/Icons';
import { TextArea } from '@/components/ui/TextArea';
import { TextField } from '@/components/ui/TextField';
import { Tag } from '@/components/ui/Tag';
import { useToast } from '@/components/ui/useToast';
import { EmotionIcon } from '@/components/illustration/EmotionIcons';
import { PlutchikDetailsPanel, PlutchikWheel } from '@/components/checkin/PlutchikWheel';
import { checkinContentVi } from '@/content/vi/checkin';
import { checkinContentEn } from '@/content/en/checkin';
import { exercisesMetaVi } from '@/content/vi/exercisesMeta';
import { exercisesMetaEn } from '@/content/en/exercisesMeta';
import { plutchikContentEn } from '@/content/en/plutchik';
import { plutchikContentVi } from '@/content/vi/plutchik';
import { getSuggestedExercisesForEmotion, moodService } from '@/services/moodService';
import { addDaysDateKey, formatDisplayDate, formatShortDay } from '@/utils/date';
import {
  formatPlutchikPairLabel,
  mapLegacyEmotionToPlutchik,
  plutchikLevelToIntensity,
} from '@/utils/plutchik';
import type { AppLanguage, MoodCheckin, PlutchikSelection } from '@/types/domain';

export default function CheckinPage() {
  const { t, i18n } = useTranslation();
  const { showToast } = useToast();
  const lang: AppLanguage = i18n.language === 'en' ? 'en' : 'vi';
  const checkinContent = lang === 'en' ? checkinContentEn : checkinContentVi;
  const plutchikContent = lang === 'en' ? plutchikContentEn : plutchikContentVi;
  const exercisesMeta = lang === 'en' ? exercisesMetaEn : exercisesMetaVi;

  const emotionErrorId = useId();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [todayRecord, setTodayRecord] = useState<MoodCheckin | null>(null);
  const [recentRecords, setRecentRecords] = useState<MoodCheckin[]>([]);
  const [isEditing, setIsEditing] = useState(true);
  const [hideSuggestions, setHideSuggestions] = useState(false);

  const [plutchik, setPlutchik] = useState<PlutchikSelection | null>(null);
  const [blendMode, setBlendMode] = useState(false);
  const [selectedTrigger, setSelectedTrigger] = useState<string>('');
  const [note, setNote] = useState('');
  const [emotionError, setEmotionError] = useState('');

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [today, recent] = await Promise.all([
        moodService.getToday(),
        moodService.getRecent(7),
      ]);
      setTodayRecord(today);
      setRecentRecords(recent);
      if (today) {
        const mapped = today.plutchik ?? mapLegacyEmotionToPlutchik(today.emotion, today.intensity);
        setPlutchik(mapped);
        setBlendMode(Boolean(mapped.secondaryBranch));
        setSelectedTrigger(mapped.trigger ?? '');
        setNote(today.note ?? '');
        setIsEditing(false);
      } else {
        setPlutchik(null);
        setBlendMode(false);
        setSelectedTrigger('');
        setNote('');
        setIsEditing(true);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData();
    const handleReset = () => {
      setTodayRecord(null);
      setRecentRecords([]);
      setPlutchik(null);
      setBlendMode(false);
      setSelectedTrigger('');
      setNote('');
      setEmotionError('');
      setIsEditing(true);
      setHideSuggestions(false);
    };
    window.addEventListener('hoa:data-reset', handleReset);
    return () => {
      window.removeEventListener('hoa:data-reset', handleReset);
    };
  }, [loadData]);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!plutchik) {
      setEmotionError(t('checkin.selectEmotionError'));
      return;
    }
    setEmotionError('');
    setSaving(true);
    try {
      const finalPlutchik: PlutchikSelection = {
        ...plutchik,
        ...(selectedTrigger.trim() ? { trigger: selectedTrigger.trim() } : {}),
      };
      const saved = await moodService.saveToday({
        emotion: finalPlutchik.primaryBranch,
        intensity: plutchikLevelToIntensity(finalPlutchik.level),
        plutchik: finalPlutchik,
        note,
      });
      const recent = await moodService.getRecent(7);
      setTodayRecord(saved);
      setRecentRecords(recent);
      setIsEditing(false);
      setHideSuggestions(false);
      showToast(t('checkin.savedToast'));
    } finally {
      setSaving(false);
    }
  };

  const handleStartEdit = () => {
    if (todayRecord) {
      const mapped =
        todayRecord.plutchik ??
        mapLegacyEmotionToPlutchik(todayRecord.emotion, todayRecord.intensity);
      setPlutchik(mapped);
      setBlendMode(Boolean(mapped.secondaryBranch));
      setSelectedTrigger(mapped.trigger ?? '');
      setNote(todayRecord.note ?? '');
    }
    setIsEditing(true);
  };

  const today = new Date();
  const last7Days = Array.from({ length: 7 }, (_, idx) => {
    const dateKey = addDaysDateKey(today, idx - 6);
    const record = recentRecords.find((item) => item.dateKey === dateKey) ?? null;
    return {
      dateKey,
      shortLabel: formatShortDay(dateKey, lang),
      record,
    };
  });

  const activeResult = !isEditing && todayRecord ? todayRecord : null;
  const activePlutchik = activeResult
    ? activeResult.plutchik ?? mapLegacyEmotionToPlutchik(activeResult.emotion, activeResult.intensity)
    : null;
  const activeDyad = activePlutchik?.dyadId ? plutchikContent.dyads[activePlutchik.dyadId] : null;

  const suggestedExercises = activeResult
    ? getSuggestedExercisesForEmotion(activeResult.emotion)
    : [];

  const historyAside = (
    <aside aria-label={t('checkin.historyTitle')} className="space-y-4">
      <Card tone="surface" className="space-y-4">
        <div className="space-y-1">
          <h2 className="font-serif text-xl font-semibold text-ink">
            {t('checkin.historyTitle')}
          </h2>
          <p className="text-xs text-muted">{t('checkin.historyLegend')}</p>
        </div>

        <div className="overflow-x-auto">
          <svg
            viewBox="0 0 350 64"
            className="mx-auto block w-full max-w-md"
            role="img"
            aria-label={t('checkin.historyTitle')}
          >
            <line
              x1="25"
              y1="24"
              x2="325"
              y2="24"
              stroke="var(--border-subtle)"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
            {last7Days.map((day, idx) => {
              const cx = 25 + idx * 50;
              const hasEntry = Boolean(day.record);
              const emotionLabel = day.record ? t(`emotions.${day.record.emotion}`) : '';
              return (
                <g key={day.dateKey}>
                  <title>
                    {hasEntry
                      ? `${day.shortLabel}: ${emotionLabel} (${day.record?.intensity}/5)`
                      : day.shortLabel}
                  </title>
                  <circle
                    cx={cx}
                    cy="24"
                    r="11"
                    fill={hasEntry ? 'var(--accent-primary)' : 'var(--bg-surface)'}
                    stroke={hasEntry ? 'var(--accent-primary)' : 'var(--border-strong)'}
                    strokeWidth="1.5"
                    strokeDasharray={hasEntry ? undefined : '3 2'}
                  />
                  {hasEntry && (
                    <circle cx={cx} cy="24" r="3.5" fill="var(--on-primary)" />
                  )}
                  <text
                    x={cx}
                    y="52"
                    textAnchor="middle"
                    fontSize="11"
                    fill="var(--text-muted)"
                  >
                    {day.shortLabel}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {recentRecords.length === 0 ? (
          <p className="text-center text-sm text-muted">{t('checkin.historyEmpty')}</p>
        ) : (
          <ul className="divide-y divide-border-subtle border-t border-border-subtle pt-2">
            {recentRecords.map((item) => {
              const mapped =
                item.plutchik ?? mapLegacyEmotionToPlutchik(item.emotion, item.intensity);
              const nuance = plutchikContent.branches[mapped.primaryBranch].levels[mapped.level].label;
              return (
                <li
                  key={item.id}
                  className="flex flex-wrap items-start justify-between gap-3 py-3 text-sm"
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 text-primary">
                      <EmotionIcon
                        emotion={item.emotion}
                        label={nuance}
                        size={22}
                      />
                    </span>
                    <div className="space-y-0.5">
                      <p className="font-medium text-ink">
                        {nuance}{' '}
                        <span className="font-normal text-muted">
                          · {plutchikContent.branches[mapped.primaryBranch].name}
                        </span>
                      </p>
                      {mapped.trigger && (
                        <p className="text-xs font-medium text-primary">{mapped.trigger}</p>
                      )}
                      {item.note && <p className="text-xs text-muted">{item.note}</p>}
                    </div>
                  </div>
                  <span className="text-xs text-muted">
                    {formatDisplayDate(item.dateKey, lang)}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </Card>
    </aside>
  );

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="font-serif text-3xl font-semibold text-ink">
          {t('checkin.pageTitle')}
        </h1>
        <p className="text-base text-muted">{t('checkin.pageIntro')}</p>
      </header>

      {loading ? (
        <div className="grid items-start gap-6 lg:grid-cols-[1.35fr_0.95fr]">
          <Card tone="sand">
            <p className="text-sm text-muted" role="status">
              {t('common.loading')}
            </p>
          </Card>
          {historyAside}
        </div>
      ) : activeResult && activePlutchik ? (
        <div className="grid items-start gap-6 lg:grid-cols-[1.35fr_0.95fr]">
          <Card tone="surface" className="space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md border border-border-subtle bg-sand text-primary">
                  <EmotionIcon
                    emotion={activeResult.emotion}
                    label={plutchikContent.branches[activePlutchik.primaryBranch].name}
                    size={34}
                  />
                </div>
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Tag tone="secondary">
                      {plutchikContent.branches[activePlutchik.primaryBranch].levels[activePlutchik.level].label}
                    </Tag>
                    {activeDyad && (
                      <Tag tone="primary">{activeDyad.name}</Tag>
                    )}
                  </div>
                  <h2 className="font-serif text-xl font-semibold text-ink">
                    {t('checkin.resultHeading')}
                  </h2>
                  <p className="text-xs text-muted">
                    {plutchikContent.branches[activePlutchik.primaryBranch].name} ·{' '}
                    {plutchikContent.branches[activePlutchik.primaryBranch].levels[activePlutchik.level].intensityTitle}
                  </p>
                </div>
              </div>

              <Button variant="secondary" onClick={handleStartEdit}>
                {t('checkin.editToday')}
              </Button>
            </div>

            {activeDyad && (
              <div className="flex items-start gap-2 rounded-sm border border-primary/30 bg-primary-soft px-3.5 py-2.5 text-sm text-ink">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <span>
                  {t('checkin.dyadDetected', {
                    dyad: activeDyad.fullLabel ?? activeDyad.name,
                    pair: formatPlutchikPairLabel(
                      plutchikContent.branches,
                      activePlutchik,
                      activeDyad.pairLabel
                    ),
                  })}
                </span>
              </div>
            )}

            <p className="rounded-sm border border-border-subtle bg-sand/60 p-4 text-base leading-relaxed text-ink">
              {checkinContent.warmResponses[activeResult.emotion]}
            </p>

            {(activePlutchik.trigger || activeResult.note) && (
              <div className="space-y-2">
                {activePlutchik.trigger && (
                  <p className="text-xs font-medium text-muted">
                    {t('checkin.triggerLabel')}:{' '}
                    <span className="font-semibold text-ink">{activePlutchik.trigger}</span>
                  </p>
                )}
                {activeResult.note && (
                  <p className="rounded-sm border border-border-subtle bg-paper px-3.5 py-2.5 text-sm text-ink">
                    {activeResult.note}
                  </p>
                )}
              </div>
            )}

            {suggestedExercises.length > 0 && !hideSuggestions && (
              <div className="space-y-3 border-t border-border-subtle pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-serif text-lg font-semibold text-ink">
                    {t('checkin.suggestedTitle')}
                  </h3>
                  <Button
                    variant="quiet"
                    onClick={() => setHideSuggestions(true)}
                    className="!px-3 text-xs"
                  >
                    {t('checkin.skipSuggestion')}
                  </Button>
                </div>

                <p className="text-xs text-muted">{t('checkin.autofillNote')}</p>

                <div className="grid gap-3 sm:grid-cols-2">
                  {suggestedExercises.map((exId) => {
                    const meta = exercisesMeta.items[exId];
                    return (
                      <div
                        key={exId}
                        className="flex flex-col justify-between gap-3 rounded-sm border border-border-subtle bg-paper p-4"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-serif text-base font-semibold text-ink">
                              {meta.title}
                            </span>
                            <span className="inline-flex shrink-0 items-center gap-1 text-xs text-muted">
                              <ClockIcon size={13} />
                              <span>{t('common.minutesShort', { minutes: meta.estimatedMinutes })}</span>
                            </span>
                          </div>
                          <p className="text-sm text-muted">{meta.shortDescription}</p>
                        </div>
                        <div>
                          <Link to={`/bai-tap/${exId}`} className={buttonClasses('primary')}>
                            <span>{t('home.startExercise')}</span>
                            <ArrowRightIcon size={16} />
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </Card>
          {historyAside}
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="grid items-start gap-6 lg:grid-cols-[1.12fr_0.88fr]"
          noValidate
        >
          {/* Left column on desktop: Plutchik flower wheel, quick 8-branch selector & Trigger directly underneath */}
          <Card tone="surface" className="space-y-5">
            <div aria-describedby={emotionError ? emotionErrorId : undefined}>
              <PlutchikWheel
                value={plutchik}
                onChange={(next) => {
                  setPlutchik(next);
                  setEmotionError('');
                }}
                lang={lang}
                showDetailsPanel={false}
                blendMode={blendMode}
                onToggleBlendMode={setBlendMode}
              />

              {emotionError && (
                <p
                  id={emotionErrorId}
                  role="status"
                  aria-live="polite"
                  className="mt-3 text-sm font-medium text-primary"
                >
                  {emotionError}
                </p>
              )}
            </div>

            {/* Step 4: Trigger chips or short custom words right below the wheel */}
            <div className="space-y-3 border-t border-border-subtle pt-4">
              <p className="text-sm font-medium text-ink">{t('checkin.triggerQuestion')}</p>
              <div className="flex flex-wrap gap-2">
                {plutchikContent.triggerChips.map((chip) => {
                  const active = selectedTrigger === chip;
                  return (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => setSelectedTrigger(active ? '' : chip)}
                      aria-pressed={active}
                      className={[
                        'inline-flex min-h-[44px] cursor-pointer items-center rounded-sm border px-3 py-1.5 text-xs font-medium transition-colors',
                        active
                          ? 'border-primary bg-primary text-white'
                          : 'border-border-subtle bg-paper text-ink hover:border-border-strong',
                      ].join(' ')}
                    >
                      {chip}
                    </button>
                  );
                })}
              </div>

              <TextField
                label={t('checkin.triggerInputLabel')}
                placeholder={t('checkin.triggerInputPlaceholder')}
                value={selectedTrigger}
                onChange={(e) => setSelectedTrigger(e.target.value)}
                maxLength={80}
              />
            </div>
          </Card>

          {/* Right column on desktop: intensity, dyads, note & 7-day timeline */}
          <div className="space-y-6">
            <Card tone="surface" className="space-y-5">
              <PlutchikDetailsPanel
                value={plutchik}
                onChange={(next) => {
                  setPlutchik(next);
                  setEmotionError('');
                }}
                lang={lang}
                onToggleBlendMode={setBlendMode}
              />

              {/* Optional note */}
              <TextArea
                label={`${t('checkin.noteLabel')} (${t('common.optional')})`}
                placeholder={t('checkin.notePlaceholder')}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                maxLength={280}
                rows={3}
                showSupportHint
              />

              <div className="flex flex-wrap items-center gap-3">
                <Button type="submit" variant="primary" loading={saving}>
                  {todayRecord ? t('checkin.updateButton') : t('checkin.saveButton')}
                </Button>
                {todayRecord && (
                  <Button variant="quiet" onClick={() => setIsEditing(false)} disabled={saving}>
                    {t('common.cancel')}
                  </Button>
                )}
              </div>
            </Card>

            {historyAside}
          </div>
        </form>
      )}
    </div>
  );
}
