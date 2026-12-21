import { coloringTemplatesVi } from '@/content/vi/coloringTemplates';
import type {
  ColoringArtworkEntry,
  ColoringTemplateId,
  MonthlyColorLog,
  MoodCheckin,
  PlutchikBranchId,
} from '@/types/domain';
import { getDateKeyInAppTz } from '@/utils/date';
import { mapLegacyEmotionToPlutchik } from '@/utils/plutchik';
import { waitSimulatedDelay } from './delay';
import { readStorageState, updateStorageState } from './storage';

export type GardenStage = 'sprout' | 'leafy' | 'bloom';

export interface GardenState {
  waterDrops: number;
  stage: GardenStage;
  petalColors: string[];
  recentEmotionLabels: string[];
}

export interface SaveArtworkInput {
  templateId: ColoringTemplateId;
  title: string;
  regionColors: Record<string, string>;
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

export function computeGardenStage(waterDrops: number): GardenStage {
  if (waterDrops >= 7) return 'bloom';
  if (waterDrops >= 3) return 'leafy';
  return 'sprout';
}

export function buildGardenState(
  waterDrops: number,
  checkins: MoodCheckin[]
): GardenState {
  const recent = [...checkins]
    .sort((a, b) => b.dateKey.localeCompare(a.dateKey))
    .slice(0, 8);

  const petalColors = Array.from({ length: 8 }, (_, idx) => {
    const rec = recent[idx];
    if (!rec) return DEFAULT_BLOOM_COLORS[idx]!;
    const branch =
      rec.plutchik?.primaryBranch ??
      mapLegacyEmotionToPlutchik(rec.emotion, rec.intensity).primaryBranch;
    return resolveColorHexForBranch(branch);
  });

  const recentEmotionLabels = recent.map((rec) => {
    const branch =
      rec.plutchik?.primaryBranch ??
      mapLegacyEmotionToPlutchik(rec.emotion, rec.intensity).primaryBranch;
    return coloringTemplatesVi.palette.find((p) => p.id === branch)?.label ?? branch;
  });

  return {
    waterDrops,
    stage: computeGardenStage(waterDrops),
    petalColors,
    recentEmotionLabels,
  };
}

function notifyGardenUpdated(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('hoa:garden-updated'));
  }
}

export const experienceService = {
  getGardenState(): GardenState {
    const state = readStorageState();
    return buildGardenState(state.waterDrops ?? 0, state.moodCheckins);
  },

  addWaterDrops(amount = 1): GardenState {
    const safeAmount = Math.max(0, Math.floor(amount));
    const next = updateStorageState((prev) => ({
      ...prev,
      waterDrops: (prev.waterDrops ?? 0) + safeAmount,
    }));
    notifyGardenUpdated();
    return buildGardenState(next.waterDrops ?? 0, next.moodCheckins);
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
      garden: buildGardenState(nextState.waterDrops ?? 0, nextState.moodCheckins),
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
