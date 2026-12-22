import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import App from '@/app/App';
import { changeAppLanguage } from '@/i18n';
import { resetSimulatedDelayRange, setSimulatedDelayRange } from '@/services/delay';
import { clearAllUserDataInStorage } from '@/services/storage';
import { guideContentVi } from '@/content/vi/guide';
import { guideContentEn } from '@/content/en/guide';
import { supportContentVi } from '@/content/vi/support';
import { supportContentEn } from '@/content/en/support';
import { mosaicContentVi } from '@/content/vi/mosaic';
import { mosaicContentEn } from '@/content/en/mosaic';
import { vi as viLocale } from '@/i18n/vi';
import { en as enLocale } from '@/i18n/en';

function flattenStrings(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.flatMap(flattenStrings);
  if (value && typeof value === 'object') {
    return Object.values(value).flatMap(flattenStrings);
  }
  return [];
}

describe('Milestone 1 — Brand Identity, Splash, 6-Tab Nav, Ecosystem, Support & Guide', () => {
  const originalMatchMedia = window.matchMedia;
  const originalConsoleError = console.error;
  const originalConsoleWarn = console.warn;
  let capturedErrors: unknown[][] = [];
  let capturedWarnings: unknown[][] = [];

  beforeEach(() => {
    setSimulatedDelayRange(0, 0);
    window.localStorage.clear();
    window.sessionStorage.clear();
    clearAllUserDataInStorage();
    changeAppLanguage('vi');
    window.location.hash = '#/';
    capturedErrors = [];
    capturedWarnings = [];
    console.error = (...args: unknown[]) => {
      capturedErrors.push(args);
    };
    console.warn = (...args: unknown[]) => {
      capturedWarnings.push(args);
    };
  });

  afterEach(() => {
    if (capturedErrors.length > 0) {
      originalConsoleError('CAPTURED_ERRORS:', capturedErrors);
    }
    if (capturedWarnings.length > 0) {
      originalConsoleWarn('CAPTURED_WARNINGS:', capturedWarnings);
    }
    cleanup();
    resetSimulatedDelayRange();
    window.matchMedia = originalMatchMedia;
    console.error = originalConsoleError;
    console.warn = originalConsoleWarn;
    vi.restoreAllMocks();
    expect(capturedErrors).toHaveLength(0);
    expect(capturedWarnings).toHaveLength(0);
  });

  it('shows SplashIntro once per session on / and respects prefers-reduced-motion', async () => {
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query === '(prefers-reduced-motion: reduce)',
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    const { unmount } = render(<App />);

    const splash = await screen.findByTestId('splash-intro');
    expect(within(splash).getByText(/“Họa nên bản sắc/)).toBeInTheDocument();
    expect(within(splash).getByText(/Tô sắc tâm hồn”/)).toBeInTheDocument();
    expect(
      within(splash).getByText(/Nơi từng nét vẽ và câu chữ sẽ cùng bạn nâng niu/)
    ).toBeInTheDocument();

    fireEvent.click(within(splash).getByRole('button', { name: /Khám phá Họa/ }));
    expect(screen.queryByTestId('splash-intro')).not.toBeInTheDocument();

    // Replay button on HomePage brings SplashIntro back on demand
    const replayBtn = await screen.findByRole('button', { name: /Xem lại mở đầu/ });
    await screen.findByRole('button', { name: /Gửi một cái ôm/ });
    fireEvent.click(replayBtn);
    expect(await screen.findByTestId('splash-intro')).toBeInTheDocument();
    fireEvent.click(within(screen.getByTestId('splash-intro')).getByRole('button', { name: /Bỏ qua/ }));
    await waitFor(() => {
      expect(screen.queryByTestId('splash-intro')).not.toBeInTheDocument();
    });

    // Re-mounting in the same session should NOT show SplashIntro again
    unmount();
    render(<App />);
    await screen.findByRole('button', { name: /Gửi một cái ôm/ });
    expect(screen.queryByTestId('splash-intro')).not.toBeInTheDocument();
  });

  it('animates SplashIntro progressively in normal motion mode and fades out smoothly on exit', async () => {
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    render(<App />);
    const splash = await screen.findByTestId('splash-intro');
    expect(within(splash).getByText(/“Họa nên bản sắc/)).toBeInTheDocument();
    expect(
      within(splash).getByText(/Nơi từng nét vẽ và câu chữ sẽ cùng bạn nâng niu/)
    ).toBeInTheDocument();

    fireEvent.click(within(splash).getByRole('button', { name: /Khám phá Họa/ }));
    await waitFor(() => {
      expect(screen.queryByTestId('splash-intro')).not.toBeInTheDocument();
    });
    await screen.findByRole('button', { name: /Gửi một cái ôm/ });
  });

  it('renders 6 navigation tabs in exact order including Trải nghiệm and header sprout widget', async () => {
    window.sessionStorage.setItem('hoa:splash-seen:v1', '1');
    render(<App />);

    const desktopNav = await screen.findByRole('navigation', { name: 'Main navigation' });
    const links = within(desktopNav).getAllByRole('link');
    expect(links.map((el) => el.textContent?.trim())).toEqual([
      'Trang chủ',
      'Check-in',
      'Bài tập',
      'Trải nghiệm',
      'Tham vấn',
      'Nhật ký',
    ]);

    const mobileNav = screen.getByRole('navigation', { name: 'Mobile bottom navigation' });
    const mobileLinks = within(mobileNav).getAllByRole('link');
    expect(mobileLinks).toHaveLength(6);

    const sproutLink = screen.getByRole('link', { name: /Khu vườn mầm cây tâm trí/ });
    fireEvent.click(sproutLink);

    expect(
      await screen.findByRole('heading', { name: 'Không gian Trải nghiệm' })
    ).toBeInTheDocument();
  });

  it('renders 3 Ecosystem cards and interactive ULIS Peer Color Mosaic on HomePage', async () => {
    window.sessionStorage.setItem('hoa:splash-seen:v1', '1');
    render(<App />);

    expect(
      await screen.findByRole('heading', {
        name: 'Nơi suy nghĩ được lắng nghe và cảm xúc được vỗ về',
      })
    ).toBeInTheDocument();

    expect(screen.getByRole('heading', { name: 'Sổ tay vật lý Họa' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Web App Họa' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Fanpage Họa' })).toBeInTheDocument();

    const fanpageLink = screen.getByRole('link', { name: /Ghé Fanpage Họa/ });
    expect(fanpageLink).toHaveAttribute(
      'href',
      'https://web.facebook.com/profile.php?id=61594460310671'
    );

    // ULIS Peer Color Mosaic: send hug & add local tile
    const hugButton = await screen.findByRole('button', { name: /Gửi một cái ôm/ });
    fireEvent.click(hugButton);
    expect(await screen.findByText(/Đã gửi một cái ôm ấm áp/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Góp một ô màu/ }));
    fireEvent.change(screen.getByLabelText(/Lời nhắn tự cổ vũ ẩn danh/), {
      target: { value: 'Hôm nay mình đã cố gắng hết sức rồi.' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Gửi ô màu lên tường/ }));

    expect(await screen.findByText(/Đã thêm ô màu của bạn/)).toBeInTheDocument();
    expect(screen.getByText(/Hôm nay mình đã cố gắng hết sức rồi\./)).toBeInTheDocument();

    // Hovering a tile shows its preview popover and allows sending a hug directly from the hover card
    const secondTileButton = screen.getByRole('button', { name: /Tin tưởng:/ });
    const secondTileItem = secondTileButton.closest('[role="listitem"]') as HTMLElement;
    fireEvent.mouseEnter(secondTileItem);
    const hoverHugButtons = screen.getAllByRole('button', { name: /Gửi một cái ôm \(19\)/ });
    expect(hoverHugButtons.length).toBeGreaterThanOrEqual(2);
    fireEvent.click(hoverHugButtons[0]!);
    expect(await screen.findByText(/Đã gửi một cái ôm ấm áp/)).toBeInTheDocument();
  });

  it('allows contributing an anonymous mosaic tile directly after completing a CBT exercise', async () => {
    window.sessionStorage.setItem('hoa:splash-seen:v1', '1');
    window.location.hash = '#/bai-tap/thought-reframing';
    render(<App />);

    fireEvent.change(await screen.findByLabelText(/Suy nghĩ cần xem lại/), {
      target: { value: 'Mình thấy hơi lo trước buổi thuyết trình tiếng Anh.' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Tiếp tục' }));

    fireEvent.click(await screen.findByLabelText(/Bằng chứng thật sự là gì/, { selector: 'input' }));
    fireEvent.click(screen.getByRole('button', { name: 'Tiếp tục' }));

    fireEvent.change(await screen.findByLabelText(/Suy nghĩ mới cân bằng hơn/), {
      target: { value: 'Mình đã chuẩn bị kỹ dàn ý và có thể nói chậm rãi từng câu.' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Tiếp tục' }));

    fireEvent.click(await screen.findByRole('button', { name: 'Tiếp tục' }));

    // Summary view shows optional Mosaic contribution card
    expect(
      await screen.findByRole('heading', {
        name: /Đóng góp 1 Ô màu cảm xúc lên Bức Tường ULIS/,
      })
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Góp ô màu ẩn danh/ }));
    fireEvent.click(screen.getByRole('button', { name: /Gợi ý từ câu cân bằng vừa viết/ }));
    fireEvent.click(screen.getByRole('button', { name: /Gửi ô màu lên tường/ }));

    expect(
      await screen.findByText(/Đã gửi ô màu ẩn danh lên Bức Tường Màu ULIS/)
    ).toBeInTheDocument();

    // Jump to HomePage and verify the newly posted tile is on the mosaic wall
    fireEvent.click(screen.getByRole('link', { name: /Xem Bức Tường Màu trên Trang chủ/ }));
    expect(
      await screen.findByText(/Mình đã chuẩn bị kỹ dàn ý và có thể nói chậm rãi từng câu\./)
    ).toBeInTheDocument();
  });

  it('shows real UPC contact on /ho-tro and 4 notebook parts + CBT science on /huong-dan', async () => {
    window.sessionStorage.setItem('hoa:splash-seen:v1', '1');
    window.location.hash = '#/ho-tro';
    render(<App />);

    expect(
      await screen.findByRole('heading', { name: 'Trung tâm tư vấn và phát triển cá nhân UPC' })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Phòng 400, Giảng đường B2, Trường Đại học Ngoại ngữ/)
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Upc\.tlgd\.ulis@gmail\.com/ })).toHaveAttribute(
      'href',
      'mailto:Upc.tlgd.ulis@gmail.com'
    );

    window.location.hash = '#/huong-dan';
    expect(await screen.findByRole('heading', { name: 'Hiểu về Họa' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Nét vẽ đầu tiên' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Bức Họa' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Chiêm nghiệm' })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        name: /Cơ sở khoa học của Liệu pháp Nhận thức – Hành vi/,
      })
    ).toBeInTheDocument();
  });

  it('contains zero banned terms across M1 updated VI/EN content and locales', () => {
    const allowedDisclaimers = new Set<string>([
      viLocale.demo.disclaimer,
      enLocale.demo.disclaimer,
    ]);

    const texts = [
      ...flattenStrings(guideContentVi),
      ...flattenStrings(guideContentEn),
      ...flattenStrings(supportContentVi),
      ...flattenStrings(supportContentEn),
      ...flattenStrings(mosaicContentVi),
      ...flattenStrings(mosaicContentEn),
      ...flattenStrings(viLocale.splash),
      ...flattenStrings(enLocale.splash),
      ...flattenStrings(viLocale.home),
      ...flattenStrings(enLocale.home),
      ...flattenStrings(viLocale.experience),
      ...flattenStrings(enLocale.experience),
      ...flattenStrings(viLocale.guide),
      ...flattenStrings(enLocale.guide),
    ].filter((text) => !allowedDisclaimers.has(text));

    const bannedPatterns = [
      /\bAI\b/,
      /thông minh/i,
      /chữa khỏi/i,
      /bệnh nhân/i,
      /chẩn đoán/i,
      /điều trị/i,
    ];

    for (const text of texts) {
      for (const pattern of bannedPatterns) {
        expect(text).not.toMatch(pattern);
      }
    }
  });
});
