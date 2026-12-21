import type { PlutchikContent } from '@/content/vi/plutchik';

export const plutchikContentEn: PlutchikContent = {
  status: 'draft-needs-review',
  branches: {
    joy: {
      id: 'joy',
      name: 'Joy',
      shortHint: 'Warm, uplifted, smiling, eager to share',
      levels: {
        1: {
          level: 1,
          label: 'Serenity',
          intensityTitle: 'Mild · Serenity',
          bodyCue: 'Light, relaxed, steady breathing, and a quiet, settled mind.',
        },
        2: {
          level: 2,
          label: 'Joy',
          intensityTitle: 'Moderate · Joy',
          bodyCue: 'Upbeat mood, smiling easily, open in conversation, and glad to share.',
        },
        3: {
          level: 3,
          label: 'Ecstasy',
          intensityTitle: 'Strong · Ecstasy',
          bodyCue: 'Thrilled, fast heartbeat from excitement, deeply moved or energized.',
        },
      },
    },
    trust: {
      id: 'trust',
      name: 'Trust',
      shortHint: 'Safe, open, grounded, unguarded',
      levels: {
        1: {
          level: 1,
          label: 'Acceptance',
          intensityTitle: 'Mild · Acceptance',
          bodyCue: 'Open-minded, unguarded, ready to listen without rushing to judge.',
        },
        2: {
          level: 2,
          label: 'Trust',
          intensityTitle: 'Moderate · Trust',
          bodyCue: 'Feeling safe and supported, willing to lean on someone you rely on.',
        },
        3: {
          level: 3,
          label: 'Admiration',
          intensityTitle: 'Strong · Admiration',
          bodyCue: 'Deep respect, warmth, and feeling genuinely inspired.',
        },
      },
    },
    fear: {
      id: 'fear',
      name: 'Fear',
      shortHint: 'Uneasy, worried, restless, fast heartbeat',
      levels: {
        1: {
          level: 1,
          label: 'Apprehension',
          intensityTitle: 'Mild · Apprehension',
          bodyCue: 'Hesitant, cautious, second-guessing before acting, slight knot in stomach.',
        },
        2: {
          level: 2,
          label: 'Fear',
          intensityTitle: 'Moderate · Fear',
          bodyCue: 'Restless, worried, sweaty palms, quick heartbeat, hard to focus.',
        },
        3: {
          level: 3,
          label: 'Terror',
          intensityTitle: 'Strong · Terror',
          bodyCue: 'Pounding heart, tense muscles, rapid breathing, mind blanking out.',
        },
      },
    },
    surprise: {
      id: 'surprise',
      name: 'Surprise',
      shortHint: 'Caught off guard, wide-eyed, curious',
      levels: {
        1: {
          level: 1,
          label: 'Distraction',
          intensityTitle: 'Mild · Distraction',
          bodyCue: 'Attention pulled suddenly toward something unexpected around you.',
        },
        2: {
          level: 2,
          label: 'Surprise',
          intensityTitle: 'Moderate · Surprise',
          bodyCue: 'Startled, wide-eyed, wanting to ask questions and understand right away.',
        },
        3: {
          level: 3,
          label: 'Amazement',
          intensityTitle: 'Strong · Amazement',
          bodyCue: 'Momentarily stunned, slowed down, and briefly at a loss for words.',
        },
      },
    },
    sadness: {
      id: 'sadness',
      name: 'Sadness',
      shortHint: 'Let down, quiet, wanting space',
      levels: {
        1: {
          level: 1,
          label: 'Pensiveness',
          intensityTitle: 'Mild · Pensiveness',
          bodyCue: 'Reflective, quiet, inward thoughts needing a little personal space.',
        },
        2: {
          level: 2,
          label: 'Sadness',
          intensityTitle: 'Moderate · Sadness',
          bodyCue: 'Heavy-hearted, quieter than usual, wishing for comfort or solitude.',
        },
        3: {
          level: 3,
          label: 'Grief',
          intensityTitle: 'Strong · Grief',
          bodyCue: 'Deep sorrow, tearful, withdrawn, and low energy for daily tasks.',
        },
      },
    },
    disgust: {
      id: 'disgust',
      name: 'Disgust',
      shortHint: 'Drained, averse, wanting distance',
      levels: {
        1: {
          level: 1,
          label: 'Boredom',
          intensityTitle: 'Mild · Boredom',
          bodyCue: 'Sluggish, unmotivated, sighing often, hard to get started.',
        },
        2: {
          level: 2,
          label: 'Disgust',
          intensityTitle: 'Moderate · Disgust',
          bodyCue: 'Frowning, strong aversion, wanting clear distance from the trigger.',
        },
        3: {
          level: 3,
          label: 'Loathing',
          intensityTitle: 'Strong · Loathing',
          bodyCue: 'Visceral repulsion, shuddering, wanting to pull away immediately.',
        },
      },
    },
    anger: {
      id: 'anger',
      name: 'Anger',
      shortHint: 'Flushed, frustrated, frowning, tense',
      levels: {
        1: {
          level: 1,
          label: 'Annoyance',
          intensityTitle: 'Mild · Annoyance',
          bodyCue: 'Irritable, impatient with small details, furrowed brow.',
        },
        2: {
          level: 2,
          label: 'Anger',
          intensityTitle: 'Moderate · Anger',
          bodyCue: 'Warm face, indignant, sharper tone of voice, tense shoulders.',
        },
        3: {
          level: 3,
          label: 'Rage',
          intensityTitle: 'Strong · Rage',
          bodyCue: 'Clenched jaw or fists, rigid posture, hard to pause before reacting.',
        },
      },
    },
    anticipation: {
      id: 'anticipation',
      name: 'Anticipation',
      shortHint: 'Eager, alert, planning, expectant',
      levels: {
        1: {
          level: 1,
          label: 'Interest',
          intensityTitle: 'Mild · Interest',
          bodyCue: 'Curious, engaged, asking questions and exploring options.',
        },
        2: {
          level: 2,
          label: 'Anticipation',
          intensityTitle: 'Moderate · Anticipation',
          bodyCue: 'Hopeful or keyed up, replaying plans and possible outcomes.',
        },
        3: {
          level: 3,
          label: 'Vigilance',
          intensityTitle: 'Strong · Vigilance',
          bodyCue: 'Hyper-focused on scanning risks ahead and unable to unwind.',
        },
      },
    },
  },
  dyads: {
    optimism: {
      id: 'optimism',
      name: 'Optimism',
      pairLabel: 'Joy + Anticipation',
      description: 'Bright expectation that things ahead can unfold in a hopeful way.',
    },
    love: {
      id: 'love',
      name: 'Love',
      pairLabel: 'Joy + Trust',
      description: 'Warmth, appreciation, and emotional safety in connection.',
    },
    submission: {
      id: 'submission',
      name: 'Submission',
      pairLabel: 'Trust + Fear',
      description: 'Wanting to go along or trust while feeling hesitant about making a mistake.',
    },
    awe: {
      id: 'awe',
      name: 'Awe',
      pairLabel: 'Fear + Surprise',
      description: 'Overwhelmed by something big or sudden that makes you pause.',
    },
    disapproval: {
      id: 'disapproval',
      name: 'Disapproval',
      pairLabel: 'Surprise + Sadness',
      description: 'Caught off guard and let down when reality falls short of hopes.',
    },
    remorse: {
      id: 'remorse',
      name: 'Remorse',
      pairLabel: 'Sadness + Disgust',
      description: 'Regret mixed with self-blame looking back at something that happened.',
    },
    contempt: {
      id: 'contempt',
      name: 'Contempt',
      pairLabel: 'Disgust + Anger',
      description: 'Frustration mixed with aversion and wanting to push something away completely.',
    },
    aggressiveness: {
      id: 'aggressiveness',
      name: 'Aggressiveness',
      pairLabel: 'Anger + Anticipation',
      description: 'Keyed-up readiness to push back or prove a point right away.',
    },
  },
  triggerChips: [
    'Speaking English in class',
    'Group assignment deadline',
    'Midterm score',
    'Friend disagreement',
    'Family expectations',
    'End-of-day exhaustion',
  ],
};
