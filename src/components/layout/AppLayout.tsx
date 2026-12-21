import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Droplets, Sprout } from 'lucide-react';
import hoaAvatar from '@/assets/brand/hoa-avatar.webp';
import { DemoNotice } from '@/components/ui/DemoNotice';
import { FEATURES } from '@/config/features';
import { FEEDBACK_FORM_URL } from '@/config/app';
import { changeAppLanguage } from '@/i18n';
import {
  clearAllUserDataInStorage,
  isUsingMemoryFallback,
  readStorageState,
} from '@/services/storage';
import { useToast } from '@/components/ui/useToast';
import { DeleteAllDataDialog } from './DeleteAllDataDialog';
import { GlobeIcon } from '@/components/ui/Icons';
import {
  CheckinIcon,
  ConsultIcon,
  ExercisesIcon,
  ExperienceIcon,
  HomeIcon,
  JournalIcon,
} from './NavIcons';
import type { AppLanguage } from '@/types/domain';

export function AppLayout({ children }: { children: ReactNode }) {
  const { t, i18n } = useTranslation();
  const { showToast } = useToast();
  const location = useLocation();
  const navigate = useNavigate();

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [memoryFallback, setMemoryFallback] = useState(() => isUsingMemoryFallback());
  const [waterDrops, setWaterDrops] = useState<number>(() => readStorageState().waterDrops ?? 0);

  useEffect(() => {
    setMemoryFallback(isUsingMemoryFallback());
    setWaterDrops(readStorageState().waterDrops ?? 0);
  }, [location.pathname]);

  useEffect(() => {
    const syncDrops = () => {
      setWaterDrops(readStorageState().waterDrops ?? 0);
    };
    window.addEventListener('hoa:data-reset', syncDrops);
    window.addEventListener('hoa:garden-updated', syncDrops);
    return () => {
      window.removeEventListener('hoa:data-reset', syncDrops);
      window.removeEventListener('hoa:garden-updated', syncDrops);
    };
  }, []);

  const currentLang: AppLanguage = i18n.language === 'en' ? 'en' : 'vi';

  const navItems = [
    { to: '/', label: t('nav.home'), icon: HomeIcon, end: true },
    { to: '/check-in', label: t('nav.checkin'), icon: CheckinIcon, end: false },
    { to: '/bai-tap', label: t('nav.exercises'), icon: ExercisesIcon, end: false },
    { to: '/trai-nghiem', label: t('nav.experience'), icon: ExperienceIcon, end: false },
    { to: '/tham-van', label: t('nav.consult'), icon: ConsultIcon, end: false },
    { to: '/nhat-ky', label: t('nav.journal'), icon: JournalIcon, end: false },
  ];

  const handleToggleLanguage = () => {
    const nextLang: AppLanguage = currentLang === 'vi' ? 'en' : 'vi';
    changeAppLanguage(nextLang);
  };

  const handleDeleteAll = () => {
    clearAllUserDataInStorage();
    setWaterDrops(0);
    showToast(t('journal.deleteAllSuccessToast'));
    navigate('/', { replace: true });
    window.dispatchEvent(new CustomEvent('hoa:data-reset'));
  };

  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <a href="#main-content" className="skip-link no-print">
        {t('app.skipToContent')}
      </a>

      <div className="no-print">
        <DemoNotice variant="banner" />
        {memoryFallback && (
          <div
            role="status"
            className="border-b border-border-subtle bg-primary-soft px-4 py-1.5 text-center text-xs text-ink"
          >
            {t('app.memoryFallbackNotice')}
          </div>
        )}
      </div>

      <header className="no-print sticky top-0 z-30 border-b border-border-subtle bg-surface/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2.5 font-serif text-xl font-semibold tracking-tight text-ink"
          >
            <img
              src={hoaAvatar}
              alt=""
              aria-hidden="true"
              className="h-8 w-8 rounded-sm border border-border-subtle object-cover"
            />
            <span>{t('app.name')}</span>
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    [
                      'inline-flex min-h-[44px] items-center gap-1.5 rounded-sm px-3 py-2 text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-primary-soft text-primary'
                        : 'text-ink hover:bg-sand/80',
                    ].join(' ')
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon active={isActive} />
                      <span>{item.label}</span>
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to="/trai-nghiem"
              aria-label={t('nav.sproutAriaLabel', { count: waterDrops })}
              title={t('nav.sproutTitle')}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-sm border border-border-subtle bg-sand/90 px-2.5 text-xs font-semibold text-ink transition-colors hover:border-border-strong hover:bg-primary-soft"
            >
              <Sprout className="h-4 w-4 text-secondary" aria-hidden="true" />
              <Droplets className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              <span>{waterDrops}</span>
            </Link>

            {FEATURES.languageSwitch && (
              <button
                type="button"
                onClick={handleToggleLanguage}
                aria-label={`${t('nav.languageLabel')}: ${currentLang.toUpperCase()}`}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-sm border border-border-strong bg-surface px-2.5 text-xs font-semibold tracking-wide text-ink shadow-soft transition-colors hover:bg-sand sm:px-3"
              >
                <GlobeIcon size={15} />
                <span>{currentLang === 'vi' ? 'VI / EN' : 'EN / VI'}</span>
              </button>
            )}
          </div>
        </div>
      </header>

      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 pb-24 sm:px-6 sm:py-8 md:pb-12 lg:px-8"
      >
        {children}
      </main>

      <footer className="no-print border-t border-border-subtle bg-sand/60 pb-20 md:pb-6">
        <div className="mx-auto max-w-6xl space-y-4 px-4 py-6 sm:px-6 lg:px-8">
          <DemoNotice variant="disclaimer" />

          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-muted">
            <p>{t('footer.projectNote')}</p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              {FEATURES.supportPage && (
                <Link
                  to="/ho-tro"
                  className="inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-primary"
                >
                  {t('footer.supportLink')}
                </Link>
              )}
              <Link
                to="/huong-dan"
                className="inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-primary"
              >
                {t('footer.guideLink')}
              </Link>
              {FEATURES.feedbackButton && FEEDBACK_FORM_URL.trim() !== '' && (
                <a
                  href={FEEDBACK_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-primary"
                >
                  {t('footer.feedbackLink')}
                </a>
              )}
              {location.pathname !== '/nhat-ky' && (
                <button
                  type="button"
                  onClick={() => setDeleteDialogOpen(true)}
                  className="inline-flex min-h-[44px] cursor-pointer items-center text-left text-primary underline underline-offset-4 hover:text-primary-hover"
                >
                  {t('footer.deleteDataLink')}
                </button>
              )}
            </div>
          </div>
        </div>
      </footer>

      <nav
        aria-label="Mobile bottom navigation"
        className="no-print fixed inset-x-0 bottom-0 z-30 border-t border-border-subtle bg-surface/95 backdrop-blur-sm md:hidden"
      >
        <ul className="grid grid-cols-6">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.to} className="min-w-0">
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    [
                      'flex min-h-[54px] flex-col items-center justify-center gap-0.5 px-0.5 py-1.5 text-[10px] font-medium leading-tight transition-colors',
                      isActive ? 'text-primary' : 'text-muted hover:text-ink',
                    ].join(' ')
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon active={isActive} />
                      <span className="max-w-full truncate">{item.label}</span>
                    </>
                  )}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>

      <DeleteAllDataDialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
        onConfirmedDelete={handleDeleteAll}
      />
    </div>
  );
}
