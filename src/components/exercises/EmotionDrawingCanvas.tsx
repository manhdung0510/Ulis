import { useMemo, useRef, useState, type PointerEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { getStroke } from 'perfect-freehand';
import { Eraser, Undo2 } from 'lucide-react';

interface StrokeRecord {
  color: string;
  size: number;
  opacity?: number;
  points: Array<[number, number, number]>;
}

const CANVAS_WIDTH = 640;
const CANVAS_HEIGHT = 400;

const PEN_COLORS = [
  { id: 'charcoal', hex: '#1F2430', labelVi: 'Đen than', labelEn: 'Charcoal Black' },
  { id: 'slate', hex: '#64748B', labelVi: 'Xám chì', labelEn: 'Slate Gray' },
  { id: 'navy', hex: '#111D67', labelVi: 'Xanh đêm', labelEn: 'Deep Navy' },
  { id: 'cobalt', hex: '#2344DC', labelVi: 'Xanh dương', labelEn: 'Cobalt' },
  { id: 'sky', hex: '#5FA8D3', labelVi: 'Xanh da trời', labelEn: 'Sky Blue' },
  { id: 'sage', hex: '#3A6B5C', labelVi: 'Xanh dịu', labelEn: 'Calm Sage' },
  { id: 'teal', hex: '#2A9D8F', labelVi: 'Xanh ngọc', labelEn: 'Teal' },
  { id: 'yellow', hex: '#E9C46A', labelVi: 'Vàng ấm', labelEn: 'Warm Yellow' },
  { id: 'amber', hex: '#F4A261', labelVi: 'Cam đào', labelEn: 'Warm Peach' },
  { id: 'coral', hex: '#C44B3F', labelVi: 'Đỏ san hô', labelEn: 'Coral Red' },
  { id: 'rose', hex: '#D9779B', labelVi: 'Hồng dịu', labelEn: 'Soft Rose' },
  { id: 'violet', hex: '#7A5C91', labelVi: 'Tím trầm', labelEn: 'Muted Violet' },
];

type BrushMode = 'fine' | 'wide' | 'wash';

const BRUSH_PRESETS: Record<BrushMode, { size: number; opacity: number; labelKey: string }> = {
  fine: { size: 7, opacity: 1, labelKey: 'exercises.canvasFineBrush' },
  wide: { size: 15, opacity: 1, labelKey: 'exercises.canvasWideBrush' },
  wash: { size: 32, opacity: 0.42, labelKey: 'exercises.canvasWashBrush' },
};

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

export interface EmotionDrawingCanvasProps {
  value: string;
  onChange: (serializedSummary: string) => void;
  isEn: boolean;
}

export function EmotionDrawingCanvas({ value, onChange, isEn }: EmotionDrawingCanvasProps) {
  const { t } = useTranslation();
  const svgRef = useRef<SVGSVGElement | null>(null);

  const [strokes, setStrokes] = useState<StrokeRecord[]>(() => {
    if (!value) return [];
    try {
      const parsed: unknown = JSON.parse(value);
      return Array.isArray(parsed) ? (parsed as StrokeRecord[]) : [];
    } catch {
      return [];
    }
  });
  const [activePoints, setActivePoints] = useState<Array<[number, number, number]>>([]);
  const [activeColor, setActiveColor] = useState(PEN_COLORS[0]!.hex);
  const [brushMode, setBrushMode] = useState<BrushMode>('fine');
  const activeBrush = BRUSH_PRESETS[brushMode];

  const commitStrokes = (next: StrokeRecord[]) => {
    setStrokes(next);
    if (next.length === 0) {
      onChange('');
      return;
    }
    // Keep serialized stroke payload compact in localStorage
    const trimmed = next.slice(-30);
    onChange(JSON.stringify(trimmed));
  };

  const toSvgCoords = (event: PointerEvent<SVGSVGElement>): [number, number, number] => {
    const svg = svgRef.current;
    const pressure = event.pressure > 0 ? event.pressure : 0.5;
    if (!svg) return [0, 0, pressure];

    // Prefer exact SVG screen CTM so pointer aligns 1:1 with rendered viewBox at any size
    if (typeof svg.getScreenCTM === 'function') {
      const ctm = svg.getScreenCTM();
      if (ctm && ctm.a !== 0 && ctm.d !== 0) {
        const x = (event.clientX - ctm.e) / ctm.a;
        const y = (event.clientY - ctm.f) / ctm.d;
        return [
          Math.round(x * 10) / 10,
          Math.round(y * 10) / 10,
          pressure,
        ];
      }
    }

    const rect = svg.getBoundingClientRect();
    const scaleX = CANVAS_WIDTH / Math.max(rect.width, 1);
    const scaleY = CANVAS_HEIGHT / Math.max(rect.height, 1);
    return [
      Math.round((event.clientX - rect.left) * scaleX * 10) / 10,
      Math.round((event.clientY - rect.top) * scaleY * 10) / 10,
      pressure,
    ];
  };

  const handlePointerDown = (event: PointerEvent<SVGSVGElement>) => {
    event.preventDefault();
    event.currentTarget.setPointerCapture?.(event.pointerId);
    setActivePoints([toSvgCoords(event)]);
  };

  const handlePointerMove = (event: PointerEvent<SVGSVGElement>) => {
    if (activePoints.length === 0) return;
    setActivePoints((prev) => [...prev, toSvgCoords(event)]);
  };

  const finishStroke = () => {
    if (activePoints.length === 0) return;
    const completed: StrokeRecord = {
      color: activeColor,
      size: activeBrush.size,
      opacity: activeBrush.opacity,
      points: activePoints,
    };
    setActivePoints([]);
    commitStrokes([...strokes, completed]);
  };

  const renderedPaths = useMemo(() => {
    return strokes.map((s) => ({
      color: s.color,
      opacity: s.opacity ?? 1,
      d: getSvgPathFromStroke(
        getStroke(s.points, {
          size: s.size,
          thinning: 0.45,
          smoothing: 0.5,
          streamline: 0.5,
        })
      ),
    }));
  }, [strokes]);

  const activePath = useMemo(() => {
    if (activePoints.length === 0) return '';
    return getSvgPathFromStroke(
      getStroke(activePoints, {
        size: activeBrush.size,
        thinning: 0.45,
        smoothing: 0.5,
        streamline: 0.5,
      })
    );
  }, [activePoints, activeBrush.size]);

  return (
    <div className="mx-auto max-w-4xl space-y-3.5 rounded-sm border border-border-subtle bg-paper p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label={t('exercises.canvasColorsLabel')}
        >
          {PEN_COLORS.map((c) => {
            const active = activeColor === c.hex;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setActiveColor(c.hex)}
                aria-label={isEn ? c.labelEn : c.labelVi}
                aria-pressed={active}
                title={isEn ? c.labelEn : c.labelVi}
                className={[
                  'inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-sm border transition-transform',
                  active
                    ? 'scale-[1.04] border-ink ring-2 ring-primary ring-offset-1'
                    : 'border-border-subtle bg-surface hover:border-border-strong',
                ].join(' ')}
              >
                <span
                  className="h-5 w-5 rounded-full border border-ink/20"
                  style={{ backgroundColor: c.hex }}
                />
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(['fine', 'wide', 'wash'] as BrushMode[]).map((mode) => {
            const selected = brushMode === mode;
            return (
              <button
                key={mode}
                type="button"
                onClick={() => setBrushMode(mode)}
                aria-pressed={selected}
                className={[
                  'inline-flex min-h-[44px] cursor-pointer items-center rounded-sm border px-3 text-xs font-medium transition-colors',
                  selected
                    ? 'border-primary bg-primary-soft text-primary'
                    : 'border-border-subtle bg-surface text-ink hover:bg-sand',
                ].join(' ')}
              >
                {t(BRUSH_PRESETS[mode].labelKey)}
              </button>
            );
          })}
          <button
            type="button"
            disabled={strokes.length === 0}
            onClick={() => commitStrokes(strokes.slice(0, -1))}
            aria-label={t('exercises.canvasUndo')}
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-sm border border-border-subtle bg-surface px-2.5 text-xs font-medium text-ink hover:bg-sand disabled:cursor-not-allowed disabled:opacity-45"
          >
            <Undo2 className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            disabled={strokes.length === 0}
            onClick={() => commitStrokes([])}
            aria-label={t('exercises.canvasClear')}
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-sm border border-border-subtle bg-surface px-2.5 text-xs font-medium text-primary hover:bg-primary-soft disabled:cursor-not-allowed disabled:opacity-45"
          >
            <Eraser className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <svg
        ref={svgRef}
        viewBox={`0 0 ${CANVAS_WIDTH} ${CANVAS_HEIGHT}`}
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label={t('exercises.canvasAriaLabel')}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishStroke}
        onPointerCancel={finishStroke}
        className="aspect-[16/10] w-full cursor-crosshair touch-none rounded-sm border border-dashed border-border-strong bg-surface shadow-soft"
      >
        {renderedPaths.map((p, idx) => (
          <path key={idx} d={p.d} fill={p.color} fillOpacity={p.opacity} />
        ))}
        {activePath && <path d={activePath} fill={activeColor} fillOpacity={activeBrush.opacity} />}
      </svg>

      <p className="text-xs text-muted">
        {strokes.length > 0
          ? t('exercises.canvasStrokeCount', { count: strokes.length })
          : t('exercises.canvasHint')}
      </p>
    </div>
  );
}
