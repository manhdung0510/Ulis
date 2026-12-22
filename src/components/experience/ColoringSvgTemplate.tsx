import { useId, useMemo, useRef, useState, type PointerEvent } from 'react';
import { getStroke } from 'perfect-freehand';
import type { ColoringTemplateId, FaceBrushStroke, FaceZoneId } from '@/types/domain';
import { buildRingSectorPath, polarPoint } from '@/utils/plutchik';

type Point2D = [number, number];

function cubicAt(p0: number, p1: number, p2: number, p3: number, t: number): number {
  const mt = 1 - t;
  return mt * mt * mt * p0 + 3 * mt * mt * t * p1 + 3 * mt * t * t * p2 + t * t * t * p3;
}

function quadAt(p0: number, p1: number, p2: number, t: number): number {
  const mt = 1 - t;
  return mt * mt * p0 + 2 * mt * t * p1 + t * t * p2;
}

function sampleCubicBezier(
  p0: Point2D,
  p1: Point2D,
  p2: Point2D,
  p3: Point2D,
  steps = 24
): Point2D[] {
  const pts: Point2D[] = [];
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    pts.push([
      cubicAt(p0[0], p1[0], p2[0], p3[0], t),
      cubicAt(p0[1], p1[1], p2[1], p3[1], t),
    ]);
  }
  return pts;
}

function sampleQuadBezier(p0: Point2D, p1: Point2D, p2: Point2D, steps = 20): Point2D[] {
  const pts: Point2D[] = [];
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    pts.push([quadAt(p0[0], p1[0], p2[0], t), quadAt(p0[1], p1[1], p2[1], t)]);
  }
  return pts;
}

function isPointInPolygon(x: number, y: number, polygon: Point2D[]): boolean {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i, i += 1) {
    const xi = polygon[i]![0];
    const yi = polygon[i]![1];
    const xj = polygon[j]![0];
    const yj = polygon[j]![1];
    const intersect =
      yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi;
    if (intersect) {
      inside = !inside;
    }
  }
  return inside;
}

const HEAD_POLYGON: Point2D[] = [
  ...sampleCubicBezier([102, 126], [102, 64], [136, 38], [180, 38], 24),
  ...sampleCubicBezier([180, 38], [224, 38], [258, 64], [258, 126], 24),
  ...sampleCubicBezier([258, 126], [258, 196], [232, 246], [180, 246], 28),
  ...sampleCubicBezier([180, 246], [128, 246], [102, 196], [102, 126], 28),
];

const EAR_LEFT_POLYGON: Point2D[] = [
  ...sampleCubicBezier([102.78, 146.37], [76, 140], [72, 192], [111.56, 190.86], 24),
  ...sampleCubicBezier([111.56, 190.86], [107.01, 177.78], [104.08, 162.8], [102.78, 146.37], 20),
];

const EAR_RIGHT_POLYGON: Point2D[] = [
  ...sampleCubicBezier([257.22, 146.37], [284, 140], [288, 192], [248.44, 190.86], 24),
  ...sampleCubicBezier([248.44, 190.86], [252.99, 177.78], [255.92, 162.8], [257.22, 146.37], 20),
];

const NECK_POLYGON: Point2D[] = [
  [150, 239.35],
  ...sampleQuadBezier([150, 278], [180, 293], [210, 278], 16),
  [210, 239.35],
  ...sampleCubicBezier([210, 239.35], [201.16, 243.69], [191.18, 246], [180, 246], 12),
  ...sampleCubicBezier([180, 246], [168.82, 246], [158.84, 243.69], [150, 239.35], 12),
];

const SHOULDERS_POLYGON: Point2D[] = [
  ...sampleCubicBezier([54, 334], [58, 302], [98, 286], [150, 278], 20),
  ...sampleQuadBezier([150, 278], [180, 293], [210, 278], 16),
  ...sampleCubicBezier([210, 278], [262, 286], [302, 302], [306, 334], 20),
  ...sampleQuadBezier([306, 334], [180, 342], [54, 334], 24),
];

function detectFaceZone(x: number, y: number): FaceZoneId | null {
  if (isPointInPolygon(x, y, EAR_LEFT_POLYGON)) return 'ear-left';
  if (isPointInPolygon(x, y, EAR_RIGHT_POLYGON)) return 'ear-right';
  if (isPointInPolygon(x, y, HEAD_POLYGON)) return 'head';
  if (isPointInPolygon(x, y, NECK_POLYGON)) return 'neck';
  if (isPointInPolygon(x, y, SHOULDERS_POLYGON)) return 'shoulders';
  return null;
}

