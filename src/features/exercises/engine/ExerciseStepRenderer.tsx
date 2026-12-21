import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Flame, Leaf, PenLine, Palette, Waves } from 'lucide-react';
import { Choice } from '@/components/ui/Choice';
import { CheckIcon, ChevronDownIcon } from '@/components/ui/Icons';
import { TextArea } from '@/components/ui/TextArea';
import { TextField } from '@/components/ui/TextField';
import { Card } from '@/components/ui/Card';
import { EmotionIcon } from '@/components/illustration/EmotionIcons';
import { DistortionPicker4Tabs } from '@/components/exercises/DistortionPicker4Tabs';
import { EmotionDrawingCanvas } from '@/components/exercises/EmotionDrawingCanvas';
import { PostEmotionPicker } from '@/components/exercises/PostEmotionPicker';
import { PromptChipsBar } from '@/components/exercises/PromptChipsBar';
import { ReframingFrames } from '@/components/exercises/ReframingFrames';
import { checkinContentVi } from '@/content/vi/checkin';
import { distortionsVi } from '@/content/vi/distortions';
import { distortionsEn } from '@/content/en/distortions';
import { exercisesContentVi } from '@/content/vi/exercises';
import { exercisesContentEn } from '@/content/en/exercises';
import { plutchikContentEn } from '@/content/en/plutchik';
import { plutchikContentVi } from '@/content/vi/plutchik';
import type { ExerciseStepDefinition } from '@/features/exercises/definitions/exerciseDefinitions';
import type {
  AppLanguage,
  EmotionId,
  EmotionStepValue,
  ExerciseAnswers,
  IntensityLevel,
  PlutchikBranchId,
  PlutchikLevel,
} from '@/types/domain';
import { PLUTCHIK_COLORS, isPlutchikBranch, plutchikLevelToIntensity } from '@/utils/plutchik';

const INTENSITY_LEVELS: IntensityLevel[] = [1, 2, 3, 4, 5];

export interface ExerciseStepRendererProps {
  step: ExerciseStepDefinition;
  answers: ExerciseAnswers;
  lang: AppLanguage;
  error: string;
  onUpdateAnswer: (key: string, value: ExerciseAnswers[string]) => void;
}

