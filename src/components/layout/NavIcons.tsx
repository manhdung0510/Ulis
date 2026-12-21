import {
  BookOpen,
  Home,
  MessageCircleHeart,
  Palette,
  PenLine,
  SmilePlus,
} from 'lucide-react';

interface IconProps {
  active?: boolean;
}

export function HomeIcon({ active }: IconProps) {
  return <Home size={19} strokeWidth={active ? 2.1 : 1.7} aria-hidden="true" />;
}

export function CheckinIcon({ active }: IconProps) {
  return <SmilePlus size={19} strokeWidth={active ? 2.1 : 1.7} aria-hidden="true" />;
}

export function ExercisesIcon({ active }: IconProps) {
  return <PenLine size={19} strokeWidth={active ? 2.1 : 1.7} aria-hidden="true" />;
}

export function ExperienceIcon({ active }: IconProps) {
  return <Palette size={19} strokeWidth={active ? 2.1 : 1.7} aria-hidden="true" />;
}

export function ConsultIcon({ active }: IconProps) {
  return <MessageCircleHeart size={19} strokeWidth={active ? 2.1 : 1.7} aria-hidden="true" />;
}

export function JournalIcon({ active }: IconProps) {
  return <BookOpen size={19} strokeWidth={active ? 2.1 : 1.7} aria-hidden="true" />;
}
