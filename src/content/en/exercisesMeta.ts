import type { ExercisesMetaContent } from '@/content/vi/exercisesMeta';

export const exercisesMetaEn: ExercisesMetaContent = {
  status: 'draft-needs-review',
  items: {
    'emotion-awareness': {
      id: 'emotion-awareness',
      area: 'quick',
      title: 'Emotion Awareness',
      shortDescription: 'Find exact words for what you are feeling and listen to your body signals right now.',
      estimatedMinutes: 1,
      notebookReference: 'Matches the Emotion Naming section in Họa',
    },
    'distortion-spotter': {
      id: 'distortion-spotter',
      area: 'quick',
      title: 'Spotting Cognitive Distortions',
      shortDescription: 'Notice which of the 12 thinking patterns may be coloring a stressful moment in 3 short steps.',
      estimatedMinutes: 1,
      notebookReference: 'Matches the 12 Thinking Patterns reference in Họa (p. 9–10, 18)',
    },
    'thought-reframing': {
      id: 'thought-reframing',
      area: 'deep',
      title: 'Thought Reframing',
      shortDescription: 'Use 1–3 gentle reflection questions to widen perspective on a sticky thought.',
      estimatedMinutes: 5,
      notebookReference: 'Matches the Reframing worksheet in Họa (p. 19–52)',
    },
    'thought-record': {
      id: 'thought-record',
      area: 'deep',
      title: 'Thought Record',
      shortDescription: 'Walk through 5 structured steps from trigger and emotion to a calmer, balanced thought.',
      estimatedMinutes: 8,
      notebookReference: 'Matches the Thought Record section in Họa (p. 10, 21–52)',
    },
  },
};
