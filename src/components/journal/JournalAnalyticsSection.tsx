import { useTranslation } from 'react-i18next';
import { Award, MailOpen, PieChart, TrendingDown } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Tag } from '@/components/ui/Tag';
import type { AppLanguage, ExerciseEntry, MoodCheckin } from '@/types/domain';
import {
  buildWeeklyInsightLetter,
  computePlutchikDistribution,
  computeStressReductionDelta,
  computeTopDistortions,
} from '@/utils/journalAnalytics';

export interface JournalAnalyticsSectionProps {
  checkins: MoodCheckin[];
  exercises: ExerciseEntry[];
  waterDrops: number;
  lang: AppLanguage;
}

export function JournalAnalyticsSection({
  checkins,
  exercises,
  waterDrops,
  lang,
}: JournalAnalyticsSectionProps) {
  const { t } = useTranslation();

  const delta = computeStressReductionDelta(exercises);
  const distribution = computePlutchikDistribution(checkins, lang);
  const topDistortions = computeTopDistortions(exercises, lang);
  const letter = buildWeeklyInsightLetter(checkins, exercises, waterDrops, lang);

  return (
    <section aria-label={t('journal.analyticsHeading')} className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-2">
        {/* 1. Stress Reduction Delta + SVG Paired Bar Chart */}
        <Card tone="surface" className="print-card space-y-4">
          <div className="flex items-start justify-between gap-2">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <TrendingDown className="h-5 w-5 text-primary" aria-hidden="true" />
                <h2 className="font-serif text-xl font-semibold text-ink">
                  {t('journal.deltaTitle')}
                </h2>
              </div>
              <p className="text-xs text-muted">{t('journal.deltaSubtitle')}</p>
            </div>
            {delta.pairCount > 0 && (
              <Tag tone={delta.avgReductionPercent > 0 ? 'secondary' : 'neutral'}>
                {delta.avgReductionPercent >= 0
                  ? t('journal.deltaBadge', { percent: delta.avgReductionPercent })
                  : t('journal.deltaSteadyBadge')}
              </Tag>
            )}
          </div>

          {delta.pairCount === 0 ? (
            <p className="rounded-sm border border-dashed border-border-subtle bg-paper p-4 text-sm text-muted">
              {t('journal.deltaEmpty')}
            </p>
          ) : (
            <div className="space-y-3">
              <p className="text-sm font-medium text-ink">
                {t('journal.deltaHeadline', {
                  percent: Math.max(0, delta.avgReductionPercent),
                  before: delta.avgBefore,
                  after: delta.avgAfter,
                })}
              </p>

              {/* SVG Paired Bar Chart (Before vs After) */}
              <div className="overflow-x-auto">
                <svg
                  viewBox="0 0 360 150"
                  className="mx-auto block w-full max-w-md"
                  role="img"
                  aria-label={t('journal.deltaChartAria')}
                >
                  {[1, 2, 3, 4, 5].map((lvl) => {
                    const y = 120 - lvl * 20;
                    return (
                      <line
                        key={lvl}
                        x1="28"
                        y1={y}
                        x2="346"
                        y2={y}
                        stroke="#E3EAFA"
                        strokeWidth="1"
                      />
                    );
                  })}
                  <line x1="28" y1="120" x2="346" y2="120" stroke="#4C7CDC" strokeWidth="1.2" />

                  {delta.points.map((pt, idx) => {
                    const groupX = 42 + idx * 52;
                    const beforeH = pt.before * 20;
                    const afterH = pt.after * 20;
                    return (
                      <g key={pt.id}>
                        <rect
                          x={groupX}
                          y={120 - beforeH}
                          width="14"
                          height={beforeH}
                          rx="3"
                          fill="#E07A5F"
                        />
                        <rect
                          x={groupX + 18}
                          y={120 - afterH}
                          width="14"
                          height={afterH}
                          rx="3"
                          fill="#6F876B"
                          stroke="#8A9A86"
                          strokeWidth="0.8"
                        />
                        <text
                          x={groupX + 16}
                          y="138"
                          textAnchor="middle"
                          fontSize="10.5"
                          fill="#43507A"
                        >
                          {pt.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-sm bg-[#E07A5F]" aria-hidden="true" />
                  <span>{t('journal.deltaLegendBefore')}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-sm border border-[#8A9A86] bg-[#6F876B]" aria-hidden="true" />
                  <span>{t('journal.deltaLegendAfter')}</span>
                </span>
              </div>
            </div>
          )}
        </Card>

        {/* 2. Plutchik Distribution & Top 3 Distortions */}
        <Card tone="surface" className="print-card space-y-4">
          <div className="flex items-center gap-2">
            <PieChart className="h-5 w-5 text-secondary" aria-hidden="true" />
            <h2 className="font-serif text-xl font-semibold text-ink">
              {t('journal.patternsTitle')}
            </h2>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">
              {t('journal.plutchikBreakdownLabel')}
            </p>
            {distribution.length === 0 ? (
              <p className="text-xs text-muted">{t('journal.plutchikBreakdownEmpty')}</p>
            ) : (
              <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
                {/* SVG Donut Chart of all Plutchik emotion shares */}
                <svg
                  viewBox="0 0 112 112"
                  className="h-28 w-28 shrink-0"
                  role="img"
                  aria-label={t('journal.plutchikDonutAria')}
                >
                  {(() => {
                    const r = 40;
                    const circumference = 2 * Math.PI * r;
                    const total = distribution.reduce((s, d) => s + d.count, 0);
                    let accumulated = 0;
                    return distribution.map((item) => {
                      const fraction = total > 0 ? item.count / total : 0;
                      const dash = fraction * circumference;
                      const offset = -accumulated * circumference;
                      accumulated += fraction;
                      return (
                        <circle
                          key={item.branch}
                          cx="56"
                          cy="56"
                          r={r}
                          fill="none"
                          stroke={item.colorHex}
                          strokeWidth="18"
                          strokeDasharray={`${dash.toFixed(2)} ${circumference.toFixed(2)}`}
                          strokeDashoffset={offset.toFixed(2)}
                          transform="rotate(-90 56 56)"
                        />
                      );
                    });
                  })()}
                  <circle cx="56" cy="56" r="28" fill="#FFFFFF" />
                  <text
                    x="56"
                    y="56"
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize="11"
                    fontWeight="700"
                    fill="#111D67"
                  >
                    {checkins.length}
                  </text>
                </svg>

                <div className="w-full flex-1 space-y-1.5">
                  {distribution.map((item) => (
                    <div key={item.branch} className="space-y-1">
                      <div className="flex justify-between text-xs font-medium text-ink">
                        <span className="inline-flex items-center gap-1.5">
                          <span
                            className="h-2.5 w-2.5 rounded-full border border-ink/20"
                            style={{ backgroundColor: item.colorHex }}
                            aria-hidden="true"
                          />
                          <span>{item.label}</span>
                        </span>
                        <span>
                          {item.percent}% ({item.count})
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-sand">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${item.percent}%`, backgroundColor: item.colorHex }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="space-y-2 border-t border-border-subtle pt-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">
              {t('journal.top3DistortionsTitle')}
            </p>
            {topDistortions.length === 0 ? (
              <p className="text-xs text-muted">{t('journal.top3DistortionsEmpty')}</p>
            ) : (
              <>
                <ul className="space-y-2">
                  {topDistortions.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between gap-2 rounded-sm border border-border-subtle bg-paper px-3 py-2 text-xs"
                    >
                      <span className="inline-flex items-center gap-2 font-semibold text-ink">
                        <Award className="h-4 w-4 text-primary" aria-hidden="true" />
                        <span>
                          #{item.rank} {item.name}
                        </span>
                      </span>
                      <Tag tone="neutral">
                        {t('journal.occurrenceCount', { count: item.count })}
                      </Tag>
                    </li>
                  ))}
                </ul>
                <p className="text-xs italic text-muted">{t('journal.top3Reassurance')}</p>
              </>
            )}
          </div>
        </Card>
      </div>

      {/* 3. Weekly Insight Letter (100% client-side) */}
      <Card tone="sand" className="print-card space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <MailOpen className="h-5 w-5 text-primary" aria-hidden="true" />
            <h2 className="font-serif text-xl font-semibold text-ink">
              {t('journal.weeklyLetterTitle')}
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-sm border border-border-subtle bg-surface px-2.5 py-1 text-xs font-medium text-ink">
            <span
              className="h-3 w-3 rounded-full border border-ink/20"
              style={{ backgroundColor: letter.dominantColorHex }}
              aria-hidden="true"
            />
            <span>
              {letter.dominantColorName} ({letter.dominantBranchLabel})
            </span>
          </span>
        </div>

        <p className="text-sm leading-relaxed text-ink">
          {t('journal.weeklyLetterBody', {
            range: letter.dateRangeLabel,
            exercises: letter.exerciseCount,
            checkins: letter.checkinCount,
            drops: letter.waterDrops,
            color: letter.dominantColorName,
            emotion: letter.dominantBranchLabel,
          })}
        </p>

        {letter.favoriteBalancedThought && (
          <blockquote className="rounded-sm border-l-4 border-primary bg-surface px-4 py-2.5 text-sm italic text-ink">
            “{letter.favoriteBalancedThought}”
          </blockquote>
        )}
      </Card>
    </section>
  );
}
