import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Check, Flame, Heart, HelpCircle, Leaf, Sparkles, Waves } from 'lucide-react';
import { Tabs, type TabItem } from '@/components/ui/Tabs';
import { TextField } from '@/components/ui/TextField';
import { cbtChipsEn } from '@/content/en/cbtChips';
import { cbtChipsVi } from '@/content/vi/cbtChips';
import type { AppLanguage } from '@/types/domain';

export interface PostEmotionPickerProps {
  afterIntensity: number;
  beforeIntensity?: number;
  onIntensityChange: (level: number) => void;
  selectedPostEmotions: string[];
  onPostEmotionsChange: (next: string[]) => void;
  customEmotion: string;
  onCustomEmotionChange: (val: string) => void;
  lang: AppLanguage;
}

type ToneStepIndex = 0 | 1 | 2;

function intensityToToneStep(intensity: number): ToneStepIndex {
  if (intensity >= 4) return 0; // Nấc 3: Mạnh
  if (intensity <= 2) return 2; // Nấc 1: Dịu nhẹ
  return 1; // Nấc 2: Vừa
}

function toneStepToIntensity(step: ToneStepIndex): number {
  switch (step) {
    case 0:
      return 5;
    case 1:
      return 3;
    case 2:
      return 1;
  }
}

const STEP_CONFIGS: Array<{
  step: ToneStepIndex;
  titleKey: string;
  hintKey: string;
  icon: typeof Flame;
  iconColorClass: string;
}> = [
  {
    step: 0,
    titleKey: 'exercises.toneShiftStep3Title',
    hintKey: 'exercises.toneShiftStep3Hint',
    icon: Flame,
    iconColorClass: 'text-[#B24A2F]',
  },
  {
    step: 1,
    titleKey: 'exercises.toneShiftStep2Title',
    hintKey: 'exercises.toneShiftStep2Hint',
    icon: Waves,
    iconColorClass: 'text-primary',
  },
  {
    step: 2,
    titleKey: 'exercises.toneShiftStep1Title',
    hintKey: 'exercises.toneShiftStep1Hint',
    icon: Leaf,
    iconColorClass: 'text-[#4B6347]',
  },
];

