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
  level3TextColor: '#111D67' | '#FFFFFF';
  textDark: boolean;
}

export const PLUTCHIK_COLORS: Record<PlutchikBranchId, PlutchikBranchPalette> = {
  joy: {
    level1: '#FEF1A8',
    level2: '#F8DC5F',
    level3: '#F2C222',
    level3TextColor: '#111D67',
    textDark: true,
  },
  trust: {
    level1: '#CFE6AD',
    level2: '#9AC96B',
    level3: '#6BA743',
    level3TextColor: '#111D67',
    textDark: true,
  },
  fear: {
    level1: '#9ED6B5',
    level2: '#4DAE7B',
    level3: '#1B8550',
    level3TextColor: '#FFFFFF',
    textDark: false,
  },
  surprise: {
    level1: '#AEDCF2',
    level2: '#55B4E2',
    level3: '#147BB0',
    level3TextColor: '#FFFFFF',
    textDark: false,
  },
  sadness: {
    level1: '#B5CFF2',
    level2: '#6397DB',
    level3: '#2562B8',
    level3TextColor: '#FFFFFF',
    textDark: false,
  },
  disgust: {
    level1: '#CBBBE3',
    level2: '#9D82C4',
    level3: '#71529E',
    level3TextColor: '#FFFFFF',
    textDark: false,
  },
  anger: {
    level1: '#F7B7B0',
    level2: '#EE7D72',
    level3: '#C93B2F',
    level3TextColor: '#FFFFFF',
    textDark: false,
  },
  anticipation: {
    level1: '#FDD29E',
    level2: '#F5A65B',
    level3: '#EA8A32',
    level3TextColor: '#111D67',
    textDark: true,
  },
};

