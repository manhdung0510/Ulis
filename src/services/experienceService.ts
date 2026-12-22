import { coloringTemplatesEn } from '@/content/en/coloringTemplates';
import { coloringTemplatesVi } from '@/content/vi/coloringTemplates';
import type {
  AppLanguage,
  ColoringArtworkEntry,
  ColoringTemplateId,
  FaceBrushStroke,
  MonthlyColorLog,
  MoodCheckin,
  PlutchikBranchId,
} from '@/types/domain';
import { getDateKeyInAppTz } from '@/utils/date';
import { mapLegacyEmotionToPlutchik } from '@/utils/plutchik';
import { waitSimulatedDelay } from './delay';
import { readStorageState, updateStorageState } from './storage';

export type GardenStage = 'sprout' | 'leafy' | 'bloom';

export interface WeeklyPaletteSwatch {
  branch: PlutchikBranchId;
  label: string;
  colorName: string;
  colorHex: string;
  count: number;
  percent: number;
}

export interface GardenState {
  waterDrops: number;
  stage: GardenStage;
  petalColors: string[];
  recentEmotionLabels: string[];
  dominantColorHex: string;
  dominantColorName: string;
  dominantEmotionLabel: string;
  weeklyPalette: WeeklyPaletteSwatch[];
  hasPaletteData: boolean;
}

export interface SaveArtworkInput {
  templateId: ColoringTemplateId;
  title: string;
  regionColors: Record<string, string>;
  brushStrokes?: FaceBrushStroke[];
  customLabels?: Record<string, string>;
}

const DEFAULT_BLOOM_COLORS = [
  '#F4D35E',
  '#84A98C',
  '#8D89A6',
  '#5FA8D3',
  '#3B63B8',
  '#7A5C91',
  '#E07A5F',
  '#F4A261',
];

export function resolveColorHexForBranch(branch: PlutchikBranchId): string {
  return (
    coloringTemplatesVi.palette.find((p) => p.id === branch)?.colorHex ?? '#5FA8D3'
  );
}

export function resolvePaletteMetaForBranch(
  branch: PlutchikBranchId,
  lang: AppLanguage = 'vi'
): { colorHex: string; colorName: string; label: string } {
  const palette = (lang === 'en' ? coloringTemplatesEn : coloringTemplatesVi).palette;
  const found = palette.find((p) => p.id === branch) ?? palette[0]!;
  return {
    colorHex: found.colorHex,
    colorName: found.colorName,
    label: found.label,
  };
}

function resolveBranchByHex(hex: string): PlutchikBranchId | null {
  const normalized = hex.trim().toUpperCase();
  const found = coloringTemplatesVi.palette.find(
    (p) => p.colorHex.toUpperCase() === normalized
  );
  return found?.id ?? null;
}

export function computeGardenStage(waterDrops: number): GardenStage {
  if (waterDrops >= 7) return 'bloom';
  if (waterDrops >= 3) return 'leafy';
  return 'sprout';
}

export function buildGardenState(
  waterDrops: number,
  checkins: MoodCheckin[],
  artworks: ColoringArtworkEntry[] = [],
  lang: AppLanguage = 'vi'
): GardenState {
  const recentCheckins = [...checkins]
    .sort((a, b) => b.dateKey.localeCompare(a.dateKey))
    .slice(0, 8);

  const recentArtworks = [...artworks]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 8);

  const branchCounts = new Map<PlutchikBranchId, number>();
  const artworkBranches: PlutchikBranchId[] = [];

  for (const rec of recentCheckins) {
    const branch =
      rec.plutchik?.primaryBranch ??
      mapLegacyEmotionToPlutchik(rec.emotion, rec.intensity).primaryBranch;
    branchCounts.set(branch, (branchCounts.get(branch) ?? 0) + 1);
  }

  for (const art of recentArtworks) {
    const distinctInArt = new Set<PlutchikBranchId>();
    for (const hex of Object.values(art.regionColors)) {
      const b = resolveBranchByHex(hex);
      if (b) distinctInArt.add(b);
    }
    for (const stroke of art.brushStrokes ?? []) {
      const b = resolveBranchByHex(stroke.color);
      if (b) distinctInArt.add(b);
    }
    for (const b of distinctInArt) {
      branchCounts.set(b, (branchCounts.get(b) ?? 0) + 1);
      artworkBranches.push(b);
    }
  }

  const totalSamples = Array.from(branchCounts.values()).reduce((sum, n) => sum + n, 0);
  const weeklyPalette: WeeklyPaletteSwatch[] = Array.from(branchCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([branch, count]) => {
      const meta = resolvePaletteMetaForBranch(branch, lang);
      return {
        branch,
        label: meta.label,
        colorName: meta.colorName,
        colorHex: meta.colorHex,
        count,
        percent: totalSamples > 0 ? Math.round((count / totalSamples) * 100) : 0,
      };
    });

  const combinedColorPool: string[] = [
    ...recentCheckins.map((rec) => {
      const branch =
        rec.plutchik?.primaryBranch ??
        mapLegacyEmotionToPlutchik(rec.emotion, rec.intensity).primaryBranch;
      return resolveColorHexForBranch(branch);
    }),
    ...artworkBranches.map((branch) => resolveColorHexForBranch(branch)),
  ];

  const petalColors = Array.from({ length: 8 }, (_, idx) => {
    return combinedColorPool[idx] ?? DEFAULT_BLOOM_COLORS[idx]!;
  });

  const recentEmotionLabels = recentCheckins.map((rec) => {
    const branch =
      rec.plutchik?.primaryBranch ??
      mapLegacyEmotionToPlutchik(rec.emotion, rec.intensity).primaryBranch;
    return resolvePaletteMetaForBranch(branch, lang).label;
  });

  const dominant = weeklyPalette[0];

  return {
    waterDrops,
    stage: computeGardenStage(waterDrops),
    petalColors,
    recentEmotionLabels,
    dominantColorHex: dominant?.colorHex ?? '#84A98C',
    dominantColorName:
      dominant?.colorName ?? (lang === 'en' ? 'Calm Sage' : 'Xanh xô thơm'),
    dominantEmotionLabel:
      dominant?.label ?? (lang === 'en' ? 'Trust' : 'Tin tưởng'),
    weeklyPalette,
    hasPaletteData: weeklyPalette.length > 0,
  };
}

