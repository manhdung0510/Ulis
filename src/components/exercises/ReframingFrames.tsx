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
    <div className="space-y-2 rounded-sm border border-border-subtle bg-paper p-3.5">
      <div className="flex items-center gap-1.5 text-xs font-semibold text-ink">
        <Lightbulb className="h-4 w-4 text-primary" aria-hidden="true" />
        <span>{t('exercises.reframingFramesTitle')}</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {frames.map((frame) => (
          <button
            key={frame.id}
            type="button"
            onClick={() => handleClickFrame(frame.starter)}
            className="inline-flex min-h-[44px] cursor-pointer items-center rounded-sm border border-border-strong bg-surface px-3 py-2 text-left text-xs font-medium text-ink transition-colors hover:border-primary hover:bg-primary-soft"
          >
            {frame.label}
          </button>
        ))}
      </div>
    </div>
  );
}
