import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronDown, MessageSquareQuote, Tag as TagIcon } from 'lucide-react';
import { cbtChipsEn } from '@/content/en/cbtChips';
import { cbtChipsVi } from '@/content/vi/cbtChips';
import type { AppLanguage } from '@/types/domain';

export interface PromptChipsBarProps {
  mode: 'context' | 'thought-starter';
  currentText: string;
  onSelectText: (nextText: string) => void;
  lang: AppLanguage;
}

export function PromptChipsBar({
  mode,
  currentText,
  onSelectText,
  lang,
}: PromptChipsBarProps) {
  const { t } = useTranslation();
  const bundle = lang === 'en' ? cbtChipsEn : cbtChipsVi;
  const groups = mode === 'context' ? bundle.contextChipGroups : bundle.thoughtStarterGroups;

  const [expanded, setExpanded] = useState(true);
  const [activeGroupId, setActiveGroupId] = useState(groups[0]?.id ?? '');

  const currentGroup = groups.find((g) => g.id === activeGroupId) ?? groups[0]!;

  const handlePickChip = (chip: string) => {
    const trimmed = currentText.trim();
    if (mode === 'context') {
      if (!trimmed) {
        onSelectText(chip);
        return;
      }
      if (trimmed.includes(chip)) return;
      onSelectText(`${trimmed} — ${chip}`);
      return;
    }

    // Thought starter replaces empty or appends on new line
    if (!trimmed) {
      onSelectText(`${chip.replace(/\.\.\.$/, '')} `);
      return;
    }
    if (trimmed.includes(chip.replace(/\.\.\.$/, ''))) return;
    onSelectText(`${trimmed}\n${chip.replace(/\.\.\.$/, '')} `);
  };

  return (
    <div className="space-y-2.5 rounded-sm border border-border-subtle bg-paper p-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink">
          {mode === 'context' ? (
            <TagIcon className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
          ) : (
            <MessageSquareQuote className="h-3.5 w-3.5 text-secondary" aria-hidden="true" />
          )}
          <span>
            {mode === 'context'
              ? t('exercises.contextChipsTitle')
              : t('exercises.thoughtStartersTitle')}
          </span>
        </span>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="inline-flex min-h-[44px] cursor-pointer items-center gap-1 rounded-sm px-2.5 text-xs font-medium text-primary hover:bg-sand"
        >
          <span>{expanded ? t('common.hideChips') : t('common.showChips')}</span>
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform ${expanded ? 'rotate-180' : ''}`}
            aria-hidden="true"
          />
        </button>
      </div>

      {expanded && (
        <div className="space-y-2.5">
          <div className="flex flex-wrap gap-1.5">
            {groups.map((group) => {
              const active = group.id === currentGroup.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setActiveGroupId(group.id)}
                  className={[
                    'inline-flex min-h-[44px] cursor-pointer items-center rounded-sm border px-3 py-1.5 text-[11px] font-semibold transition-colors',
                    active
                      ? 'border-primary bg-primary text-white'
                      : 'border-border-subtle bg-surface text-muted hover:text-ink',
                  ].join(' ')}
                >
                  {group.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-nowrap gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
            {currentGroup.chips.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => handlePickChip(chip)}
                className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center rounded-full border border-border-subtle bg-surface px-3.5 py-1.5 text-left text-xs font-medium text-ink transition-colors hover:border-primary hover:bg-primary-soft sm:shrink"
              >
                {chip}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
