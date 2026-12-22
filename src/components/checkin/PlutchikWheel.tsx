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
  buildPlutchikOctagonDyadPath,
  buildPlutchikPetalPath,
  detectPlutchikDyad,
  formatPlutchikPairLabel,
  getAdjacentBranches,
  getAllDyadPairs,
  getOppositeBranch,
  polarPoint,
} from '@/utils/plutchik';

export interface PlutchikWheelProps {
  value: PlutchikSelection | null;
  onChange: (next: PlutchikSelection) => void;
  lang: AppLanguage;
  showDetailsPanel?: boolean;
  blendMode?: boolean;
  onToggleBlendMode?: (next: boolean) => void;
}

export interface PlutchikDetailsPanelProps {
  value: PlutchikSelection | null;
  onChange: (next: PlutchikSelection) => void;
  lang: AppLanguage;
  onToggleBlendMode: (next: boolean) => void;
}

const CX = 270;
const CY = 270;
const OCTAGON_CORNER_R = 266;
const OCTAGON_FLAT_R = OCTAGON_CORNER_R * Math.cos((22.5 * Math.PI) / 180);

const LABEL_RADII: Record<PlutchikLevel, number> = {
  3: 87,
  2: 146,
  1: 204,
};

function splitPetalLabel(label: string, maxSingleLine = 10): string[] {
  const trimmed = label.trim();
  if (trimmed.length <= maxSingleLine || !trimmed.includes(' ')) {
    return [trimmed];
  }
  const words = trimmed.split(/\s+/);
  if (words.length === 2) {
    return words;
  }
  const mid = Math.ceil(words.length / 2);
  return [words.slice(0, mid).join(' '), words.slice(mid).join(' ')];
}

const LEVEL_ICONS: Record<PlutchikLevel, typeof Leaf> = {
  1: Leaf,
  2: Waves,
  3: Flame,
};