export function PostEmotionPicker({
  afterIntensity,
  beforeIntensity,
  onIntensityChange,
  selectedPostEmotions,
  onPostEmotionsChange,
  customEmotion,
  onCustomEmotionChange,
  lang,
}: PostEmotionPickerProps) {
  const { t } = useTranslation();
  const groups = (lang === 'en' ? cbtChipsEn : cbtChipsVi).postEmotionGroups;
  const [activeGroupId, setActiveGroupId] = useState(groups[0]?.id ?? 'relief-calm');
  const [showDescriptions, setShowDescriptions] = useState(false);

  const toneStep = intensityToToneStep(afterIntensity);
  const isCalmZone = toneStep === 2;
  const isMidZone = toneStep === 1;

  const feedbackKey = isCalmZone
    ? 'exercises.toneShiftCalmFeedback'
    : isMidZone
      ? 'exercises.toneShiftMidFeedback'
      : 'exercises.toneShiftHighFeedback';

  const targetReductionPct =
    typeof beforeIntensity === 'number' && beforeIntensity > afterIntensity && beforeIntensity > 0
      ? Math.round(((beforeIntensity - afterIntensity) / beforeIntensity) * 100)
      : 0;

  const [animatedPct, setAnimatedPct] = useState<number>(targetReductionPct);
  const prevPctRef = useRef<number>(targetReductionPct);

  useEffect(() => {
    const startVal = prevPctRef.current;
    const endVal = targetReductionPct;
    prevPctRef.current = endVal;

    const prefersReduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || startVal === endVal) {
      setAnimatedPct(endVal);
      return;
    }

    let frameId = 0;
    const duration = 300;
    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 2);
      setAnimatedPct(Math.round(startVal + (endVal - startVal) * eased));
      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [targetReductionPct]);

  const tabs: TabItem<string>[] = groups.map((g) => ({
    id: g.id,
    label: g.label,
  }));

  const currentGroup = groups.find((g) => g.id === activeGroupId) ?? groups[0]!;

  const toggleEmotion = (label: string) => {
    if (selectedPostEmotions.includes(label)) {
      onPostEmotionsChange(selectedPostEmotions.filter((x) => x !== label));
      return;
    }
    if (selectedPostEmotions.length >= 2) {
      onPostEmotionsChange([selectedPostEmotions[1]!, label]);
      return;
    }
    onPostEmotionsChange([...selectedPostEmotions, label]);
  };

  return (
    <div
      data-testid="tone-shift-container"
      className={[
        'space-y-5 rounded-md border p-4 transition-colors duration-500 motion-reduce:transition-none sm:p-5',
        isCalmZone
          ? 'border-[#8A9A86] bg-[#DDE6D9]'
          : isMidZone
            ? 'border-[#A9B7A5] bg-[#EEF1EC]'
            : 'border-[#C9A88A] bg-[#F4EAE0]',
      ].join(' ')}
    >
      {/* Visual & Tone Shift: 3-notch slider from Strong (left) to Mild (right) */}
      <div className="space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="space-y-0.5">
            <p className="text-sm font-semibold text-ink">{t('exercises.toneShiftHeading')}</p>
            <p className="text-xs text-muted">{t('exercises.toneShiftScaleHint')}</p>
          </div>
          {targetReductionPct > 0 && (
            <span
              data-testid="tone-shift-delta-badge"
              className="inline-flex items-center rounded-sm border border-[#8A9A86] bg-surface px-3 py-1 text-xs font-bold text-ink shadow-soft transition-transform duration-300 motion-reduce:transition-none"
            >
              {t('exercises.toneShiftDeltaBadge', { percent: animatedPct })}
            </span>
          )}
        </div>

        {/* Interactive range slider from Mạnh (0) -> Vừa (1) -> Dịu nhẹ (2) */}
        <div className="space-y-2 rounded-sm border border-ink/10 bg-surface/80 p-3">
          <input
            type="range"
            min={0}
            max={2}
            step={1}
            value={toneStep}
            aria-label={t('exercises.toneShiftSliderAria')}
            onChange={(e) => {
              const nextStep = Number(e.target.value) as ToneStepIndex;
              onIntensityChange(toneStepToIntensity(nextStep));
            }}
            style={{
              accentColor: isCalmZone ? '#8A9A86' : isMidZone ? '#4C7CDC' : '#B24A2F',
            }}
            className="h-3 w-full cursor-pointer"
          />

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {STEP_CONFIGS.map((cfg) => {
              const active = toneStep === cfg.step;
              const Icon = cfg.icon;
              return (
                <button
                  key={cfg.step}
                  type="button"
                  onClick={() => onIntensityChange(toneStepToIntensity(cfg.step))}
                  aria-pressed={active}
                  className={[
                    'flex min-h-[60px] cursor-pointer flex-col items-start justify-center gap-1 rounded-sm border px-3 py-2 text-left transition-colors',
                    active
                      ? cfg.step === 2
                        ? 'border-[#8A9A86] bg-[#E5EDE3] text-ink ring-2 ring-[#8A9A86]/50'
                        : cfg.step === 1
                          ? 'border-primary bg-primary-soft text-ink ring-2 ring-primary/30'
                          : 'border-[#C9A88A] bg-[#F8EFE6] text-ink ring-2 ring-[#C9A88A]/60'
                      : 'border-border-subtle bg-surface text-ink hover:border-border-strong',
                  ].join(' ')}
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink">
                    <Icon className={`h-4 w-4 shrink-0 ${cfg.iconColorClass}`} aria-hidden="true" />
                    <span>{t(cfg.titleKey)}</span>
                  </span>
                  <span className="text-[11px] text-muted">{t(cfg.hintKey)}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 rounded-sm border border-border-subtle bg-surface px-3.5 py-2.5 text-xs leading-relaxed text-ink">
          <div className="flex items-start gap-2">
            {toneStep === 0 && (
              <Heart className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
            )}
            <p>{t(feedbackKey)}</p>
          </div>
          {toneStep === 0 && (
            <Link
              to="/trai-nghiem"
              className="shrink-0 font-semibold text-primary underline underline-offset-2 hover:text-primary-hover"
            >
              {t('exercises.toneShiftRelaxLink')}
            </Link>
          )}
        </div>
      </div>

      {/* 15 New Emotion Shades in 4 Tabs (Chip Tags quick-pick max 2 + custom) */}
      <div className="space-y-3 border-t border-border-subtle pt-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-medium text-ink">{t('exercises.postEmotionsTitle')}</p>
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted">
              {t('exercises.selectedCount', { count: selectedPostEmotions.length, max: 2 })}
            </span>
            <button
              type="button"
              onClick={() => setShowDescriptions((prev) => !prev)}
              aria-expanded={showDescriptions}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-1 rounded-sm border border-border-subtle bg-surface px-2.5 text-xs font-medium text-primary transition-colors hover:border-border-strong hover:bg-sand/60"
            >
              <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {showDescriptions
                  ? t('exercises.postEmotionsHideDesc')
                  : t('exercises.postEmotionsShowDesc')}
              </span>
            </button>
          </div>
        </div>

        <Tabs
          items={tabs}
          activeId={activeGroupId}
          onChange={setActiveGroupId}
          ariaLabel={t('exercises.postEmotionsTitle')}
        />

        {currentGroup.description && (
          <p className="text-xs italic text-muted">{currentGroup.description}</p>
        )}

        <div className="flex flex-wrap gap-2">
          {currentGroup.emotions.map((emo) => {
            const selected = selectedPostEmotions.includes(emo.label);
            return (
              <button
                key={emo.id}
                type="button"
                onClick={() => toggleEmotion(emo.label)}
                aria-pressed={selected}
                title={emo.description}
                className={[
                  'inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors',
                  selected
                    ? 'border-primary bg-primary text-white shadow-soft'
                    : 'border-border-subtle bg-surface text-ink hover:border-primary hover:bg-primary-soft/60',
                ].join(' ')}
              >
                {selected && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                <span>{emo.label}</span>
              </button>
            );
          })}
        </div>

        {showDescriptions && (
          <ul className="space-y-1.5 rounded-sm border border-border-subtle bg-surface/90 p-3 text-xs">
            {currentGroup.emotions.map((emo) => (
              <li key={emo.id} className="leading-relaxed text-ink">
                <span className="font-semibold">{emo.label}:</span>{' '}
                <span className="text-muted">{emo.description}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="space-y-1 pt-1">
          <div className="flex items-center gap-1.5 text-xs font-medium text-muted">
            <Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            <span>{t('exercises.postEmotionCustomHint')}</span>
          </div>
          <TextField
            label={t('exercises.postEmotionCustomLabel')}
            placeholder={t('exercises.postEmotionCustomPlaceholder')}
            value={customEmotion}
            onChange={(e) => onCustomEmotionChange(e.target.value)}
            maxLength={60}
          />
        </div>
      </div>
    </div>
  );
}