function notifyGardenUpdated(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('hoa:garden-updated'));
  }
}

export const experienceService = {
  getGardenState(lang: AppLanguage = 'vi'): GardenState {
    const state = readStorageState();
    return buildGardenState(
      state.waterDrops ?? 0,
      state.moodCheckins,
      state.coloringArtworks ?? [],
      lang
    );
  },

  addWaterDrops(amount = 1, lang: AppLanguage = 'vi'): GardenState {
    const safeAmount = Math.max(0, Math.floor(amount));
    const next = updateStorageState((prev) => ({
      ...prev,
      waterDrops: (prev.waterDrops ?? 0) + safeAmount,
    }));
    notifyGardenUpdated();
    return buildGardenState(
      next.waterDrops ?? 0,
      next.moodCheckins,
      next.coloringArtworks ?? [],
      lang
    );
  },

  /**
   * Thả trôi nỗi bận tâm: chỉ tăng +1 giọt nước, TUYỆT ĐỐI KHÔNG lưu lại nội dung tiêu cực.
   */
  async releaseWorry(): Promise<GardenState> {
    await waitSimulatedDelay();
    return this.addWaterDrops(1);
  },

  async getArtworks(): Promise<ColoringArtworkEntry[]> {
    await waitSimulatedDelay();
    const state = readStorageState();
    return [...(state.coloringArtworks ?? [])].sort((a, b) =>
      b.createdAt.localeCompare(a.createdAt)
    );
  },

  async saveArtwork(input: SaveArtworkInput): Promise<{
    artwork: ColoringArtworkEntry;
    garden: GardenState;
  }> {
    await waitSimulatedDelay();
    const nowIso = new Date().toISOString();
    const artwork: ColoringArtworkEntry = {
      id: `art-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      templateId: input.templateId,
      title: input.title,
      regionColors: { ...input.regionColors },
      ...(input.brushStrokes && input.brushStrokes.length > 0
        ? { brushStrokes: input.brushStrokes }
        : {}),
      ...(input.customLabels ? { customLabels: { ...input.customLabels } } : {}),
      createdAt: nowIso,
      updatedAt: nowIso,
    };

    const nextState = updateStorageState((prev) => ({
      ...prev,
      coloringArtworks: [artwork, ...(prev.coloringArtworks ?? [])],
      waterDrops: (prev.waterDrops ?? 0) + 1,
    }));
    notifyGardenUpdated();

    return {
      artwork,
      garden: buildGardenState(
        nextState.waterDrops ?? 0,
        nextState.moodCheckins,
        nextState.coloringArtworks ?? []
      ),
    };
  },

  async deleteArtwork(id: string): Promise<void> {
    await waitSimulatedDelay();
    updateStorageState((prev) => ({
      ...prev,
      coloringArtworks: (prev.coloringArtworks ?? []).filter((item) => item.id !== id),
    }));
  },

  getMonthlyColorLog(monthKey: string = getDateKeyInAppTz().slice(0, 7)): MonthlyColorLog {
    const state = readStorageState();
    const existing = state.monthlyColorLogs?.[monthKey];
    if (existing) return existing;
    return {
      monthKey,
      dayColors: {},
      memorableNote: '',
      updatedAt: new Date().toISOString(),
    };
  },

  async setMonthlyDayColor(monthKey: string, day: number, colorHex: string): Promise<MonthlyColorLog> {
    await waitSimulatedDelay();
    const nowIso = new Date().toISOString();
    let updated: MonthlyColorLog | null = null;
    updateStorageState((prev) => {
      const logs = prev.monthlyColorLogs ?? {};
      const current = logs[monthKey] ?? {
        monthKey,
        dayColors: {},
        memorableNote: '',
        updatedAt: nowIso,
      };
      const nextDayColors = { ...current.dayColors };
      if (!colorHex) {
        delete nextDayColors[day];
      } else {
        nextDayColors[day] = colorHex;
      }
      updated = {
        ...current,
        dayColors: nextDayColors,
        updatedAt: nowIso,
      };
      return {
        ...prev,
        monthlyColorLogs: {
          ...logs,
          [monthKey]: updated,
        },
      };
    });
    return updated!;
  },

  async setMonthlyMemorableNote(monthKey: string, note: string): Promise<MonthlyColorLog> {
    await waitSimulatedDelay();
    const nowIso = new Date().toISOString();
    let updated: MonthlyColorLog | null = null;
    updateStorageState((prev) => {
      const logs = prev.monthlyColorLogs ?? {};
      const current = logs[monthKey] ?? {
        monthKey,
        dayColors: {},
        updatedAt: nowIso,
      };
      updated = {
        ...current,
        memorableNote: note,
        updatedAt: nowIso,
      };
      return {
        ...prev,
        monthlyColorLogs: {
          ...logs,
          [monthKey]: updated,
        },
      };
    });
    return updated!;
  },
};
