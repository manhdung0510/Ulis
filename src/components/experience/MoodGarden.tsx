import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Droplets, Sparkles, Sprout } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Tag } from '@/components/ui/Tag';
import type { GardenState } from '@/services/experienceService';
import { polarPoint } from '@/utils/plutchik';
import { fireGentleConfetti } from '@/utils/safeConfetti';

export interface MoodGardenProps {
  garden: GardenState;
}

export function MoodGarden({ garden }: MoodGardenProps) {
  const { t } = useTranslation();
  const [bouncing, setBouncing] = useState(false);
  const [messageIndex, setMessageIndex] = useState(0);
  const bounceTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (bounceTimerRef.current !== null) {
        window.clearTimeout(bounceTimerRef.current);
      }
    };
  }, []);

  const stageLabelKey =
    garden.stage === 'bloom'
      ? 'experience.gardenStageBloom'
      : garden.stage === 'leafy'
        ? 'experience.gardenStageLeafy'
        : 'experience.gardenStageSprout';

  const messages = [
    t('experience.gardenBubble1'),
    t('experience.gardenBubble2'),
    t('experience.gardenBubble3', { drops: garden.waterDrops }),
  ];

  const handleTapPot = () => {
    setBouncing(true);
    setMessageIndex((prev) => (prev + 1) % messages.length);
    if (bounceTimerRef.current !== null) {
      window.clearTimeout(bounceTimerRef.current);
    }
    bounceTimerRef.current = window.setTimeout(() => {
      setBouncing(false);
      bounceTimerRef.current = null;
    }, 380);

    if (garden.stage === 'bloom') {
      fireGentleConfetti({
        particleCount: 28,
        spread: 55,
        origin: { y: 0.6 },
      });
    }
  };

  const progressPct = Math.min(100, Math.round((garden.waterDrops / 7) * 100));

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_1fr]">
      <Card tone="surface" className="flex flex-col items-center space-y-4 text-center">
        <div className="flex w-full items-center justify-between gap-2">
          <Tag tone="secondary">{t(stageLabelKey)}</Tag>
          <span className="inline-flex items-center gap-1.5 rounded-sm border border-border-subtle bg-sand px-3 py-1 text-xs font-semibold text-ink">
            <Droplets className="h-4 w-4 text-primary" aria-hidden="true" />
            <span>{t('experience.gardenDropsCount', { count: garden.waterDrops })}</span>
          </span>
        </div>

        {/* Speech bubble */}
        <div
          role="status"
          className="rounded-md border border-border-subtle bg-paper px-4 py-3 text-sm leading-relaxed text-ink shadow-soft"
        >
          “{messages[messageIndex]}”
        </div>

        {/* Interactive 3-Stage SVG Sprout / Flower */}
        <button
          type="button"
          onClick={handleTapPot}
          aria-label={t('experience.gardenTapLabel')}
          className={[
            'group flex min-h-[240px] w-full max-w-[280px] cursor-pointer items-center justify-center rounded-md border border-dashed border-border-strong/50 bg-paper p-4 transition-transform duration-300',
            bouncing ? '-translate-y-2 scale-[1.03]' : 'hover:scale-[1.01]',
          ].join(' ')}
        >
          <svg
            viewBox="0 0 240 240"
            className="h-52 w-52"
            aria-hidden="true"
          >
            {/* Pot */}
            <path d="M78 168 L162 168 L148 218 L92 218 Z" fill="#D58D6B" stroke="#111D67" strokeWidth="2.4" />
            <rect x="70" y="154" width="100" height="16" rx="5" fill="#E3A587" stroke="#111D67" strokeWidth="2.4" />
            <ellipse cx="120" cy="154" rx="40" ry="5" fill="#5D4C46" />

            {/* Stage 1+: Sprout stem & base 2 leaves */}
            <path
              d={
                garden.stage === 'sprout'
                  ? 'M120 154 C120 138 120 124 120 112'
                  : 'M120 154 C118 124 122 104 120 78'
              }
              stroke="#3A6B5C"
              strokeWidth="4.5"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M119 132 C94 132 82 114 86 102 C102 102 115 114 119 132 Z"
              fill="#84A98C"
              stroke="#111D67"
              strokeWidth="2"
            />
            <path
              d="M121 124 C146 124 158 106 154 94 C138 94 125 106 121 124 Z"
              fill="#9AC96B"
              stroke="#111D67"
              strokeWidth="2"
            />

            {/* Stage 2+: Extra upper leaves */}
            {(garden.stage === 'leafy' || garden.stage === 'bloom') && (
              <>
                <path
                  d="M119 102 C92 98 84 78 92 68 C108 72 116 86 119 102 Z"
                  fill="#6BA743"
                  stroke="#111D67"
                  strokeWidth="2"
                />
                <path
                  d="M121 96 C148 92 156 72 148 62 C132 66 124 80 121 96 Z"
                  fill="#84A98C"
                  stroke="#111D67"
                  strokeWidth="2"
                />
              </>
            )}

            {/* Stage 2 Bud */}
            {garden.stage === 'leafy' && (
              <circle cx="120" cy="72" r="11" fill="#F4D35E" stroke="#111D67" strokeWidth="2.2" />
            )}

            {/* Stage 3: 8-Petal Plutchik Flower tinted by weekly check-in colors */}
            {garden.stage === 'bloom' && (
              <g>
                {garden.petalColors.map((hex, idx) => {
                  const pt = polarPoint(120, 62, 23, idx * 45);
                  return (
                    <circle
                      key={idx}
                      cx={pt.x}
                      cy={pt.y}
                      r="13"
                      fill={hex}
                      stroke="#111D67"
                      strokeWidth="1.8"
                    />
                  );
                })}
                <circle cx="120" cy="62" r="14" fill="#F7E8B5" stroke="#111D67" strokeWidth="2.2" />
              </g>
            )}
          </svg>
        </button>

        <p className="text-xs text-muted">{t('experience.gardenTapHint')}</p>
      </Card>

      <div className="space-y-4">
        <Card tone="sand" className="space-y-3">
          <div className="flex items-center gap-2">
            <Sprout className="h-5 w-5 text-secondary" aria-hidden="true" />
            <h2 className="font-serif text-xl font-semibold text-ink">
              {t('experience.gardenProgressTitle')}
            </h2>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-medium text-ink">
              <span>{t('experience.gardenBloomTarget')}</span>
              <span>{Math.min(garden.waterDrops, 7)}/7</span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full border border-border-subtle bg-surface">
              <div
                className="h-full bg-primary transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          <ul className="space-y-2 pt-2 text-sm text-ink">
            <li className="flex items-start gap-2">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span>{t('experience.gardenStage1Desc')}</span>
            </li>
            <li className="flex items-start gap-2">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span>{t('experience.gardenStage2Desc')}</span>
            </li>
            <li className="flex items-start gap-2">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span>{t('experience.gardenStage3Desc')}</span>
            </li>
          </ul>
        </Card>

        <Card tone="surface" className="space-y-2">
          <h3 className="font-serif text-base font-semibold text-ink">
            {t('experience.gardenHowToTitle')}
          </h3>
          <p className="text-sm leading-relaxed text-muted">{t('experience.gardenHowToDesc')}</p>
        </Card>
      </div>
    </div>
  );
}
