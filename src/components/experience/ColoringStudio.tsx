import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BookmarkPlus, Check, Download, Eraser, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { TextField } from '@/components/ui/TextField';
import { useToast } from '@/components/ui/useToast';
import { coloringTemplatesEn } from '@/content/en/coloringTemplates';
import { coloringTemplatesVi } from '@/content/vi/coloringTemplates';
import { ColoringSvgTemplate } from '@/components/experience/ColoringSvgTemplate';
import { experienceService, type GardenState } from '@/services/experienceService';
import type { AppLanguage, ColoringTemplateId } from '@/types/domain';
import { exportSvgArtworkTo916Png, formatArtworkTitleDate } from '@/utils/exportArtworkPng';

export interface ColoringStudioProps {
  lang: AppLanguage;
  onGardenChange: (garden: GardenState) => void;
}

export function ColoringStudio({ lang, onGardenChange }: ColoringStudioProps) {
  const { t } = useTranslation();
  const { showToast } = useToast();
  const isEn = lang === 'en';
  const bundle = isEn ? coloringTemplatesEn : coloringTemplatesVi;
  const svgRef = useRef<SVGSVGElement>(null);

  const [templateId, setTemplateId] = useState<ColoringTemplateId>('plutchik-flower');
  const [selectedColor, setSelectedColor] = useState<string>(bundle.palette[0]!.colorHex);
  const [regionColors, setRegionColors] = useState<Record<string, string>>({});
  const [customSliceLabel, setCustomSliceLabel] = useState<string>(
    isEn ? 'My feeling' : 'Cảm xúc của mình'
  );
  const [legendLabels, setLegendLabels] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [exporting, setExporting] = useState(false);

  const activeTemplate =
    bundle.templates.find((item) => item.id === templateId) ?? bundle.templates[0]!;

  const handleSelectTemplate = (nextId: ColoringTemplateId) => {
    setTemplateId(nextId);
    setRegionColors({});
  };

  const handleFillRegion = (regionId: string) => {
    setRegionColors((prev) => ({
      ...prev,
      [regionId]: selectedColor,
    }));
  };

  const handleSaveToJournal = async () => {
    setSaving(true);
    try {
      const dateMeta = formatArtworkTitleDate();
      const customLabels: Record<string, string> = {};
      if (activeTemplate.supportsCustomSliceLabel && customSliceLabel.trim()) {
        customLabels['slice-5'] = customSliceLabel.trim();
      }
      if (activeTemplate.supportsLegendTable) {
        for (const [k, v] of Object.entries(legendLabels)) {
          if (v.trim()) customLabels[k] = v.trim();
        }
      }

      const res = await experienceService.saveArtwork({
        templateId,
        title: `${activeTemplate.name} · ${dateMeta.displayDate}`,
        regionColors,
        ...(Object.keys(customLabels).length > 0 ? { customLabels } : {}),
      });
      onGardenChange(res.garden);
      showToast(t('experience.coloringSavedToast'));
    } finally {
      setSaving(false);
    }
  };

  const handleDownloadPng = async () => {
    if (!svgRef.current) return;
    setExporting(true);
    try {
      const exported = await exportSvgArtworkTo916Png(svgRef.current);
      if (!exported) {
        showToast(t('experience.coloringExportFallbackToast'));
        return;
      }
      const link = document.createElement('a');
      link.href = exported.dataUrl;
      link.download = exported.filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      showToast(t('experience.coloringExportedToast', { title: exported.title }));
    } finally {
      setExporting(false);
    }
  };

  const filledCount = Object.values(regionColors).filter((c) => c && c !== '#FFFFFF').length;

  return (
    <div className="space-y-6">
      {/* 5 Template Switcher */}
      <div className="space-y-2">
        <p className="text-sm font-medium text-ink">{t('experience.selectTemplateLabel')}</p>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
          {bundle.templates.map((tpl) => {
            const active = tpl.id === templateId;
            return (
              <button
                key={tpl.id}
                type="button"
                onClick={() => handleSelectTemplate(tpl.id)}
                aria-pressed={active}
                className={[
                  'flex min-h-[54px] cursor-pointer flex-col justify-center rounded-sm border p-3 text-left transition-colors',
                  active
                    ? 'border-primary bg-primary-soft text-ink shadow-soft'
                    : 'border-border-subtle bg-surface text-ink hover:border-border-strong hover:bg-sand/50',
                ].join(' ')}
              >
                <span className="text-xs font-semibold text-ink">{tpl.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Interactive SVG Canvas */}
        <Card tone="surface" className="space-y-4">
          <div className="space-y-1">
            <h2 className="font-serif text-xl font-semibold text-ink">{activeTemplate.name}</h2>
            <p className="text-xs leading-relaxed text-muted">{activeTemplate.subtitle}</p>
          </div>

          <div className="mx-auto max-w-[380px]">
            <ColoringSvgTemplate
              svgRef={svgRef}
              templateId={templateId}
              regionColors={regionColors}
              customSliceLabel={customSliceLabel}
              sliceLabels={
                isEn
                  ? ['Happy', 'Sad', 'Drained', 'Angry', 'Calm']
                  : ['Hạnh phúc', 'Buồn bã', 'Chán nản', 'Giận dữ', 'Bình tĩnh']
              }
              onFillRegion={handleFillRegion}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle pt-3">
            <span className="text-xs text-muted">
              {t('experience.filledRegionsCount', {
                filled: filledCount,
                total: activeTemplate.regions.length,
              })}
            </span>

            <Button
              variant="quiet"
              onClick={() => setRegionColors({})}
              className="!px-3 text-xs"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t('experience.resetColoringBtn')}</span>
            </Button>
          </div>
        </Card>

        {/* Palette & Template Specific Helpers + Actions */}
        <div className="space-y-4">
          <Card tone="sand" className="space-y-3">
            <p className="text-sm font-medium text-ink">{t('experience.paletteTitle')}</p>
            <div className="grid grid-cols-2 gap-2">
              {bundle.palette.map((item) => {
                const active = selectedColor === item.colorHex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedColor(item.colorHex)}
                    aria-pressed={active}
                    className={[
                      'flex min-h-[46px] cursor-pointer items-center gap-2.5 rounded-sm border px-2.5 py-1.5 text-left transition-colors',
                      active
                        ? 'border-ink bg-surface ring-2 ring-primary'
                        : 'border-border-subtle bg-surface/85 hover:border-border-strong',
                    ].join(' ')}
                  >
                    <span
                      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-ink/20"
                      style={{ backgroundColor: item.colorHex }}
                      aria-hidden="true"
                    >
                      {active && <Check className="h-3.5 w-3.5 text-ink" />}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-xs font-semibold text-ink">
                        {item.label}
                      </span>
                      <span className="block truncate text-[11px] text-muted">
                        {item.colorName}
                      </span>
                    </span>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => setSelectedColor('#FFFFFF')}
                aria-pressed={selectedColor === '#FFFFFF'}
                className={[
                  'col-span-2 flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-sm border px-3 text-xs font-semibold transition-colors',
                  selectedColor === '#FFFFFF'
                    ? 'border-primary bg-surface text-primary ring-2 ring-primary'
                    : 'border-border-subtle bg-surface text-ink hover:border-border-strong',
                ].join(' ')}
              >
                <Eraser className="h-4 w-4" aria-hidden="true" />
                <span>{t('experience.eraserColorLabel')}</span>
              </button>
            </div>
          </Card>

          {activeTemplate.supportsCustomSliceLabel && (
            <Card tone="surface" className="space-y-2">
              <TextField
                label={t('experience.customSliceInputLabel')}
                value={customSliceLabel}
                onChange={(e) => setCustomSliceLabel(e.target.value)}
                maxLength={20}
              />
            </Card>
          )}

          {activeTemplate.supportsLegendTable && (
            <Card tone="surface" className="space-y-3">
              <p className="text-xs font-semibold text-ink">{t('experience.faceLegendTitle')}</p>
              <div className="space-y-2">
                {activeTemplate.regions.map((reg) => (
                  <div key={reg.id} className="flex items-center gap-2">
                    <span
                      className="h-5 w-5 shrink-0 rounded-sm border border-border-strong"
                      style={{ backgroundColor: regionColors[reg.id] || '#FFFFFF' }}
                      aria-hidden="true"
                    />
                    <input
                      type="text"
                      aria-label={reg.label}
                      placeholder={reg.label}
                      value={legendLabels[reg.id] ?? ''}
                      onChange={(e) =>
                        setLegendLabels((prev) => ({ ...prev, [reg.id]: e.target.value }))
                      }
                      maxLength={40}
                      className="min-h-[38px] w-full rounded-sm border border-border-subtle bg-paper px-2.5 text-xs text-ink"
                    />
                  </div>
                ))}
              </div>
            </Card>
          )}

          <Card tone="surface" className="space-y-2.5">
            <Button
              variant="primary"
              onClick={handleSaveToJournal}
              loading={saving}
              className="w-full"
            >
              <BookmarkPlus className="h-4 w-4" aria-hidden="true" />
              <span>{t('experience.saveArtworkBtn')}</span>
            </Button>

            <Button
              variant="secondary"
              onClick={handleDownloadPng}
              loading={exporting}
              className="w-full"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{t('experience.downloadWallpaperBtn')}</span>
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
