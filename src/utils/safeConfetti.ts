import confetti, { type Options } from 'canvas-confetti';

/**
 * Kích hoạt hiệu ứng cánh hoa/hạt nhẹ nhàng, tôn trọng prefers-reduced-motion
 * và tự bỏ qua trên môi trường thiếu Canvas 2D như jsdom.
 */
export function fireGentleConfetti(options: Options): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (typeof navigator !== 'undefined' && /jsdom/i.test(navigator.userAgent)) {
    return;
  }

  try {
    const probe = document.createElement('canvas');
    if (!probe.getContext('2d')) return;
    void confetti({
      ...options,
      disableForReducedMotion: true,
    });
  } catch {
    // Bỏ qua an toàn nếu trình duyệt chặn canvas
  }
}
