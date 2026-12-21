import { distortionsEn } from '@/content/en/distortions';
import { distortionsVi } from '@/content/vi/distortions';
import { plutchikContentEn } from '@/content/en/plutchik';
import { plutchikContentVi } from '@/content/vi/plutchik';
import { resolveColorHexForBranch } from '@/services/experienceService';
import type {
  AppLanguage,
  ExerciseEntry,
  MoodCheckin,
  PlutchikBranchId,
} from '@/types/domain';
import { mapLegacyEmotionToPlutchik } from '@/utils/plutchik';

export interface StressPairPoint {
  id: string;
  label: string;
  before: number;
  after: number;
  reductionPct: number;
}

export interface StressDeltaStats {
  pairCount: number;
  avgBefore: number;
  avgAfter: number;
  avgReductionPercent: number;
  points: StressPairPoint[];
}

export interface PlutchikStatItem {
  branch: PlutchikBranchId;
  label: string;
  colorHex: string;
  count: number;
  percent: number;
}

export interface TopDistortionItem {
  rank: 1 | 2 | 3;
  id: string;
  name: string;
  count: number;
}

export interface WeeklyInsightLetter {
  exerciseCount: number;
  checkinCount: number;
  waterDrops: number;
  dominantBranchLabel: string;
  dominantColorHex: string;
  favoriteBalancedThought: string | null;
}

export function computeStressReductionDelta(entries: ExerciseEntry[]): StressDeltaStats {
  const paired = entries
    .filter(
      (entry) =>
        typeof entry.summary.emotionBefore?.intensity === 'number' &&
        typeof entry.summary.emotionAfter === 'number' &&
        entry.summary.emotionBefore.intensity > 0
    )
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt));

  if (paired.length === 0) {
    return {
      pairCount: 0,
      avgBefore: 0,
      avgAfter: 0,
      avgReductionPercent: 0,
      points: [],
    };
  }

  let totalBefore = 0;
  let totalAfter = 0;

  const points: StressPairPoint[] = paired.slice(-6).map((entry, idx) => {
    const before = entry.summary.emotionBefore!.intensity;
    const after = entry.summary.emotionAfter!;
    const reductionPct = Math.round(((before - after) / before) * 100);
    return {
      id: entry.id,
      label: `#${idx + 1}`,
      before,
      after,
      reductionPct,
    };
  });

  for (const entry of paired) {
    totalBefore += entry.summary.emotionBefore!.intensity;
    totalAfter += entry.summary.emotionAfter!;
  }

  const avgBefore = Number((totalBefore / paired.length).toFixed(1));
  const avgAfter = Number((totalAfter / paired.length).toFixed(1));
  const avgReductionPercent =
    totalBefore > 0 ? Math.round(((totalBefore - totalAfter) / totalBefore) * 100) : 0;

  return {
    pairCount: paired.length,
    avgBefore,
    avgAfter,
    avgReductionPercent,
    points,
  };
}

export function computePlutchikDistribution(
  checkins: MoodCheckin[],
  lang: AppLanguage
): PlutchikStatItem[] {
  if (checkins.length === 0) return [];
  const plutchikContent = lang === 'en' ? plutchikContentEn : plutchikContentVi;
  const counts = new Map<PlutchikBranchId, number>();

  for (const item of checkins) {
    const branch =
      item.plutchik?.primaryBranch ??
      mapLegacyEmotionToPlutchik(item.emotion, item.intensity).primaryBranch;
    counts.set(branch, (counts.get(branch) ?? 0) + 1);
  }

  const total = checkins.length;
  return Array.from(counts.entries())
    .map(([branch, count]) => ({
      branch,
      label: plutchikContent.branches[branch].name,
      colorHex: resolveColorHexForBranch(branch),
      count,
      percent: Math.round((count / total) * 100),
    }))
    .sort((a, b) => b.count - a.count);
}

export function computeTopDistortions(
  entries: ExerciseEntry[],
  lang: AppLanguage
): TopDistortionItem[] {
  const items = (lang === 'en' ? distortionsEn : distortionsVi).items;
  const counts = new Map<string, number>();

  for (const entry of entries) {
    for (const rawId of entry.summary.distortionIds ?? []) {
      if (!rawId || rawId === 'unsure') continue;
      counts.set(rawId, (counts.get(rawId) ?? 0) + 1);
    }
  }

  const sorted = Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);

  return sorted.map(([id, count], idx) => {
    const found = items.find((d) => d.id === id);
    return {
      rank: (idx + 1) as 1 | 2 | 3,
      id,
      name: found?.name ?? id,
      count,
    };
  });
}

export function buildWeeklyInsightLetter(
  checkins: MoodCheckin[],
  entries: ExerciseEntry[],
  waterDrops: number,
  lang: AppLanguage,
  nowMs: number = Date.now()
): WeeklyInsightLetter {
  const sevenDaysAgo = nowMs - 7 * 24 * 60 * 60 * 1000;
  const recentCheckins = checkins.filter((c) => {
    const ts = Date.parse(c.createdAt);
    return Number.isNaN(ts) || ts >= sevenDaysAgo;
  });
  const recentEntries = entries.filter((e) => {
    const ts = Date.parse(e.createdAt);
    return Number.isNaN(ts) || ts >= sevenDaysAgo;
  });

  const distribution = computePlutchikDistribution(
    recentCheckins.length > 0 ? recentCheckins : checkins,
    lang
  );
  const topEmotion = distribution[0];
  const latestBalanced =
    recentEntries.find((e) => e.summary.balancedThought)?.summary.balancedThought ??
    entries.find((e) => e.summary.balancedThought)?.summary.balancedThought ??
    null;

  return {
    exerciseCount: recentEntries.length,
    checkinCount: recentCheckins.length,
    waterDrops,
    dominantBranchLabel:
      topEmotion?.label ?? (lang === 'en' ? 'Warm Gold' : 'Vàng ấm dịu nhẹ'),
    dominantColorHex: topEmotion?.colorHex ?? '#F4D35E',
    favoriteBalancedThought: latestBalanced,
  };
}
