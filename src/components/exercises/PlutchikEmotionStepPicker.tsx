import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Check, Flame, Leaf, Palette, PenLine, Sparkles, Waves } from 'lucide-react';
import { EmotionIcon } from '@/components/illustration/EmotionIcons';
import { EmotionDrawingCanvas } from '@/components/exercises/EmotionDrawingCanvas';
import { TextField } from '@/components/ui/TextField';
import { plutchikContentEn } from '@/content/en/plutchik';
import { plutchikContentVi } from '@/content/vi/plutchik';
import type {
  AppLanguage,
  EmotionStepValue,
  PlutchikBranchId,
  PlutchikLevel,
} from '@/types/domain';
import {
  PLUTCHIK_BRANCH_ORDER,
  PLUTCHIK_COLORS,
  detectPlutchikDyad,
  formatPlutchikPairLabel,
  getAdjacentBranches,
  plutchikLevelToIntensity,
} from '@/utils/plutchik';

export interface PlutchikEmotionStepPickerProps {
  value: EmotionStepValue | undefined;
  onChange: (next: EmotionStepValue) => void;
  isOtherMode: boolean;
  onToggleOtherMode: (next: boolean) => void;
  otherText: string;
  onOtherTextChange: (val: string) => void;
  drawingData: string;
  onDrawingDataChange: (serialized: string) => void;
  label?: string;
  lang: AppLanguage;
  error?: string;
}

const LEVEL_ICONS: Record<PlutchikLevel, typeof Leaf> = {
  1: Leaf,
  2: Waves,
  3: Flame,
};

