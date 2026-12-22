import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Check, Compass, HelpCircle, Sparkles } from 'lucide-react';
import { Tabs, type TabItem } from '@/components/ui/Tabs';
import { Tag } from '@/components/ui/Tag';
import { distortionsEn } from '@/content/en/distortions';
import { distortionsVi, type DistortionCategoryId } from '@/content/vi/distortions';
import type { AppLanguage } from '@/types/domain';
import { matchDistortionsByKeywords } from '@/utils/keywordMatcher';
import { DistortionUnsureWizard } from './DistortionUnsureWizard';

export interface DistortionPicker4TabsProps {
  mode: 'single' | 'multi';
  selectedIds: string[];
  onChange: (nextIds: string[]) => void;
  thoughtText?: string;
  lang: AppLanguage;
  error?: string;
}

export function DistortionPicker4Tabs({
  mode,
  selectedIds,
  onChange,
  thoughtText = '',
  lang,
  error,
}: DistortionPicker4TabsProps) {
  const { t } = useTranslation();
  const isEn = lang === 'en';
  const bundle = isEn ? distortionsEn : distortionsVi;

  const [activeCategory, setActiveCategory] = useState<DistortionCategoryId>('self-criticism');
  const [expandedDetailId, setExpandedDetailId] = useState<string | null>(null);
  const [wizardOpen, setWizardOpen] = useState(false);

  const keywordMatches = useMemo(
    () => matchDistortionsByKeywords(thoughtText),
    [thoughtText]
  );

  const categoryTabs: TabItem<DistortionCategoryId>[] = bundle.categories.map((cat) => ({
    id: cat.id,
    label: cat.label,
  }));

  const categoryItems = bundle.items.filter((item) => item.categoryId === activeCategory);
  const activeMeta = bundle.categories.find((c) => c.id === activeCategory);

  const handleToggleItem = (id: string) => {
    if (mode === 'single') {
      onChange([id]);
      return;
    }
    const clean = selectedIds.filter((item) => item !== 'unsure');
    if (clean.includes(id)) {
      onChange(clean.filter((item) => item !== id));
    } else {
      onChange([...clean, id]);
    }
  };

  const handleApplyWizard = (suggestedIds: string[]) => {
    if (mode === 'single') {
      if (suggestedIds[0]) {
        onChange([suggestedIds[0]]);
        const found = bundle.items.find((d) => d.id === suggestedIds[0]);
        if (found) setActiveCategory(found.categoryId);
      }
      return;
    }
    const clean = selectedIds.filter((item) => item !== 'unsure');
    onChange(Array.from(new Set([...clean, ...suggestedIds])));
    const first = bundle.items.find((d) => d.id === suggestedIds[0]);
    if (first) setActiveCategory(first.categoryId);
  };

  return (
    <div className="space-y-4">
      {/* Local deterministic keyword suggestion banner */}
      {keywordMatches.length > 0 && (
        <div
          role="note"
          className="space-y-2 rounded-sm border border-primary/40 bg-primary-soft/80 p-3.5 text-sm text-ink"
        >
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <p className="text-xs font-semibold uppercase tracking-wide text-primary">
              {t('exercises.keywordMatchBannerTitle')}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {keywordMatches.map((match) => {
              const item = bundle.items.find((d) => d.id === match.distortionId);
              if (!item) return null;
              const isSelected = selectedIds.includes(item.id);
              return (
                <div
                  key={item.id}
                  className="flex flex-1 min-w-[220px] items-center justify-between gap-2 rounded-sm border border-border-subtle bg-surface px-3 py-2"
                >
                  <div className="space-y-0.5">
                    <p className="text-xs font-semibold text-ink">{item.name}</p>
                    <p className="text-[11px] text-muted">
                      {isEn ? match.reasonEn : match.reasonVi}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      handleToggleItem(item.id);
                      setActiveCategory(item.categoryId);
                    }}
                    className={[
                      'inline-flex min-h-[44px] shrink-0 cursor-pointer items-center rounded-sm border px-2.5 text-xs font-semibold transition-colors',
                      isSelected
                        ? 'border-primary bg-primary text-white'
                        : 'border-primary/40 bg-primary-soft text-primary hover:bg-primary hover:text-white',
                    ].join(' ')}
                  >
                    {isSelected ? t('exercises.selectedChipLabel') : t('exercises.applySuggestion')}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 4 Category Tabs */}
      <Tabs
        items={categoryTabs}
        activeId={activeCategory}
        onChange={setActiveCategory}
        ariaLabel={t('exercises.distortionListTitle')}
      />

      {activeMeta && <p className="text-xs text-muted">{activeMeta.subtitle}</p>}

      {/* 3 Minimal Cards in current tab */}
      <div className="grid gap-3 md:grid-cols-3">
        {categoryItems.map((item) => {
          const isSelected = selectedIds.includes(item.id);
          const isExpanded = expandedDetailId === item.id;
          return (
            <div
              key={item.id}
              className={[
                'flex flex-col justify-between gap-3 rounded-sm border p-3.5 transition-colors',
                isSelected
                  ? 'border-primary bg-primary-soft/65 shadow-soft'
                  : 'border-border-subtle bg-paper',
              ].join(' ')}
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-serif text-base font-semibold text-ink">{item.name}</h3>
                  <button
                    type="button"
                    onClick={() => setExpandedDetailId(isExpanded ? null : item.id)}
                    aria-expanded={isExpanded}
                    aria-label={t('exercises.toggleDistortionHelp', { name: item.name })}
                    className="inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-sm border border-border-subtle bg-surface text-primary transition-colors hover:border-border-strong hover:bg-sand"
                  >
                    <HelpCircle className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <p className="text-xs italic leading-relaxed text-muted">{item.example}</p>

                {isExpanded && (
                  <div className="space-y-1.5 rounded-sm border border-border-subtle bg-surface p-2.5 text-xs">
                    <p className="text-ink">{item.description}</p>
                    <p className="font-medium text-primary">{item.promptQuestion}</p>
                    {item.tip && (
                      <p className="text-muted">
                        <span className="font-semibold text-ink">
                          {t('exercises.distortionTipLabel')}:{' '}
                        </span>
                        {item.tip}
                      </p>
                    )}
                    <p className="text-[11px] text-muted">{item.pageRef}</p>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => handleToggleItem(item.id)}
                aria-pressed={isSelected}
                className={[
                  'inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-sm border px-3 py-2 text-xs font-semibold transition-colors',
                  isSelected
                    ? 'border-primary bg-primary text-white'
                    : 'border-border-strong bg-surface text-ink hover:bg-sand',
                ].join(' ')}
              >
                {isSelected && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                <span>
                  {isSelected ? t('exercises.selectedPatternBtn') : t('exercises.choosePatternBtn')}
                </span>
              </button>
            </div>
          );
        })}
      </div>

      {/* Selected summary tags + "Mình chưa chắc" Wizard trigger */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-sm border border-border-subtle bg-sand/70 p-3.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-medium text-muted">{t('exercises.chosenSoFar')}:</span>
          {selectedIds.length === 0 ? (
            <span className="text-xs text-muted">{t('exercises.noneChosenYet')}</span>
          ) : (
            selectedIds.map((id) => {
              const found = bundle.items.find((d) => d.id === id);
              const label = id === 'unsure' ? t('exercises.unsureOption') : found?.name ?? id;
              return (
                <Tag key={id} tone="primary">
                  {label}
                </Tag>
              );
            })
          )}
        </div>

        <button
          type="button"
          onClick={() => setWizardOpen(true)}
          className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-sm border border-border-strong bg-surface px-3.5 py-2 text-xs font-semibold text-ink shadow-soft transition-colors hover:bg-primary-soft"
        >
          <Compass className="h-4 w-4 text-primary" aria-hidden="true" />
          <span>{t('exercises.openWizardBtn')}</span>
        </button>
      </div>

      {error && (
        <p role="status" aria-live="polite" className="text-sm text-primary">
          {error}
        </p>
      )}

      <DistortionUnsureWizard
        open={wizardOpen}
        onClose={() => setWizardOpen(false)}
        onApply={handleApplyWizard}
        mode={mode}
        lang={lang}
      />
    </div>
  );
}
