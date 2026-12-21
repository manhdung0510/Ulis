import type {
  EmotionId,
  IntensityLevel,
  LegacyEmotionId,
  PlutchikBranchId,
  PlutchikDyadId,
  PlutchikLevel,
  PlutchikSelection,
} from '@/types/domain';

export const PLUTCHIK_BRANCH_ORDER: PlutchikBranchId[] = [
  'joy',
  'trust',
  'fear',
  'surprise',
  'sadness',
  'disgust',
  'anger',
  'anticipation',
];

export interface PlutchikBranchPalette {
  level1: string;
  level2: string;
  level3: string;
  textDark: boolean;
}

export const PLUTCHIK_COLORS: Record<PlutchikBranchId, PlutchikBranchPalette> = {
  joy: { level1: '#FEF1A8', level2: '#F8DC5F', level3: '#F2C222', textDark: true },
  trust: { level1: '#CFE6AD', level2: '#9AC96B', level3: '#6BA743', textDark: true },
  fear: { level1: '#9ED6B5', level2: '#4DAE7B', level3: '#1B8550', textDark: true },
  surprise: { level1: '#AEDCF2', level2: '#55B4E2', level3: '#188BC6', textDark: true },
  sadness: { level1: '#B5CFF2', level2: '#6397DB', level3: '#2562B8', textDark: true },
  disgust: { level1: '#CBBBE3', level2: '#9D82C4', level3: '#71529E', textDark: true },
  anger: { level1: '#F7B7B0', level2: '#EE7D72', level3: '#D94336', textDark: true },
  anticipation: { level1: '#FDD29E', level2: '#F5A65B', level3: '#E07922', textDark: true },
};

const DYAD_PAIRS: Array<{
  a: PlutchikBranchId;
  b: PlutchikBranchId;
  dyadId: PlutchikDyadId;
  colorHex: string;
}> = [
  { a: 'joy', b: 'trust', dyadId: 'love', colorHex: '#E5ECAA' },
  { a: 'trust', b: 'fear', dyadId: 'submission', colorHex: '#B6DFB2' },
  { a: 'fear', b: 'surprise', dyadId: 'awe', colorHex: '#A6D9D5' },
  { a: 'surprise', b: 'sadness', dyadId: 'disapproval', colorHex: '#B2D5F2' },
  { a: 'sadness', b: 'disgust', dyadId: 'remorse', colorHex: '#C0C4EA' },
  { a: 'disgust', b: 'anger', dyadId: 'contempt', colorHex: '#E5B9CB' },
  { a: 'anger', b: 'anticipation', dyadId: 'aggressiveness', colorHex: '#FBC4A7' },
  { a: 'anticipation', b: 'joy', dyadId: 'optimism', colorHex: '#FEE2A3' },
];

export function getAllDyadPairs() {
  return DYAD_PAIRS;
}

export function getAdjacentBranches(branch: PlutchikBranchId): [PlutchikBranchId, PlutchikBranchId] {
  const idx = PLUTCHIK_BRANCH_ORDER.indexOf(branch);
  const prev = PLUTCHIK_BRANCH_ORDER[(idx + 7) % 8]!;
  const next = PLUTCHIK_BRANCH_ORDER[(idx + 1) % 8]!;
  return [prev, next];
}

export function detectPlutchikDyad(
  branchA: PlutchikBranchId,
  branchB: PlutchikBranchId
): PlutchikDyadId | null {
  if (branchA === branchB) return null;
  const found = DYAD_PAIRS.find(
    (pair) => (pair.a === branchA && pair.b === branchB) || (pair.a === branchB && pair.b === branchA)
  );
  return found?.dyadId ?? null;
}

export function getDyadBranches(dyadId: PlutchikDyadId): [PlutchikBranchId, PlutchikBranchId] {
  const found = DYAD_PAIRS.find((pair) => pair.dyadId === dyadId);
  return found ? [found.a, found.b] : ['joy', 'anticipation'];
}

export function isPlutchikBranch(emotion: EmotionId): emotion is PlutchikBranchId {
  return PLUTCHIK_BRANCH_ORDER.includes(emotion as PlutchikBranchId);
}

export function plutchikLevelToIntensity(level: PlutchikLevel): IntensityLevel {
  switch (level) {
    case 1:
      return 1;
    case 2:
      return 3;
    case 3:
      return 5;
  }
}

export function intensityToPlutchikLevel(intensity: IntensityLevel): PlutchikLevel {
  if (intensity <= 2) return 1;
  if (intensity <= 4) return 2;
  return 3;
}

export function mapLegacyEmotionToPlutchik(
  emotion: EmotionId,
  intensity: IntensityLevel = 3
): PlutchikSelection {
  if (isPlutchikBranch(emotion)) {
    return {
      primaryBranch: emotion,
      level: intensityToPlutchikLevel(intensity),
    };
  }

  const map: Record<LegacyEmotionId, { branch: PlutchikBranchId; defaultLevel: PlutchikLevel }> = {
    peaceful: { branch: 'joy', defaultLevel: 1 },
    joyful: { branch: 'joy', defaultLevel: 2 },
    anxious: { branch: 'fear', defaultLevel: 1 },
    stressed: { branch: 'fear', defaultLevel: 2 },
    sad: { branch: 'sadness', defaultLevel: 2 },
    angry: { branch: 'anger', defaultLevel: 2 },
    tired: { branch: 'disgust', defaultLevel: 1 },
    confused: { branch: 'surprise', defaultLevel: 1 },
  };

  const mapped = map[emotion];
  return {
    primaryBranch: mapped.branch,
    level: intensity ? intensityToPlutchikLevel(intensity) : mapped.defaultLevel,
  };
}

/**
 * Tạo đường dẫn SVG cung tròn đồng tâm (annular sector) cho bánh xe Plutchik 8×3.
 */
export function buildRingSectorPath(
  cx: number,
  cy: number,
  innerRadius: number,
  outerRadius: number,
  startDegClockwiseFromTop: number,
  endDegClockwiseFromTop: number
): string {
  const toRad = (deg: number) => ((deg - 90) * Math.PI) / 180;
  const a1 = toRad(startDegClockwiseFromTop);
  const a2 = toRad(endDegClockwiseFromTop);

  const x1 = cx + outerRadius * Math.cos(a1);
  const y1 = cy + outerRadius * Math.sin(a1);
  const x2 = cx + outerRadius * Math.cos(a2);
  const y2 = cy + outerRadius * Math.sin(a2);

  const x3 = cx + innerRadius * Math.cos(a2);
  const y3 = cy + innerRadius * Math.sin(a2);
  const x4 = cx + innerRadius * Math.cos(a1);
  const y4 = cy + innerRadius * Math.sin(a1);

  const largeArc = endDegClockwiseFromTop - startDegClockwiseFromTop > 180 ? 1 : 0;

  return [
    `M ${x1.toFixed(2)} ${y1.toFixed(2)}`,
    `A ${outerRadius} ${outerRadius} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`,
    `L ${x3.toFixed(2)} ${y3.toFixed(2)}`,
    `A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${x4.toFixed(2)} ${y4.toFixed(2)}`,
    'Z',
  ].join(' ');
}

export function polarPoint(
  cx: number,
  cy: number,
  radius: number,
  degClockwiseFromTop: number
): { x: number; y: number } {
  const rad = ((degClockwiseFromTop - 90) * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(rad),
    y: cy + radius * Math.sin(rad),
  };
}