export function PlutchikDetailsPanel({
  value,
  onChange,
  lang,
  onToggleBlendMode,
}: PlutchikDetailsPanelProps) {
  const { t } = useTranslation();
  const content = lang === 'en' ? plutchikContentEn : plutchikContentVi;
  const primaryBranch = value?.primaryBranch ?? null;
  const currentLevel: PlutchikLevel = value?.level ?? 2;
  const secondaryBranch = value?.secondaryBranch;

  const adjacentOptions = primaryBranch ? getAdjacentBranches(primaryBranch) : [];
  const oppositeBranch = primaryBranch ? getOppositeBranch(primaryBranch) : null;
  const primaryLevelLabel = primaryBranch
    ? content.branches[primaryBranch].levels[currentLevel].label
    : '';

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

  return (
    <div className="space-y-4">
      {/* Adjacent dyad quick pair buttons at the active intensity ring */}
      {primaryBranch && (
        <div className="space-y-2 rounded-sm border border-border-subtle bg-paper p-3.5">
          <p className="text-xs font-medium text-muted">
            {t('checkin.adjacentDyadPrompt', {
              branch: primaryLevelLabel,
            })}
          </p>
          <div className="flex flex-wrap gap-2">
            {adjacentOptions.map((adj) => {
              const pairDyadId = detectPlutchikDyad(primaryBranch, adj);
              if (!pairDyadId) return null;
              const dyad = content.dyads[pairDyadId];
              const adjLevelLabel = content.branches[adj].levels[currentLevel].label;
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
                      onToggleBlendMode(true);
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
                    + {adjLevelLabel} = {dyad.name}
                  </span>
                </button>
              );
            })}
          </div>
          {oppositeBranch && (
            <p className="pt-1 text-xs text-muted">
              {t('checkin.oppositeBranchNote', {
                branch: primaryLevelLabel,
                opposite: content.branches[oppositeBranch].levels[currentLevel].label,
              })}
            </p>
          )}
        </div>
      )}

      {/* 3 Intensity Level Cards */}
      <div className="space-y-2.5">
        <p className="text-sm font-medium text-ink">{t('checkin.intensity3Label')}</p>
        <div className="grid gap-2.5 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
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
                <div className="flex w-full flex-col items-start gap-1">
                  <span className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-semibold text-primary">
                    <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{t(`checkin.plutchikLevels.${level}.title`)}</span>
                  </span>
                  {primaryBranch && (
                    <span className="rounded-sm bg-surface px-2 py-0.5 text-[11px] font-semibold text-ink">
                      {levelDetail.aliasLabel
                        ? `${levelDetail.label} / ${levelDetail.aliasLabel}`
                        : levelDetail.label}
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

export function PlutchikWheel({
  value,
  onChange,
  lang,
  showDetailsPanel = true,
  blendMode: controlledBlendMode,
  onToggleBlendMode,
}: PlutchikWheelProps) {
  const { t } = useTranslation();
  const content = lang === 'en' ? plutchikContentEn : plutchikContentVi;
  const [internalBlendMode, setInternalBlendMode] = useState<boolean>(
    Boolean(value?.secondaryBranch)
  );
  const blendMode = controlledBlendMode ?? internalBlendMode;
  const setBlendMode = (next: boolean) => {
    setInternalBlendMode(next);
    onToggleBlendMode?.(next);
  };

  const primaryBranch = value?.primaryBranch ?? null;
  const currentLevel: PlutchikLevel = value?.level ?? 2;
  const secondaryBranch = value?.secondaryBranch;

  const detectedDyadId =
    primaryBranch && secondaryBranch
      ? detectPlutchikDyad(primaryBranch, secondaryBranch)
      : undefined;
  const dyadInfo = detectedDyadId ? content.dyads[detectedDyadId] : undefined;
  const dyadPairDisplay =
    dyadInfo && primaryBranch
      ? formatPlutchikPairLabel(
          content.branches,
          { primaryBranch, level: currentLevel, secondaryBranch },
          dyadInfo.pairLabel
        )
      : '';

  const selectBranchAtLevel = (branch: PlutchikBranchId, level: PlutchikLevel) => {
    if (primaryBranch && primaryBranch === branch) {
      if (secondaryBranch) {
        setBlendMode(false);
      }
      onChange({
        primaryBranch: branch,
        level,
        trigger: value?.trigger,
      });
      return;
    }

    if (secondaryBranch && secondaryBranch === branch) {
      setBlendMode(false);
      onChange({
        primaryBranch: branch,
        level,
        trigger: value?.trigger,
      });
      return;
    }

    if (primaryBranch && primaryBranch !== branch) {
      const dyad = detectPlutchikDyad(primaryBranch, branch);
      if (dyad) {
        setBlendMode(true);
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

    setBlendMode(false);
    onChange({
      primaryBranch: branch,
      level,
      trigger: value?.trigger,
    });
  };

  const handleSelectSector = (branch: PlutchikBranchId, level: PlutchikLevel) => {
    selectBranchAtLevel(branch, level);
  };

  const handleSelectBranchButton = (branch: PlutchikBranchId) => {
    selectBranchAtLevel(branch, currentLevel);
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

  return (
    <div className="space-y-5">
      {/* Mode toggle for blending 2 adjacent petals */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="min-w-0 flex-1 text-xs font-medium text-muted">
          {t('checkin.wheelHint')}
        </p>
        <button
          type="button"
          onClick={toggleBlendMode}
          aria-pressed={blendMode}
          className={[
            'inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1.5 self-start rounded-sm border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors sm:self-auto',
            blendMode
              ? 'border-primary bg-primary text-white'
              : 'border-border-strong bg-surface text-ink hover:bg-sand',
          ].join(' ')}
        >
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t('checkin.blendToggle')}</span>
        </button>
      </div>

      {/* Glowing Dyad auto-detection pill directly above the wheel */}
      {dyadInfo && detectedDyadId && (
        <div
          key={detectedDyadId}
          role="status"
          aria-live="polite"
          data-testid="dyad-above-wheel"
          className="hoa-dyad-reveal flex items-start gap-2.5 rounded-sm border border-primary/45 bg-primary-soft px-4 py-3 text-sm text-ink"
        >
          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <div className="space-y-0.5">
            <p className="font-medium text-ink">
              {t('checkin.dyadDetected', {
                dyad: dyadInfo.fullLabel ?? dyadInfo.name,
                pair: dyadPairDisplay,
              })}
            </p>
            <p className="text-xs text-muted">{dyadInfo.description}</p>
          </div>
        </div>
      )}

      {/* Interactive SVG Plutchik Flower Wheel (8 pointed petals × 3 levels + octagonal Dyad sectors) */}
      <div className="mx-auto max-w-[460px]">
        <svg
          viewBox="0 0 540 540"
          className="h-auto w-full select-none"
          role="group"
          aria-label={t('checkin.wheelAriaLabel')}
        >
          {/* Outer octagonal pastel Dyad wedges nestled behind & between petals */}
          {getAllDyadPairs().map((pair) => {
            const idxA = PLUTCHIK_BRANCH_ORDER.indexOf(pair.a);
            const idxB = PLUTCHIK_BRANCH_ORDER.indexOf(pair.b);
            const minIdx =
              (idxA === 0 && idxB === 7) || (idxB === 0 && idxA === 7) ? 7 : Math.min(idxA, idxB);
            const startAngle = minIdx * 45;
            const endAngle = startAngle + 45;
            const midAngle = startAngle + 22.5;
            const dyadMeta = content.dyads[pair.dyadId];
            const isDyadActive = detectedDyadId === pair.dyadId;
            const wedgePath = buildPlutchikOctagonDyadPath(
              CX,
              CY,
              48,
              OCTAGON_FLAT_R,
              OCTAGON_CORNER_R,
              startAngle,
              endAngle
            );
            const labelPt = polarPoint(CX, CY, 212, midAngle);
            const dyadLines = splitPetalLabel(dyadMeta.name, 12);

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
                className="cursor-pointer transition-opacity hover:opacity-95 focus:outline-none"
              >
                <path
                  d={wedgePath}
                  fill={pair.colorHex}
                  fillOpacity={isDyadActive ? 1 : 0.9}
                  stroke={isDyadActive ? '#111D67' : '#CBD5E1'}
                  strokeWidth={isDyadActive ? 2.2 : 0.75}
                />
                <text
                  x={labelPt.x}
                  y={dyadLines.length > 1 ? labelPt.y - 5 : labelPt.y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="10.5"
                  fontWeight={isDyadActive ? '700' : '600'}
                  fill="#111D67"
                >
                  {dyadLines.map((line, i) => (
                    <tspan key={line} x={labelPt.x} dy={i === 0 ? 0 : 12}>
                      {line}
                    </tspan>
                  ))}
                </text>
              </g>
            );
          })}

          {/* 8 Pointed Petals × 3 Intensity Levels */}
          {PLUTCHIK_BRANCH_ORDER.map((branchId, idx) => {
            const centerAngle = idx * 45;
            const branchInfo = content.branches[branchId];
            const palette = PLUTCHIK_COLORS[branchId];
            const isBranchPrimary = primaryBranch === branchId;
            const isBranchSecondary = secondaryBranch === branchId;

            return ([1, 2, 3] as PlutchikLevel[]).map((level) => {
              const path = buildPlutchikPetalPath(CX, CY, level, centerAngle);
              const fill =
                level === 3 ? palette.level3 : level === 2 ? palette.level2 : palette.level1;
              const textColor = level === 3 ? palette.level3TextColor : '#111D67';
              const isSelected =
                (isBranchPrimary && currentLevel === level) ||
                (isBranchSecondary && currentLevel === level);
              const labelPt = polarPoint(CX, CY, LABEL_RADII[level], centerAngle);
              const levelInfo = branchInfo.levels[level];
              const lines = splitPetalLabel(levelInfo.label, level === 1 ? 8 : 11);
              const baseFontSize = level === 1 ? 9 : level === 3 ? 9 : 10.5;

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
                    stroke={isSelected ? '#111D67' : '#334155'}
                    strokeOpacity={isSelected ? 1 : 0.45}
                    strokeWidth={isSelected ? 2.8 : 0.85}
                  />
                  <text
                    x={labelPt.x}
                    y={lines.length > 1 ? labelPt.y - 5 : labelPt.y}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize={baseFontSize}
                    fontWeight={isSelected ? '700' : '600'}
                    fill={textColor}
                  >
                    {lines.map((line, lineIdx) => (
                      <tspan key={line} x={labelPt.x} dy={lineIdx === 0 ? 0 : 10.5}>
                        {line}
                      </tspan>
                    ))}
                  </text>
                </g>
              );
            });
          })}

          {/* Bright golden-cream Center Hub matching the Plutchik flower */}
          <circle
            cx={CX}
            cy={CY}
            r="48"
            fill="#FBE27A"
            stroke="#111D67"
            strokeWidth="1.5"
          />
          <text
            x={CX}
            y={CY - 8}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={primaryBranch ? '10.5' : '11.5'}
            fontWeight="700"
            fill="#111D67"
          >
            {primaryBranch
              ? dyadInfo
                ? t('checkin.wheelHubBlended')
                : content.branches[primaryBranch].name
              : t('checkin.wheelHubLine1')}
          </text>
          <text
            x={CX}
            y={CY + 9}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={primaryBranch ? '10.5' : '11.5'}
            fontWeight="700"
            fill={primaryBranch ? '#1E32B1' : '#111D67'}
          >
            {primaryBranch
              ? dyadInfo
                ? dyadInfo.name
                : content.branches[primaryBranch].levels[currentLevel].label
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

      {showDetailsPanel && (
        <PlutchikDetailsPanel
          value={value}
          onChange={onChange}
          lang={lang}
          onToggleBlendMode={setBlendMode}
        />
      )}
    </div>
  );
}