export interface ColoringSvgTemplateProps {
  templateId: ColoringTemplateId;
  regionColors: Record<string, string>;
  brushStrokes?: FaceBrushStroke[];
  activeBrushColor?: string;
  activeBrushSize?: number;
  onBrushStrokesChange?: (next: FaceBrushStroke[]) => void;
  customSliceLabel?: string;
  sliceLabels?: string[];
  onFillRegion?: (regionId: string) => void;
  svgRef?: React.RefObject<SVGSVGElement>;
  svgId?: string;
  className?: string;
  readOnly?: boolean;
}

function getSvgPathFromStroke(stroke: number[][]): string {
  if (stroke.length === 0) return '';
  const d: Array<string | number> = [];
  const first = stroke[0]!;
  d.push('M', first[0]!.toFixed(1), first[1]!.toFixed(1), 'Q');
  for (let i = 0; i < stroke.length; i += 1) {
    const p0 = stroke[i]!;
    const p1 = stroke[(i + 1) % stroke.length]!;
    const midX = ((p0[0]! + p1[0]!) / 2).toFixed(1);
    const midY = ((p0[1]! + p1[1]!) / 2).toFixed(1);
    d.push(p0[0]!.toFixed(1), p0[1]!.toFixed(1), midX, midY);
  }
  d.push('Z');
  return d.join(' ');
}

const DEFAULT_FILL = '#FFFFFF';
const STROKE = '#2344DC';

function getRegionSpreadPoint(
  templateId: ColoringTemplateId,
  regionId: string
): { cx: number; cy: number; r: number } {
  if (templateId === 'plutchik-flower') {
    if (regionId === 'center') return { cx: 180, cy: 180, r: 44 };
    if (regionId === 'heart') return { cx: 180, cy: 180, r: 24 };
    if (regionId.startsWith('outer-')) {
      const idx = Number(regionId.replace('outer-', '')) || 0;
      const pt = polarPoint(180, 180, 128, idx * 45);
      return { cx: pt.x, cy: pt.y, r: 36 };
    }
    if (regionId.startsWith('inner-')) {
      const idx = Number(regionId.replace('inner-', '')) || 0;
      const pt = polarPoint(180, 180, 73, idx * 45);
      return { cx: pt.x, cy: pt.y, r: 30 };
    }
  }
  if (templateId === 'six-slice-wheel' && regionId.startsWith('slice-')) {
    const idx = Number(regionId.replace('slice-', '')) || 0;
    const pt = polarPoint(180, 180, 68, idx * 60 + 30);
    return { cx: pt.x, cy: pt.y, r: 58 };
  }
  const map: Record<string, { cx: number; cy: number; r: number }> = {
    // sprout-clouds
    sky: { cx: 180, cy: 180, r: 150 },
    sun: { cx: 298, cy: 58, r: 28 },
    'cloud-left': { cx: 64, cy: 60, r: 40 },
    'cloud-right': { cx: 296, cy: 136, r: 40 },
    'hill-left': { cx: 70, cy: 314, r: 60 },
    'hill-right': { cx: 290, cy: 314, r: 60 },
    soil: { cx: 180, cy: 234, r: 38 },
    stem: { cx: 180, cy: 184, r: 40 },
    'leaf-left': { cx: 144, cy: 186, r: 34 },
    'leaf-right': { cx: 214, cy: 168, r: 34 },
    'leaf-top-left': { cx: 156, cy: 138, r: 26 },
    'bud-left': { cx: 162, cy: 110, r: 24 },
    'bud-center': { cx: 180, cy: 102, r: 24 },
    'bud-right': { cx: 198, cy: 110, r: 24 },
    pot: { cx: 180, cy: 294, r: 56 },
    'pot-band': { cx: 180, cy: 292, r: 44 },
    rim: { cx: 180, cy: 250, r: 52 },
    // galaxy-moon
    backdrop: { cx: 180, cy: 180, r: 150 },
    'nebula-top': { cx: 180, cy: 38, r: 95 },
    'sea-base': { cx: 180, cy: 294, r: 110 },
    'sea-wave': { cx: 180, cy: 330, r: 110 },
    moon: { cx: 130, cy: 130, r: 54 },
    'planet-1': { cx: 262, cy: 146, r: 32 },
    'planet-ring': { cx: 262, cy: 146, r: 52 },
    'planet-2': { cx: 70, cy: 222, r: 26 },
    'star-1': { cx: 66, cy: 88, r: 24 },
    'star-2': { cx: 216, cy: 82, r: 22 },
    'star-3': { cx: 174, cy: 224, r: 26 },
    'star-4': { cx: 298, cy: 230, r: 24 },
    // emotion-face (gender-neutral portrait with eyes, nose, smile & organic regions)
    forehead: { cx: 180, cy: 76, r: 58 },
    'eyes-zone': { cx: 180, cy: 140, r: 56 },
    'cheek-left': { cx: 130, cy: 188, r: 30 },
    'nose-zone': { cx: 180, cy: 182, r: 30 },
    'cheek-right': { cx: 230, cy: 188, r: 30 },
    'mouth-chin': { cx: 180, cy: 222, r: 46 },
    'ear-left': { cx: 92, cy: 164, r: 24 },
    'ear-right': { cx: 268, cy: 164, r: 24 },
    neck: { cx: 180, cy: 262, r: 32 },
    shoulders: { cx: 180, cy: 310, r: 92 },
  };
  return map[regionId] ?? { cx: 180, cy: 180, r: 60 };
}

