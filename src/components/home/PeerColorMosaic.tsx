import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Heart, Plus, X } from 'lucide-react';
import { MosaicTileComposer } from '@/components/home/MosaicTileComposer';
import { Card } from '@/components/ui/Card';
import { buttonClasses } from '@/components/ui/buttonStyles';
import { Tag } from '@/components/ui/Tag';
import { useToast } from '@/components/ui/useToast';
import { mosaicService } from '@/services/mosaicService';
import type { AppLanguage, PeerColorTile } from '@/types/domain';

function getPopoverPositionClass(index: number): string {
  const col = index % 8;
  if (col <= 1) return 'left-0';
  if (col >= 6) return 'right-0';
  return 'left-1/2 -translate-x-1/2';
}

export function PeerColorMosaic() {
  const { t, i18n } = useTranslation();
  const { showToast } = useToast();
  const lang: AppLanguage = i18n.language === 'en' ? 'en' : 'vi';

  const [tiles, setTiles] = useState<PeerColorTile[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [huggedIds, setHuggedIds] = useState<string[]>(() => mosaicService.getHuggedIds());
  const [isFormOpen, setIsFormOpen] = useState(false);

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

  return (
    <section aria-labelledby="mosaic-heading" className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 id="mosaic-heading" className="font-serif text-2xl font-semibold text-ink">
              {t('home.mosaicTitle')}
            </h2>
            <Tag tone="primary">{t('home.mosaicTag')}</Tag>
          </div>
          <p className="text-sm text-muted">{t('home.mosaicSubtitle')}</p>
        </div>

        <button
          type="button"
          onClick={() => setIsFormOpen((prev) => !prev)}
          className={buttonClasses('quiet')}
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
        <Card tone="surface" className="border-border-strong/50">
          <MosaicTileComposer
            onCreated={(created) => {
              setTiles((prev) => [created, ...prev]);
              setSelectedId(created.id);
              setIsFormOpen(false);
            }}
          />
        </Card>
      )}

      <Card tone="surface" className="space-y-4">
        <div
          role="list"
          aria-label={t('home.mosaicWallAriaLabel')}
          className="grid grid-cols-4 gap-2.5 sm:grid-cols-8 sm:gap-3"
        >
          {tiles.map((tile, index) => {
            const isSelected = activeTile?.id === tile.id;
            const isHovered = hoveredId === tile.id;
            const isHugged = huggedIds.includes(tile.id);

            return (
              <div
                key={tile.id}
                role="listitem"
                className="relative"
                onMouseEnter={() => {
                  setHoveredId(tile.id);
                  setSelectedId(tile.id);
                }}
                onMouseLeave={() => {
                  setHoveredId((prev) => (prev === tile.id ? null : prev));
                }}
              >
                <button
                  type="button"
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

                {isHovered && (
                  <div
                    className={[
                      'hidden sm:block absolute bottom-full z-20 pb-2 w-64',
                      getPopoverPositionClass(index),
                    ].join(' ')}
                  >
                    <div className="space-y-2.5 rounded-sm border border-border-strong/50 bg-surface p-3 shadow-card">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-primary">
                          <span
                            className="h-3 w-3 rounded-full border border-ink/20"
                            style={{ backgroundColor: tile.colorHex }}
                            aria-hidden="true"
                          />
                          {tile.emotionLabel}
                        </span>
                        <span className="text-[11px] font-medium text-muted">
                          {tile.hugs}
                        </span>
                      </div>

                      <p className="text-xs leading-relaxed text-ink">“{tile.message}”</p>

                      <button
                        type="button"
                        onClick={() => void handleSendHug(tile.id)}
                        className={buttonClasses(
                          isHugged ? 'quiet' : 'secondary',
                          isHugged
                            ? 'w-full text-xs font-semibold'
                            : 'w-full text-xs !border-border-strong !bg-surface font-semibold shadow-soft hover:!bg-primary-soft'
                        )}
                      >
                        <Heart
                          className={`h-3.5 w-3.5 ${isHugged ? 'fill-primary text-primary' : 'text-ink'}`}
                          aria-hidden="true"
                        />
                        <span>
                          {t('home.mosaicHugButton')} ({tile.hugs})
                        </span>
                      </button>
                    </div>
                  </div>
                )}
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
                huggedIds.includes(activeTile.id)
                  ? 'shrink-0 font-semibold'
                  : 'shrink-0 !border-border-strong !bg-surface font-semibold shadow-soft hover:!bg-primary-soft'
              )}
            >
              <Heart
                className={`h-4 w-4 ${huggedIds.includes(activeTile.id) ? 'fill-primary text-primary' : 'text-ink'}`}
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
