import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Heart, Palette, Plus, X } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { buttonClasses } from '@/components/ui/buttonStyles';
import { Tag } from '@/components/ui/Tag';
import { TextArea } from '@/components/ui/TextArea';
import { useToast } from '@/components/ui/useToast';
import { mosaicContentEn } from '@/content/en/mosaic';
import { mosaicContentVi } from '@/content/vi/mosaic';
import { mosaicService } from '@/services/mosaicService';
import type { AppLanguage, PeerColorTile } from '@/types/domain';

export function PeerColorMosaic() {
  const { t, i18n } = useTranslation();
  const { showToast } = useToast();
  const lang: AppLanguage = i18n.language === 'en' ? 'en' : 'vi';
  const bundle = lang === 'en' ? mosaicContentEn : mosaicContentVi;

  const [tiles, setTiles] = useState<PeerColorTile[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [huggedIds, setHuggedIds] = useState<string[]>(() => mosaicService.getHuggedIds());
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedPresetId, setSelectedPresetId] = useState(bundle.presets[0]?.id ?? 'joy');
  const [messageInput, setMessageInput] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const loadTiles = useCallback(async () => {
    const loaded = await mosaicService.getTiles(lang);
    setTiles(loaded);
    setHuggedIds(mosaicService.getHuggedIds());
    setSelectedId((prev) => prev ?? loaded[0]?.id ?? null);
  }, [lang]);

  useEffect(() => {
    void loadTiles();
    const handleReset = () => {
      void loadTiles();
    };
    window.addEventListener('hoa:data-reset', handleReset);
    return () => {
      window.removeEventListener('hoa:data-reset', handleReset);
    };
  }, [loadTiles]);

  const activeTile = tiles.find((item) => item.id === selectedId) ?? tiles[0] ?? null;
  const activePreset =
    bundle.presets.find((item) => item.id === selectedPresetId) ?? bundle.presets[0]!;

  const handleSendHug = async (tileId: string) => {
    const res = await mosaicService.sendHug(tileId);
    if (res.alreadyHugged) {
      showToast(t('home.mosaicAlreadyHuggedToast'));
      return;
    }
    if (res.tile) {
      setTiles((prev) =>
        prev.map((item) => (item.id === tileId ? { ...item, hugs: res.tile!.hugs } : item))
      );
      setHuggedIds((prev) => [...prev, tileId]);
      showToast(t('home.mosaicHugSentToast'));
    }
  };

  const handleAddTile = async (event: FormEvent) => {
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
      setTiles((prev) => [created, ...prev]);
      setSelectedId(created.id);
      setMessageInput('');
      setIsFormOpen(false);
      showToast(t('home.mosaicAddedToast'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section aria-labelledby="mosaic-heading" className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 id="mosaic-heading" className="font-serif text-2xl font-semibold text-ink">
              {t('home.mosaicTitle')}
            </h2>
            <Tag tone="primary">{t('home.mosaicTag')}</Tag>
          </div>
          <p className="max-w-2xl text-sm text-muted">{t('home.mosaicSubtitle')}</p>
        </div>

        <button
          type="button"
          onClick={() => {
            setIsFormOpen((prev) => !prev);
            setFormError(null);
          }}
          className={buttonClasses(isFormOpen ? 'quiet' : 'secondary')}
        >
          {isFormOpen ? (
            <>
              <X className="h-4 w-4" aria-hidden="true" />
              <span>{t('common.close')}</span>
            </>
          ) : (
            <>
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>{t('home.mosaicAddButton')}</span>
            </>
          )}
        </button>
      </div>

      {isFormOpen && (
        <Card tone="surface" className="space-y-4 border-border-strong/50">
          <form onSubmit={handleAddTile} className="space-y-4">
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
              <button
                type="submit"
                disabled={submitting}
                className={buttonClasses('primary')}
              >
                <Palette className="h-4 w-4" aria-hidden="true" />
                <span>{t('home.mosaicSubmitButton')}</span>
              </button>
            </div>
          </form>
        </Card>
      )}

      <Card tone="surface" className="space-y-4">
        <div
          role="list"
          aria-label={t('home.mosaicWallAriaLabel')}
          className="grid grid-cols-4 gap-2.5 sm:grid-cols-8 sm:gap-3"
        >
          {tiles.map((tile) => {
            const isSelected = activeTile?.id === tile.id;
            return (
              <div key={tile.id} role="listitem">
                <button
                  type="button"
                  onMouseEnter={() => setSelectedId(tile.id)}
                  onFocus={() => setSelectedId(tile.id)}
                  onClick={() => setSelectedId(tile.id)}
                  aria-label={`${tile.emotionLabel}: ${tile.message}`}
                  aria-pressed={isSelected}
                  className={[
                    'group relative flex min-h-[52px] w-full cursor-pointer items-end justify-between rounded-sm border p-2 text-left transition-transform duration-150 focus-visible:scale-[1.02]',
                    isSelected
                      ? 'scale-[1.03] border-ink ring-2 ring-primary ring-offset-2'
                      : 'border-ink/15 hover:scale-[1.02]',
                  ].join(' ')}
                  style={{ backgroundColor: tile.colorHex }}
                >
                  <span className="rounded-sm bg-surface/90 px-1.5 py-0.5 text-[10px] font-semibold text-ink shadow-soft">
                    {tile.hugs}
                  </span>
                </button>
              </div>
            );
          })}
        </div>

        {activeTile && (
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-sm border border-border-subtle bg-paper p-4">
            <div className="flex min-w-0 flex-1 items-start gap-3">
              <span
                className="mt-1 h-5 w-5 shrink-0 rounded-full border border-ink/20"
                style={{ backgroundColor: activeTile.colorHex }}
                aria-hidden="true"
              />
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                  {activeTile.emotionLabel}
                </p>
                <p className="text-sm leading-relaxed text-ink">“{activeTile.message}”</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => void handleSendHug(activeTile.id)}
              className={buttonClasses(
                huggedIds.includes(activeTile.id) ? 'quiet' : 'secondary',
                'shrink-0'
              )}
            >
              <Heart
                className={`h-4 w-4 ${huggedIds.includes(activeTile.id) ? 'fill-primary text-primary' : 'text-primary'}`}
                aria-hidden="true"
              />
              <span>
                {t('home.mosaicHugButton')} ({activeTile.hugs})
              </span>
            </button>
          </div>
        )}

        <p className="text-xs leading-relaxed text-muted">{t('home.mosaicLocalNotice')}</p>
      </Card>
    </section>
  );
}
