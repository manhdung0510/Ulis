import { useEffect, useState, type FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Palette, Sparkles } from 'lucide-react';
import { buttonClasses } from '@/components/ui/buttonStyles';
import { TextArea } from '@/components/ui/TextArea';
import { useToast } from '@/components/ui/useToast';
import { mosaicContentEn } from '@/content/en/mosaic';
import { mosaicContentVi } from '@/content/vi/mosaic';
import { mosaicService } from '@/services/mosaicService';
import type { AppLanguage, PeerColorTile } from '@/types/domain';

export interface MosaicTileComposerProps {
  defaultPresetId?: string;
  suggestedNote?: string;
  onCreated: (tile: PeerColorTile) => void;
  onCancel?: () => void;
}

export function MosaicTileComposer({
  defaultPresetId,
  suggestedNote,
  onCreated,
  onCancel,
}: MosaicTileComposerProps) {
  const { t, i18n } = useTranslation();
  const { showToast } = useToast();
  const lang: AppLanguage = i18n.language === 'en' ? 'en' : 'vi';
  const bundle = lang === 'en' ? mosaicContentEn : mosaicContentVi;

  const resolvedDefault =
    bundle.presets.find((item) => item.id === defaultPresetId)?.id ??
    bundle.presets[0]?.id ??
    'joy';

  const [selectedPresetId, setSelectedPresetId] = useState(resolvedDefault);
  const [messageInput, setMessageInput] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (defaultPresetId && bundle.presets.some((item) => item.id === defaultPresetId)) {
      setSelectedPresetId(defaultPresetId);
    }
  }, [defaultPresetId, bundle.presets]);

  const activePreset =
    bundle.presets.find((item) => item.id === selectedPresetId) ?? bundle.presets[0]!;

  const trimmedSuggestion = suggestedNote?.trim().slice(0, 160) ?? '';

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const trimmed = messageInput.trim();
    if (trimmed.length < 6) {
      setFormError(t('home.mosaicMinLengthError'));
      return;
    }

    setSubmitting(true);
    setFormError(null);
    try {
      const created = await mosaicService.addTile({
        colorHex: activePreset.colorHex,
        emotionLabel: activePreset.label,
        message: trimmed,
      });
      setMessageInput('');
      showToast(t('home.mosaicAddedToast'));
      onCreated(created);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <p className="text-sm font-medium text-ink">{t('home.mosaicPickColorLabel')}</p>
        <div className="flex flex-wrap gap-2">
          {bundle.presets.map((preset) => {
            const selected = preset.id === activePreset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => setSelectedPresetId(preset.id)}
                aria-pressed={selected}
                className={[
                  'inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-sm border px-3 py-1.5 text-xs font-medium transition-colors',
                  selected
                    ? 'border-primary bg-primary-soft text-primary'
                    : 'border-border-subtle bg-paper text-ink hover:border-border-strong',
                ].join(' ')}
              >
                <span
                  className="h-3.5 w-3.5 rounded-full border border-ink/20"
                  style={{ backgroundColor: preset.colorHex }}
                  aria-hidden="true"
                />
                <span>{preset.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {trimmedSuggestion.length >= 6 && (
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setMessageInput(trimmedSuggestion);
              setFormError(null);
            }}
            className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-sm border border-secondary/40 bg-secondary-soft/60 px-2.5 py-1 text-xs font-medium text-secondary transition-colors hover:bg-secondary-soft"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t('exercises.mosaicUseBalancedBtn')}</span>
          </button>
        </div>
      )}

      <TextArea
        id="mosaic-message-input"
        label={t('home.mosaicMessageLabel')}
        placeholder={t('home.mosaicMessagePlaceholder')}
        value={messageInput}
        onChange={(event) => {
          setMessageInput(event.target.value);
          if (formError) setFormError(null);
        }}
        maxLength={160}
        showSupportHint={false}
        error={formError ?? undefined}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-muted">{t('home.mosaicAnonymousHint')}</p>
        <div className="flex flex-wrap items-center gap-2">
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className={buttonClasses('quiet')}
            >
              {t('common.close')}
            </button>
          )}
          <button
            type="submit"
            disabled={submitting}
            className={buttonClasses('primary')}
          >
            <Palette className="h-4 w-4" aria-hidden="true" />
            <span>{t('home.mosaicSubmitButton')}</span>
          </button>
        </div>
      </div>
    </form>
  );
}
