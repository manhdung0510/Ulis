import { useCallback, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowDown, X } from 'lucide-react';
import heartGlow from '@/assets/brand/heart-glow.webp';
import hoaAvatar from '@/assets/brand/hoa-avatar.webp';
import { hasSeenSplashInSession, markSplashSeenInSession } from '@/services/storage';

const STAR_PARTICLES = [
  { top: '12%', left: '16%', size: 4, delay: '0s', gold: true },
  { top: '18%', left: '78%', size: 3, delay: '0.7s', gold: false },
  { top: '28%', left: '28%', size: 3, delay: '1.4s', gold: false },
  { top: '34%', left: '84%', size: 5, delay: '0.4s', gold: true },
  { top: '48%', left: '12%', size: 4, delay: '1.8s', gold: true },
  { top: '56%', left: '90%', size: 3, delay: '1.1s', gold: false },
  { top: '68%', left: '22%', size: 5, delay: '0.9s', gold: true },
  { top: '74%', left: '72%', size: 4, delay: '2.1s', gold: false },
  { top: '84%', left: '42%', size: 3, delay: '1.5s', gold: true },
  { top: '22%', left: '54%', size: 3, delay: '2.4s', gold: false },
];

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return Boolean(window.matchMedia('(prefers-reduced-motion: reduce)')?.matches);
}

function StaggeredWords({
  text,
  startDelayMs,
  stepMs = 55,
  instant,
}: {
  text: string;
  startDelayMs: number;
  stepMs?: number;
  instant: boolean;
}) {
  const words = text.trim().split(/\s+/);

  if (instant) {
    return <>{text}</>;
  }

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, index) => (
          <span
            key={`${word}-${index}`}
            className="hoa-splash-word"
            style={{ animationDelay: `${startDelayMs + index * stepMs}ms` }}
          >
            {word}
            {index < words.length - 1 ? '\u00A0' : ''}
          </span>
        ))}
      </span>
    </>
  );
}

