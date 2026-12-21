import type { GuideContent } from '@/content/vi/guide';

export const guideContentEn: GuideContent = {
  status: 'draft-needs-review',
  paperItems: [
    'In the evening before sleep, or whenever you want a break from screens to write slowly by hand.',
    'When you want to sketch, color the 31-day mood tracker, or keep longer personal reflections offline.',
    'When you have 10–15 quiet minutes to sit with a full CBT worksheet page.',
  ],
  webItems: [
    'Between classes on campus when you want a quick 30-second mood check-in.',
    'When you need step-by-step prompts or want to look up the 12 common thinking patterns.',
    'When you want to try anonymous Q&A or preview booking a consultation slot.',
  ],
  rhythmSteps: [
    {
      title: '1. Pause for a quick check-in',
      detail: 'Open the web companion anytime during the day to name what you feel and how intense it is.',
    },
    {
      title: '2. Write on paper or online',
      detail:
        'If your Họa notebook is nearby, turn to the suggested section; if you are out, draft directly on the web.',
    },
    {
      title: '3. Reflect gently',
      detail:
        'Browse your Journal or flip back through your notebook at your own pace, without scores or streaks.',
    },
  ],
  principles: [
    {
      title: 'Honesty',
      detail: 'Be honest with your own thoughts and feelings as they show up right now.',
    },
    {
      title: 'Patience',
      detail: 'Họa is a steady practice rather than an overnight fix—take small steps consistently.',
    },
    {
      title: 'Non-judgment',
      detail: 'When recording thoughts, observe and note them gently instead of criticizing yourself.',
    },
  ],
  handbookParts: [
    {
      partNumber: 'Part 1',
      title: 'Understanding Họa',
      subtitle: 'Foundations of Cognitive Behavioral Therapy (CBT), automatic thoughts, and 12 cognitive patterns.',
      pageRef: 'From p. 6',
    },
    {
      partNumber: 'Part 2',
      title: 'First Brushstrokes',
      subtitle: 'Introductory exercises to notice sticky thoughts and name common thinking traps.',
      pageRef: 'From p. 12',
    },
    {
      partNumber: 'Part 3',
      title: 'The Canvas',
      subtitle: 'Applied CBT writing worksheets paired with daily thought-checking prompts.',
      pageRef: 'From p. 19',
    },
    {
      partNumber: 'Part 4',
      title: 'Reflection',
      subtitle: 'Reviewing progress, coloring the 31-day mood log, and closing each cycle kindly.',
      pageRef: 'From p. 53',
    },
  ],
  cbtFoundation: {
    title: 'Scientific Basis of Cognitive Behavioral Therapy (CBT)',
    summary:
      'Cognitive Behavioral Therapy (CBT) is a structured psychological framework supported by over 2,000 studies on emotional well-being. The cognitive model highlights how our interpretation of a situation shapes our emotions, physical signals, and actions. Learning to examine thoughts in a realistic, kinder light helps soften everyday stress.',
    triangleTitle: 'The 3-Way CBT Connection',
    triangleNodes: [
      {
        label: 'Thoughts',
        detail: 'How we interpret an event shapes how we feel and what actions seem possible.',
      },
      {
        label: 'Feelings',
        detail: 'Emotions and body cues respond closely to the automatic thoughts running in the moment.',
      },
      {
        label: 'Behaviors',
        detail: 'What we do next—avoiding or taking a small step—either reinforces or eases the initial thought.',
      },
    ],
    referencesTitle: 'Selected Academic References',
    references: [
      'Beck, J. S. (2020). Cognitive behavior therapy: Basics and beyond. Guilford Publications.',
      'Beck, J. S. (2020). CBT worksheet packet. Beck Institute for Cognitive Behavior Therapy.',
      'Clark, D. A., & Beck, A. T. (2023). Anxiety and worry workbook. Guilford Publications.',
      'Greenberger, D., & Padesky, C. A. (2016). Mind over mood (2nd ed.). Guilford Press.',
      'Gregory, B. M. (2010). CBT Skills Workbook: Practical exercises and worksheets to promote change. PESI Publishing.',
      'King, A. M. (2021). Using the Thought Record for Anger Reduction in CBT. The Chicago School of Professional Psychology.',
      'Tolin, D. F. (2024). Doing CBT. Guilford Publications.',
      'Vu, G. T., & Duy, T. T. (2025). Ho Chi Minh City University of Education Journal of Science, 22(9).',
    ],
  },
};
