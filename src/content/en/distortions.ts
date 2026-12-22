import type { DistortionsContent } from '@/content/vi/distortions';

export const distortionsEn: DistortionsContent = {
  status: 'draft-needs-review',
  categories: [
    {
      id: 'self-criticism',
      label: 'Self-Criticism & Self-Blame',
      subtitle: 'When you tend to judge yourself harshly, attach labels, or shoulder all blame.',
    },
    {
      id: 'gloomy-catastrophic',
      label: 'Gloomy Filter & Catastrophizing',
      subtitle: 'When you zoom in on negatives or expect the worst-case scenario immediately.',
    },
    {
      id: 'jumping-tunnel',
      label: 'Jumping to Conclusions & Tunnel Vision',
      subtitle: 'When you guess what others think or view one flaw as the whole story.',
    },
    {
      id: 'absolute-emotional',
      label: 'All-or-Nothing & Emotional Traps',
      subtitle: 'When things look black-and-white or temporary feelings feel like fixed facts.',
    },
  ],
  items: [
    {
      id: 'labeling',
      categoryId: 'self-criticism',
      name: 'Labeling',
      description:
        'Attaching a fixed negative label to yourself or others based on one slip or imperfect moment.',
      example: 'Forgot discussion notes once → Label yourself "careless and useless".',
      promptQuestion:
        'Are you describing one specific action that happened, or defining your entire self by it?',
      tip: 'Missing one cue is an action; "I am incompetent" is just a temporary label.',
      pageRef: 'Notebook p. 9, 18',
    },
    {
      id: 'personalization',
      categoryId: 'self-criticism',
      name: 'Personalization',
      description:
        'Taking full blame and responsibility for outcomes driven by factors beyond your control.',
      example:
        'The study group seems quiet → Assume right away: "They are silent because of what I said."',
      promptQuestion:
        'Besides you, what other external factors or circumstances could explain this situation?',
      pageRef: 'Notebook p. 10, 18',
    },
    {
      id: 'should-statements',
      categoryId: 'self-criticism',
      name: '"Should" & "Must" Thinking',
      description:
        'Setting rigid rules about what you or others must do, fueling guilt or resentment.',
      example: '"As a sophomore, I must speak confidently in class and never feel nervous."',
      promptQuestion:
        'If you soften "I must" into "I hope to" or "I am practicing", how does the pressure shift?',
      pageRef: 'Notebook p. 10, 18',
    },
    {
      id: 'mental-filter',
      categoryId: 'gloomy-catastrophic',
      name: 'Mental Filter',
      description:
        'Zooming in on one small negative detail while filtering out everything else that went well.',
      example:
        'Praised for clear essay structure with two grammar slips → Spend all night dwelling on those two slips.',
      promptQuestion:
        'If you shrink that one detail slightly, what efforts or bright spots remain in the full picture?',
      pageRef: 'Notebook p. 9, 18',
    },
    {
      id: 'disqualifying-positive',
      categoryId: 'gloomy-catastrophic',
      name: 'Disqualifying the Positive',
      description:
        'Brushing off compliments or good results by claiming they were luck or mere politeness.',
      example: 'Praised for clean slides → Reply: "Nothing special, just got lucky."',
      promptQuestion:
        'If a close ULIS friend earned the same praise, would you dismiss their effort that quickly?',
      pageRef: 'Notebook p. 9, 18',
    },
    {
      id: 'catastrophizing',
      categoryId: 'gloomy-catastrophic',
      name: 'Catastrophizing',
      description:
        'Predicting the worst possible outcome and blowing a setback out of proportion without evidence.',
      example: 'Submitted 10 minutes late → Panic: "I will definitely fail this course and ruin my future."',
      promptQuestion:
        'How likely is the worst-case scenario really, and what is a much more realistic outcome?',
      pageRef: 'Notebook p. 9, 18',
    },
    {
      id: 'mind-reading',
      categoryId: 'jumping-tunnel',
      name: 'Mind Reading',
      description:
        'Assuming you know someone is thinking negatively about you without checking or evidence.',
      example: 'Classmate has not replied since noon → Conclude: "They find me annoying and dislike me."',
      promptQuestion:
        'What ordinary explanations exist (busy in class, away from phone) besides them disliking you?',
      pageRef: 'Notebook p. 9, 18',
    },
    {
      id: 'overgeneralization',
      categoryId: 'jumping-tunnel',
      name: 'Overgeneralization',
      description:
        'Drawing a sweeping, gloomy conclusion for the whole future from a single setback.',
      example: 'Lower midterm score than hoped → Conclude: "I will never be good at this subject."',
      promptQuestion:
        'Does one imperfect moment today truly decide your ability and entire future?',
      pageRef: 'Notebook p. 10, 18',
    },
    {
      id: 'tunnel-vision',
      categoryId: 'jumping-tunnel',
      name: 'Tunnel Vision',
      description:
        'Seeing only one negative slice of a person or situation while missing the broader context.',
      example: 'Lecturer points out one slide flaw → Judge: "They never appreciate anything, just criticize."',
      promptQuestion:
        'Stepping back one pace, what wider angle helps you see the situation more fairly?',
      pageRef: 'Notebook p. 10, 18',
    },
    {
      id: 'all-or-nothing',
      categoryId: 'absolute-emotional',
      name: 'All-or-Nothing Thinking',
      description:
        'Viewing performance in strict extremes—total perfection or complete failure—with no middle ground.',
      example: 'Stumbled over two English sentences → Think: "Everything is ruined, total failure."',
      promptQuestion:
        'Between "Perfect" and "Total failure", what does the middle ground of "Good enough / Learning" look like?',
      pageRef: 'Notebook p. 9, 18',
    },
    {
      id: 'emotional-reasoning',
      categoryId: 'absolute-emotional',
      name: 'Emotional Reasoning',
      description:
        'Believing that an uncomfortable feeling you have right now proves an objective negative truth.',
      example: 'Feeling heavy and anxious today → Conclude: "I truly am incapable."',
      promptQuestion:
        'Is this feeling temporary mental weather passing through, or factual proof about who you are?',
      pageRef: 'Notebook p. 9, 18',
    },
    {
      id: 'magnification-minimization',
      categoryId: 'absolute-emotional',
      name: 'Magnification & Minimization',
      description:
        'Blowing small mistakes up under a magnifying glass while shrinking your genuine strengths.',
      example: 'Replay one mispronounced word all week, yet call a 9/10 quiz "meaningless".',
      promptQuestion:
        'Are you using a magnifying glass for slips and a shrinking lens for your own progress?',
      pageRef: 'Notebook p. 9, 18',
    },
  ],
};
