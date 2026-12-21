import { STORAGE_KEY } from '@/config/app';
import {
  PLUTCHIK_BRANCH_ORDER,
  mapLegacyEmotionToPlutchik,
} from '@/utils/plutchik';
import type {
  CheckinPrefillSnapshot,
  ColoringArtworkEntry,
  ConsultPost,
  EmotionId,
  ExerciseDraft,
  ExerciseEntry,
  HoaStorageState,
  IntensityLevel,
  MonthlyColorLog,
  MoodCheckin,
  PeerColorTile,
  PlutchikBranchId,
  PlutchikLevel,
  PlutchikSelection,
} from '@/types/domain';

const LEGACY_STORAGE_KEY = STORAGE_KEY;
const V2_STORAGE_KEY = 'hoa-demo:v2';
const SPLASH_SESSION_KEY = 'hoa:splash-seen:v1';

let memoryState: HoaStorageState | null = null;
let memorySplashSeen = false;
let usingMemoryFallback = false;
let seedPostsProvider: () => ConsultPost[] = () => [];
let seedMosaicProvider: () => PeerColorTile[] = () => [];

export function registerConsultSeedProvider(provider: () => ConsultPost[]): void {
  seedPostsProvider = provider;
}

export function registerMosaicSeedProvider(provider: () => PeerColorTile[]): void {
  seedMosaicProvider = provider;
}

export function createInitialState(seedPosts: ConsultPost[] = seedPostsProvider()): HoaStorageState {
  return {
    version: 2,
    language: 'vi',
    onboardingDismissed: false,
    moodCheckins: [],
    exerciseEntries: [],
    exerciseDrafts: {},
    consultPosts: seedPosts,
    appointments: [],
    mosaicTiles: seedMosaicProvider(),
    huggedTileIds: [],
    waterDrops: 0,
    coloringArtworks: [],
    monthlyColorLogs: {},
  };
}

export function normalizeDistortionId(id: string): string {
  if (id === 'jumping-to-conclusions') return 'mind-reading';
  if (id === 'magnification-catastrophizing') return 'catastrophizing';
  return id;
}

function normalizeDistortionList(list: unknown): string[] | undefined {
  if (!Array.isArray(list)) return undefined;
  const normalized = list
    .filter((item): item is string => typeof item === 'string' && item.trim() !== '')
    .map(normalizeDistortionId);
  return Array.from(new Set(normalized));
}

function sanitizeIntensity(val: unknown): IntensityLevel {
  if (typeof val === 'number' && Number.isFinite(val)) {
    const rounded = Math.round(val);
    if (rounded <= 1) return 1;
    if (rounded === 2) return 2;
    if (rounded === 3) return 3;
    if (rounded === 4) return 4;
    return 5;
  }
  return 3;
}

function sanitizePlutchikSelection(raw: unknown, fallbackEmotion: EmotionId, intensity: IntensityLevel): PlutchikSelection {
  if (raw && typeof raw === 'object') {
    const rec = raw as Record<string, unknown>;
    const branch =
      typeof rec.primaryBranch === 'string' &&
      PLUTCHIK_BRANCH_ORDER.includes(rec.primaryBranch as PlutchikBranchId)
        ? (rec.primaryBranch as PlutchikBranchId)
        : mapLegacyEmotionToPlutchik(fallbackEmotion, intensity).primaryBranch;
    const level: PlutchikLevel =
      rec.level === 1 || rec.level === 2 || rec.level === 3 ? rec.level : 2;
    const secondaryBranch =
      typeof rec.secondaryBranch === 'string' &&
      PLUTCHIK_BRANCH_ORDER.includes(rec.secondaryBranch as PlutchikBranchId)
        ? (rec.secondaryBranch as PlutchikBranchId)
        : undefined;
    const dyadId = typeof rec.dyadId === 'string' ? (rec.dyadId as PlutchikSelection['dyadId']) : undefined;
    const trigger = typeof rec.trigger === 'string' && rec.trigger.trim() ? rec.trigger.trim() : undefined;

    return {
      primaryBranch: branch,
      level,
      ...(secondaryBranch ? { secondaryBranch } : {}),
      ...(dyadId ? { dyadId } : {}),
      ...(trigger ? { trigger } : {}),
    };
  }
  return mapLegacyEmotionToPlutchik(fallbackEmotion, intensity);
}

