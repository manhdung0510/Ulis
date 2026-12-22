export type AppLanguage = 'vi' | 'en';

export type ContentStatus = 'placeholder' | 'final' | 'draft-needs-review';

export type LegacyEmotionId =
  | 'peaceful'
  | 'joyful'
  | 'anxious'
  | 'stressed'
  | 'sad'
  | 'angry'
  | 'tired'
  | 'confused';

export type PlutchikBranchId =
  | 'joy'
  | 'trust'
  | 'fear'
  | 'surprise'
  | 'sadness'
  | 'disgust'
  | 'anger'
  | 'anticipation';

export type EmotionId = PlutchikBranchId | LegacyEmotionId;

export type PlutchikLevel = 1 | 2 | 3;

export type PlutchikDyadId =
  | 'optimism'
  | 'love'
  | 'submission'
  | 'awe'
  | 'disapproval'
  | 'remorse'
  | 'contempt'
  | 'aggressiveness';

export type IntensityLevel = 1 | 2 | 3 | 4 | 5;

export interface PlutchikSelection {
  primaryBranch: PlutchikBranchId;
  level: PlutchikLevel;
  secondaryBranch?: PlutchikBranchId;
  dyadId?: PlutchikDyadId;
  trigger?: string;
}

export interface MoodCheckin {
  id: string;
  dateKey: string;
  emotion: EmotionId;
  intensity: IntensityLevel;
  plutchik?: PlutchikSelection;
  note?: string;
  createdAt: string;
  updatedAt: string;
}

export type ExerciseId =
  | 'thought-record'
  | 'distortion-spotter'
  | 'thought-reframing'
  | 'emotion-awareness';

export interface EmotionStepValue {
  emotion: EmotionId;
  intensity: IntensityLevel;
  plutchik?: PlutchikSelection;
}

export type ExerciseAnswerValue = string | string[] | number | EmotionStepValue;

export type ExerciseAnswers = Record<string, ExerciseAnswerValue>;

export interface ExerciseSummary {
  initialThought?: string;
  balancedThought?: string;
  emotionBefore?: EmotionStepValue;
  emotionAfter?: number;
  distortionIds?: string[];
  emotionGroup?: string;
  emotionWords?: string[];
  bodySensations?: string[];
  postEmotions?: string[];
  postEmotionCustom?: string;
  summarySentence?: string;
}

export interface ExerciseEntry {
  id: string;
  exerciseId: ExerciseId;
  answers: ExerciseAnswers;
  summary: ExerciseSummary;
  createdAt: string;
  updatedAt: string;
}

export interface ExerciseDraft {
  exerciseId: ExerciseId;
  currentStepIndex: number;
  answers: ExerciseAnswers;
  updatedAt: string;
}

export type ConsultTopic =
  | 'study'
  | 'relationships'
  | 'anxiety-stress'
  | 'family'
  | 'other';

export interface SampleReply {
  counselorId: string;
  counselorName: string;
  content: string;
  suggestedExerciseId?: ExerciseId;
  repliedAt: string;
}

export interface ConsultPost {
  id: string;
  title: string;
  content: string;
  topic: ConsultTopic;
  isAnonymous: boolean;
  authorName: string;
  isMine: boolean;
  isSampleSeed?: boolean;
  createdAt: string;
  replyReadyAt?: string;
  sampleReply?: SampleReply;
}

export type ConsultFormat = 'in-person' | 'online';

export interface CounselorProfile {
  id: string;
  name: string;
  title: string;
  initials: string;
  avatarTone: 'primary' | 'secondary' | 'sand';
  focusAreas: string[];
  formats: ConsultFormat[];
  bio: string;
  status: ContentStatus;
}

export interface TimeSlotOption {
  time: string;
  status: 'available' | 'full' | 'booked-by-me';
}

export interface Appointment {
  id: string;
  referenceCode: string;
  counselorId: string;
  counselorName: string;
  dateKey: string;
  slotTime: string;
  format: ConsultFormat;
  topic: ConsultTopic;
  studentName: string;
  contact: string;
  note?: string;
  status: 'upcoming' | 'cancelled';
  createdAt: string;
}

export interface PeerColorTile {
  id: string;
  colorHex: string;
  emotionLabel: string;
  message: string;
  hugs: number;
  isIllustrativeSeed?: boolean;
  createdAt: string;
}

export interface CheckinPrefillSnapshot {
  dateKey: string;
  emotion: EmotionId;
  intensity: IntensityLevel;
  plutchik?: PlutchikSelection;
  trigger?: string;
  note?: string;
  updatedAt: string;
}

export type ColoringTemplateId =
  | 'plutchik-flower'
  | 'sprout-clouds'
  | 'galaxy-moon'
  | 'six-slice-wheel'
  | 'emotion-face';

export type FaceZoneId = 'head' | 'ear-left' | 'ear-right' | 'neck' | 'shoulders';

export interface FaceBrushStroke {
  color: string;
  size: number;
  zoneId?: FaceZoneId;
  points: Array<[number, number, number]>;
}

export interface ColoringArtworkEntry {
  id: string;
  templateId: ColoringTemplateId;
  title: string;
  regionColors: Record<string, string>;
  brushStrokes?: FaceBrushStroke[];
  customLabels?: Record<string, string>;
  createdAt: string;
  updatedAt: string;
}

export interface MonthlyColorLog {
  monthKey: string;
  dayColors: Record<number, string>;
  memorableNote?: string;
  updatedAt: string;
}

export interface HoaStorageState {
  version: 2;
  language: AppLanguage;
  onboardingDismissed: boolean;
  moodCheckins: MoodCheckin[];
  exerciseEntries: ExerciseEntry[];
  exerciseDrafts: Partial<Record<ExerciseId, ExerciseDraft>>;
  consultPosts: ConsultPost[];
  appointments: Appointment[];
  mosaicTiles?: PeerColorTile[];
  huggedTileIds?: string[];
  waterDrops?: number;
  checkinPrefill?: CheckinPrefillSnapshot;
  coloringArtworks?: ColoringArtworkEntry[];
  monthlyColorLogs?: Record<string, MonthlyColorLog>;
}
