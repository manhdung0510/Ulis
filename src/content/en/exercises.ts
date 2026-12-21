import type { ExercisesContent } from '@/content/vi/exercises';

export const exercisesContentEn: ExercisesContent = {
  status: 'draft-needs-review',
  thoughtRecord: {
    steps: {
      situation: {
        title: '1. What just happened that weighed on you?',
        instruction:
          'Briefly record the situation, timing, or specific event that sparked this feeling.',
        label: 'Situation',
        placeholder:
          'For example: Wednesday morning right before my speaking presentation, my heart raced and I forgot my opening line...',
        example:
          'Yesterday afternoon in the library, I saw my midterm grade was 6.5 when I had aimed for 8.0.',
      },
      thoughtEmotion: {
        title: '2. What emotion & automatic thought showed up?',
        instruction:
          'Pause to pick a Plutchik emotion (or sketch freely) and jot down the first thought that flashed through your mind.',
        thoughtLabel: 'What went through my mind',
        thoughtPlaceholder: 'For example: "I am terrible at this, I am going to fail the final..."',
        emotionLabel: 'Strongest emotion in that moment',
        intensityLabel: 'Initial emotion intensity (1–5)',
        example: 'Thought: "I am not making any progress." Emotion: Fear (Apprehension).',
      },
      distortions: {
        title: '3. Does this thought reflect any cognitive pattern?',
        instruction:
          'Browse the 4 grouped tabs of thinking patterns below, or choose "I\'m not sure yet" for a quick 2-step guide.',
        unsureLabel: "I'm not sure yet",
        unsureDescription: 'Open a gentle 2-step helper to narrow down 1–2 closest patterns.',
        example:
          'Thinking "I am not making any progress" from one quiz could reflect "Overgeneralization" or "All-or-Nothing Thinking".',
      },
      evidence: {
        title: '4. Examine the evidence',
        instruction:
          'Look at the thought like a fair observer: what supports it, and what facts point to a fuller picture?',
        forLabel: 'What makes this thought feel true? (optional)',
        forPlaceholder: 'For example: This score was lower than the goal I set...',
        againstLabel: 'What facts show this thought is not the whole truth?',
        againstPlaceholder:
          'For example: My group presentation went well two weeks ago, and I only recently switched study methods...',
        example:
          'For: 6.5 is below my target. Against: I passed comfortably, and my pronunciation got positive feedback earlier this month.',
      },
      reframe: {
        title: '5. Write a balanced thought & notice the shift',
        instruction:
          'Use any prompt frame below to craft a kinder thought, then re-rate tension and select how you feel now.',
        balancedLabel: 'More balanced thought',
        balancedPlaceholder:
          'For example: "A 6.5 is lower than I hoped, and it shows me what to review—it does not mean I am incapable."',
        afterIntensityLabel: 'Tension level after reframing (1–5)',
        example:
          '"This result is not what I aimed for, yet one midterm does not define the whole semester. I can ask my lecturer or a classmate about the parts I missed."',
      },
    },
  },
  distortionSpotter: {
    steps: {
      thought: {
        title: '1. Write down one sticky thought',
        instruction:
          'Tap a ULIS context chip or thought starter if you feel stuck, then finish the thought running through your mind.',
        label: 'Thought I want to examine',
        placeholder: 'For example: "They did not reply to my message, so they must be upset with me."',
        example:
          '"Everyone stayed quiet when I suggested an idea today—they probably think it was silly."',
      },
      pickDistortion: {
        title: '2. Which pattern sounds closest?',
        instruction:
          'Browse the 12 thinking patterns grouped across 4 clean tabs, or click "I\'m not sure yet" for a 2-step helper.',
        unsureLabel: "I'm not sure yet",
        unsureDescription: 'Open a gentle 2-step helper to narrow down 1–2 patterns.',
        example: 'Assuming what others think without checking is often "Mind Reading".',
      },
      reflect: {
        title: '3. A gentle reflection prompt',
        instruction: 'Read the short note and jot down an answer to the prompt below if you like.',
        unsureExplain:
          'You do not have to name the exact pattern right away. Simply pausing to see a thought as a thought—not an automatic fact—already creates space.',
        unsureQuestion:
          'If you looked at this again after a good night of sleep, what remains an objective fact and what is only a guess?',
        noteLabel: 'Brief reflection note (optional)',
        notePlaceholder: 'For example: Everyone might just have been tired or busy taking notes...',
        example: 'Write 1–2 short sentences capturing another perspective you just noticed.',
      },
    },
  },
  thoughtReframing: {
    questions: [
      {
        id: 'evidence',
        label: 'What is the actual evidence?',
        helper: 'What concrete facts prove this thought is 100% true, versus what is anxious guesswork?',
      },
      {
        id: 'friend',
        label: 'If a close friend were in this spot, what would you say?',
        helper: 'We are often far kinder and more realistic with friends than with ourselves.',
      },
      {
        id: 'outcomes',
        label: 'What is the worst, best, and most likely outcome?',
        helper: 'Separate the most realistic outcome from the worst-case story in your head.',
      },
      {
        id: 'time-zoom',
        label: 'How might this look one or six months from now?',
        helper: 'A bit of distance helps clarify how big this moment really is.',
      },
      {
        id: 'control',
        label: 'What part is in my control right now?',
        helper: 'Focus on one small, doable step instead of carrying everything at once.',
      },
    ],
    steps: {
      thought: {
        title: '1. The thought to revisit',
        instruction:
          'Write down one thought weighing on you today and rate how strongly you feel about it right now.',
        label: 'Thought to examine',
        placeholder:
          'For example: "My family expects so much, and I am falling behind everyone else."',
        intensityLabel: 'Current emotion intensity (1–5)',
        example:
          '"My roommate speaks English effortlessly while I still stumble; maybe this major is not for me."',
      },
      pickQuestions: {
        title: '2. Choose 1–3 perspective questions',
        instruction:
          'Pick between 1 and 3 questions that feel most helpful for looking at this thought.',
        limitHint: 'Select at least 1 and at most 3 questions.',
        maxError: 'Please select up to 3 questions so it stays manageable.',
        example:
          'Many students find "What would I say to a close friend?" the easiest place to start.',
      },
      rewrite: {
        title: '3. Write a more balanced thought',
        instruction:
          'Use the questions you selected and the 3 prompt frames below to rephrase your thought into something fairer.',
        selectedPromptsHeading: 'Questions you chose as prompts',
        label: 'More balanced thought',
        placeholder:
          'For example: "Everyone starts from a different place. Stumbling means I am still practicing, not that I do not belong here."',
        example: '"My parents ask because they care. I am still working steadily at my own pace."',
      },
      afterIntensity: {
        title: '4. Check in with your feeling now',
        instruction:
          'After writing that out, where does the tension sit and what lighter feelings show up now?',
        label: 'Current emotion intensity (1–5)',
        example:
          'Sometimes intensity shifts just one step from 4 to 3—that small bit of breathing room still counts.',
      },
    },
  },
  emotionAwareness: {
    groups: [
      {
        id: 'joy',
        label: 'Joy',
        description: 'Warm, uplifted, smiling, eager to share.',
        words: ['Serenity', 'Joy', 'Ecstasy'],
      },
      {
        id: 'trust',
        label: 'Trust',
        description: 'Safe, open, grounded, unguarded.',
        words: ['Acceptance', 'Trust', 'Admiration'],
      },
      {
        id: 'fear',
        label: 'Fear',
        description: 'Uneasy, worried, restless, fast heartbeat.',
        words: ['Apprehension', 'Fear', 'Terror'],
      },
      {
        id: 'surprise',
        label: 'Surprise',
        description: 'Caught off guard, wide-eyed, curious.',
        words: ['Distraction', 'Surprise', 'Amazement'],
      },
      {
        id: 'sadness',
        label: 'Sadness',
        description: 'Let down, quiet, wanting space.',
        words: ['Pensiveness', 'Sadness', 'Grief'],
      },
      {
        id: 'disgust',
        label: 'Disgust',
        description: 'Drained, averse, wanting distance.',
        words: ['Boredom', 'Disgust', 'Loathing'],
      },
      {
        id: 'anger',
        label: 'Anger',
        description: 'Flushed, frustrated, frowning, tense.',
        words: ['Annoyance', 'Anger', 'Rage'],
      },
      {
        id: 'anticipation',
        label: 'Anticipation',
        description: 'Eager, alert, planning, expectant.',
        words: ['Interest', 'Anticipation', 'Vigilance'],
      },
    ],
    otherOption: {
      id: 'other',
      label: 'Other / Unclear emotion',
      description: 'For moments that feel mixed, foggy, or easier to sketch than put into words.',
    },
    bodySensations: [
      { id: 'shoulders', label: 'Tightness in shoulders or neck' },
      { id: 'heartbeat', label: 'Fast or pounding heartbeat' },
      { id: 'chest', label: 'Heaviness or tightness in chest' },
      { id: 'stomach', label: 'Butterflies or knot in stomach' },
      { id: 'head', label: 'Heavy head or difficulty focusing' },
      { id: 'breath', label: 'Shallow or quick breathing' },
      { id: 'relaxed', label: 'Relaxed muscles, steady breathing' },
      { id: 'unsure-body', label: 'Not noticing a clear physical sensation' },
    ],
    steps: {
      group: {
        title: '1. Choose the Plutchik emotion branch',
        instruction: 'Pick one of the 8 Plutchik branches, or choose "Other" to write or sketch freely.',
        example: 'Before a deadline, "Fear" or "Anticipation" might feel closest.',
      },
      words: {
        title: '2. Pinpoint the intensity or draw it out',
        instruction: 'Select mild, moderate, or strong with body cues—or express freely if you chose Other.',
        example: 'Within Fear, "Apprehension" feels much gentler than "Terror".',
      },
      body: {
        title: '3. Notice signals in your body',
        instruction: 'Do a quick scan from head to toe to see where this feeling shows up physically.',
        example: 'Many people notice raised shoulders or shorter breaths when feeling pressured.',
      },
      context: {
        title: '4. What seems connected to this feeling?',
        instruction: 'Tap a ULIS context chip or jot down the event linked to what you are noticing.',
        label: 'Connected context',
        placeholder:
          'For example: I have been studying nonstop for three classes since morning and still have readings left...',
        example:
          'Just got off a phone call about junior-year internship plans and felt pulled in several directions.',
      },
    },
    summaryTemplatePrefix: 'Right now I am feeling',
  },
};