function migrateMoodCheckin(raw: unknown): MoodCheckin | null {
  if (!raw || typeof raw !== 'object') return null;
  const rec = raw as Record<string, unknown>;
  if (typeof rec.id !== 'string' || typeof rec.dateKey !== 'string') return null;

  const emotion = (typeof rec.emotion === 'string' ? rec.emotion : 'fear') as EmotionId;
  const intensity = sanitizeIntensity(rec.intensity);
  const plutchik = sanitizePlutchikSelection(rec.plutchik, emotion, intensity);

  return {
    id: rec.id,
    dateKey: rec.dateKey,
    emotion,
    intensity,
    plutchik,
    note: typeof rec.note === 'string' && rec.note.trim() ? rec.note : undefined,
    createdAt: typeof rec.createdAt === 'string' ? rec.createdAt : new Date().toISOString(),
    updatedAt: typeof rec.updatedAt === 'string' ? rec.updatedAt : new Date().toISOString(),
  };
}

function migrateAnswers(rawAnswers: unknown): ExerciseEntry['answers'] {
  if (!rawAnswers || typeof rawAnswers !== 'object') return {};
  const next: ExerciseEntry['answers'] = { ...(rawAnswers as ExerciseEntry['answers']) };
  if (Array.isArray(next.distortionIds)) {
    next.distortionIds = normalizeDistortionList(next.distortionIds) ?? [];
  }
  if (typeof next.distortionId === 'string') {
    next.distortionId = normalizeDistortionId(next.distortionId);
  }
  return next;
}

function migrateExerciseEntry(raw: unknown): ExerciseEntry | null {
  if (!raw || typeof raw !== 'object') return null;
  const rec = raw as Record<string, unknown>;
  if (typeof rec.id !== 'string' || typeof rec.exerciseId !== 'string') return null;

  const answers = migrateAnswers(rec.answers);
  const rawSummary = (rec.summary && typeof rec.summary === 'object' ? rec.summary : {}) as Record<
    string,
    unknown
  >;
  const distortionIds = normalizeDistortionList(rawSummary.distortionIds);

  return {
    id: rec.id,
    exerciseId: rec.exerciseId as ExerciseEntry['exerciseId'],
    answers,
    summary: {
      ...(rawSummary as ExerciseEntry['summary']),
      ...(distortionIds ? { distortionIds } : {}),
    },
    createdAt: typeof rec.createdAt === 'string' ? rec.createdAt : new Date().toISOString(),
    updatedAt: typeof rec.updatedAt === 'string' ? rec.updatedAt : new Date().toISOString(),
  };
}

/**
 * Hàm migrate dữ liệu v1/hỏng/thiếu trường sang schema v2 an toàn, không làm mất dữ liệu cũ.
 */
export function migrateStorageState(raw: unknown): HoaStorageState {
  const base = createInitialState();
  if (!raw || typeof raw !== 'object') {
    return base;
  }

  const record = raw as Record<string, unknown>;
  const language = record.language === 'en' ? 'en' : 'vi';
  const onboardingDismissed = Boolean(record.onboardingDismissed);

  const moodCheckins = Array.isArray(record.moodCheckins)
    ? record.moodCheckins.map(migrateMoodCheckin).filter((x): x is MoodCheckin => x !== null)
    : [];

  const exerciseEntries = Array.isArray(record.exerciseEntries)
    ? record.exerciseEntries.map(migrateExerciseEntry).filter((x): x is ExerciseEntry => x !== null)
    : [];

  const rawDrafts =
    record.exerciseDrafts && typeof record.exerciseDrafts === 'object'
      ? (record.exerciseDrafts as Record<string, unknown>)
      : {};
  const exerciseDrafts: HoaStorageState['exerciseDrafts'] = {};
  for (const [k, v] of Object.entries(rawDrafts)) {
    if (v && typeof v === 'object') {
      const draftObj = v as ExerciseDraft;
      exerciseDrafts[k as ExerciseEntry['exerciseId']] = {
        ...draftObj,
        answers: migrateAnswers(draftObj.answers),
      };
    }
  }

  const consultPosts =
    Array.isArray(record.consultPosts) && record.consultPosts.length > 0
      ? record.consultPosts
      : base.consultPosts;
  const appointments = Array.isArray(record.appointments) ? record.appointments : [];
  const mosaicTiles =
    Array.isArray(record.mosaicTiles) && record.mosaicTiles.length > 0
      ? (record.mosaicTiles as PeerColorTile[])
      : base.mosaicTiles;
  const huggedTileIds = Array.isArray(record.huggedTileIds)
    ? record.huggedTileIds.filter((item): item is string => typeof item === 'string')
    : [];
  const waterDrops =
    typeof record.waterDrops === 'number' && Number.isFinite(record.waterDrops) && record.waterDrops >= 0
      ? Math.floor(record.waterDrops)
      : 0;
  const checkinPrefill =
    record.checkinPrefill && typeof record.checkinPrefill === 'object'
      ? (record.checkinPrefill as CheckinPrefillSnapshot)
      : undefined;
  const coloringArtworks = Array.isArray(record.coloringArtworks)
    ? (record.coloringArtworks as ColoringArtworkEntry[])
    : [];
  const monthlyColorLogs =
    record.monthlyColorLogs && typeof record.monthlyColorLogs === 'object'
      ? (record.monthlyColorLogs as Record<string, MonthlyColorLog>)
      : {};

  return {
    version: 2,
    language,
    onboardingDismissed,
    moodCheckins,
    exerciseEntries,
    exerciseDrafts,
    consultPosts: consultPosts as HoaStorageState['consultPosts'],
    appointments: appointments as HoaStorageState['appointments'],
    mosaicTiles,
    huggedTileIds,
    waterDrops,
    ...(checkinPrefill ? { checkinPrefill } : {}),
    coloringArtworks,
    monthlyColorLogs,
  };
}

