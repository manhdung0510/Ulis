import { useState, type FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Droplets, Scissors, Wind } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { TextArea } from '@/components/ui/TextArea';
import { useToast } from '@/components/ui/useToast';
import { experienceService, type GardenState } from '@/services/experienceService';
import { fireGentleConfetti } from '@/utils/safeConfetti';

export interface WorryShredderProps {
  onGardenChange: (garden: GardenState) => void;
}

export function WorryShredder({ onGardenChange }: WorryShredderProps) {
  const { t } = useTranslation();
  const { showToast } = useToast();

  const [worryText, setWorryText] = useState('');
  const [releasing, setReleasing] = useState(false);
  const [releasedOnce, setReleasedOnce] = useState(false);
  const [error, setError] = useState('');

  const handleRelease = async (event: FormEvent) => {
    event.preventDefault();
    if (worryText.trim().length < 3) {
      setError(t('experience.shredderMinError'));
      return;
    }

    setError('');
    setReleasing(true);
    try {
      const nextGarden = await experienceService.releaseWorry();
      setWorryText('');
      setReleasedOnce(true);
      onGardenChange(nextGarden);
      showToast(t('experience.shredderReleasedToast'));

      fireGentleConfetti({
        particleCount: 24,
        spread: 70,
        colors: ['#E8EEFA', '#4C7CDC', '#84A98C'],
        origin: { y: 0.65 },
      });
    } finally {
      setReleasing(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <Card
        tone="surface"
        className={[
          'space-y-4 transition-all duration-300',
          releasing ? 'scale-[0.98] opacity-60' : 'scale-100 opacity-100',
        ].join(' ')}
      >
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-border-subtle bg-primary-soft text-primary">
            <Scissors className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <h2 className="font-serif text-xl font-semibold text-ink">
              {t('experience.shredderTitle')}
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              {t('experience.shredderSubtitle')}
            </p>
          </div>
        </div>

        <form onSubmit={handleRelease} className="space-y-4" noValidate>
          <TextArea
            label={t('experience.shredderInputLabel')}
            placeholder={t('experience.shredderPlaceholder')}
            value={worryText}
            onChange={(e) => {
              setWorryText(e.target.value);
              if (error) setError('');
            }}
            maxLength={320}
            rows={4}
            error={error || undefined}
            showSupportHint={false}
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-muted">{t('experience.shredderPrivacyNote')}</p>
            <Button type="submit" variant="primary" loading={releasing}>
              <Wind className="h-4 w-4" aria-hidden="true" />
              <span>{t('experience.shredderReleaseBtn')}</span>
            </Button>
          </div>
        </form>
      </Card>

      {releasedOnce && (
        <Card tone="sand" className="flex items-center gap-3">
          <Droplets className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
          <p className="text-sm leading-relaxed text-ink">
            {t('experience.shredderDoneBanner')}
          </p>
        </Card>
      )}
    </div>
  );
}
