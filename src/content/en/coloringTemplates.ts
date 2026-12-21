import type { ColoringTemplatesContent } from '@/content/vi/coloringTemplates';

export const coloringTemplatesEn: ColoringTemplatesContent = {
  status: 'draft-needs-review',
  palette: [
    { id: 'joy', colorHex: '#F4D35E', label: 'Joy', colorName: 'Warm Gold' },
    { id: 'trust', colorHex: '#84A98C', label: 'Trust', colorName: 'Sage Green' },
    { id: 'fear', colorHex: '#8D89A6', label: 'Fear', colorName: 'Slate Lavender' },
    { id: 'surprise', colorHex: '#5FA8D3', label: 'Surprise', colorName: 'Sky Teal' },
    { id: 'sadness', colorHex: '#3B63B8', label: 'Sadness', colorName: 'Deep Cobalt' },
    { id: 'disgust', colorHex: '#7A5C91', label: 'Disgust', colorName: 'Muted Plum' },
    { id: 'anger', colorHex: '#E07A5F', label: 'Anger', colorName: 'Warm Coral' },
    { id: 'anticipation', colorHex: '#F4A261', label: 'Anticipation', colorName: 'Peach Amber' },
  ],
  templates: [
    {
      id: 'plutchik-flower',
      name: '8-Petal Plutchik Flower',
      subtitle: 'Color inner and outer petals gently to reflect your emotional balance today.',
      regions: [
        { id: 'center', label: 'Flower center' },
        ...Array.from({ length: 8 }, (_, idx) => ({
          id: `outer-${idx}`,
          label: `Outer petal ${idx + 1}`,
        })),
        ...Array.from({ length: 8 }, (_, idx) => ({
          id: `inner-${idx}`,
          label: `Inner petal ${idx + 1}`,
        })),
      ],
    },
    {
      id: 'sprout-clouds',
      name: 'Growing Sprout & Clouds',
      subtitle: 'Take your time filling in the pot, leaves, and soft drifting clouds.',
      regions: [
        { id: 'sky', label: 'Sky backdrop' },
        { id: 'sun', label: 'Sun' },
        { id: 'cloud-left', label: 'Left cloud' },
        { id: 'cloud-right', label: 'Right cloud' },
        { id: 'pot', label: 'Flowerpot' },
        { id: 'rim', label: 'Pot rim' },
        { id: 'stem', label: 'Stem' },
        { id: 'leaf-left', label: 'Left leaf' },
        { id: 'leaf-right', label: 'Right leaf' },
        { id: 'bud', label: 'Top bud' },
      ],
    },
    {
      id: 'galaxy-moon',
      name: 'Galaxy & Crescent Moon',
      subtitle: 'Unwind among night nebulae, crescent moonlight, and quiet stars.',
      regions: [
        { id: 'backdrop', label: 'Night sky' },
        { id: 'nebula-top', label: 'Upper nebula' },
        { id: 'nebula-bottom', label: 'Lower nebula' },
        { id: 'moon', label: 'Crescent moon' },
        { id: 'planet-1', label: 'Large planet' },
        { id: 'planet-2', label: 'Small planet' },
        { id: 'star-1', label: 'Star 1' },
        { id: 'star-2', label: 'Star 2' },
        { id: 'star-3', label: 'Star 3' },
      ],
    },
    {
      id: 'six-slice-wheel',
      name: '6-Slice Custom Wheel',
      subtitle: 'Adapted from the paper Experience page: fill 5 core slices and name the 6th slice yourself.',
      supportsCustomSliceLabel: true,
      regions: [
        { id: 'slice-0', label: 'Happy' },
        { id: 'slice-1', label: 'Sad' },
        { id: 'slice-2', label: 'Drained' },
        { id: 'slice-3', label: 'Angry' },
        { id: 'slice-4', label: 'Calm' },
        { id: 'slice-5', label: 'Your custom slice' },
      ],
    },
    {
      id: 'emotion-face',
      name: 'Palette of Emotions Within',
      subtitle: 'Assign colors to emotions and fill the silhouette to mirror how much space each holds.',
      supportsLegendTable: true,
      regions: [
        { id: 'forehead', label: 'Forehead (Thoughts)' },
        { id: 'eyes-band', label: 'Gaze band' },
        { id: 'cheek-left', label: 'Left cheek' },
        { id: 'cheek-right', label: 'Right cheek' },
        { id: 'mouth-chin', label: 'Mouth & chin' },
        { id: 'neck-shoulders', label: 'Neck & shoulders' },
      ],
    },
  ],
};
