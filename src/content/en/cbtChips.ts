import type { CbtChipsContent } from '@/content/vi/cbtChips';

export const cbtChipsEn: CbtChipsContent = {
  status: 'draft-needs-review',
  contextChipGroups: [
    {
      id: 'academic-language',
      label: 'Academics & Language Pressure',
      chips: [
        'Speaking or presenting in English before class',
        'Called on to answer / receiving lecturer feedback',
        'Checking quiz or midterm scores',
        'Struggling to retain vocabulary or grammar',
        'Preparing for certification or exit exams',
      ],
    },
    {
      id: 'groupwork-peer',
      label: 'Groupwork & Peer Pressure',
      chips: [
        'Crowded group assignment deadlines',
        'Misunderstanding or tension with teammates',
        'Sent a study message and waiting on a reply',
        'Comparing myself to confident peers around me',
      ],
    },
    {
      id: 'career-personal',
      label: 'Direction & Everyday Life',
      chips: [
        'Choosing a specialization or internship track',
        'Expectations or pressure from family',
        'Exhausted or losing sleep after long campus days',
        'Monthly living expenses and budget stress',
      ],
    },
  ],
  thoughtStarterGroups: [
    {
      id: 'self-doubt',
      label: 'Self-Doubt & Blame',
      chips: [
        'I feel like I am not good enough because...',
        'I always mess things up whenever...',
        'Even after trying hard, I still feel...',
      ],
    },
    {
      id: 'mind-reading',
      label: 'Fear of Judgment',
      chips: [
        'Everyone around me probably thinks I am...',
        'My lecturer or classmates look at me as if...',
        'If I speak up right now, people will probably...',
      ],
    },
    {
      id: 'catastrophizing',
      label: 'Catastrophizing',
      chips: [
        'If this does not go well, the consequence will be...',
        'Everything is slipping out of control because...',
        'At this rate, I am going to...',
      ],
    },
    {
      id: 'rigid-rules',
      label: 'Rigid "Should" & "Must"',
      chips: [
        'By this year or course, I should already...',
        'I am not allowed to make any mistake with...',
      ],
    },
  ],
  reframingFrames: [
    {
      id: 'evidence',
      label: 'Evidence Frame',
      starter: 'Actual facts suggesting this worry is not the whole truth are ',
      tone: 'sage',
    },
    {
      id: 'friend',
      label: 'Close Friend Frame',
      starter: 'If a close ULIS friend faced this, I would gently tell them ',
      tone: 'cobalt',
    },
    {
      id: 'action',
      label: 'Small Step Frame',
      starter: 'A fair perspective and one small step I can take right now is ',
      tone: 'amber',
    },
  ],
  postEmotionGroups: [
    {
      id: 'relief-calm',
      label: 'Relief & Calm',
      emotions: [
        { id: 'relieved', label: 'Relieved', description: 'Initial knot of tension feels lighter.' },
        { id: 'relaxed', label: 'Relaxed', description: 'Body easing, breathing steadier.' },
        { id: 'peaceful', label: 'Peaceful', description: 'Quieter, more settled headspace.' },
        { id: 'accepting', label: 'Accepting', description: 'Meeting reality with less resistance.' },
      ],
    },
    {
      id: 'empathy-connection',
      label: 'Compassion & Connection',
      emotions: [
        { id: 'self-kindness', label: 'Self-kindness', description: 'Gentler toward my own slips.' },
        { id: 'reassured', label: 'Reassured / Trusting', description: 'Feeling steadier and supported.' },
        { id: 'understood', label: 'Understood', description: 'Thoughts feel clearly named.' },
      ],
    },
    {
      id: 'hope-energy',
      label: 'Hope & Lift',
      emotions: [
        { id: 'hopeful', label: 'Hopeful', description: 'Seeing a gentle way forward.' },
        { id: 'optimistic', label: 'Optimistic', description: 'Noticing balanced possibilities.' },
        { id: 'curious', label: 'Curious', description: 'Interested in trying the next step.' },
        { id: 'uplifted', label: 'Uplifted', description: 'Lighter spirit, easier to smile.' },
      ],
    },
    {
      id: 'steady-proactive',
      label: 'Steady & Proactive',
      emotions: [
        { id: 'steady', label: 'Steady / Confident', description: 'Able to handle this step by step.' },
        { id: 'ready', label: 'Ready', description: 'Motivated for one small concrete action.' },
        { id: 'grateful', label: 'Grateful', description: 'Appreciating my effort and bright spots.' },
        { id: 'open', label: 'Open-minded', description: 'Willing to try a kinder perspective.' },
      ],
    },
  ],
};
