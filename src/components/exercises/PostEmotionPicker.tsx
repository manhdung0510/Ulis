import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Check, Flame, Leaf, Waves } from 'lucide-react';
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

  const isCalmZone = afterIntensity <= 2;
  const isMidZone = afterIntensity === 3;

  const feedbackKey = isCalmZone
    ? 'exercises.toneShiftCalmFeedback'
    : isMidZone
      ? 'exercises.toneShiftMidFeedback'
      : 'exercises.toneShiftHighFeedback';

  const reductionPct =
    typeof beforeIntensity === 'number' && beforeIntensity > afterIntensity
      ? Math.round(((beforeIntensity - afterIntensity) / beforeIntensity) * 100)
      : null;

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
        'space-y-5 rounded-md border p-4 transition-colors duration-300 sm:p-5',
        isCalmZone
          ? 'border-[#8A9A86] bg-[#EAF0E9]'
          : isMidZone
            ? 'border-border-strong/60 bg-sand/70'
            : 'border-border-subtle bg-paper',
      ].join(' ')}
    >
      {/* 3-zone + 1..5 scale feedback */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-medium text-ink">{t('exercises.toneShiftHeading')}</p>
          {reductionPct !== null && reductionPct > 0 && (
            <span className="inline-flex items-center rounded-sm border border-[#8A9A86] bg-surface px-2.5 py-0.5 text-xs font-semibold text-ink">
              {t('exercises.toneShiftDeltaBadge', { percent: reductionPct })}
            </span>
          )}
        </div>

        <div className="grid grid-cols-5 gap-2">
          {[1, 2, 3, 4, 5].map((level) => {
            const active = afterIntensity === level;
            const Icon = level <= 2 ? Leaf : level === 3 ? Waves : Flame;
            return (
              <button
                key={level}
                type="button"
                onClick={() => onIntensityChange(level)}
                aria-pressed={active}
                className={[
                  'flex min-h-[52px] cursor-pointer flex-col items-center justify-center gap-1 rounded-sm border px-2 py-1.5 text-xs font-semibold transition-colors',
                  active
                    ? 'border-primary bg-primary text-white shadow-soft'
                    : 'border-border-subtle bg-surface text-ink hover:border-border-strong',
                ].join(' ')}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{level}/5</span>
              </button>
            );
          })}
        </div>

        <p className="rounded-sm border border-border-subtle bg-surface px-3.5 py-2.5 text-xs leading-relaxed text-ink">
          {t(feedbackKey)}
        </p>
      </div>

      {/* 15 New Emotion Shades in 4 Tabs (max 2 + custom) */}
      <div className="space-y-3 border-t border-border-subtle pt-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-medium text-ink">{t('exercises.postEmotionsTitle')}</p>
          <span className="text-xs text-muted">
            {t('exercises.selectedCount', { count: selectedPostEmotions.length, max: 2 })}
          </span>
        </div>

        <Tabs
          items={tabs}
          activeId={activeGroupId}
          onChange={setActiveGroupId}
          ariaLabel={t('exercises.postEmotionsTitle')}
        />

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
                  'inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-sm border px-3 py-1.5 text-xs font-medium transition-colors',
                  selected
                    ? 'border-primary bg-primary text-white'
                    : 'border-border-subtle bg-surface text-ink hover:border-border-strong',
                ].join(' ')}
              >
                {selected && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                <span>{emo.label}</span>
              </button>
            );
          })}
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
  );
}