export function PlutchikEmotionStepPicker({
  value,
  onChange,
  isOtherMode,
  onToggleOtherMode,
  otherText,
  onOtherTextChange,
  drawingData,
  onDrawingDataChange,
  label,
  lang,
  error,
}: PlutchikEmotionStepPickerProps) {
  const { t } = useTranslation();
  const isEn = lang === 'en';
  const plutchikContent = isEn ? plutchikContentEn : plutchikContentVi;

  const [blendMode, setBlendMode] = useState<boolean>(
    Boolean(value?.plutchik?.secondaryBranch)
  );
  const [otherInputTab, setOtherInputTab] = useState<'draw' | 'text'>(() =>
    otherText.trim() && !drawingData ? 'text' : 'draw'
  );
  const [pairHint, setPairHint] = useState<string>('');

  const primaryBranch: PlutchikBranchId = value?.plutchik?.primaryBranch ?? 'fear';
  const currentLevel: PlutchikLevel = value?.plutchik?.level ?? 2;
  const secondaryBranch = value?.plutchik?.secondaryBranch;

  const detectedDyadId =
    secondaryBranch ? detectPlutchikDyad(primaryBranch, secondaryBranch) : null;
  const dyadInfo = detectedDyadId ? plutchikContent.dyads[detectedDyadId] : undefined;
  const dyadPairDisplay =
    dyadInfo && secondaryBranch
      ? formatPlutchikPairLabel(
          plutchikContent.branches,
          { primaryBranch, level: currentLevel, secondaryBranch },
          dyadInfo.pairLabel
        )
      : '';

  const adjacentBranches = getAdjacentBranches(primaryBranch);

  const commitPlutchik = (
    nextPrimary: PlutchikBranchId,
    nextLevel: PlutchikLevel,
    nextSecondary?: PlutchikBranchId
  ) => {
    const dyadId = nextSecondary
      ? detectPlutchikDyad(nextPrimary, nextSecondary) ?? undefined
      : undefined;
    onChange({
      emotion: nextPrimary,
      intensity: plutchikLevelToIntensity(nextLevel),
      plutchik: {
        primaryBranch: nextPrimary,
        level: nextLevel,
        secondaryBranch: dyadId ? nextSecondary : undefined,
        dyadId,
      },
    });
  };

  const handleBranchClick = (branchId: PlutchikBranchId) => {
    setPairHint('');
    if (isOtherMode) {
      onToggleOtherMode(false);
      commitPlutchik(branchId, currentLevel, undefined);
      return;
    }

    if (blendMode && value?.plutchik) {
      if (branchId === primaryBranch) {
        if (secondaryBranch) {
          commitPlutchik(secondaryBranch, currentLevel, undefined);
        } else {
          setBlendMode(false);
        }
        return;
      }
      if (branchId === secondaryBranch) {
        commitPlutchik(primaryBranch, currentLevel, undefined);
        return;
      }
      if (adjacentBranches.includes(branchId)) {
        commitPlutchik(primaryBranch, currentLevel, branchId);
        return;
      }
      setPairHint(t('exercises.plutchikNonAdjacentHint'));
      commitPlutchik(branchId, currentLevel, undefined);
      return;
    }

    commitPlutchik(branchId, currentLevel, undefined);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        {label && <p className="text-sm font-medium text-ink">{label}</p>}

        <div className="flex flex-wrap items-center gap-2">
          {!isOtherMode && (
            <button
              type="button"
              onClick={() => {
                const next = !blendMode;
                setBlendMode(next);
                setPairHint('');
                if (!next && secondaryBranch) {
                  commitPlutchik(primaryBranch, currentLevel, undefined);
                }
              }}
              aria-pressed={blendMode}
              className={[
                'inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-sm border px-3 py-1.5 text-xs font-medium transition-colors',
                blendMode
                  ? 'border-primary bg-primary text-white'
                  : 'border-border-subtle bg-surface text-ink hover:border-border-strong',
              ].join(' ')}
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t('checkin.blendToggle')}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => onToggleOtherMode(!isOtherMode)}
            aria-pressed={isOtherMode}
            className={[
              'inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-sm border px-3 py-1.5 text-xs font-semibold transition-colors',
              isOtherMode
                ? 'border-primary bg-primary text-white'
                : 'border-border-strong bg-paper text-ink hover:bg-sand',
            ].join(' ')}
          >
            <Palette className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t('exercises.otherDrawOrFeelBtn')}</span>
          </button>
        </div>
      </div>

      {/* 8 Plutchik branches grid */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {PLUTCHIK_BRANCH_ORDER.map((branchId) => {
          const branchInfo = plutchikContent.branches[branchId];
          const isPrimary = !isOtherMode && value?.plutchik?.primaryBranch === branchId;
          const isSecondary = !isOtherMode && secondaryBranch === branchId;
          const checked = isPrimary || isSecondary;
          const isAdjacentHint =
            !isOtherMode && blendMode && !isPrimary && adjacentBranches.includes(branchId);
          const swatch = PLUTCHIK_COLORS[branchId].level2;

          return (
            <button
              key={branchId}
              type="button"
              onClick={() => handleBranchClick(branchId)}
              aria-pressed={checked}
              className={[
                'flex min-h-[72px] cursor-pointer flex-col items-center justify-center gap-1.5 rounded-sm border p-2.5 text-center transition-colors duration-150',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2',
                checked
                  ? 'border-primary bg-primary-soft/80 text-ink shadow-soft'
                  : isAdjacentHint
                    ? 'border-border-strong border-dashed bg-paper text-ink hover:bg-sand'
                    : 'border-border-subtle bg-paper text-ink hover:border-border-strong',
              ].join(' ')}
            >
              <span
                className="flex h-7 w-7 items-center justify-center rounded-full border border-ink/15 text-ink"
                style={{ backgroundColor: swatch }}
              >
                <EmotionIcon emotion={branchId} label={branchInfo.name} size={18} decorative />
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold">
                {checked && <Check className="h-3.5 w-3.5 text-primary" aria-hidden="true" />}
                <span>{branchInfo.name}</span>
              </span>
              {isAdjacentHint && !isSecondary && (
                <span className="text-[10px] font-medium text-primary">
                  {t('exercises.plutchikCanBlendTag')}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {pairHint && (
        <p className="text-xs text-muted">{pairHint}</p>
      )}

      {!isOtherMode ? (
        <div className="space-y-3 rounded-sm border border-border-subtle bg-paper p-3.5">
          {/* Dyad auto-detection banner */}
          {dyadInfo && (
            <div
              role="status"
              data-testid="step-dyad-banner"
              className="rounded-sm border border-primary/40 bg-primary-soft/80 px-3.5 py-2.5 text-xs text-ink"
            >
              <p className="font-semibold text-primary">
                {t('checkin.dyadDetected', {
                  dyad: dyadInfo.name,
                  pair: dyadPairDisplay,
                })}
              </p>
              <p className="mt-0.5 text-muted">{dyadInfo.description}</p>
            </div>
          )}

          {/* 3 Plutchik intensity levels (Nhẹ - Vừa - Mạnh) */}
          <div className="space-y-2">
            <p className="text-xs font-semibold text-ink">
              {t('exercises.branchIntensitySubtitle', {
                branch: plutchikContent.branches[primaryBranch].name,
              })}
            </p>
            <div className="grid gap-2.5 sm:grid-cols-3">
              {([1, 2, 3] as PlutchikLevel[]).map((level) => {
                const detail = plutchikContent.branches[primaryBranch].levels[level];
                const Icon = LEVEL_ICONS[level];
                const selected = Boolean(value?.plutchik) && currentLevel === level;

                return (
                  <button
                    key={level}
                    type="button"
                    onClick={() => commitPlutchik(primaryBranch, level, secondaryBranch)}
                    aria-pressed={selected}
                    className={[
                      'flex min-h-[96px] cursor-pointer flex-col items-start justify-between gap-1.5 rounded-sm border p-3 text-left transition-colors',
                      selected
                        ? 'border-primary bg-surface text-ink ring-2 ring-primary/30 shadow-soft'
                        : 'border-border-subtle bg-surface text-ink hover:border-border-strong',
                    ].join(' ')}
                  >
                    <div className="flex w-full items-center justify-between gap-1.5">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{detail.intensityTitle}</span>
                      </span>
                      {selected && <Check className="h-3.5 w-3.5 text-primary" aria-hidden="true" />}
                    </div>
                    <p className="font-serif text-base font-semibold text-ink">{detail.label}</p>
                    <p className="text-[11px] leading-relaxed text-muted">{detail.bodyCue}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Adjacent quick dyad chips */}
          <div className="space-y-1.5 border-t border-border-subtle pt-2.5">
            <p className="text-xs text-muted">
              {t('checkin.adjacentDyadPrompt', {
                branch: plutchikContent.branches[primaryBranch].levels[currentLevel].label,
              })}
            </p>
            <div className="flex flex-wrap gap-2">
              {adjacentBranches.map((adj) => {
                const pairDyadId = detectPlutchikDyad(primaryBranch, adj);
                if (!pairDyadId) return null;
                const dyad = plutchikContent.dyads[pairDyadId];
                const adjLabel = plutchikContent.branches[adj].levels[currentLevel].label;
                const isSelected = secondaryBranch === adj;

                return (
                  <button
                    key={adj}
                    type="button"
                    onClick={() => {
                      if (isSelected) {
                        commitPlutchik(primaryBranch, currentLevel, undefined);
                      } else {
                        setBlendMode(true);
                        commitPlutchik(primaryBranch, currentLevel, adj);
                      }
                    }}
                    aria-pressed={isSelected}
                    className={[
                      'inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-sm border px-3 py-1.5 text-xs font-medium transition-colors',
                      isSelected
                        ? 'border-primary bg-primary text-white'
                        : 'border-border-subtle bg-surface text-ink hover:border-border-strong',
                    ].join(' ')}
                  >
                    <span>
                      + {adjLabel} = {dyad.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-3 rounded-sm border border-border-strong/50 bg-paper p-3.5">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setOtherInputTab('draw')}
              aria-pressed={otherInputTab === 'draw'}
              className={[
                'inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-sm border px-3.5 text-xs font-semibold transition-colors',
                otherInputTab === 'draw'
                  ? 'border-primary bg-primary text-white'
                  : 'border-border-strong bg-surface text-ink hover:bg-sand',
              ].join(' ')}
            >
              <Palette className="h-4 w-4" aria-hidden="true" />
              <span>{t('exercises.otherDrawModeBtn')}</span>
            </button>

            <button
              type="button"
              onClick={() => setOtherInputTab('text')}
              aria-pressed={otherInputTab === 'text'}
              className={[
                'inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-sm border px-3.5 text-xs font-semibold transition-colors',
                otherInputTab === 'text'
                  ? 'border-primary bg-primary text-white'
                  : 'border-border-strong bg-surface text-ink hover:bg-sand',
              ].join(' ')}
            >
              <PenLine className="h-4 w-4" aria-hidden="true" />
              <span>{t('exercises.otherWriteModeBtn')}</span>
            </button>
          </div>

          {otherInputTab === 'draw' ? (
            <EmotionDrawingCanvas
              value={drawingData}
              isEn={isEn}
              onChange={onDrawingDataChange}
            />
          ) : (
            <TextField
              label={t('exercises.otherWriteLabel')}
              placeholder={t('exercises.otherWritePlaceholder')}
              value={otherText}
              onChange={(e) => onOtherTextChange(e.target.value)}
              maxLength={80}
            />
          )}
        </div>
      )}

      {error && (
        <p role="status" aria-live="polite" className="text-sm text-primary">
          {error}
        </p>
      )}
    </div>
  );
}
