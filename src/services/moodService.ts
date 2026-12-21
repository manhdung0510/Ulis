import { FEATURES } from '@/config/features';
import { checkinContentVi } from '@/content/vi/checkin';
import type {
  CheckinPrefillSnapshot,
  EmotionId,
  ExerciseId,
  IntensityLevel,
  MoodCheckin,
  PlutchikSelection,
} from '@/types/domain';
import { addDaysDateKey, getDateKeyInAppTz } from '@/utils/date';
import { mapLegacyEmotionToPlutchik, plutchikLevelToIntensity } from '@/utils/plutchik';
import { waitSimulatedDelay } from './delay';
import { readStorageState, updateStorageState } from './storage';

export interface SaveMoodCheckinInput {
  emotion: EmotionId;
  intensity?: IntensityLevel;
  plutchik?: PlutchikSelection;
  note?: string;
}

export interface IMoodService {
  getAll(): Promise<MoodCheckin[]>;
  getToday(): Promise<MoodCheckin | null>;
  getRecent(days?: number): Promise<MoodCheckin[]>;
  saveToday(input: SaveMoodCheckinInput): Promise<MoodCheckin>;
  deleteById(id: string): Promise<void>;
  getPrefillForExercise(): CheckinPrefillSnapshot | null;
}

/**
 * Ánh xạ cảm xúc sang danh sách bài tập gợi ý, có lọc theo cờ tính năng emotionExercise.
 */
export function getSuggestedExercisesForEmotion(
  emotion: EmotionId,
  emotionExerciseEnabled: boolean = FEATURES.emotionExercise
): ExerciseId[] {
  const mapped = checkinContentVi.moodToExercises[emotion] ?? [];
  if (emotionExerciseEnabled) {
    return mapped;
  }
  return mapped.filter((id) => id !== 'emotion-awareness');
}

export const moodService: IMoodService = {
  async getAll() {
    await waitSimulatedDelay();
    const state = readStorageState();
    return [...state.moodCheckins].sort((a, b) => b.dateKey.localeCompare(a.dateKey));
  },

  async getToday() {
    await waitSimulatedDelay();
    const todayKey = getDateKeyInAppTz();
    const state = readStorageState();
    return state.moodCheckins.find((item) => item.dateKey === todayKey) ?? null;
  },

  async getRecent(days = 7) {
    await waitSimulatedDelay();
    const state = readStorageState();
    const cutoffKey = addDaysDateKey(new Date(), -(days - 1));
    return state.moodCheckins
      .filter((item) => item.dateKey >= cutoffKey)
      .sort((a, b) => b.dateKey.localeCompare(a.dateKey));
  },

  async saveToday(input) {
    await waitSimulatedDelay();
    const nowIso = new Date().toISOString();
    const todayKey = getDateKeyInAppTz();
    const trimmedNote = input.note?.trim() || undefined;
    const resolvedIntensity =
      input.intensity ??
      (input.plutchik ? plutchikLevelToIntensity(input.plutchik.level) : 3);
    const resolvedPlutchik =
      input.plutchik ?? mapLegacyEmotionToPlutchik(input.emotion, resolvedIntensity);

    let savedRecord: MoodCheckin | null = null;
    updateStorageState((prev) => {
      const existing = prev.moodCheckins.find((item) => item.dateKey === todayKey);
      if (existing) {
        savedRecord = {
          ...existing,
          emotion: input.emotion,
          intensity: resolvedIntensity,
          plutchik: resolvedPlutchik,
          note: trimmedNote,
          updatedAt: nowIso,
        };
      } else {
        savedRecord = {
          id: `mood-${todayKey}-${Math.random().toString(36).slice(2, 7)}`,
          dateKey: todayKey,
          emotion: input.emotion,
          intensity: resolvedIntensity,
          plutchik: resolvedPlutchik,
          note: trimmedNote,
          createdAt: nowIso,
          updatedAt: nowIso,
        };
      }

      const prefill: CheckinPrefillSnapshot = {
        dateKey: todayKey,
        emotion: input.emotion,
        intensity: resolvedIntensity,
        plutchik: resolvedPlutchik,
        trigger: resolvedPlutchik.trigger,
        note: trimmedNote,
        updatedAt: nowIso,
      };

      const nextCheckins = existing
        ? prev.moodCheckins.map((item) => (item.dateKey === todayKey ? savedRecord! : item))
        : [savedRecord, ...prev.moodCheckins];

      return {
        ...prev,
        moodCheckins: nextCheckins,
        checkinPrefill: prefill,
        waterDrops: existing ? (prev.waterDrops ?? 0) : (prev.waterDrops ?? 0) + 1,
      };
    });

    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('hoa:garden-updated'));
    }

    if (!savedRecord) {
      throw new Error('Could not save mood check-in');
    }
    return savedRecord;
  },

  async deleteById(id) {
    await waitSimulatedDelay();
    updateStorageState((prev) => ({
      ...prev,
      moodCheckins: prev.moodCheckins.filter((item) => item.id !== id),
    }));
  },

  getPrefillForExercise() {
    const state = readStorageState();
    const todayKey = getDateKeyInAppTz();
    if (state.checkinPrefill && state.checkinPrefill.dateKey === todayKey) {
      return state.checkinPrefill;
    }
    const todayCheckin = state.moodCheckins.find((item) => item.dateKey === todayKey);
    if (!todayCheckin) return null;
    return {
      dateKey: todayCheckin.dateKey,
      emotion: todayCheckin.emotion,
      intensity: todayCheckin.intensity,
      plutchik: todayCheckin.plutchik,
      trigger: todayCheckin.plutchik?.trigger,
      note: todayCheckin.note,
      updatedAt: todayCheckin.updatedAt,
    };
  },
};
