import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CalendarDays, Check } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { TextArea } from '@/components/ui/TextArea';
import { useToast } from '@/components/ui/useToast';
import { coloringTemplatesEn } from '@/content/en/coloringTemplates';
import { coloringTemplatesVi } from '@/content/vi/coloringTemplates';
import { experienceService, resolveColorHexForBranch } from '@/services/experienceService';
import type { AppLanguage, MonthlyColorLog, MoodCheckin } from '@/types/domain';
import { getDateKeyInAppTz } from '@/utils/date';
import { mapLegacyEmotionToPlutchik } from '@/utils/plutchik';

export interface MonthlyColorGridProps {
  checkins: MoodCheckin[];
  lang: AppLanguage;
}

export function MonthlyColorGrid({ checkins, lang }: MonthlyColorGridProps) {
  const { t } = useTranslation();
  const { showToast } = useToast();
  const palette = (lang === 'en' ? coloringTemplatesEn : coloringTemplatesVi).palette;
  const monthKey = getDateKeyInAppTz().slice(0, 7);

  const [selectedColor, setSelectedColor] = useState<string>(palette[0]!.colorHex);
  const [log, setLog] = useState<MonthlyColorLog>(() =>
    experienceService.getMonthlyColorLog(monthKey)
  );
  const [noteInput, setNoteInput] = useState(log.memorableNote ?? '');
  const [savingNote, setSavingNote] = useState(false);

  useEffect(() => {
    const sync = () => {
      const nextLog = experienceService.getMonthlyColorLog(monthKey);
      setLog(nextLog);
      setNoteInput(nextLog.memorableNote ?? '');
    };
    sync();
    window.addEventListener('hoa:data-reset', sync);
    return () => window.removeEventListener('hoa:data-reset', sync);
  }, [monthKey]);

  const checkinColorByDay = new Map<number, string>();
  for (const item of checkins) {
    if (item.dateKey.startsWith(monthKey)) {
      const dayNum = Number.parseInt(item.dateKey.slice(8, 10), 10);
      if (!Number.isNaN(dayNum)) {
        const branch =
          item.plutchik?.primaryBranch ??
          mapLegacyEmotionToPlutchik(item.emotion, item.intensity).primaryBranch;
        checkinColorByDay.set(dayNum, resolveColorHexForBranch(branch));
      }
    }
  }

  const handleTapDay = async (day: number) => {
    const current = log.dayColors[day];
    const nextColor = current === selectedColor ? '' : selectedColor;
    const updated = await experienceService.setMonthlyDayColor(monthKey, day, nextColor);
    setLog(updated);
  };

  const handleSaveNote = async () => {
    setSavingNote(true);
    try {
      const updated = await experienceService.setMonthlyMemorableNote(monthKey, noteInput);
      setLog(updated);
      showToast(t('journal.monthlyNoteSavedToast'));
    } finally {
      setSavingNote(false);
    }
  };

  return (
    <Card tone="surface" className="print-card space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <CalendarDays className="h-5 w-5 text-primary" aria-hidden="true" />
            <h2 className="font-serif text-xl font-semibold text-ink">
              {t('journal.monthlyGridTitle', { month: monthKey })}
            </h2>
          </div>
          <p className="text-xs text-muted">{t('journal.monthlyGridSubtitle')}</p>
        </div>
      </div>

      {/* Color picker strip for tapping days */}
      <div className="no-print flex flex-wrap gap-1.5" role="group" aria-label={t('experience.paletteTitle')}>
        {palette.map((item) => {
          const active = selectedColor === item.colorHex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedColor(item.colorHex)}
              aria-pressed={active}
              className={[
                'inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-sm border px-2.5 text-xs font-medium transition-colors',
                active
                  ? 'border-ink bg-primary-soft text-ink ring-1 ring-primary'
                  : 'border-border-subtle bg-paper text-ink hover:border-border-strong',
              ].join(' ')}
            >
              <span
                className="flex h-4 w-4 items-center justify-center rounded-full border border-ink/20"
                style={{ backgroundColor: item.colorHex }}
              >
                {active && <Check className="h-2.5 w-2.5 text-ink" aria-hidden="true" />}
              </span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* 31-day grid (matching physical handbook p.62–67) */}
      <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
        {Array.from({ length: 31 }, (_, idx) => {
          const day = idx + 1;
          const color = log.dayColors[day] ?? checkinColorByDay.get(day) ?? '';
          return (
            <button
              key={day}
              type="button"
              onClick={() => void handleTapDay(day)}
              aria-label={t('journal.monthlyDayAria', { day })}
              className="flex min-h-[44px] cursor-pointer flex-col items-center justify-center rounded-sm border border-border-strong/60 text-xs font-semibold text-ink transition-transform hover:scale-[1.03]"
              style={{
                backgroundColor: color || '#FFFFFF',
              }}
            >
              <span className="rounded-sm bg-surface/80 px-1.5 py-0.5 text-[11px] text-ink">
                {day}
              </span>
            </button>
          );
        })}
      </div>

      <div className="space-y-2 border-t border-border-subtle pt-3">
        <TextArea
          label={t('journal.monthlyMemoryLabel')}
          placeholder={t('journal.monthlyMemoryPlaceholder')}
          value={noteInput}
          onChange={(e) => setNoteInput(e.target.value)}
          maxLength={280}
          rows={2}
          showSupportHint={false}
        />
        <div className="no-print flex justify-end">
          <Button variant="secondary" onClick={handleSaveNote} loading={savingNote}>
            {t('journal.monthlyMemorySaveBtn')}
          </Button>
        </div>
      </div>
    </Card>
  );
}