export function ColoringSvgTemplate({
  templateId,
  regionColors,
  brushStrokes = [],
  activeBrushColor = '#F4D35E',
  activeBrushSize = 28,
  onBrushStrokesChange,
  customSliceLabel = 'Tự đặt tên',
  sliceLabels = ['Hạnh phúc', 'Buồn bã', 'Chán nản', 'Giận dữ', 'Bình tĩnh'],
  onFillRegion,
  svgRef,
  svgId,
  className = '',
  readOnly = false,
}: ColoringSvgTemplateProps) {
  const internalSvgRef = useRef<SVGSVGElement | null>(null);
  const clipId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const [activePoints, setActivePoints] = useState<Array<[number, number, number]>>([]);
  const [activeZone, setActiveZone] = useState<FaceZoneId>('head');
  const activeZoneRef = useRef<FaceZoneId>('head');
  const [spreadWave, setSpreadWave] = useState<{
    id: string;
    color: string;
    key: number;
  } | null>(null);

  const isBrushMode = templateId === 'emotion-face' && !readOnly && Boolean(onBrushStrokesChange);

  const setMergedRef = (el: SVGSVGElement | null) => {
    internalSvgRef.current = el;
    if (svgRef && 'current' in svgRef) {
      (svgRef as React.MutableRefObject<SVGSVGElement | null>).current = el;
    }
  };

  const toSvgCoords = (event: PointerEvent<SVGSVGElement>): [number, number, number] => {
    const svg = internalSvgRef.current;
    const pressure = event.pressure > 0 ? event.pressure : 0.5;
    if (!svg) return [180, 180, pressure];

    const clientX = Number.isFinite(event.clientX) ? event.clientX : 180;
    const clientY = Number.isFinite(event.clientY) ? event.clientY : 180;

    if (typeof svg.getScreenCTM === 'function') {
      const ctm = svg.getScreenCTM();
      if (ctm && ctm.a !== 0 && ctm.d !== 0) {
        return [
          Math.round(((clientX - ctm.e) / ctm.a) * 10) / 10,
          Math.round(((clientY - ctm.f) / ctm.d) * 10) / 10,
          pressure,
        ];
      }
    }
    const rect = svg.getBoundingClientRect();
    const scaleX = 360 / Math.max(rect.width, 1);
    const scaleY = 360 / Math.max(rect.height, 1);
    return [
      Math.round((clientX - rect.left) * scaleX * 10) / 10,
      Math.round((clientY - rect.top) * scaleY * 10) / 10,
      pressure,
    ];
  };

  const handleBrushDown = (event: PointerEvent<SVGSVGElement>) => {
    if (!isBrushMode) return;
    const pt = toSvgCoords(event);
    const detected = detectFaceZone(pt[0], pt[1]);
    if (!detected) {
      return;
    }
    event.preventDefault();
    event.currentTarget.setPointerCapture?.(event.pointerId);
    activeZoneRef.current = detected;
    setActiveZone(detected);
    setActivePoints([pt]);
  };

  const handleBrushMove = (event: PointerEvent<SVGSVGElement>) => {
    if (!isBrushMode || activePoints.length === 0) return;
    setActivePoints((prev) => [...prev, toSvgCoords(event)]);
  };

  const finishBrushStroke = () => {
    if (!isBrushMode || activePoints.length === 0 || !onBrushStrokesChange) return;
    const nextStroke: FaceBrushStroke = {
      color: activeBrushColor,
      size: activeBrushSize,
      zoneId: activeZoneRef.current,
      points: activePoints,
    };
    setActivePoints([]);
    onBrushStrokesChange([...brushStrokes, nextStroke].slice(-150));
  };

  const renderedFacePaths = useMemo(
    () =>
      brushStrokes.map((s) => ({
        color: s.color,
        zoneId: s.zoneId ?? 'all',
        d: getSvgPathFromStroke(
          getStroke(s.points, {
            size: s.size,
            thinning: 0.25,
            smoothing: 0.6,
            streamline: 0.55,
          })
        ),
      })),
    [brushStrokes]
  );

  const activeFacePath = useMemo(() => {
    if (activePoints.length === 0) return '';
    return getSvgPathFromStroke(
      getStroke(activePoints, {
        size: activeBrushSize,
        thinning: 0.25,
        smoothing: 0.6,
        streamline: 0.55,
      })
    );
  }, [activePoints, activeBrushSize]);

  const fillOf = (id: string) => regionColors[id] || DEFAULT_FILL;

  const interactiveProps = (id: string, ariaLabel: string) => {
    if (readOnly || !onFillRegion) {
      return {};
    }
    return {
      role: 'button' as const,
      tabIndex: 0,
      'aria-label': ariaLabel,
      onClick: () => {
        onFillRegion(id);
        setSpreadWave((prev) => ({
          id,
          color: regionColors[id] || STROKE,
          key: (prev?.key ?? 0) + 1,
        }));
      },
      onKeyDown: (e: React.KeyboardEvent<SVGElement>) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onFillRegion(id);
          setSpreadWave((prev) => ({
            id,
            color: regionColors[id] || STROKE,
            key: (prev?.key ?? 0) + 1,
          }));
        }
      },
      className: 'cursor-pointer transition-colors duration-300 hover:opacity-90 focus:outline-none',
    };
  };

  return (
    <svg
      ref={setMergedRef}
      id={svgId}
      viewBox="0 0 360 360"
      xmlns="http://www.w3.org/2000/svg"
      className={`h-auto w-full select-none ${isBrushMode ? 'cursor-crosshair' : ''} ${className}`}
      style={isBrushMode ? { touchAction: 'none' } : undefined}
      role={readOnly ? 'img' : isBrushMode ? 'img' : 'group'}
      aria-label={templateId}
      onPointerDown={handleBrushDown}
      onPointerMove={handleBrushMove}
      onPointerUp={finishBrushStroke}
      onPointerCancel={finishBrushStroke}
    >
      {templateId === 'plutchik-flower' && (
        <g>
          <rect x="4" y="4" width="352" height="352" rx="18" fill="#F8FAFF" stroke="#C9D6F2" strokeWidth="1.5" />
          {Array.from({ length: 8 }, (_, idx) => {
            const centerDeg = idx * 45;
            const outerPath = buildRingSectorPath(180, 180, 102, 154, centerDeg - 19, centerDeg + 19);
            const innerPath = buildRingSectorPath(180, 180, 44, 102, centerDeg - 17, centerDeg + 17);
            return (
              <g key={idx}>
                <path
                  d={outerPath}
                  fill={fillOf(`outer-${idx}`)}
                  stroke={STROKE}
                  strokeWidth="2.6"
                  {...interactiveProps(`outer-${idx}`, `Outer petal ${idx + 1}`)}
                />
                <path
                  d={innerPath}
                  fill={fillOf(`inner-${idx}`)}
                  stroke={STROKE}
                  strokeWidth="2.6"
                  {...interactiveProps(`inner-${idx}`, `Inner petal ${idx + 1}`)}
                />
              </g>
            );
          })}
          {/* Outer ring around the heart */}
          <circle
            cx="180"
            cy="180"
            r="44"
            fill={fillOf('center')}
            stroke={STROKE}
            strokeWidth="2.8"
            {...interactiveProps('center', 'Flower center ring')}
          />
          {/* Independent colorable Heart in the center */}
          <path
            d="M180 201 C164 189 156 178 156 169 C156 162 161 157 168 157 C173 157 178 160 180 165 C182 160 187 157 192 157 C199 157 204 162 204 169 C204 178 196 189 180 201 Z"
            fill={fillOf('heart')}
            stroke={STROKE}
            strokeWidth="2.6"
            strokeLinejoin="round"
            {...interactiveProps('heart', 'Center heart')}
          />
        </g>
      )}

      {templateId === 'sprout-clouds' && (
        <g>
          <rect
            x="8"
            y="8"
            width="344"
            height="344"
            rx="18"
            fill={fillOf('sky')}
            stroke={STROKE}
            strokeWidth="2.6"
            {...interactiveProps('sky', 'Sky backdrop')}
          />

          {/* Sun in top-right corner with bold separated rays */}
          <circle
            cx="298"
            cy="58"
            r="23"
            fill={fillOf('sun')}
            stroke={STROKE}
            strokeWidth="2.6"
            {...interactiveProps('sun', 'Sun')}
          />
          {Array.from({ length: 8 }, (_, idx) => {
            const inner = polarPoint(298, 58, 29, idx * 45);
            const outer = polarPoint(298, 58, 36, idx * 45);
            return (
              <line
                key={idx}
                x1={inner.x}
                y1={inner.y}
                x2={outer.x}
                y2={outer.y}
                stroke={STROKE}
                strokeWidth="2.4"
                strokeLinecap="round"
                pointerEvents="none"
              />
            );
          })}

          {/* Left & right clouds generously sized & spaced well clear of plant */}
          <path
            d="M34 80 C24 80 19 71 23 62 C27 53 38 50 47 55 C54 42 73 42 81 55 C92 52 102 60 102 70 C102 76 95 80 86 80 Z"
            fill={fillOf('cloud-left')}
            stroke={STROKE}
            strokeWidth="2.6"
            {...interactiveProps('cloud-left', 'Left cloud')}
          />
          <path
            d="M266 154 C256 154 251 145 255 136 C259 127 270 124 279 129 C286 117 304 117 312 129 C322 126 332 134 332 143 C332 150 325 154 316 154 Z"
            fill={fillOf('cloud-right')}
            stroke={STROKE}
            strokeWidth="2.6"
            {...interactiveProps('cloud-right', 'Right cloud')}
          />

          {/* Rolling meadow hills flanking the pot base cleanly */}
          <path
            d="M8 286 Q72 256 134 290 L140 330 Q140 352 118 352 L26 352 Q8 352 8 334 Z"
            fill={fillOf('hill-left')}
            stroke={STROKE}
            strokeWidth="2.6"
            {...interactiveProps('hill-left', 'Left meadow hill')}
          />
          <path
            d="M226 290 Q288 256 352 286 L352 334 Q352 352 334 352 L242 352 Q220 352 220 330 Z"
            fill={fillOf('hill-right')}
            stroke={STROKE}
            strokeWidth="2.6"
            {...interactiveProps('hill-right', 'Right meadow hill')}
          />

          {/* Soil mound & thicker stem */}
          <path
            d="M124 240 Q180 220 236 240 Z"
            fill={fillOf('soil')}
            stroke={STROKE}
            strokeWidth="2.6"
            {...interactiveProps('soil', 'Pot soil')}
          />
          <path
            d="M174 234 L174 128 L186 128 L186 234 Z"
            fill={fillOf('stem')}
            stroke={STROKE}
            strokeWidth="2.6"
            {...interactiveProps('stem', 'Stem')}
          />

          {/* Generous leaves */}
          <path
            d="M176 206 C138 206 112 184 114 160 C142 156 168 176 176 206 Z"
            fill={fillOf('leaf-left')}
            stroke={STROKE}
            strokeWidth="2.6"
            {...interactiveProps('leaf-left', 'Left leaf')}
          />
          <path
            d="M184 188 C222 188 244 164 242 140 C216 136 192 158 184 188 Z"
            fill={fillOf('leaf-right')}
            stroke={STROKE}
            strokeWidth="2.6"
            {...interactiveProps('leaf-right', 'Right leaf')}
          />
          <path
            d="M176 154 C148 154 132 138 134 120 C154 118 170 134 176 154 Z"
            fill={fillOf('leaf-top-left')}
            stroke={STROKE}
            strokeWidth="2.4"
            {...interactiveProps('leaf-top-left', 'Young upper leaf')}
          />

          {/* Plump 3-petal sprout blossom */}
          <path
            d="M177 130 C150 126 144 102 158 88 C170 98 176 114 177 130 Z"
            fill={fillOf('bud-left')}
            stroke={STROKE}
            strokeWidth="2.4"
            {...interactiveProps('bud-left', 'Left bud petal')}
          />
          <path
            d="M183 130 C210 126 216 102 202 88 C190 98 184 114 183 130 Z"
            fill={fillOf('bud-right')}
            stroke={STROKE}
            strokeWidth="2.4"
            {...interactiveProps('bud-right', 'Right bud petal')}
          />
          <path
            d="M180 130 C164 112 167 88 180 76 C193 88 196 112 180 130 Z"
            fill={fillOf('bud-center')}
            stroke={STROKE}
            strokeWidth="2.6"
            {...interactiveProps('bud-center', 'Center bud petal')}
          />

          {/* Flowerpot + decorative middle band + rim */}
          <path
            d="M122 258 L238 258 L220 330 L140 330 Z"
            fill={fillOf('pot')}
            stroke={STROKE}
            strokeWidth="2.8"
            {...interactiveProps('pot', 'Flowerpot')}
          />
          <path
            d="M128 282 L232 282 L226 304 L134 304 Z"
            fill={fillOf('pot-band')}
            stroke={STROKE}
            strokeWidth="2.4"
            {...interactiveProps('pot-band', 'Pot decorative band')}
          />
          <rect
            x="112"
            y="240"
            width="136"
            height="20"
            rx="6"
            fill={fillOf('rim')}
            stroke={STROKE}
            strokeWidth="2.8"
            {...interactiveProps('rim', 'Pot rim')}
          />
        </g>
      )}

      {templateId === 'galaxy-moon' && (
        <g>
          <rect
            x="8"
            y="8"
            width="344"
            height="344"
            rx="18"
            fill={fillOf('backdrop')}
            stroke={STROKE}
            strokeWidth="2.6"
            {...interactiveProps('backdrop', 'Night sky')}
          />

          {/* Upper aurora wave kept cleanly at top edge */}
          <path
            d="M16 34 C98 14 204 54 344 26 L344 54 C206 80 98 40 16 60 Z"
            fill={fillOf('nebula-top')}
            stroke={STROKE}
            strokeWidth="2.4"
            {...interactiveProps('nebula-top', 'Upper aurora ribbon')}
          />

          {/* Two bold calm night-sea wave layers at the bottom */}
          <path
            d="M8 274 Q96 258 180 274 Q264 290 352 272 L352 334 Q352 352 334 352 L26 352 Q8 352 8 334 Z"
            fill={fillOf('sea-base')}
            stroke={STROKE}
            strokeWidth="2.6"
            {...interactiveProps('sea-base', 'Night sea upper wave')}
          />
          <path
            d="M8 312 Q98 296 184 312 Q268 326 352 310 L352 334 Q352 352 334 352 L26 352 Q8 352 8 334 Z"
            fill={fillOf('sea-wave')}
            stroke={STROKE}
            strokeWidth="2.4"
            {...interactiveProps('sea-wave', 'Night sea deep wave')}
          />

          {/* Large crescent moon */}
          <path
            d="M138 82 C100 88 78 124 88 158 C98 192 134 210 166 198 C138 188 122 162 124 136 C126 110 142 90 166 84 C156 81 147 81 138 82 Z"
            fill={fillOf('moon')}
            stroke={STROKE}
            strokeWidth="2.8"
            {...interactiveProps('moon', 'Crescent moon')}
          />

          {/* Large ringed planet with wide easy-to-tap ring band */}
          <ellipse
            cx="262"
            cy="146"
            rx="52"
            ry="16"
            transform="rotate(-18 262 146)"
            fill={fillOf('planet-ring')}
            stroke={STROKE}
            strokeWidth="2.6"
            {...interactiveProps('planet-ring', 'Planet ring')}
          />
          <circle
            cx="262"
            cy="146"
            r="27"
            fill={fillOf('planet-1')}
            stroke={STROKE}
            strokeWidth="2.6"
            {...interactiveProps('planet-1', 'Ringed planet')}
          />
          <path
            d="M214 164 Q262 174 310 128"
            fill="none"
            stroke={STROKE}
            strokeWidth="2.4"
            pointerEvents="none"
          />

          {/* Larger distant planet */}
          <circle
            cx="70"
            cy="222"
            r="22"
            fill={fillOf('planet-2')}
            stroke={STROKE}
            strokeWidth="2.6"
            {...interactiveProps('planet-2', 'Small planet')}
          />

          {/* 4 plump, easy-to-tap 4-point stars */}
          {[
            { id: 'star-1', cx: 66, cy: 88, r: 21 },
            { id: 'star-2', cx: 216, cy: 82, r: 19 },
            { id: 'star-3', cx: 174, cy: 224, r: 22 },
            { id: 'star-4', cx: 298, cy: 230, r: 20 },
          ].map((s) => (
            <polygon
              key={s.id}
              points={`${s.cx},${s.cy - s.r} ${s.cx + s.r * 0.35},${s.cy - s.r * 0.35} ${s.cx + s.r},${s.cy} ${s.cx + s.r * 0.35},${s.cy + s.r * 0.35} ${s.cx},${s.cy + s.r} ${s.cx - s.r * 0.35},${s.cy + s.r * 0.35} ${s.cx - s.r},${s.cy} ${s.cx - s.r * 0.35},${s.cy - s.r * 0.35}`}
              fill={fillOf(s.id)}
              stroke={STROKE}
              strokeWidth="2.4"
              strokeLinejoin="round"
              {...interactiveProps(s.id, s.id)}
            />
          ))}
        </g>
      )}

      {templateId === 'six-slice-wheel' && (
        <g>
          <rect x="4" y="4" width="352" height="352" rx="18" fill="#FFFFFF" stroke="#C9D6F2" strokeWidth="1.5" />
          {Array.from({ length: 6 }, (_, idx) => {
            const start = idx * 60;
            const end = start + 60;
            const mid = start + 30;
            const slicePath = buildRingSectorPath(180, 180, 0, 126, start, end);
            const labelPt = polarPoint(180, 180, 150, mid);
            const label = idx < 5 ? (sliceLabels[idx] ?? '') : customSliceLabel;
            return (
              <g key={idx}>
                <path
                  d={slicePath}
                  fill={fillOf(`slice-${idx}`)}
                  stroke={STROKE}
                  strokeWidth="2.6"
                  {...interactiveProps(`slice-${idx}`, label || `Slice ${idx + 1}`)}
                />
                <text
                  x={labelPt.x}
                  y={labelPt.y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="11"
                  fontWeight="700"
                  fill="#111D67"
                  pointerEvents="none"
                >
                  {label}
                </text>
              </g>
            );
          })}
          <circle cx="180" cy="180" r="126" fill="none" stroke={STROKE} strokeWidth="2.8" pointerEvents="none" />
        </g>
      )}

      {templateId === 'emotion-face' && (
        <g>
          <defs>
            <clipPath id={`${clipId}-all`}>
              <path d="M54 334 C58 302 98 286 150 278 L150 238 Q102 222 102 126 C102 64 136 38 180 38 C224 38 258 64 258 126 C258 222 210 238 210 238 L210 278 C262 286 302 302 306 334 Q180 342 54 334 Z" />
              <path d="M102.78 146.37 C76 140 72 192 111.56 190.86 C107.01 177.78 104.08 162.80 102.78 146.37 Z" />
              <path d="M257.22 146.37 C284 140 288 192 248.44 190.86 C252.99 177.78 255.92 162.80 257.22 146.37 Z" />
            </clipPath>
            <clipPath id={`${clipId}-head`}>
              <path d="M102 126 C102 64 136 38 180 38 C224 38 258 64 258 126 C258 196 232 246 180 246 C128 246 102 196 102 126 Z" />
            </clipPath>
            <clipPath id={`${clipId}-ear-left`}>
              <path d="M102.78 146.37 C76 140 72 192 111.56 190.86 C107.01 177.78 104.08 162.80 102.78 146.37 Z" />
            </clipPath>
            <clipPath id={`${clipId}-ear-right`}>
              <path d="M257.22 146.37 C284 140 288 192 248.44 190.86 C252.99 177.78 255.92 162.80 257.22 146.37 Z" />
            </clipPath>
            <clipPath id={`${clipId}-neck`}>
              <path d="M150 239.35 L150 278 Q180 293 210 278 L210 239.35 C201.16 243.69 191.18 246 180 246 C168.82 246 158.84 243.69 150 239.35 Z" />
            </clipPath>
            <clipPath id={`${clipId}-shoulders`}>
              <path d="M54 334 C58 302 98 286 150 278 Q180 293 210 278 C262 286 302 302 306 334 Q180 342 54 334 Z" />
            </clipPath>
          </defs>

          <rect x="4" y="4" width="352" height="352" rx="18" fill="#F8FAFF" stroke="#C9D6F2" strokeWidth="1.5" />

          {/* Clean base silhouette (zero divider lines across face) */}
          <path
            d="M54 334 C58 302 98 286 150 278 Q180 293 210 278 C262 286 302 302 306 334 Q180 342 54 334 Z"
            fill="#FFFFFF"
            pointerEvents="none"
          />
          <path
            d="M150 238 L150 278 Q180 293 210 278 L210 238 Z"
            fill="#FFFFFF"
            pointerEvents="none"
          />
          <path
            d="M102.78 146.37 C76 140 72 192 111.56 190.86 C107.01 177.78 104.08 162.80 102.78 146.37 Z"
            fill="#FFFFFF"
            pointerEvents="none"
          />
          <path
            d="M257.22 146.37 C284 140 288 192 248.44 190.86 C252.99 177.78 255.92 162.80 257.22 146.37 Z"
            fill="#FFFFFF"
            pointerEvents="none"
          />
          <path
            d="M102 126 C102 64 136 38 180 38 C224 38 258 64 258 126 C258 196 232 246 180 246 C128 246 102 196 102 126 Z"
            fill="#FFFFFF"
            pointerEvents="none"
          />

          {/* Freehand brush strokes clipped strictly inside the zone where each stroke started */}
          <g pointerEvents="none">
            {renderedFacePaths.map((p, idx) =>
              p.d ? (
                <g key={idx} clipPath={`url(#${clipId}-${p.zoneId})`}>
                  <path
                    d={p.d}
                    fill={p.color}
                    fillOpacity={p.color === '#FFFFFF' ? 1 : 0.88}
                  />
                </g>
              ) : null
            )}
            {activeFacePath && (
              <g clipPath={`url(#${clipId}-${activeZone})`}>
                <path
                  d={activeFacePath}
                  fill={activeBrushColor}
                  fillOpacity={activeBrushColor === '#FFFFFF' ? 1 : 0.88}
                />
              </g>
            )}
          </g>

          {/* Crisp cobalt blue outer & natural collarbone neckline strokes on top */}
          <path
            d="M54 334 C58 302 98 286 150 278 L150 238"
            fill="none"
            stroke={STROKE}
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            pointerEvents="none"
          />
          <path
            d="M210 238 L210 278 C262 286 302 302 306 334 Q180 342 54 334"
            fill="none"
            stroke={STROKE}
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            pointerEvents="none"
          />
          <path
            d="M150 278 Q180 293 210 278"
            fill="none"
            stroke={STROKE}
            strokeWidth="2.4"
            strokeLinecap="round"
            pointerEvents="none"
          />
          <path
            d="M102.78 146.37 C76 140 72 192 111.56 190.86"
            fill="none"
            stroke={STROKE}
            strokeWidth="2.6"
            strokeLinecap="round"
            pointerEvents="none"
          />
          <path
            d="M257.22 146.37 C284 140 288 192 248.44 190.86"
            fill="none"
            stroke={STROKE}
            strokeWidth="2.6"
            strokeLinecap="round"
            pointerEvents="none"
          />
          <path
            d="M102 126 C102 64 136 38 180 38 C224 38 258 64 258 126 C258 196 232 246 180 246 C128 246 102 196 102 126 Z"
            fill="none"
            stroke={STROKE}
            strokeWidth="2.8"
            pointerEvents="none"
          />

          {/* Calm minimalist gender-neutral eyes, brows, nose & gentle smile */}
          <path
            d="M126 124 Q144 117 160 123"
            fill="none"
            stroke="#111D67"
            strokeWidth="2.4"
            strokeLinecap="round"
            pointerEvents="none"
          />
          <path
            d="M200 123 Q216 117 234 124"
            fill="none"
            stroke="#111D67"
            strokeWidth="2.4"
            strokeLinecap="round"
            pointerEvents="none"
          />
          <path
            d="M128 142 Q144 133 160 142 Q144 151 128 142 Z"
            fill="#FFFFFF"
            stroke="#111D67"
            strokeWidth="2.2"
            pointerEvents="none"
          />
          <circle cx="144" cy="142" r="4.6" fill="#111D67" pointerEvents="none" />
          <circle cx="145.5" cy="140.5" r="1.4" fill="#FFFFFF" pointerEvents="none" />

          <path
            d="M200 142 Q216 133 232 142 Q216 151 200 142 Z"
            fill="#FFFFFF"
            stroke="#111D67"
            strokeWidth="2.2"
            pointerEvents="none"
          />
          <circle cx="216" cy="142" r="4.6" fill="#111D67" pointerEvents="none" />
          <circle cx="217.5" cy="140.5" r="1.4" fill="#FFFFFF" pointerEvents="none" />

          <path
            d="M180 148 L178 176 Q180 182 186 178"
            fill="none"
            stroke="#111D67"
            strokeWidth="2.2"
            strokeLinecap="round"
            pointerEvents="none"
          />
          <path
            d="M161 207 Q180 219 199 207"
            fill="none"
            stroke="#111D67"
            strokeWidth="2.6"
            strokeLinecap="round"
            pointerEvents="none"
          />
        </g>
      )}

      {!readOnly && spreadWave && (() => {
        const pt = getRegionSpreadPoint(templateId, spreadWave.id);
        const waveFill = regionColors[spreadWave.id] || spreadWave.color;
        if (!waveFill || waveFill === '#FFFFFF') return null;
        return (
          <circle
            key={spreadWave.key}
            cx={pt.cx}
            cy={pt.cy}
            r={pt.r}
            fill={waveFill}
            fillOpacity={0.45}
            pointerEvents="none"
            className="hoa-watercolor-spread"
          />
        );
      })()}
    </svg>
  );
}
