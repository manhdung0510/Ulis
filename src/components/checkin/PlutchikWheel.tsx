import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Flame, Leaf, Sparkles, Waves } from 'lucide-react';
import { EmotionIcon } from '@/components/illustration/EmotionIcons';
import { plutchikContentEn } from '@/content/en/plutchik';
import { plutchikContentVi } from '@/content/vi/plutchik';
import type {
  AppLanguage,
  PlutchikBranchId,
  PlutchikLevel,
  PlutchikSelection,
} from '@/types/domain';
import {
  PLUTCHIK_BRANCH_ORDER,
  PLUTCHIK_COLORS,
  buildRingSectorPath,
  detectPlutchikDyad,
  getAdjacentBranches,
  getAllDyadPairs,
  polarPoint,
} from '@/utils/plutchik';

export interface PlutchikWheelProps {
  value: PlutchikSelection | null;
  onChange: (next: PlutchikSelection) => void;
  lang: AppLanguage;
}

const CX = 240;
const CY = 240;

const RING_RADII: Record<PlutchikLevel, { inner: number; outer: number; labelR: number }> = {
  3: { inner: 54, outer: 102, labelR: 78 },
  2: { inner: 102, outer: 152, labelR: 127 },
  1: { inner: 152, outer: 204, labelR: 178 },
};

const LEVEL_ICONS: Record<PlutchikLevel, typeof Leaf> = {
  1: Leaf,
  2: Waves,
  3: Flame,
};

