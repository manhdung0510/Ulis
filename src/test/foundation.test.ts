import { describe, expect, it } from 'vitest';
import { vi } from '@/i18n/vi';
import { en } from '@/i18n/en';
import { getContrastRatio } from '@/utils/contrast';
import {
  clearAllUserDataInStorage,
  isUsingMemoryFallback,
  migrateStorageState,
  readStorageState,
  writeStorageState,
} from '@/services/storage';

function collectKeys(obj: Record<string, unknown>, prefix = ''): string[] {
  const keys: string[] = [];
  for (const [k, v] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      keys.push(...collectKeys(v as Record<string, unknown>, path));
    } else {
      keys.push(path);
    }
  }
  return keys.sort();
}

describe('i18n parity', () => {
  it('has identical translation keys between vi and en', () => {
    const viKeys = collectKeys(vi as unknown as Record<string, unknown>);
    const enKeys = collectKeys(en as unknown as Record<string, unknown>);
    expect(enKeys).toEqual(viKeys);
  });
});

describe('design token contrast (WCAG AA)', () => {
  it('meets contrast >= 4.5:1 for normal text and >= 3:1 for UI borders in Navy Blue palette', () => {
    expect(getContrastRatio('#111D67', '#FFFFFF')).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio('#111D67', '#F5F7FC')).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio('#111D67', '#EAF0FB')).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio('#43507A', '#FFFFFF')).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio('#43507A', '#F5F7FC')).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio('#2344DC', '#FFFFFF')).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio('#FFFFFF', '#2344DC')).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio('#1E32B1', '#E5ECFC')).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio('#3357C2', '#FFFFFF')).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio('#FFFFFF', '#3357C2')).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio('#FFFFFF', '#111D67')).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio('#4C7CDC', '#FFFFFF')).toBeGreaterThanOrEqual(3.0);
    expect(getContrastRatio('#4C7CDC', '#111D67')).toBeGreaterThanOrEqual(3.0);
  });
});

describe('storage migration and memory fallback', () => {
  it('migrates partial/invalid objects cleanly to v2 schema', () => {
    const empty = migrateStorageState(null);
    expect(empty.version).toBe(2);
    expect(empty.language).toBe('vi');

    const partial = migrateStorageState({ language: 'en', onboardingDismissed: true });
    expect(partial.version).toBe(2);
    expect(partial.language).toBe('en');
    expect(partial.onboardingDismissed).toBe(true);
    expect(Array.isArray(partial.moodCheckins)).toBe(true);
  });

  it('migrates v1 moodCheckins and legacy distortionIds without data loss', () => {
    const migrated = migrateStorageState({
      version: 1,
      language: 'vi',
      onboardingDismissed: true,
      moodCheckins: [
        {
          id: 'mood-v1-1',
          dateKey: '2026-11-18',
          emotion: 'anxious',
          intensity: 4,
          note: 'Hồi hộp trước giờ nói',
          createdAt: '2026-11-18T08:00:00Z',
          updatedAt: '2026-11-18T08:00:00Z',
        },
        {
          id: 'mood-v1-2',
          dateKey: '2026-11-19',
          emotion: 'peaceful',
          intensity: 1,
          createdAt: '2026-11-19T08:00:00Z',
          updatedAt: '2026-11-19T08:00:00Z',
        },
      ],
      exerciseEntries: [
        {
          id: 'ex-v1-1',
          exerciseId: 'thought-record',
          answers: {
            distortionIds: ['jumping-to-conclusions', 'magnification-catastrophizing'],
          },
          summary: {
            initialThought: 'Mình sắp trượt môn rồi',
            distortionIds: ['jumping-to-conclusions', 'magnification-catastrophizing'],
          },
          createdAt: '2026-11-18T09:00:00Z',
          updatedAt: '2026-11-18T09:00:00Z',
        },
      ],
      exerciseDrafts: {},
      consultPosts: [],
      appointments: [],
      mosaicTiles: [
        {
          id: 'custom-m1',
          colorHex: '#F2C94C',
          emotionLabel: 'Vui vẻ',
          message: 'Giữ lại ô màu M1',
          hugs: 3,
          createdAt: '2026-12-20T09:00:00Z',
        },
      ],
    });

    expect(migrated.version).toBe(2);
    expect(migrated.moodCheckins).toHaveLength(2);
    expect(migrated.moodCheckins[0]?.plutchik?.primaryBranch).toBe('fear');
    expect(migrated.moodCheckins[0]?.intensity).toBe(4);
    expect(migrated.moodCheckins[1]?.plutchik?.primaryBranch).toBe('joy');
    expect(migrated.exerciseEntries).toHaveLength(1);
    expect(migrated.exerciseEntries[0]?.summary.distortionIds).toEqual([
      'mind-reading',
      'catastrophizing',
    ]);
    expect(migrated.mosaicTiles?.[0]?.id).toBe('custom-m1');
  });

  it('falls back to in-memory storage when localStorage throws', () => {
    const originalGetItem = Storage.prototype.getItem;
    const originalSetItem = Storage.prototype.setItem;

    Storage.prototype.getItem = () => {
      throw new Error('Private browsing');
    };
    Storage.prototype.setItem = () => {
      throw new Error('Private browsing');
    };

    try {
      const state = readStorageState();
      expect(isUsingMemoryFallback()).toBe(true);
      writeStorageState({ ...state, onboardingDismissed: true });
      expect(readStorageState().onboardingDismissed).toBe(true);
    } finally {
      Storage.prototype.getItem = originalGetItem;
      Storage.prototype.setItem = originalSetItem;
      clearAllUserDataInStorage();
    }
  });
});
