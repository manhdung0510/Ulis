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
          aliasLabel: 'Calm',
          intensityTitle: 'Mild · Serenity',
          bodyCue: 'Light, comfortable, relaxed muscles, steady breathing, and a calm mind.',
        },
        2: {
          level: 2,
          label: 'Joy',
          intensityTitle: 'Moderate · Joy',
          bodyCue: 'Upbeat mood, smiling often, open in conversation, eager to share with others.',
        },
        3: {
          level: 3,
          label: 'Ecstasy',
          intensityTitle: 'Strong · Ecstasy',
          bodyCue: 'Buoyant, racing heart, thrilled enough to cheer, laugh aloud, or tear up happily.',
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
          bodyCue: 'Open, unguarded, ready to listen and let others be themselves without judgment.',
        },
        2: {
          level: 2,
          label: 'Trust',
          intensityTitle: 'Moderate · Trust',
          bodyCue: 'Feeling safe alongside someone, willing to share personal stories and lean on support.',
        },
        3: {
          level: 3,
          label: 'Admiration',
          intensityTitle: 'Strong · Admiration',
          bodyCue: 'Deep respect and admiration, strongly inspired and wanting to learn from them.',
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
          aliasLabel: 'Worry',
          intensityTitle: 'Mild · Apprehension',
          bodyCue: 'Cautious, hesitant, unsure, second-guessing before acting, slight knot in the stomach.',
        },
        2: {
          level: 2,
          label: 'Fear',
          intensityTitle: 'Moderate · Fear',
          bodyCue: 'Restless, worried, sweaty palms or forehead, fast heartbeat, hard to stay focused.',
        },
        3: {
          level: 3,
          label: 'Terror',
          intensityTitle: 'Strong · Terror',
          bodyCue: 'Heart pounding hard, tense muscles, trembling, rapid breathing, blank mind, urge to flee.',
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
          bodyCue: 'Gaze drawn in, curious, paying closer attention to what is unfolding right now.',
        },
        2: {
          level: 2,
          label: 'Surprise',
          intensityTitle: 'Moderate · Surprise',
          bodyCue: 'Startled, wide-eyed, wanting to ask questions or learn more immediately.',
        },
        3: {
          level: 3,
          label: 'Amazement',
          intensityTitle: 'Strong · Amazement',
          bodyCue: 'Stunned, wide-eyed, jaw dropped, slowed reaction, briefly at a loss for words.',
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
          bodyCue: 'Gazing afar, reflective, quiet, inward thoughts needing personal space.',
        },
        2: {
          level: 2,
          label: 'Sadness',
          intensityTitle: 'Moderate · Sadness',
          bodyCue: 'Downhearted, let down, quieter than usual, wanting solitude or gentle comfort.',
        },
        3: {
          level: 3,
          label: 'Grief',
          intensityTitle: 'Strong · Grief',
          bodyCue: 'Deep sorrow (loss or hurt), choking up in tears, withdrawing, trouble focusing, disrupted sleep or appetite.',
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
          bodyCue: 'Sluggish, unmotivated, sighing easily, lacking drive to start tasks or talk.',
        },
        2: {
          level: 2,
          label: 'Disgust',
          intensityTitle: 'Moderate · Disgust',
          bodyCue: 'Frowning, strong dislike, wanting distance or feeling clear resistance.',
        },
        3: {
          level: 3,
          label: 'Loathing',
          intensityTitle: 'Strong · Loathing',
          bodyCue: 'Surging aversion, queasiness, shuddering, grimacing, and wanting immediate distance.',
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
          bodyCue: 'Irritable, sighing easily, furrowed brow, losing patience over small details.',
        },
        2: {
          level: 2,
          label: 'Anger',
          intensityTitle: 'Moderate · Anger',
          bodyCue: 'Warm face, indignant, deep frown, speaking louder or faster, sharp tone.',
        },
        3: {
          level: 3,
          label: 'Rage',
          intensityTitle: 'Strong · Rage',
          bodyCue: 'Hard to hold back words or actions, shouting, rigid body, clenched jaw or fists.',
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
          bodyCue: 'Curious, engaged, wanting to dig deeper, asking questions and exploring details.',
        },
        2: {
          level: 2,
          label: 'Anticipation',
          intensityTitle: 'Moderate · Anticipation',
          bodyCue: 'Eager, hopeful, mild butterflies, planning ahead or picturing a good outcome.',
        },
        3: {
          level: 3,
          label: 'Vigilance',
          intensityTitle: 'Strong · Vigilance',
          bodyCue: 'Hyper-focused, scanning surroundings, anticipating risks and preparing backup plans, unable to unwind.',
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