export function PlutchikWheel({ value, onChange, lang }: PlutchikWheelProps) {
  const { t } = useTranslation();
  const content = lang === 'en' ? plutchikContentEn : plutchikContentVi;
  const [blendMode, setBlendMode] = useState<boolean>(Boolean(value?.secondaryBranch));

  const primaryBranch = value?.primaryBranch ?? null;
  const currentLevel: PlutchikLevel = value?.level ?? 2;
  const secondaryBranch = value?.secondaryBranch;

  const detectedDyadId =
    primaryBranch && secondaryBranch
      ? detectPlutchikDyad(primaryBranch, secondaryBranch)
      : undefined;
  const dyadInfo = detectedDyadId ? content.dyads[detectedDyadId] : undefined;

  const handleSelectSector = (branch: PlutchikBranchId, level: PlutchikLevel) => {
    if (blendMode && primaryBranch && primaryBranch !== branch) {
      const dyad = detectPlutchikDyad(primaryBranch, branch);
      if (dyad) {
        onChange({
          primaryBranch,
          level,
          secondaryBranch: branch,
          dyadId: dyad,
          trigger: value?.trigger,
        });
        return;
      }
    }

    onChange({
      primaryBranch: branch,
      level,
      trigger: value?.trigger,
    });
  };

  const handleSelectBranchButton = (branch: PlutchikBranchId) => {
    if (blendMode && primaryBranch && primaryBranch !== branch) {
      const dyad = detectPlutchikDyad(primaryBranch, branch);
      if (dyad) {
        onChange({
          primaryBranch,
          level: currentLevel,
          secondaryBranch: branch,
          dyadId: dyad,
          trigger: value?.trigger,
        });
        return;
      }
    }

    onChange({
      primaryBranch: branch,
      level: currentLevel,
      trigger: value?.trigger,
    });
  };

  const handleSelectDyadWedge = (a: PlutchikBranchId, b: PlutchikBranchId) => {
    const dyad = detectPlutchikDyad(a, b) ?? undefined;
    setBlendMode(true);
    onChange({
      primaryBranch: a,
      level: currentLevel,
      secondaryBranch: b,
      dyadId: dyad,
      trigger: value?.trigger,
    });
  };

  const handleSelectLevel = (level: PlutchikLevel) => {
    if (!primaryBranch) {
      onChange({
        primaryBranch: 'fear',
        level,
        trigger: value?.trigger,
      });
      return;
    }
    onChange({
      ...value!,
      primaryBranch,
      level,
    });
  };

  const toggleBlendMode = () => {
    const nextMode = !blendMode;
    setBlendMode(nextMode);
    if (!nextMode && value?.secondaryBranch) {
      onChange({
        primaryBranch: value.primaryBranch,
        level: value.level,
        trigger: value.trigger,
      });
    }
  };

  const adjacentOptions = primaryBranch ? getAdjacentBranches(primaryBranch) : [];

  return (
    <div className="space-y-5">
      {/* Dyad auto-detection banner */}
      {dyadInfo && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-sm border border-primary/40 bg-primary-soft px-4 py-3 text-sm text-ink"
        >
          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <div>
            <p className="font-medium text-ink">
              {t('checkin.dyadDetected', {
                dyad: dyadInfo.name,
                pair: dyadInfo.pairLabel,
              })}
            </p>
            <p className="mt-0.5 text-xs text-muted">{dyadInfo.description}</p>
          </div>
        </div>
      )}

      {/* Mode toggle for blending 2 adjacent petals */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-medium text-muted">{t('checkin.wheelHint')}</p>
        <button
          type="button"
          onClick={toggleBlendMode}
          aria-pressed={blendMode}
          className={[
            'inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-sm border px-3 py-1.5 text-xs font-medium transition-colors',
            blendMode
              ? 'border-primary bg-primary text-white'
              : 'border-border-strong bg-surface text-ink hover:bg-sand',
          ].join(' ')}
        >
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t('checkin.blendToggle')}</span>
        </button>
      </div>

      {/* Interactive SVG Plutchik Wheel (8 branches × 3 concentric rings + 8 clickable Dyad wedges) */}
      <div className="mx-auto max-w-[440px]">
        <svg
          viewBox="0 0 480 480"
          className="h-auto w-full select-none"
          role="group"
          aria-label={t('checkin.wheelAriaLabel')}
        >
          {/* Outer Dyad wedges between petals */}
          {getAllDyadPairs().map((pair) => {
            const idxA = PLUTCHIK_BRANCH_ORDER.indexOf(pair.a);
            const idxB = PLUTCHIK_BRANCH_ORDER.indexOf(pair.b);
            const minIdx =
              (idxA === 0 && idxB === 7) || (idxB === 0 && idxA === 7) ? 7 : Math.min(idxA, idxB);
            const midAngle = minIdx * 45 + 22.5;
            const dyadMeta = content.dyads[pair.dyadId];
            const isDyadActive = detectedDyadId === pair.dyadId;
            const wedgePath = buildRingSectorPath(CX, CY, 168, 224, midAngle - 11, midAngle + 11);
            const labelPt = polarPoint(CX, CY, 198, midAngle);

            return (
              <g
                key={pair.dyadId}
                role="button"
                tabIndex={0}
                aria-label={`${dyadMeta.name} (${dyadMeta.pairLabel})`}
                aria-pressed={isDyadActive}
                onClick={() => handleSelectDyadWedge(pair.a, pair.b)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleSelectDyadWedge(pair.a, pair.b);
                  }
                }}
                className="cursor-pointer focus:outline-none"
              >
                <path
                  d={wedgePath}
                  fill={pair.colorHex}
                  fillOpacity={isDyadActive ? 1 : 0.72}
                  stroke={isDyadActive ? '#111D67' : '#C9D6F2'}
                  strokeWidth={isDyadActive ? 2.2 : 1}
                />
                <text
                  x={labelPt.x}
                  y={labelPt.y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="8.5"
                  fontWeight={isDyadActive ? '700' : '600'}
                  fill="#111D67"
                >
                  {dyadMeta.name}
                </text>
              </g>
            );
          })}

          {/* 8 Branches × 3 Intensity Rings */}
          {PLUTCHIK_BRANCH_ORDER.map((branchId, idx) => {
            const centerAngle = idx * 45;
            const startAngle = centerAngle - 15;
            const endAngle = centerAngle + 15;
            const branchInfo = content.branches[branchId];
            const palette = PLUTCHIK_COLORS[branchId];
            const isBranchPrimary = primaryBranch === branchId;
            const isBranchSecondary = secondaryBranch === branchId;

            return ([3, 2, 1] as PlutchikLevel[]).map((level) => {
              const radii = RING_RADII[level];
              const path = buildRingSectorPath(
                CX,
                CY,
                radii.inner,
                radii.outer,
                startAngle,
                endAngle
              );
              const fill =
                level === 3 ? palette.level3 : level === 2 ? palette.level2 : palette.level1;
              const isSelected =
                (isBranchPrimary && currentLevel === level) ||
                (isBranchSecondary && currentLevel === level);
              const labelPt = polarPoint(CX, CY, radii.labelR, centerAngle);
              const levelInfo = branchInfo.levels[level];

              return (
                <g
                  key={`${branchId}-${level}`}
                  role="button"
                  tabIndex={0}
                  aria-label={`${branchInfo.name} — ${levelInfo.intensityTitle}`}
                  aria-pressed={isSelected}
                  onClick={() => handleSelectSector(branchId, level)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSelectSector(branchId, level);
                    }
                  }}
                  className="cursor-pointer transition-opacity hover:opacity-95 focus:outline-none"
                >
                  <path
                    d={path}
                    fill={fill}
                    stroke={isSelected ? '#111D67' : '#FFFFFF'}
                    strokeWidth={isSelected ? 3 : 1.3}
                  />
                  <text
                    x={labelPt.x}
                    y={labelPt.y}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize={level === 3 ? '8.5' : '9.5'}
                    fontWeight={isSelected ? '700' : '600'}
                    fill="#111D67"
                  >
                    {levelInfo.label}
                  </text>
                </g>
              );
            });
          })}

          {/* Center hub */}
          <circle
            cx={CX}
            cy={CY}
            r="52"
            fill="#111D67"
            stroke="#4C7CDC"
            strokeWidth="2.5"
          />
          <text
            x={CX}
            y={CY - 7}
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="700"
            fill="#F7E8B5"
          >
            {t('checkin.wheelHubLine1')}
          </text>
          <text
            x={CX}
            y={CY + 10}
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="500"
            fill="#FFFFFF"
          >
            {primaryBranch
              ? content.branches[primaryBranch].levels[currentLevel].label
              : t('checkin.wheelHubLine2')}
          </text>
        </svg>
      </div>

      {/* Method 2: Quick 8-branch button grid underneath */}
      <div className="space-y-2.5">
        <p className="text-sm font-medium text-ink">{t('checkin.quickBranchLabel')}</p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {PLUTCHIK_BRANCH_ORDER.map((branchId) => {
            const branchInfo = content.branches[branchId];
            const isPrimary = primaryBranch === branchId;
            const isSecondary = secondaryBranch === branchId;
            const isHighlighted = isPrimary || isSecondary;

            return (
              <button
                key={branchId}
                type="button"
                onClick={() => handleSelectBranchButton(branchId)}
                aria-pressed={isHighlighted}
                className={[
                  'flex min-h-[54px] cursor-pointer items-center gap-2.5 rounded-sm border px-3 py-2 text-left transition-colors',
                  isHighlighted
                    ? 'border-primary bg-primary-soft text-ink shadow-soft'
                    : 'border-border-subtle bg-paper text-ink hover:border-border-strong hover:bg-sand/60',
                ].join(' ')}
              >
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink/15 text-ink"
                  style={{ backgroundColor: PLUTCHIK_COLORS[branchId].level2 }}
                >
                  <EmotionIcon emotion={branchId} label={branchInfo.name} size={18} decorative />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-xs font-semibold text-ink">
                    {branchInfo.name}
                  </span>
                  <span className="block truncate text-[11px] text-muted">
                    {branchInfo.levels[currentLevel].label}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Adjacent dyad quick pair buttons when a branch is selected */}
      {primaryBranch && (
        <div className="space-y-2 rounded-sm border border-border-subtle bg-paper p-3.5">
          <p className="text-xs font-medium text-muted">
            {t('checkin.adjacentDyadPrompt', {
              branch: content.branches[primaryBranch].name,
            })}
          </p>
          <div className="flex flex-wrap gap-2">
            {adjacentOptions.map((adj) => {
              const pairDyadId = detectPlutchikDyad(primaryBranch, adj);
              if (!pairDyadId) return null;
              const dyad = content.dyads[pairDyadId];
              const isSelected = secondaryBranch === adj;
              return (
                <button
                  key={adj}
                  type="button"
                  onClick={() => {
                    if (isSelected) {
                      onChange({
                        primaryBranch,
                        level: currentLevel,
                        trigger: value?.trigger,
                      });
                    } else {
                      setBlendMode(true);
                      onChange({
                        primaryBranch,
                        level: currentLevel,
                        secondaryBranch: adj,
                        dyadId: pairDyadId,
                        trigger: value?.trigger,
                      });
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
                    + {content.branches[adj].name} = {dyad.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Step 2: 3 Intensity Level Cards */}
      <div className="space-y-2.5">
        <p className="text-sm font-medium text-ink">{t('checkin.intensity3Label')}</p>
        <div className="grid gap-2.5 sm:grid-cols-3">
          {([1, 2, 3] as PlutchikLevel[]).map((level) => {
            const Icon = LEVEL_ICONS[level];
            const activeBranch = primaryBranch ?? 'fear';
            const levelDetail = content.branches[activeBranch].levels[level];
            const selected = currentLevel === level && Boolean(primaryBranch);

            return (
              <button
                key={level}
                type="button"
                onClick={() => handleSelectLevel(level)}
                aria-pressed={selected}
                className={[
                  'flex min-h-[78px] cursor-pointer flex-col items-start justify-between gap-1.5 rounded-sm border p-3 text-left transition-colors',
                  selected
                    ? 'border-primary bg-primary-soft text-ink shadow-soft'
                    : 'border-border-subtle bg-paper text-ink hover:border-border-strong hover:bg-sand/50',
                ].join(' ')}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span>{t(`checkin.plutchikLevels.${level}.title`)}</span>
                  </span>
                  {primaryBranch && (
                    <span className="rounded-sm bg-surface px-2 py-0.5 text-[11px] font-semibold text-ink">
                      {levelDetail.label}
                    </span>
                  )}
                </div>
                <p className="text-xs leading-relaxed text-muted">
                  {primaryBranch
                    ? levelDetail.bodyCue
                    : t(`checkin.plutchikLevels.${level}.desc`)}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
