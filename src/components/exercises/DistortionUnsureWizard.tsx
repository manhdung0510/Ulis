import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Compass, Sparkles, User, Users } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Dialog } from '@/components/ui/Dialog';
import { Tag } from '@/components/ui/Tag';
import { distortionsEn } from '@/content/en/distortions';
import { distortionsVi } from '@/content/vi/distortions';
import type { AppLanguage } from '@/types/domain';

type WizardBranch = 'self' | 'around';

interface BranchCard {
  id: string;
  labelVi: string;
  labelEn: string;
  distortionIds: [string, string];
}

const BRANCH_CARDS: Record<WizardBranch, BranchCard[]> = {
  self: [
    {
      id: 'A1',
      labelVi: 'Mình đang tự dán mác xấu hoặc tự nhận hết lỗi lầm về bản thân',
      labelEn: 'I am labeling myself harshly or taking all the blame',
      distortionIds: ['labeling', 'personalization'],
    },
    {
      id: 'A2',
      labelVi: 'Mình đang áp lực vì không đạt một tiêu chuẩn hay quy tắc cứng nhắc',
      labelEn: 'I feel pressured by rigid "should / must" rules or perfection',
      distortionIds: ['should-statements', 'all-or-nothing'],
    },
    {
      id: 'A3',
      labelVi: 'Mình chỉ chăm chăm nhìn vào lỗi sai nhỏ mà quên hết nỗ lực của bản thân',
      labelEn: 'I zoom in on one small slip and brush off everything I did well',
      distortionIds: ['mental-filter', 'disqualifying-positive'],
    },
  ],
  around: [
    {
      id: 'B1',
      labelVi: 'Mình đang tự đoán người khác nghĩ xấu hoặc không thích mình',
      labelEn: 'I am guessing others are judging or disliking me without proof',
      distortionIds: ['mind-reading', 'tunnel-vision'],
    },
    {
      id: 'B2',
      labelVi: 'Mình sợ kịch bản tồi tệ nhất sẽ xảy ra và hỏng bét tất cả',
      labelEn: 'I fear the worst-case outcome will happen and ruin everything',
      distortionIds: ['catastrophizing', 'overgeneralization'],
    },
    {
      id: 'B3',
      labelVi: 'Cảm thấy bất an nên mình tin chắc thực tế đang rất tệ',
      labelEn: 'Because I feel heavy or anxious, I assume reality must be terrible',
      distortionIds: ['emotional-reasoning', 'magnification-minimization'],
    },
  ],
};

export interface DistortionUnsureWizardProps {
  open: boolean;
  onClose: () => void;
  onApply: (distortionIds: string[]) => void;
  mode?: 'single' | 'multi';
  lang: AppLanguage;
}

export function DistortionUnsureWizard({
  open,
  onClose,
  onApply,
  mode = 'multi',
  lang,
}: DistortionUnsureWizardProps) {
  const { t } = useTranslation();
  const isEn = lang === 'en';
  const distortions = (isEn ? distortionsEn : distortionsVi).items;

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [branch, setBranch] = useState<WizardBranch | null>(null);
  const [suggestedIds, setSuggestedIds] = useState<string[]>([]);

  const handleClose = () => {
    setStep(1);
    setBranch(null);
    setSuggestedIds([]);
    onClose();
  };

  const handlePickBranch = (nextBranch: WizardBranch) => {
    setBranch(nextBranch);
    setStep(2);
  };

  const handlePickSubCard = (card: BranchCard) => {
    setSuggestedIds([...card.distortionIds]);
    setStep(3);
  };

  const handleConfirmApply = () => {
    onApply(suggestedIds);
    handleClose();
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      title={t('exercises.wizardTitle')}
      footer={
        <>
          {step > 1 && (
            <Button
              variant="quiet"
              onClick={() => setStep(step === 3 ? 2 : 1)}
            >
              {t('common.back')}
            </Button>
          )}
          <Button variant="quiet" onClick={handleClose}>
            {t('common.close')}
          </Button>
        </>
      }
    >
      {step === 1 && (
        <div className="space-y-4">
          <div className="flex items-start gap-2.5">
            <Compass className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                {t('exercises.wizardStep1Badge')}
              </p>
              <p className="font-serif text-base font-semibold text-ink">
                {t('exercises.wizardStep1Question')}
              </p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => handlePickBranch('self')}
              className="flex min-h-[96px] cursor-pointer flex-col items-start justify-between gap-2 rounded-sm border border-border-subtle bg-paper p-4 text-left transition-colors hover:border-primary hover:bg-primary-soft/50"
            >
              <User className="h-5 w-5 text-primary" aria-hidden="true" />
              <div className="space-y-1">
                <p className="text-sm font-semibold text-ink">
                  {t('exercises.wizardBranchSelfTitle')}
                </p>
                <p className="text-xs text-muted">{t('exercises.wizardBranchSelfDesc')}</p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => handlePickBranch('around')}
              className="flex min-h-[96px] cursor-pointer flex-col items-start justify-between gap-2 rounded-sm border border-border-subtle bg-paper p-4 text-left transition-colors hover:border-primary hover:bg-primary-soft/50"
            >
              <Users className="h-5 w-5 text-secondary" aria-hidden="true" />
              <div className="space-y-1">
                <p className="text-sm font-semibold text-ink">
                  {t('exercises.wizardBranchAroundTitle')}
                </p>
                <p className="text-xs text-muted">{t('exercises.wizardBranchAroundDesc')}</p>
              </div>
            </button>
          </div>
        </div>
      )}

      {step === 2 && branch && (
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">
            {t('exercises.wizardStep2Badge')}
          </p>
          <p className="font-serif text-base font-semibold text-ink">
            {branch === 'self'
              ? t('exercises.wizardStep2SelfQuestion')
              : t('exercises.wizardStep2AroundQuestion')}
          </p>

          <div className="space-y-2.5">
            {BRANCH_CARDS[branch].map((card) => (
              <button
                key={card.id}
                type="button"
                onClick={() => handlePickSubCard(card)}
                className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-3 rounded-sm border border-border-subtle bg-paper p-3.5 text-left transition-colors hover:border-primary hover:bg-primary-soft/50"
              >
                <span className="text-sm font-medium text-ink">
                  {isEn ? card.labelEn : card.labelVi}
                </span>
                <Tag tone="neutral">{card.id}</Tag>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4">
          <div className="flex items-start gap-2 rounded-sm border border-primary/30 bg-primary-soft p-3">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <p className="text-sm font-medium text-ink">{t('exercises.wizardResultHeading')}</p>
          </div>

          <div className="space-y-2.5">
            {suggestedIds.map((id) => {
              const found = distortions.find((d) => d.id === id);
              if (!found) return null;
              return (
                <Card key={id} tone="paper" className="space-y-2 !p-3.5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0 flex-1 space-y-1">
                      <p className="font-serif text-base font-semibold text-ink">{found.name}</p>
                      <p className="text-xs leading-relaxed text-ink">{found.description}</p>
                      <p className="text-xs italic text-muted">{found.example}</p>
                    </div>
                    {mode === 'single' && (
                      <Button
                        variant="secondary"
                        onClick={() => {
                          onApply([found.id]);
                          handleClose();
                        }}
                        className="shrink-0"
                      >
                        {t('exercises.choosePatternBtn')}
                      </Button>
                    )}
                  </div>
                </Card>
              );
            })}
          </div>

          {mode === 'multi' && (
            <Button variant="primary" onClick={handleConfirmApply} className="w-full">
              {t('exercises.wizardApplyButton')}
            </Button>
          )}
        </div>
      )}
    </Dialog>
  );
}