export function isUsingMemoryFallback(): boolean {
  return usingMemoryFallback;
}

export function hasSeenSplashInSession(): boolean {
  try {
    return window.sessionStorage.getItem(SPLASH_SESSION_KEY) === '1';
  } catch {
    return memorySplashSeen;
  }
}

export function markSplashSeenInSession(): void {
  try {
    window.sessionStorage.setItem(SPLASH_SESSION_KEY, '1');
  } catch {
    memorySplashSeen = true;
  }
}

export function readStorageState(): HoaStorageState {
  try {
    const v2Serialized = window.localStorage.getItem(V2_STORAGE_KEY);
    const legacySerialized = v2Serialized ? null : window.localStorage.getItem(LEGACY_STORAGE_KEY);
    const serialized = v2Serialized ?? legacySerialized;
    usingMemoryFallback = false;

    if (!serialized) {
      const initial = createInitialState();
      writeStorageState(initial);
      return initial;
    }

    const parsed: unknown = JSON.parse(serialized);
    const migrated = migrateStorageState(parsed);
    if (!v2Serialized && legacySerialized) {
      window.localStorage.setItem(V2_STORAGE_KEY, JSON.stringify(migrated));
    }
    memoryState = migrated;
    return migrated;
  } catch {
    usingMemoryFallback = true;
    if (!memoryState) {
      memoryState = createInitialState();
    }
    return memoryState;
  }
}

export function writeStorageState(nextState: HoaStorageState): void {
  memoryState = nextState;
  try {
    const serialized = JSON.stringify(nextState);
    window.localStorage.setItem(V2_STORAGE_KEY, serialized);
    window.localStorage.setItem(LEGACY_STORAGE_KEY, serialized);
    usingMemoryFallback = false;
  } catch {
    usingMemoryFallback = true;
  }
}

export function updateStorageState(
  updater: (prev: HoaStorageState) => HoaStorageState
): HoaStorageState {
  const current = readStorageState();
  const next = updater(current);
  writeStorageState(next);
  return next;
}

/**
 * Xóa toàn bộ dữ liệu người dùng và khôi phục phần dữ liệu mẫu của cổng tham vấn.
 */
export function clearAllUserDataInStorage(): HoaStorageState {
  const currentLang = readStorageState().language;
  const freshState: HoaStorageState = {
    ...createInitialState(seedPostsProvider()),
    language: currentLang,
    onboardingDismissed: true,
  };
  try {
    window.localStorage.removeItem(V2_STORAGE_KEY);
    window.localStorage.removeItem(LEGACY_STORAGE_KEY);
    const serialized = JSON.stringify(freshState);
    window.localStorage.setItem(V2_STORAGE_KEY, serialized);
    window.localStorage.setItem(LEGACY_STORAGE_KEY, serialized);
    usingMemoryFallback = false;
  } catch {
    usingMemoryFallback = true;
  }
  memoryState = freshState;
  return freshState;
}
