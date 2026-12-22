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
      starter: 'Actual facts contradicting this stressful thought are ',
      tone: 'sage',
    },
    {
      id: 'friend',
      label: 'Close Friend Frame',
      starter: 'If a close ULIS friend faced this, I would gently advise them ',
      tone: 'cobalt',
    },
    {
      id: 'action',
      label: 'Small Step Frame',
      starter: 'An objective view and one small action I can take right now is ',
      tone: 'amber',
    },
  ],
  postEmotionGroups: [
    {
      id: 'relief-calm',
      label: 'Relief & Calm',
      description: 'For the feeling of setting down a heavy load and letting your body relax.',
      emotions: [
        {
          id: 'relieved',
          label: 'Relieved',
          description: 'Feeling the mental knot untangle and initial panic or worry lift.',
        },
        {
          id: 'relaxed',
          label: 'Relaxed',
          description: 'Muscles loosening, breathing steadier, and heart rate settling down.',
        },
        {
          id: 'peaceful',
          label: 'Peaceful',
          description: 'No longer restless or hemmed in; a calmer, quieter headspace.',
        },
        {
          id: 'accepting',
          label: 'Accepting',
          description: 'Opening up to meet reality as it is without staying on guard.',
        },
      ],
    },
    {
      id: 'empathy-connection',
      label: 'Compassion & Connection',
      description: 'For soothing yourself gently instead of staying stuck in self-blame.',
      emotions: [
        {
          id: 'self-kindness',
          label: 'Self-kindness',
          description: 'Gentler toward your own slips and stepping back from harsh labels.',
        },
        {
          id: 'reassured',
          label: 'Reassured / Trusting',
          description: 'Feeling safe, supported, and trusting the help available around you.',
        },
        {
          id: 'understood',
          label: 'Understood',
          description: 'Less lonely, noticing your thoughts clearly named and heard.',
        },
      ],
    },
    {
      id: 'hope-energy',
      label: 'Hope & Lift',
      description: 'For moments when constructive energy starts returning.',
      emotions: [
        {
          id: 'hopeful',
          label: 'Hopeful',
          description: 'Seeing light ahead and trusting things can work out step by step.',
        },
        {
          id: 'optimistic',
          label: 'Optimistic',
          description: 'Seeing a balanced view and brighter possibilities ahead.',
        },
        {
          id: 'curious',
          label: 'Curious',
          description: 'Interested and wanting to explore what comes next.',
        },
        {
          id: 'uplifted',
          label: 'Uplifted / Joyful',
          description: 'Feeling lighter, ready to smile or share with friends.',
        },
      ],
    },
    {
      id: 'steady-proactive',
      label: 'Steady & Proactive',
      description: 'For regaining agency and readiness to take a concrete step.',
      emotions: [
        {
          id: 'steady',
          label: 'Steady / Confident',
          description: 'Feeling capable of handling the situation one piece at a time.',
        },
        {
          id: 'ready',
          label: 'Ready',
          description: 'Motivated to start one small, concrete action right away.',
        },
        {
          id: 'grateful',
          label: 'Grateful',
          description: 'Appreciating lessons learned, support received, or bright spots noticed.',
        },
        {
          id: 'open',
          label: 'Open-minded',
          description: 'Willing to try new perspectives you had not considered before.',
        },
      ],
    },
  ],
};