const DYAD_PAIRS: Array<{
  a: PlutchikBranchId;
  b: PlutchikBranchId;
  dyadId: PlutchikDyadId;
  colorHex: string;
}> = [
  { a: 'joy', b: 'trust', dyadId: 'love', colorHex: '#EFF6C8' },
  { a: 'trust', b: 'fear', dyadId: 'submission', colorHex: '#D7F5D3' },
  { a: 'fear', b: 'surprise', dyadId: 'awe', colorHex: '#D4F7F4' },
  { a: 'surprise', b: 'sadness', dyadId: 'disapproval', colorHex: '#DDF4FC' },
  { a: 'sadness', b: 'disgust', dyadId: 'remorse', colorHex: '#E5DCF9' },
  { a: 'disgust', b: 'anger', dyadId: 'contempt', colorHex: '#FAD6F0' },
  { a: 'anger', b: 'anticipation', dyadId: 'aggressiveness', colorHex: '#FCE6D6' },
  { a: 'anticipation', b: 'joy', dyadId: 'optimism', colorHex: '#FDF0C8' },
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

export function getOppositeBranch(branch: PlutchikBranchId): PlutchikBranchId {
  const idx = PLUTCHIK_BRANCH_ORDER.indexOf(branch);
  return PLUTCHIK_BRANCH_ORDER[(idx + 4) % 8]!;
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

/**
 * Tạo nhãn cặp cảm xúc ở đúng tầng cường độ đang chọn (VD: "E sợ + Chấp nhận").
 */
export function formatPlutchikPairLabel(
  branches: Record<PlutchikBranchId, { levels: Record<PlutchikLevel, { label: string }> }>,
  selection: Pick<PlutchikSelection, 'primaryBranch' | 'level' | 'secondaryBranch'>,
  fallbackPairLabel: string
): string {
  if (!selection.secondaryBranch) {
    return fallbackPairLabel;
  }
  const primaryLabel = branches[selection.primaryBranch].levels[selection.level].label;
  const secondaryLabel = branches[selection.secondaryBranch].levels[selection.level].label;
  return `${primaryLabel} + ${secondaryLabel}`;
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

function rotatePetalPoint(
  cx: number,
  cy: number,
  localX: number,
  localRadiusUp: number,
  angleDegClockwiseFromTop: number
): { x: number; y: number } {
  const rad = (angleDegClockwiseFromTop * Math.PI) / 180;
  const sin = Math.sin(rad);
  const cos = Math.cos(rad);
  return {
    x: cx + localX * cos + localRadiusUp * sin,
    y: cy + localX * sin - localRadiusUp * cos,
  };
}

function fmtPt(pt: { x: number; y: number }): string {
  return `${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`;
}

/**
 * Tạo đường dẫn SVG múi bát giác pastel cho các cảm xúc pha trộn (Dyad) nằm kẽ giữa 8 cánh hoa Plutchik.
 */
export function buildPlutchikOctagonDyadPath(
  cx: number,
  cy: number,
  innerRadius: number,
  flatRadius: number,
  cornerRadius: number,
  startDegClockwiseFromTop: number,
  endDegClockwiseFromTop: number
): string {
  const midDeg = (startDegClockwiseFromTop + endDegClockwiseFromTop) / 2;
  const pOuterStart = polarPoint(cx, cy, flatRadius, startDegClockwiseFromTop);
  const pOuterCorner = polarPoint(cx, cy, cornerRadius, midDeg);
  const pOuterEnd = polarPoint(cx, cy, flatRadius, endDegClockwiseFromTop);
  const pInnerEnd = polarPoint(cx, cy, innerRadius, endDegClockwiseFromTop);
  const pInnerStart = polarPoint(cx, cy, innerRadius, startDegClockwiseFromTop);

  return [
    `M ${fmtPt(pOuterStart)}`,
    `L ${fmtPt(pOuterCorner)}`,
    `L ${fmtPt(pOuterEnd)}`,
    `L ${fmtPt(pInnerEnd)}`,
    `A ${innerRadius} ${innerRadius} 0 0 0 ${fmtPt(pInnerStart)}`,
    'Z',
  ].join(' ');
}

/**
 * Tạo đường dẫn SVG từng tầng của cánh hoa Plutchik thuôn nhọn (tầng 3 trong cùng → tầng 2 giữa → tầng 1 đầu cánh nhọn).
 */
export function buildPlutchikPetalPath(
  cx: number,
  cy: number,
  level: PlutchikLevel,
  centerAngleDegClockwiseFromTop: number
): string {
  const pt = (lx: number, lr: number) =>
    rotatePetalPoint(cx, cy, lx, lr, centerAngleDegClockwiseFromTop);

  const sinHalf = Math.sin((22.5 * Math.PI) / 180);
  const rHub = 48;
  const rMidInner = 112;
  const rMidOuter = 178;
  const rTip = 245;

  const wHub = rHub * sinHalf;
  const wInner = rMidInner * sinHalf;
  const wMidOuter = 34;

  if (level === 3) {
    const lBot = pt(-wHub, rHub);
    const lTop = pt(-wInner, rMidInner);
    const rTop = pt(wInner, rMidInner);
    const rBot = pt(wHub, rHub);
    return [
      `M ${fmtPt(lBot)}`,
      `L ${fmtPt(lTop)}`,
      `A ${rMidInner} ${rMidInner} 0 0 1 ${fmtPt(rTop)}`,
      `L ${fmtPt(rBot)}`,
      `A ${rHub} ${rHub} 0 0 0 ${fmtPt(lBot)}`,
      'Z',
    ].join(' ');
  }

  if (level === 2) {
    const lBot = pt(-wInner, rMidInner);
    const lCtrl = pt(-45, 146);
    const lTop = pt(-wMidOuter, rMidOuter);
    const topArch = pt(0, rMidOuter + 8);
    const rTop = pt(wMidOuter, rMidOuter);
    const rCtrl = pt(45, 146);
    const rBot = pt(wInner, rMidInner);
    return [
      `M ${fmtPt(lBot)}`,
      `Q ${fmtPt(lCtrl)} ${fmtPt(lTop)}`,
      `Q ${fmtPt(topArch)} ${fmtPt(rTop)}`,
      `Q ${fmtPt(rCtrl)} ${fmtPt(rBot)}`,
      `A ${rMidInner} ${rMidInner} 0 0 0 ${fmtPt(lBot)}`,
      'Z',
    ].join(' ');
  }

  const lBot = pt(-wMidOuter, rMidOuter);
  const lTipCtrl = pt(-27, 218);
  const tip = pt(0, rTip);
  const rTipCtrl = pt(27, 218);
  const rBot = pt(wMidOuter, rMidOuter);
  const botArch = pt(0, rMidOuter + 8);
  return [
    `M ${fmtPt(lBot)}`,
    `Q ${fmtPt(lTipCtrl)} ${fmtPt(tip)}`,
    `Q ${fmtPt(rTipCtrl)} ${fmtPt(rBot)}`,
    `Q ${fmtPt(botArch)} ${fmtPt(lBot)}`,
    'Z',
  ].join(' ');
}
