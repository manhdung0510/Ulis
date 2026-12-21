import type { CheckinContent } from '@/content/vi/checkin';
import { checkinContentVi } from '@/content/vi/checkin';

export const checkinContentEn: CheckinContent = {
  status: 'draft-needs-review',
  emotionOrder: checkinContentVi.emotionOrder,
  warmResponses: {
    joy:
      'It is lovely when something softens your day or brings a smile. You might jot down this small moment to revisit later.',
    trust:
      'Feeling grounded and trusting is a steady anchor. Take a quiet moment to notice what helped you feel safe today.',
    fear:
      'Apprehension or fear often shows up when something ahead matters deeply to you. Sorting the thought step by step can ease the tension.',
    surprise:
      'Something unexpected just caught your attention. A few steady breaths can help you notice how you want to respond.',
    sadness:
      'Sadness is a natural response when something feels heavy or disappointing. Give yourself gentle breathing room without rushing.',
    disgust:
      'Feeling drained or averse can be a sign of overload. Letting yourself step back for a brief pause is completely okay.',
    anger:
      'Irritation or anger often highlights a boundary or expectation that felt crossed. Naming it clearly helps steady your next step.',
    anticipation:
      'Anticipation or vigilance shows you are preparing thoughtfully for what is next. Separating what you control from distant worries can help.',
    peaceful:
      'Moments of calm are worth noticing. You might jot down one small thing helping you feel grounded right now.',
    joyful:
      'It is nice to have something lift your day. If you like, name the nuance behind this feeling so you can remember it later.',
    anxious:
      'Anxiety often shows up when something ahead matters to you. Putting the thought into words can make it easier to examine.',
    stressed:
      'When deadlines and tasks pile up, tension builds fast. Slowing down to sort one thought at a time can create breathing room.',
    sad:
      'Sadness is a natural response when things feel heavy or disappointing. You do not have to rush past it right away.',
    angry:
      'Anger often points to a boundary or expectation that felt crossed. Naming what happened clearly can help steady your next step.',
    tired:
      'Your mind and body may simply be asking for rest. You do not need to solve everything in one sitting today.',
    confused:
      'Feeling unsure where to start is completely normal when a lot is happening at once. Separating one piece at a time helps.',
  },
  moodToExercises: checkinContentVi.moodToExercises,
};
