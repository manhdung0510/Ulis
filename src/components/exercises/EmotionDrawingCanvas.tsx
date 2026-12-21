import { useMemo, useRef, useState, type PointerEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { getStroke } from 'perfect-freehand';
import { Eraser, Undo2 } from 'lucide-react';

interface StrokeRecord {
  color: string;
  size: number;
  points: Array<[number, number, number]>;
}

const PEN_COLORS = [
  { id: 'navy', hex: '#111D67', labelVi: 'Xanh đêm', labelEn: 'Deep Navy' },
  { id: 'cobalt', hex: '#2344DC', labelVi: 'Xanh dương', labelEn: 'Cobalt' },
  { id: 'sage', hex: '#3A6B5C', labelVi: 'Xanh dịu', labelEn: 'Calm Sage' },
  { id: 'amber', hex: '#D4812A', labelVi: 'Cam ấm', labelEn: 'Warm Amber' },
  { id: 'coral', hex: '#C44B3F', labelVi: 'Đỏ cam', labelEn: 'Coral' },
];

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
  const [strokeSize, setStrokeSize] = useState<number>(8);

  const commitStrokes = (next: StrokeRecord[]) => {
    setStrokes(next);
    if (next.length === 0) {
      onChange('');
      return;
    }
    // Keep serialized stroke payload compact in localStorage
    const trimmed = next.slice(-24);
    onChange(JSON.stringify(trimmed));
  };

  const toSvgCoords = (event: PointerEvent<SVGSVGElement>): [number, number, number] => {
    const svg = svgRef.current;
    if (!svg) return [0, 0, event.pressure || 0.5];
    const rect = svg.getBoundingClientRect();
    const scaleX = 480 / Math.max(rect.width, 1);
    const scaleY = 260 / Math.max(rect.height, 1);
    return [
      Math.round((event.clientX - rect.left) * scaleX * 10) / 10,
      Math.round((event.clientY - rect.top) * scaleY * 10) / 10,
      event.pressure > 0 ? event.pressure : 0.5,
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
      size: strokeSize,
      points: activePoints,
    };
    setActivePoints([]);
    commitStrokes([...strokes, completed]);
  };

  const renderedPaths = useMemo(() => {
    return strokes.map((s) => ({
      color: s.color,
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
        size: strokeSize,
        thinning: 0.45,
        smoothing: 0.5,
        streamline: 0.5,
      })
    );
  }, [activePoints, strokeSize]);

  return (
    <div className="space-y-3 rounded-sm border border-border-subtle bg-paper p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={t('exercises.canvasColorsLabel')}>
          {PEN_COLORS.map((c) => {
            const active = activeColor === c.hex;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setActiveColor(c.hex)}
                aria-label={isEn ? c.labelEn : c.labelVi}
                aria-pressed={active}
                className={[
                  'inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-sm border transition-transform',
                  active ? 'border-ink ring-2 ring-primary ring-offset-1' : 'border-border-subtle bg-surface',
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

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setStrokeSize((prev) => (prev === 8 ? 14 : 8))}
            className="inline-flex min-h-[44px] cursor-pointer items-center rounded-sm border border-border-subtle bg-surface px-3 text-xs font-medium text-ink hover:bg-sand"
          >
            {strokeSize === 8 ? t('exercises.canvasFineBrush') : t('exercises.canvasWideBrush')}
          </button>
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
        viewBox="0 0 480 260"
        role="img"
        aria-label={t('exercises.canvasAriaLabel')}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishStroke}
        onPointerCancel={finishStroke}
        className="h-56 w-full touch-none rounded-sm border border-dashed border-border-strong bg-surface shadow-soft"
      >
        {renderedPaths.map((p, idx) => (
          <path key={idx} d={p.d} fill={p.color} />
        ))}
        {activePath && <path d={activePath} fill={activeColor} />}
      </svg>

      <p className="text-xs text-muted">
        {strokes.length > 0
          ? t('exercises.canvasStrokeCount', { count: strokes.length })
          : t('exercises.canvasHint')}
      </p>
    </div>
  );
}
