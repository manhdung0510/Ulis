import { useTranslation } from 'react-i18next';
import { Lightbulb } from 'lucide-react';
import { cbtChipsEn } from '@/content/en/cbtChips';
import { cbtChipsVi } from '@/content/vi/cbtChips';
import type { AppLanguage } from '@/types/domain';

export interface ReframingFramesProps {
  currentText: string;
  onInsertStarter: (nextText: string) => void;
  lang: AppLanguage;
}

const FRAME_DOT_COLORS: Record<'sage' | 'cobalt' | 'amber', string> = {
  sage: '#2F855A',
  cobalt: '#2344DC',
  amber: '#D97706',
};

export function ReframingFrames({ currentText, onInsertStarter, lang }: ReframingFramesProps) {
  const { t } = useTranslation();
  const frames = (lang === 'en' ? cbtChipsEn : cbtChipsVi).reframingFrames;

  const handleClickFrame = (starter: string) => {
    const trimmed = currentText.trim();
    if (!trimmed) {
      onInsertStarter(starter);
      return;
    }
    if (trimmed.includes(starter.trim())) {
      return;
    }
    onInsertStarter(`${trimmed}\n${starter}`);
  };

  return (
    <div className="space-y-2.5 rounded-sm border border-border-subtle bg-paper p-3.5">
      <div className="flex items-center gap-1.5 text-xs font-semibold text-ink">
        <Lightbulb className="h-4 w-4 text-primary" aria-hidden="true" />
        <span>{t('exercises.reframingFramesTitle')}</span>
      </div>
      <div className="grid gap-2 sm:grid-cols-3">
        {frames.map((frame) => (
          <button
            key={frame.id}
            type="button"
            onClick={() => handleClickFrame(frame.starter)}
            className="flex min-h-[44px] cursor-pointer flex-col items-start justify-center gap-1 rounded-sm border border-border-strong bg-surface px-3 py-2.5 text-left transition-colors hover:border-primary hover:bg-primary-soft"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink">
              <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true" className="shrink-0">
                <circle cx="5" cy="5" r="4.5" fill={FRAME_DOT_COLORS[frame.tone]} />
              </svg>
              <span>{frame.label}</span>
            </span>
            <span className="text-[11px] leading-snug text-muted">
              &ldquo;{frame.starter.trim()}...&rdquo;
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