export function SplashIntro() {
  const { t } = useTranslation();
  const location = useLocation();

  const [visible, setVisible] = useState<boolean>(
    () => location.pathname === '/' && !hasSeenSplashInSession()
  );
  const [exiting, setExiting] = useState(false);
  const [replayCount, setReplayCount] = useState(0);

  const reducedMotion = prefersReducedMotion();

  const dismiss = useCallback(() => {
    markSplashSeenInSession();
    if (reducedMotion) {
      setExiting(false);
      setVisible(false);
      return;
    }
    setExiting(true);
  }, [reducedMotion]);

  useEffect(() => {
    if (!exiting) return;
    const timer = window.setTimeout(() => {
      setExiting(false);
      setVisible(false);
    }, 320);
    return () => window.clearTimeout(timer);
  }, [exiting]);

  useEffect(() => {
    if (location.pathname !== '/' && visible) {
      markSplashSeenInSession();
      setExiting(false);
      setVisible(false);
    }
  }, [location.pathname, visible]);

  useEffect(() => {
    const handleReplay = () => {
      setExiting(false);
      setReplayCount((prev) => prev + 1);
      setVisible(true);
    };
    window.addEventListener('hoa:replay-splash', handleReplay);
    return () => window.removeEventListener('hoa:replay-splash', handleReplay);
  }, []);

  useEffect(() => {
    if (!visible) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        dismiss();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [dismiss, visible]);

  if (!visible) {
    return null;
  }

  const sloganLine1 = t('splash.sloganLine1');
  const sloganLine2 = t('splash.sloganLine2');
  const subtitle = t('splash.subtitle');

  const slogan1Words = sloganLine1.trim().split(/\s+/).length;
  const slogan2Words = sloganLine2.trim().split(/\s+/).length;
  const subtitleWords = subtitle.trim().split(/\s+/).length;

  const line1Start = 650;
  const line2Start = line1Start + slogan1Words * 75 + 120;
  const subtitleStart = line2Start + slogan2Words * 75 + 160;
  const ctaStart = subtitleStart + Math.min(subtitleWords * 42, 950) + 180;

  return (
    <section
      key={replayCount}
      aria-label={t('splash.regionLabel')}
      data-testid="splash-intro"
      className={[
        'no-print bg-night-sea fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto px-4 py-6 text-white transition-all duration-300 sm:px-8 sm:py-8',
        exiting ? 'pointer-events-none -translate-y-4 opacity-0' : 'translate-y-0 opacity-100',
      ].join(' ')}
    >
      {/* Floating stardust particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {STAR_PARTICLES.map((star, idx) => (
          <span
            key={idx}
            className="hoa-splash-twinkle absolute rounded-full"
            style={{
              top: star.top,
              left: star.left,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDelay: star.delay,
              backgroundColor: star.gold ? '#F7E8B5' : '#A9C3FF',
              boxShadow: star.gold
                ? '0 0 8px rgba(247, 232, 181, 0.7)'
                : '0 0 8px rgba(169, 195, 255, 0.65)',
            }}
          />
        ))}
      </div>

      {/* Top bar with Skip button available immediately */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl items-center justify-between gap-4">
        <div
          className={reducedMotion ? 'inline-flex items-center gap-2.5' : 'hoa-splash-rise inline-flex items-center gap-2.5'}
          style={reducedMotion ? undefined : { animationDelay: '80ms' }}
        >
          <img
            src={hoaAvatar}
            alt={t('app.name')}
            className="h-9 w-9 rounded-sm border border-[#4C7CDC]/60 object-cover"
          />
          <span className="font-serif text-lg font-semibold tracking-tight text-white">
            {t('app.name')}
          </span>
        </div>

        <button
          type="button"
          onClick={dismiss}
          className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-sm border border-white bg-white px-3.5 text-xs font-semibold uppercase tracking-wider text-[#111D67] shadow-lifted transition-colors hover:border-[#F7E8B5] hover:bg-[#F7E8B5] focus-visible:outline-white"
        >
          <span>{t('splash.skip')}</span>
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Center cinematic sequence */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-3xl flex-col items-center py-6 text-center">
        {/* Beat 1: Flanked brand divider like reference image1 */}
        <div className="mb-6 flex w-full max-w-xs items-center justify-center gap-4">
          <span
            aria-hidden="true"
            className={reducedMotion ? 'h-px flex-1 bg-[#F7E8B5]/50' : 'hoa-splash-line h-px flex-1 bg-[#F7E8B5]/50'}
            style={reducedMotion ? undefined : { animationDelay: '120ms' }}
          />
          <span
            className={reducedMotion ? 'font-serif text-lg font-semibold tracking-widest text-[#F7E8B5]' : 'hoa-splash-rise font-serif text-lg font-semibold tracking-widest text-[#F7E8B5]'}
            style={reducedMotion ? undefined : { animationDelay: '180ms' }}
          >
            {t('app.name')}
          </span>
          <span
            aria-hidden="true"
            className={reducedMotion ? 'h-px flex-1 bg-[#F7E8B5]/50' : 'hoa-splash-line h-px flex-1 bg-[#F7E8B5]/50'}
            style={reducedMotion ? undefined : { animationDelay: '120ms' }}
          />
        </div>

        {/* Beat 2: Heart bloom */}
        <div
          className={reducedMotion ? 'relative mb-6' : 'hoa-splash-bloom relative mb-6'}
          style={reducedMotion ? undefined : { animationDelay: '320ms' }}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 -m-4 rounded-full bg-[#4C7CDC]/30 blur-2xl"
          />
          <img
            src={heartGlow}
            alt={t('splash.heartAlt')}
            className="relative h-24 w-24 rounded-full border border-[#F7E8B5]/45 object-cover shadow-lifted sm:h-32 sm:w-32"
          />
        </div>

        {/* Beat 3: Multi-line progressive slogan & poetic text */}
        <h2 className="space-y-1 font-serif text-2xl font-medium italic leading-snug text-[#F7E8B5] sm:text-4xl">
          <span className="block">
            <StaggeredWords
              text={sloganLine1}
              startDelayMs={line1Start}
              stepMs={75}
              instant={reducedMotion}
            />
          </span>
          <span className="block">
            <StaggeredWords
              text={sloganLine2}
              startDelayMs={line2Start}
              stepMs={75}
              instant={reducedMotion}
            />
          </span>
        </h2>

        <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#E8EEFA] sm:text-base">
          <StaggeredWords
            text={subtitle}
            startDelayMs={subtitleStart}
            stepMs={42}
            instant={reducedMotion}
          />
        </p>

        {/* Beat 4: Vertical hairline + credit + Enter button */}
        <div
          className={reducedMotion ? 'mt-7 flex flex-col items-center gap-3' : 'hoa-splash-rise mt-7 flex flex-col items-center gap-3'}
          style={reducedMotion ? undefined : { animationDelay: `${ctaStart}ms` }}
        >
          <span aria-hidden="true" className="h-7 w-px bg-[#F7E8B5]/45" />
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E8EEFA]/85">
            {t('splash.badge')}
          </p>
          <button
            type="button"
            onClick={dismiss}
            className="mt-1 inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full border border-white bg-white px-7 py-2.5 text-sm font-semibold tracking-wide text-[#111D67] shadow-lifted transition-colors hover:border-[#F7E8B5] hover:bg-[#F7E8B5] focus-visible:outline-white"
          >
            <span>{t('splash.exploreCta')}</span>
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <p
        className={reducedMotion ? 'relative z-10 mx-auto max-w-xl text-center text-xs text-[#E8EEFA]/80' : 'hoa-splash-rise relative z-10 mx-auto max-w-xl text-center text-xs text-[#E8EEFA]/80'}
        style={reducedMotion ? undefined : { animationDelay: `${ctaStart + 160}ms` }}
      >
        {t('splash.footerNote')}
      </p>
    </section>
  );
}
