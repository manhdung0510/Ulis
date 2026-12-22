import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Droplets } from 'lucide-react';
import { Tabs, type TabItem } from '@/components/ui/Tabs';
import { ColoringStudio } from '@/components/experience/ColoringStudio';
import { MoodGarden } from '@/components/experience/MoodGarden';
import { WorryShredder } from '@/components/experience/WorryShredder';
import { experienceService, type GardenState } from '@/services/experienceService';
import type { AppLanguage } from '@/types/domain';

type ExperienceTab = 'coloring' | 'garden' | 'shredder';

export default function ExperiencePage() {
  const { t, i18n } = useTranslation();
  const lang: AppLanguage = i18n.language === 'en' ? 'en' : 'vi';

  const [activeTab, setActiveTab] = useState<ExperienceTab>('coloring');
  const [garden, setGarden] = useState<GardenState>(() =>
    experienceService.getGardenState(lang)
  );

  useEffect(() => {
    const syncGarden = () => {
      setGarden(experienceService.getGardenState(lang));
    };
    syncGarden();
    window.addEventListener('hoa:data-reset', syncGarden);
    window.addEventListener('hoa:garden-updated', syncGarden);
    return () => {
      window.removeEventListener('hoa:data-reset', syncGarden);
      window.removeEventListener('hoa:garden-updated', syncGarden);
    };
  }, [lang]);

  const tabs: TabItem<ExperienceTab>[] = [
    { id: 'coloring', label: t('experience.tabColoring') },
    { id: 'garden', label: t('experience.tabGarden') },
    { id: 'shredder', label: t('experience.tabShredder') },
  ];

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2">
          <h1 className="font-serif text-3xl font-semibold text-ink">
            {t('experience.pageTitle')}
          </h1>
          <p className="max-w-4xl text-base text-muted">{t('experience.pageIntro')}</p>
        </div>

        <div className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-border-strong bg-surface px-3.5 py-2 text-xs font-semibold text-ink shadow-soft">
          <Droplets className="h-4 w-4 text-primary" aria-hidden="true" />
          <span>{t('experience.gardenDropsCount', { count: garden.waterDrops })}</span>
        </div>
      </header>

      <Tabs
        items={tabs}
        activeId={activeTab}
        onChange={setActiveTab}
        ariaLabel={t('experience.pageTitle')}
      />

      {activeTab === 'coloring' && (
        <ColoringStudio lang={lang} onGardenChange={setGarden} />
      )}
      {activeTab === 'garden' && <MoodGarden garden={garden} />}
      {activeTab === 'shredder' && <WorryShredder onGardenChange={setGarden} />}
    </div>
  );
}