export function ExerciseStepRenderer({
  step,
  answers,
  lang,
  error,
  onUpdateAnswer,
}: ExerciseStepRendererProps) {
  const { t } = useTranslation();
  const [exampleOpen, setExampleOpen] = useState(false);
  const [otherMode, setOtherMode] = useState<'text' | 'draw'>(() =>
    typeof answers.emotionDrawingData === 'string' && answers.emotionDrawingData ? 'draw' : 'text'
  );

  const isEn = lang === 'en';
  const exercisesContent = isEn ? exercisesContentEn : exercisesContentVi;
  const plutchikContent = isEn ? plutchikContentEn : plutchikContentVi;
  const distortions = isEn ? distortionsEn.items : distortionsVi.items;

  const renderEmotionPicker = (val: EmotionStepValue, onChange: (next: EmotionStepValue) => void) => (
    <div className="space-y-4">
      <div className="space-y-2">
        <p className="text-sm font-medium text-ink">{step.emotionLabel}</p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {checkinContentVi.emotionOrder.map((emotionId: EmotionId) => {
            const checked = val.emotion === emotionId;
            const label = isPlutchikBranch(emotionId)
              ? plutchikContent.branches[emotionId].name
              : t(`emotions.${emotionId}`);
            const swatch = isPlutchikBranch(emotionId)
              ? PLUTCHIK_COLORS[emotionId].level2
              : undefined;
            return (
              <label
                key={emotionId}
                className={[
                  'flex min-h-[68px] cursor-pointer flex-col items-center justify-center gap-1.5 rounded-sm border p-2.5 text-center transition-colors duration-150',
                  'focus-within:ring-2 focus-within:ring-[var(--focus-ring)] focus-within:ring-offset-2',
                  checked
                    ? 'border-primary bg-primary-soft/75 text-ink'
                    : 'border-border-subtle bg-paper text-ink hover:border-border-strong',
                ].join(' ')}
              >
                <input
                  type="radio"
                  name={`${step.id}-emotion`}
                  value={emotionId}
                  checked={checked}
                  onChange={() =>
                    onChange({
                      ...val,
                      emotion: emotionId,
                      plutchik: isPlutchikBranch(emotionId)
                        ? { primaryBranch: emotionId, level: val.plutchik?.level ?? 2 }
                        : undefined,
                    })
                  }
                  className="sr-only"
                />
                <span
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-ink/15 text-ink"
                  style={swatch ? { backgroundColor: swatch } : undefined}
                >
                  <EmotionIcon emotion={emotionId} label={label} size={18} decorative />
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-medium">
                  {checked && <CheckIcon size={13} className="text-primary" />}
                  <span>{label}</span>
                </span>
              </label>
            );
          })}
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-sm font-medium text-ink">{step.scaleLabel}</p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-5">
          {INTENSITY_LEVELS.map((level) => {
            const checked = val.intensity === level;
            return (
              <label
                key={level}
                className={[
                  'flex min-h-[44px] cursor-pointer items-center justify-center rounded-sm border px-2.5 py-2 text-center text-xs font-medium transition-colors duration-150',
                  'focus-within:ring-2 focus-within:ring-[var(--focus-ring)] focus-within:ring-offset-2',
                  checked
                    ? 'border-primary bg-primary text-[var(--on-primary)]'
                    : 'border-border-subtle bg-paper text-ink hover:border-border-strong',
                ].join(' ')}
              >
                <input
                  type="radio"
                  name={`${step.id}-intensity`}
                  value={level}
                  checked={checked}
                  onChange={() => onChange({ ...val, intensity: level })}
                  className="sr-only"
                />
                <span>{t(`checkin.intensityDescriptions.${level}`)}</span>
              </label>
            );
          })}
        </div>
      </div>
    </div>
  );

  const renderScalePicker = (scaleKey: string, labelText?: string) => {
    const current = typeof answers[scaleKey] === 'number' ? (answers[scaleKey] as number) : 3;
    return (
      <div className="space-y-2">
        {labelText && <p className="text-sm font-medium text-ink">{labelText}</p>}
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-5">
          {INTENSITY_LEVELS.map((level) => {
            const checked = current === level;
            return (
              <label
                key={level}
                className={[
                  'flex min-h-[44px] cursor-pointer items-center justify-center rounded-sm border px-2.5 py-2 text-center text-xs font-medium transition-colors duration-150',
                  'focus-within:ring-2 focus-within:ring-[var(--focus-ring)] focus-within:ring-offset-2',
                  checked
                    ? 'border-primary bg-primary text-[var(--on-primary)]'
                    : 'border-border-subtle bg-paper text-ink hover:border-border-strong',
                ].join(' ')}
              >
                <input
                  type="radio"
                  name={`${step.id}-${scaleKey}`}
                  value={level}
                  checked={checked}
                  onChange={() => onUpdateAnswer(scaleKey, level)}
                  className="sr-only"
                />
                <span>{t(`checkin.intensityDescriptions.${level}`)}</span>
              </label>
            );
          })}
        </div>
      </div>
    );
  };

  const renderEmotionBranchDetail = () => {
    const groupId = typeof answers.emotionGroup === 'string' ? answers.emotionGroup : 'fear';

    if (groupId === 'other') {
      const wordsArr = Array.isArray(answers.emotionWords) ? answers.emotionWords : [];
      const customText =
        typeof answers.otherEmotionText === 'string'
          ? answers.otherEmotionText
          : wordsArr[0] && wordsArr[0] !== t('exercises.drawnEmotionLabel')
            ? wordsArr[0]
            : '';
      const drawingData =
        typeof answers.emotionDrawingData === 'string' ? answers.emotionDrawingData : '';

      return (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setOtherMode('text')}
              aria-pressed={otherMode === 'text'}
              className={[
                'inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-sm border px-3.5 text-xs font-semibold transition-colors',
                otherMode === 'text'
                  ? 'border-primary bg-primary text-white'
                  : 'border-border-strong bg-surface text-ink hover:bg-sand',
              ].join(' ')}
            >
              <PenLine className="h-4 w-4" aria-hidden="true" />
              <span>{t('exercises.otherWriteModeBtn')}</span>
            </button>

            <button
              type="button"
              onClick={() => setOtherMode('draw')}
              aria-pressed={otherMode === 'draw'}
              className={[
                'inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-sm border px-3.5 text-xs font-semibold transition-colors',
                otherMode === 'draw'
                  ? 'border-primary bg-primary text-white'
                  : 'border-border-strong bg-surface text-ink hover:bg-sand',
              ].join(' ')}
            >
              <Palette className="h-4 w-4" aria-hidden="true" />
              <span>{t('exercises.otherDrawModeBtn')}</span>
            </button>
          </div>

          {otherMode === 'text' ? (
            <TextField
              label={t('exercises.otherWriteLabel')}
              placeholder={t('exercises.otherWritePlaceholder')}
              value={customText}
              onChange={(e) => {
                const val = e.target.value;
                onUpdateAnswer('otherEmotionText', val);
                onUpdateAnswer('emotionWords', val.trim() ? [val.trim()] : []);
              }}
              maxLength={80}
              error={error || undefined}
            />
          ) : (
            <div className="space-y-2">
              <EmotionDrawingCanvas
                value={drawingData}
                isEn={isEn}
                onChange={(serialized) => {
                  onUpdateAnswer('emotionDrawingData', serialized);
                  if (serialized) {
                    onUpdateAnswer('emotionWords', [t('exercises.drawnEmotionLabel')]);
                  } else if (!customText.trim()) {
                    onUpdateAnswer('emotionWords', []);
                  }
                }}
              />
              {error && (
                <p role="status" aria-live="polite" className="text-sm text-primary">
                  {error}
                </p>
              )}
            </div>
          )}
        </div>
      );
    }

    const branchId: PlutchikBranchId = isPlutchikBranch(groupId as EmotionId)
      ? (groupId as PlutchikBranchId)
      : 'fear';
    const branchInfo = plutchikContent.branches[branchId];
    const selectedWords = Array.isArray(answers.emotionWords) ? answers.emotionWords : [];

    return (
      <div className="space-y-3">
        <p className="text-xs font-medium text-muted">
          {t('exercises.branchIntensitySubtitle', { branch: branchInfo.name })}
        </p>

        <div className="grid gap-3 md:grid-cols-3">
          {([1, 2, 3] as PlutchikLevel[]).map((level) => {
            const detail = branchInfo.levels[level];
            const selected = selectedWords.includes(detail.label);
            const Icon = level === 1 ? Leaf : level === 2 ? Waves : Flame;

            return (
              <button
                key={level}
                type="button"
                onClick={() => {
                  onUpdateAnswer('emotionWords', [detail.label]);
                  onUpdateAnswer('emotionBefore', {
                    emotion: branchId,
                    intensity: plutchikLevelToIntensity(level),
                    plutchik: { primaryBranch: branchId, level },
                  });
                }}
                aria-pressed={selected}
                className={[
                  'flex min-h-[118px] cursor-pointer flex-col items-start justify-between gap-2 rounded-sm border p-4 text-left transition-colors',
                  selected
                    ? 'border-primary bg-primary-soft text-ink shadow-soft'
                    : 'border-border-subtle bg-paper text-ink hover:border-border-strong hover:bg-sand/50',
                ].join(' ')}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span>{detail.intensityTitle}</span>
                  </span>
                  {selected && <CheckIcon size={15} className="text-primary" />}
                </div>
                <p className="font-serif text-lg font-semibold text-ink">{detail.label}</p>
                <p className="text-xs leading-relaxed text-muted">{detail.bodyCue}</p>
              </button>
            );
          })}
        </div>

        {error && (
          <p role="status" aria-live="polite" className="text-sm text-primary">
            {error}
          </p>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <h2 className="font-serif text-xl font-semibold text-ink sm:text-2xl">{step.title}</h2>
        <p className="text-sm leading-relaxed text-muted sm:text-base">{step.instruction}</p>
      </div>

      {step.example && (
        <div>
          <button
            type="button"
            aria-expanded={exampleOpen}
            onClick={() => setExampleOpen((prev) => !prev)}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-sm border border-border-subtle bg-paper px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:border-border-strong hover:bg-sand/60"
          >
            <span>{exampleOpen ? t('common.collapseExample') : t('common.expandExample')}</span>
            <ChevronDownIcon size={15} rotated={exampleOpen} />
          </button>
          {exampleOpen && (
            <div className="mt-2 rounded-sm border border-border-subtle bg-sand/70 p-3.5 text-sm leading-relaxed text-ink">
              {step.example}
            </div>
          )}
        </div>
      )}

      {step.showSelectedQuestions && Array.isArray(answers.reframingQuestionIds) && (
        <Card tone="sand" className="space-y-2 !p-4">
          <p className="text-xs font-medium text-muted">
            {exercisesContent.thoughtReframing.steps.rewrite.selectedPromptsHeading}
          </p>
          <ul className="space-y-1.5 text-sm text-ink">
            {answers.reframingQuestionIds.map((qid) => {
              const q = exercisesContent.thoughtReframing.questions.find((item) => item.id === qid);
              return q ? (
                <li key={qid} className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  <span>{q.label}</span>
                </li>
              ) : null;
            })}
          </ul>
        </Card>
      )}

      {step.type === 'text' && (
        <div className="space-y-4">
          {step.secondaryTextKey && step.secondaryLabel && (
            <TextArea
              label={step.secondaryLabel}
              placeholder={step.secondaryPlaceholder}
              value={
                typeof answers[step.secondaryTextKey] === 'string'
                  ? (answers[step.secondaryTextKey] as string)
                  : ''
              }
              onChange={(e) => onUpdateAnswer(step.secondaryTextKey!, e.target.value)}
              maxLength={step.maxLength}
              rows={3}
              showSupportHint={false}
            />
          )}

          {step.showContextChips && (
            <PromptChipsBar
              mode="context"
              lang={lang}
              currentText={
                typeof answers[step.answerKey] === 'string'
                  ? (answers[step.answerKey] as string)
                  : ''
              }
              onSelectText={(next) => onUpdateAnswer(step.answerKey, next)}
            />
          )}

          {step.showThoughtStarters && (
            <PromptChipsBar
              mode="thought-starter"
              lang={lang}
              currentText={
                typeof answers[step.answerKey] === 'string'
                  ? (answers[step.answerKey] as string)
                  : ''
              }
              onSelectText={(next) => onUpdateAnswer(step.answerKey, next)}
            />
          )}

          {step.showReframingFrames && (
            <ReframingFrames
              lang={lang}
              currentText={
                typeof answers[step.answerKey] === 'string'
                  ? (answers[step.answerKey] as string)
                  : ''
              }
              onInsertStarter={(next) => onUpdateAnswer(step.answerKey, next)}
            />
          )}

          <TextArea
            label={step.label ?? ''}
            placeholder={step.placeholder}
            value={
              typeof answers[step.answerKey] === 'string' ? (answers[step.answerKey] as string) : ''
            }
            onChange={(e) => onUpdateAnswer(step.answerKey, e.target.value)}
            maxLength={step.maxLength}
            required={Boolean(step.minLength)}
            error={error || undefined}
            rows={4}
            showSupportHint
          />
        </div>
      )}

      {step.type === 'emotion' && (
        <div className="space-y-4">
          {step.showThoughtStarters && step.thoughtKey && (
            <PromptChipsBar
              mode="thought-starter"
              lang={lang}
              currentText={
                typeof answers[step.thoughtKey] === 'string'
                  ? (answers[step.thoughtKey] as string)
                  : ''
              }
              onSelectText={(next) => onUpdateAnswer(step.thoughtKey!, next)}
            />
          )}

          {step.thoughtKey && (
            <TextArea
              label={step.thoughtLabel ?? ''}
              placeholder={step.thoughtPlaceholder}
              value={
                typeof answers[step.thoughtKey] === 'string'
                  ? (answers[step.thoughtKey] as string)
                  : ''
              }
              onChange={(e) => onUpdateAnswer(step.thoughtKey!, e.target.value)}
              maxLength={step.maxLength}
              required={Boolean(step.minLength)}
              error={error || undefined}
              rows={3}
              showSupportHint
            />
          )}
          {renderEmotionPicker(
            (answers[step.answerKey] as EmotionStepValue | undefined) ?? {
              emotion: 'fear',
              intensity: 3,
            },
            (next) => onUpdateAnswer(step.answerKey, next)
          )}
        </div>
      )}

      {step.type === 'scale' && (
        <div className="space-y-4">
          {step.showThoughtStarters && step.thoughtKey && (
            <PromptChipsBar
              mode="thought-starter"
              lang={lang}
              currentText={
                typeof answers[step.thoughtKey] === 'string'
                  ? (answers[step.thoughtKey] as string)
                  : ''
              }
              onSelectText={(next) => onUpdateAnswer(step.thoughtKey!, next)}
            />
          )}

          {step.thoughtKey && (
            <TextArea
              label={step.thoughtLabel ?? ''}
              placeholder={step.thoughtPlaceholder}
              value={
                typeof answers[step.thoughtKey] === 'string'
                  ? (answers[step.thoughtKey] as string)
                  : ''
              }
              onChange={(e) => onUpdateAnswer(step.thoughtKey!, e.target.value)}
              maxLength={step.maxLength}
              required={Boolean(step.minLength)}
              error={error || undefined}
              rows={3}
              showSupportHint
            />
          )}
          {renderScalePicker(step.scaleKey ?? step.answerKey, step.scaleLabel)}
        </div>
      )}

      {step.type === 'post-reframe' && (
        <div className="space-y-5">
          {step.showReframingFrames && step.thoughtKey && (
            <ReframingFrames
              lang={lang}
              currentText={
                typeof answers[step.thoughtKey] === 'string'
                  ? (answers[step.thoughtKey] as string)
                  : ''
              }
              onInsertStarter={(next) => onUpdateAnswer(step.thoughtKey!, next)}
            />
          )}

          {step.thoughtKey && (
            <TextArea
              label={step.thoughtLabel ?? ''}
              placeholder={step.thoughtPlaceholder}
              value={
                typeof answers[step.thoughtKey] === 'string'
                  ? (answers[step.thoughtKey] as string)
                  : ''
              }
              onChange={(e) => onUpdateAnswer(step.thoughtKey!, e.target.value)}
              maxLength={step.maxLength}
              required={Boolean(step.minLength)}
              error={error || undefined}
              rows={4}
              showSupportHint={false}
            />
          )}

          <PostEmotionPicker
            lang={lang}
            afterIntensity={
              typeof answers[step.scaleKey ?? 'emotionAfter'] === 'number'
                ? (answers[step.scaleKey ?? 'emotionAfter'] as number)
                : 3
            }
            beforeIntensity={
              typeof answers.emotionBeforeIntensity === 'number'
                ? answers.emotionBeforeIntensity
                : answers.emotionBefore &&
                    typeof answers.emotionBefore === 'object' &&
                    !Array.isArray(answers.emotionBefore)
                  ? answers.emotionBefore.intensity
                  : undefined
            }
            onIntensityChange={(lvl) => onUpdateAnswer(step.scaleKey ?? 'emotionAfter', lvl)}
            selectedPostEmotions={
              Array.isArray(answers.postEmotions) ? (answers.postEmotions as string[]) : []
            }
            onPostEmotionsChange={(next) => onUpdateAnswer('postEmotions', next)}
            customEmotion={
              typeof answers.postEmotionCustom === 'string' ? answers.postEmotionCustom : ''
            }
            onCustomEmotionChange={(val) => onUpdateAnswer('postEmotionCustom', val)}
          />
        </div>
      )}

      {step.type === 'distortions-4tabs-single' && (
        <DistortionPicker4Tabs
          mode="single"
          lang={lang}
          thoughtText={typeof answers.initialThought === 'string' ? answers.initialThought : ''}
          selectedIds={
            typeof answers[step.answerKey] === 'string' && answers[step.answerKey]
              ? [answers[step.answerKey] as string]
              : []
          }
          onChange={(nextList) => onUpdateAnswer(step.answerKey, nextList[0] ?? '')}
          error={error || undefined}
        />
      )}

      {step.type === 'distortions-4tabs-multi' && (
        <DistortionPicker4Tabs
          mode="multi"
          lang={lang}
          thoughtText={typeof answers.initialThought === 'string' ? answers.initialThought : ''}
          selectedIds={Array.isArray(answers[step.answerKey]) ? (answers[step.answerKey] as string[]) : []}
          onChange={(nextList) => onUpdateAnswer(step.answerKey, nextList)}
          error={error || undefined}
        />
      )}

      {step.type === 'emotion-branch-detail' && renderEmotionBranchDetail()}

      {step.type === 'choice-single' && (
        <Choice
          mode="single"
          name={step.id}
          options={step.options ?? []}
          value={typeof answers[step.answerKey] === 'string' ? (answers[step.answerKey] as string) : ''}
          onChange={(val) => {
            onUpdateAnswer(step.answerKey, val);
            if (step.id === 'group') {
              onUpdateAnswer('emotionWords', []);
            }
          }}
          error={error || undefined}
        />
      )}

      {step.type === 'choice-multi' && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-xs text-muted">
            <span>
              {step.maxChoices
                ? t('exercises.selectedCount', {
                    count: Array.isArray(answers[step.answerKey])
                      ? (answers[step.answerKey] as string[]).length
                      : 0,
                    max: step.maxChoices,
                  })
                : t('exercises.selectedSimpleCount', {
                    count: Array.isArray(answers[step.answerKey])
                      ? (answers[step.answerKey] as string[]).length
                      : 0,
                  })}
            </span>
          </div>
          <Choice
            mode="multi"
            name={step.id}
            options={step.options ?? []}
            maxSelections={step.maxChoices}
            value={Array.isArray(answers[step.answerKey]) ? (answers[step.answerKey] as string[]) : []}
            onChange={(nextList) => onUpdateAnswer(step.answerKey, nextList)}
            error={error || undefined}
          />
        </div>
      )}

      {step.type === 'intro' && step.dynamicDistortionReflection && (
        <div className="space-y-5">
          {(() => {
            const chosenId =
              typeof answers.distortionId === 'string' ? answers.distortionId : 'unsure';
            const found = distortions.find((d) => d.id === chosenId);
            return (
              <Card tone="sand" className="space-y-3">
                {found ? (
                  <>
                    <h3 className="font-serif text-lg font-semibold text-ink">{found.name}</h3>
                    <p className="text-sm leading-relaxed text-ink">{found.description}</p>
                    <div className="rounded-sm border border-border-subtle bg-surface p-3.5">
                      <p className="text-xs font-medium text-primary">
                        {t('exercises.distortionPromptLabel')}
                      </p>
                      <p className="mt-1 text-sm font-medium text-ink">{found.promptQuestion}</p>
                    </div>
                  </>
                ) : (
                  <>
                    <h3 className="font-serif text-lg font-semibold text-ink">
                      {t('exercises.unsureOption')}
                    </h3>
                    <p className="text-sm leading-relaxed text-ink">
                      {exercisesContent.distortionSpotter.steps.reflect.unsureExplain}
                    </p>
                    <div className="rounded-sm border border-border-subtle bg-surface p-3.5">
                      <p className="text-xs font-medium text-primary">
                        {t('exercises.distortionPromptLabel')}
                      </p>
                      <p className="mt-1 text-sm font-medium text-ink">
                        {exercisesContent.distortionSpotter.steps.reflect.unsureQuestion}
                      </p>
                    </div>
                  </>
                )}
              </Card>
            );
          })()}

          <TextArea
            label={step.label ?? ''}
            placeholder={step.placeholder}
            value={
              typeof answers[step.answerKey] === 'string' ? (answers[step.answerKey] as string) : ''
            }
            onChange={(e) => onUpdateAnswer(step.answerKey, e.target.value)}
            maxLength={step.maxLength}
            rows={3}
            showSupportHint
          />
        </div>
      )}
    </div>
  );
}
