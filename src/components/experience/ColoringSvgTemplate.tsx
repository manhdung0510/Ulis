import type { ColoringTemplateId } from '@/types/domain';
import { buildRingSectorPath, polarPoint } from '@/utils/plutchik';

export interface ColoringSvgTemplateProps {
  templateId: ColoringTemplateId;
  regionColors: Record<string, string>;
  customSliceLabel?: string;
  sliceLabels?: string[];
  onFillRegion?: (regionId: string) => void;
  svgRef?: React.RefObject<SVGSVGElement>;
  svgId?: string;
  className?: string;
  readOnly?: boolean;
}

const DEFAULT_FILL = '#FFFFFF';
const STROKE = '#2344DC';

export function ColoringSvgTemplate({
  templateId,
  regionColors,
  customSliceLabel = 'Tự đặt tên',
  sliceLabels = ['Hạnh phúc', 'Buồn bã', 'Chán nản', 'Giận dữ', 'Bình tĩnh'],
  onFillRegion,
  svgRef,
  svgId,
  className = '',
  readOnly = false,
}: ColoringSvgTemplateProps) {
  const fillOf = (id: string) => regionColors[id] || DEFAULT_FILL;

  const interactiveProps = (id: string, ariaLabel: string) => {
    if (readOnly || !onFillRegion) {
      return {};
    }
    return {
      role: 'button' as const,
      tabIndex: 0,
      'aria-label': ariaLabel,
      onClick: () => onFillRegion(id),
      onKeyDown: (e: React.KeyboardEvent<SVGElement>) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onFillRegion(id);
        }
      },
      className: 'cursor-pointer transition-colors duration-300 hover:opacity-90 focus:outline-none',
    };
  };

  return (
    <svg
      ref={svgRef}
      id={svgId}
      viewBox="0 0 360 360"
      xmlns="http://www.w3.org/2000/svg"
      className={`h-auto w-full select-none ${className}`}
      role={readOnly ? 'img' : 'group'}
      aria-label={templateId}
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
                  strokeWidth="2.2"
                  {...interactiveProps(`outer-${idx}`, `Outer petal ${idx + 1}`)}
                />
                <path
                  d={innerPath}
                  fill={fillOf(`inner-${idx}`)}
                  stroke={STROKE}
                  strokeWidth="2.2"
                  {...interactiveProps(`inner-${idx}`, `Inner petal ${idx + 1}`)}
                />
              </g>
            );
          })}
          <circle
            cx="180"
            cy="180"
            r="44"
            fill={fillOf('center')}
            stroke={STROKE}
            strokeWidth="2.4"
            {...interactiveProps('center', 'Flower center')}
          />
          <path
            d="M180 192 C168 183 162 175 162 169 C162 164 166 160 171 160 C175 160 178 163 180 166 C182 163 185 160 189 160 C194 160 198 164 198 169 C198 175 192 183 180 192 Z"
            fill="none"
            stroke="#111D67"
            strokeWidth="1.6"
            pointerEvents="none"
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
            strokeWidth="2.2"
            {...interactiveProps('sky', 'Sky backdrop')}
          />
          <circle
            cx="286"
            cy="68"
            r="28"
            fill={fillOf('sun')}
            stroke={STROKE}
            strokeWidth="2.2"
            {...interactiveProps('sun', 'Sun')}
          />
          <path
            d="M52 104 C40 104 34 94 38 84 C42 74 54 70 64 76 C70 64 88 64 96 76 C108 74 118 82 118 92 C118 100 110 104 100 104 Z"
            fill={fillOf('cloud-left')}
            stroke={STROKE}
            strokeWidth="2.2"
            {...interactiveProps('cloud-left', 'Left cloud')}
          />
          <path
            d="M208 134 C196 134 190 125 194 116 C198 107 210 104 219 109 C226 98 242 98 249 109 C260 107 269 114 269 124 C269 131 262 134 253 134 Z"
            fill={fillOf('cloud-right')}
            stroke={STROKE}
            strokeWidth="2.2"
            {...interactiveProps('cloud-right', 'Right cloud')}
          />
          <path
            d="M174 248 L174 148 L186 148 L186 248 Z"
            fill={fillOf('stem')}
            stroke={STROKE}
            strokeWidth="2.2"
            {...interactiveProps('stem', 'Stem')}
          />
          <path
            d="M176 196 C140 198 112 174 112 148 C138 144 166 164 176 196 Z"
            fill={fillOf('leaf-left')}
            stroke={STROKE}
            strokeWidth="2.2"
            {...interactiveProps('leaf-left', 'Left leaf')}
          />
          <path
            d="M184 180 C220 182 248 158 248 132 C222 128 194 148 184 180 Z"
            fill={fillOf('leaf-right')}
            stroke={STROKE}
            strokeWidth="2.2"
            {...interactiveProps('leaf-right', 'Right leaf')}
          />
          <circle
            cx="180"
            cy="132"
            r="22"
            fill={fillOf('bud')}
            stroke={STROKE}
            strokeWidth="2.2"
            {...interactiveProps('bud', 'Top bud')}
          />
          <path
            d="M122 252 L238 252 L222 326 L138 326 Z"
            fill={fillOf('pot')}
            stroke={STROKE}
            strokeWidth="2.4"
            {...interactiveProps('pot', 'Flowerpot')}
          />
          <rect
            x="112"
            y="236"
            width="136"
            height="20"
            rx="6"
            fill={fillOf('rim')}
            stroke={STROKE}
            strokeWidth="2.4"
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
            strokeWidth="2.2"
            {...interactiveProps('backdrop', 'Night sky')}
          />
          <path
            d="M16 120 C90 66 196 150 344 82 L344 134 C202 204 94 124 16 172 Z"
            fill={fillOf('nebula-top')}
            stroke={STROKE}
            strokeWidth="2"
            {...interactiveProps('nebula-top', 'Upper nebula')}
          />
          <path
            d="M16 248 C110 202 230 288 344 218 L344 274 C224 334 114 252 16 298 Z"
            fill={fillOf('nebula-bottom')}
            stroke={STROKE}
            strokeWidth="2"
            {...interactiveProps('nebula-bottom', 'Lower nebula')}
          />
          <path
            d="M196 86 C148 92 118 134 126 184 C134 232 180 262 226 250 C188 240 166 206 168 168 C170 130 192 102 224 90 C215 86 206 85 196 86 Z"
            fill={fillOf('moon')}
            stroke={STROKE}
            strokeWidth="2.4"
            {...interactiveProps('moon', 'Crescent moon')}
          />
          <circle
            cx="272"
            cy="196"
            r="26"
            fill={fillOf('planet-1')}
            stroke={STROKE}
            strokeWidth="2.2"
            {...interactiveProps('planet-1', 'Large planet')}
          />
          <circle
            cx="78"
            cy="214"
            r="17"
            fill={fillOf('planet-2')}
            stroke={STROKE}
            strokeWidth="2.2"
            {...interactiveProps('planet-2', 'Small planet')}
          />
          {[
            { id: 'star-1', cx: 88, cy: 76 },
            { id: 'star-2', cx: 286, cy: 72 },
            { id: 'star-3', cx: 184, cy: 304 },
          ].map((s) => (
            <polygon
              key={s.id}
              points={`${s.cx},${s.cy - 18} ${s.cx + 5},${s.cy - 5} ${s.cx + 18},${s.cy} ${s.cx + 5},${s.cy + 5} ${s.cx},${s.cy + 18} ${s.cx - 5},${s.cy + 5} ${s.cx - 18},${s.cy} ${s.cx - 5},${s.cy - 5}`}
              fill={fillOf(s.id)}
              stroke={STROKE}
              strokeWidth="2"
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
                  strokeWidth="2.4"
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
          <circle cx="180" cy="180" r="126" fill="none" stroke={STROKE} strokeWidth="2.6" pointerEvents="none" />
        </g>
      )}

      {templateId === 'emotion-face' && (
        <g>
          <rect x="4" y="4" width="352" height="352" rx="18" fill="#FFFFFF" stroke="#C9D6F2" strokeWidth="1.5" />
          {/* Neck & shoulders */}
          <path
            d="M150 242 L150 278 C114 282 78 302 68 326 C110 338 250 338 292 326 C282 302 246 282 210 278 L210 242 Z"
            fill={fillOf('neck-shoulders')}
            stroke={STROKE}
            strokeWidth="2.4"
            {...interactiveProps('neck-shoulders', 'Neck and shoulders')}
          />
          {/* Forehead */}
          <path
            d="M96 130 C96 70 132 42 180 42 C228 42 264 70 264 130 L96 130 Z"
            fill={fillOf('forehead')}
            stroke={STROKE}
            strokeWidth="2.2"
            {...interactiveProps('forehead', 'Forehead')}
          />
          {/* Gaze / eye band */}
          <path
            d="M96 130 L264 130 L264 176 L96 176 Z"
            fill={fillOf('eyes-band')}
            stroke={STROKE}
            strokeWidth="2.2"
            {...interactiveProps('eyes-band', 'Gaze band')}
          />
          {/* Ears (decorative) */}
          <path d="M96 138 C76 138 74 176 96 182" fill="#FFFFFF" stroke={STROKE} strokeWidth="2.2" pointerEvents="none" />
          <path d="M264 138 C284 138 286 176 264 182" fill="#FFFFFF" stroke={STROKE} strokeWidth="2.2" pointerEvents="none" />
          {/* Left cheek */}
          <path
            d="M96 176 L180 176 L180 218 L112 218 C100 206 96 192 96 176 Z"
            fill={fillOf('cheek-left')}
            stroke={STROKE}
            strokeWidth="2.2"
            {...interactiveProps('cheek-left', 'Left cheek')}
          />
          {/* Right cheek */}
          <path
            d="M180 176 L264 176 C264 192 260 206 248 218 L180 218 Z"
            fill={fillOf('cheek-right')}
            stroke={STROKE}
            strokeWidth="2.2"
            {...interactiveProps('cheek-right', 'Right cheek')}
          />
          {/* Mouth & chin */}
          <path
            d="M112 218 L248 218 C236 244 210 258 180 258 C150 258 124 244 112 218 Z"
            fill={fillOf('mouth-chin')}
            stroke={STROKE}
            strokeWidth="2.2"
            {...interactiveProps('mouth-chin', 'Mouth and chin')}
          />
        </g>
      )}
    </svg>
  );
}
