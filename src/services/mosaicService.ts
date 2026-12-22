import { mosaicContentEn } from '@/content/en/mosaic';
import { mosaicContentVi } from '@/content/vi/mosaic';
import type { AppLanguage, ExerciseSummary, PeerColorTile } from '@/types/domain';
import { waitSimulatedDelay } from './delay';
import { readStorageState, registerMosaicSeedProvider, updateStorageState } from './storage';

registerMosaicSeedProvider(() => mosaicContentVi.seedTiles);

const LEGACY_EMOTION_TO_PRESET: Record<string, string> = {
  peaceful: 'trust',
  joyful: 'joy',
  anxious: 'fear',
  stressed: 'fear',
  sad: 'sadness',
  tired: 'disgust',
  angry: 'anger',
  confused: 'surprise',
};

const GROUP_TO_PRESET: Record<string, string> = {
  joy: 'joy',
  sadness: 'sadness',
  anger: 'anger',
  fear: 'fear',
  disgust: 'disgust',
  other: 'anticipation',
};

/**
 * Suy ra mã gam màu Mosaic gần nhất với cảm xúc trong bản tóm tắt bài tập CBT.
 */
export function inferMosaicPresetFromSummary(summary: ExerciseSummary): string {
  const branch = summary.emotionBefore?.plutchik?.primaryBranch;
  if (branch) return branch;

  const legacyEmotion = summary.emotionBefore?.emotion;
  if (legacyEmotion && LEGACY_EMOTION_TO_PRESET[legacyEmotion]) {
    return LEGACY_EMOTION_TO_PRESET[legacyEmotion]!;
  }

  if (summary.emotionGroup && GROUP_TO_PRESET[summary.emotionGroup]) {
    return GROUP_TO_PRESET[summary.emotionGroup]!;
  }

  return 'trust';
}

export interface AddMosaicTileInput {
  colorHex: string;
  emotionLabel: string;
  message: string;
}

export interface IMosaicService {
  getTiles(language?: AppLanguage): Promise<PeerColorTile[]>;
  getHuggedIds(): string[];
  addTile(input: AddMosaicTileInput): Promise<PeerColorTile>;
  sendHug(tileId: string): Promise<{ tile: PeerColorTile | null; alreadyHugged: boolean }>;
}

/**
 * Chuẩn hóa nội dung ô màu mẫu theo ngôn ngữ hiển thị; ô do người dùng tạo giữ nguyên văn bản gốc.
 */
export function localizeMosaicTile(tile: PeerColorTile, language: AppLanguage): PeerColorTile {
  if (!tile.isIllustrativeSeed) {
    return tile;
  }
  const bundle = language === 'en' ? mosaicContentEn : mosaicContentVi;
  const seed = bundle.seedTiles.find((item) => item.id === tile.id);
  if (!seed) {
    return tile;
  }
  return {
    ...seed,
    hugs: tile.hugs,
  };
}

export const mosaicService: IMosaicService = {
  async getTiles(language) {
    await waitSimulatedDelay();
    const state = readStorageState();
    const lang = language ?? state.language;
    const rawTiles =
      state.mosaicTiles && state.mosaicTiles.length > 0
        ? state.mosaicTiles
        : mosaicContentVi.seedTiles;
    return rawTiles.map((tile) => localizeMosaicTile(tile, lang));
  },

  getHuggedIds() {
    const state = readStorageState();
    return state.huggedTileIds ?? [];
  },

  async addTile(input) {
    await waitSimulatedDelay();
    const trimmedMessage = input.message.trim();
    const newTile: PeerColorTile = {
      id: `mosaic-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      colorHex: input.colorHex,
      emotionLabel: input.emotionLabel.trim(),
      message: trimmedMessage,
      hugs: 1,
      isIllustrativeSeed: false,
      createdAt: new Date().toISOString(),
    };

    updateStorageState((prev) => {
      const currentTiles =
        prev.mosaicTiles && prev.mosaicTiles.length > 0
          ? prev.mosaicTiles
          : mosaicContentVi.seedTiles;
      return {
        ...prev,
        mosaicTiles: [newTile, ...currentTiles],
      };
    });

    return newTile;
  },

  async sendHug(tileId) {
    await waitSimulatedDelay();
    let updatedTile: PeerColorTile | null = null;
    let alreadyHugged = false;

    updateStorageState((prev) => {
      const huggedIds = prev.huggedTileIds ?? [];
      const currentTiles =
        prev.mosaicTiles && prev.mosaicTiles.length > 0
          ? prev.mosaicTiles
          : mosaicContentVi.seedTiles;

      if (huggedIds.includes(tileId)) {
        alreadyHugged = true;
        updatedTile = currentTiles.find((item) => item.id === tileId) ?? null;
        return prev;
      }

      const nextTiles = currentTiles.map((item) => {
        if (item.id !== tileId) return item;
        updatedTile = { ...item, hugs: item.hugs + 1 };
        return updatedTile;
      });

      return {
        ...prev,
        mosaicTiles: nextTiles,
        huggedTileIds: [...huggedIds, tileId],
      };
    });

    return { tile: updatedTile, alreadyHugged };
  },
};
