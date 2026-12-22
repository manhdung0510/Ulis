import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import App from '@/app/App';
import { coloringTemplatesEn } from '@/content/en/coloringTemplates';
import { coloringTemplatesVi } from '@/content/vi/coloringTemplates';
import { changeAppLanguage } from '@/i18n';
import { en as enLocale } from '@/i18n/en';
import { vi as viLocale } from '@/i18n/vi';
import { resetSimulatedDelayRange, setSimulatedDelayRange } from '@/services/delay';
import { buildGardenState, experienceService } from '@/services/experienceService';
import { clearAllUserDataInStorage, readStorageState } from '@/services/storage';
import type { ExerciseEntry, MoodCheckin } from '@/types/domain';
import { WALLPAPER_HEIGHT, WALLPAPER_WIDTH, formatArtworkTitleDate } from '@/utils/exportArtworkPng';
import {
  buildWeeklyInsightLetter,
  computePlutchikDistribution,
  computeStressReductionDelta,
  computeTopDistortions,
} from '@/utils/journalAnalytics';

function flattenStrings(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.flatMap(flattenStrings);
  if (value && typeof value === 'object') {
    return Object.values(value).flatMap(flattenStrings);
  }
  return [];
}

describe('Milestone 3 — Experience Studio (Coloring 5 templates, Garden, Shredder) & Journal Analytics / PDF', () => {
  const originalConsoleError = console.error;
  const originalConsoleWarn = console.warn;
  let capturedErrors: unknown[][] = [];
  let capturedWarnings: unknown[][] = [];

  beforeEach(() => {
    setSimulatedDelayRange(0, 0);
    window.localStorage.clear();
    window.sessionStorage.setItem('hoa:splash-seen:v1', '1');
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
    vi.restoreAllMocks();
    console.error = originalConsoleError;
    console.warn = originalConsoleWarn;
    expect(capturedErrors).toHaveLength(0);
    expect(capturedWarnings).toHaveLength(0);
  });

  it('provides all 5 coloring templates (3A), 9:16 PNG naming, and saves artwork +1 water drop synced with Header', async () => {
    expect(coloringTemplatesVi.templates).toHaveLength(5);
    expect(coloringTemplatesEn.templates).toHaveLength(5);
    expect(WALLPAPER_WIDTH / WALLPAPER_HEIGHT).toBeCloseTo(9 / 16, 4);

    const formatted = formatArtworkTitleDate(new Date('2026-12-21T10:00:00Z'));
    expect(formatted.title).toBe('Bức Họa Cảm Xúc - 21/12/2026');
    expect(formatted.filename).toBe('Buc-Hoa-Cam-Xuc-21-12-2026.png');

    window.location.hash = '#/trai-nghiem';
    render(<App />);

    expect(await screen.findByRole('button', { name: 'Bông hoa 8 cánh Plutchik' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Mầm cây vươn mây' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Dải thiên hà & Mặt trăng' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Bánh xe 6 lát tự đặt tên' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Gam màu Cảm xúc trong tôi' })).toBeInTheDocument();

    // Tap to fill a petal and independent heart
    fireEvent.click(screen.getByRole('button', { name: 'Outer petal 1' }));
    expect(screen.getByText('Đã tô 1/18 vùng')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Center heart' }));
    expect(screen.getByText('Đã tô 2/18 vùng')).toBeInTheDocument();

    // Switch to Emotion Face and verify clipped freehand brush mode + 6-row legend
    fireEvent.click(screen.getByRole('button', { name: 'Gam màu Cảm xúc trong tôi' }));
    expect(screen.getByRole('button', { name: 'Mảng lớn' })).toBeInTheDocument();
    expect(screen.getByText('Bảng 6 dòng: Gán tên cảm xúc cho sắc màu bạn tô')).toBeInTheDocument();
    const faceCanvas = screen.getByRole('img', { name: 'emotion-face' });
    Object.defineProperty(faceCanvas, 'getBoundingClientRect', {
      configurable: true,
      value: () => ({ left: 0, top: 0, width: 360, height: 360, right: 360, bottom: 360 }),
    });

    const dispatchPointer = (
      type: 'pointerdown' | 'pointermove' | 'pointerup',
      clientX: number,
      clientY: number
    ) => {
      fireEvent(
        faceCanvas,
        new MouseEvent(type, { bubbles: true, cancelable: true, clientX, clientY })
      );
    };

    // Stroke starting in head and dragging to shoulders stays locked to -head
    dispatchPointer('pointerdown', 160, 140);
    dispatchPointer('pointermove', 200, 310);
    dispatchPointer('pointerup', 200, 310);
    expect(await screen.findByText('Đã tô 1 nét (1 sắc màu)')).toBeInTheDocument();
    expect(screen.getByText(/nét tô sẽ tự giữ gọn trong vùng đó/)).toBeInTheDocument();

    // Strokes starting inside left & right ears near the ear-face junction stay locked to -ear-left / -ear-right
    dispatchPointer('pointerdown', 108, 185);
    dispatchPointer('pointermove', 130, 185);
    dispatchPointer('pointerup', 130, 185);

    dispatchPointer('pointerdown', 252, 185);
    dispatchPointer('pointermove', 230, 185);
    dispatchPointer('pointerup', 230, 185);

    expect(await screen.findByText('Đã tô 3 nét (1 sắc màu)')).toBeInTheDocument();
    const clipGroups = Array.from(faceCanvas.querySelectorAll('g[clip-path]'));
    expect(clipGroups[0]?.getAttribute('clip-path')).toMatch(/-head\)$/);
    expect(clipGroups[1]?.getAttribute('clip-path')).toMatch(/-ear-left\)$/);
    expect(clipGroups[2]?.getAttribute('clip-path')).toMatch(/-ear-right\)$/);

    // Verify ear clipPaths trace the exact cheek curve instead of poking inside the face
    const earLeftClipPath = faceCanvas.querySelector('clipPath[id$="-ear-left"] path')?.getAttribute('d');
    const earRightClipPath = faceCanvas.querySelector('clipPath[id$="-ear-right"] path')?.getAttribute('d');
    expect(earLeftClipPath).not.toContain('114 168');
    expect(earRightClipPath).not.toContain('246 168');

    // Clicking on the outer background does NOT record hidden strokes or evict real ones
    dispatchPointer('pointerdown', 20, 20);
    dispatchPointer('pointerup', 20, 20);
    dispatchPointer('pointerdown', 320, 240);
    dispatchPointer('pointerup', 320, 240);
    dispatchPointer('pointerdown', 70, 165);
    dispatchPointer('pointerup', 70, 165);
    expect(screen.getByText('Đã tô 3 nét (1 sắc màu)')).toBeInTheDocument();

    // Clicking "Quay lại 1 nét" removes the last real painted stroke immediately
    fireEvent.click(screen.getByRole('button', { name: 'Quay lại 1 nét' }));
    expect(screen.getByText('Đã tô 2 nét (1 sắc màu)')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Bông hoa 8 cánh Plutchik' }));
    fireEvent.click(screen.getByRole('button', { name: 'Outer petal 1' }));

    fireEvent.click(screen.getByRole('button', { name: /Lưu vào Sổ tay Web/ }));
    expect(await screen.findByText(/Đã lưu bức họa vào Nhật ký/)).toBeInTheDocument();
    expect(readStorageState().waterDrops).toBe(1);
    const savedArts = readStorageState().coloringArtworks ?? [];
    expect(savedArts).toHaveLength(1);
    expect(savedArts[0]?.title).toMatch(/^Bức Họa Cảm Xúc - \d{2}\/\d{2}\/\d{4} · Bông hoa 8 cánh Plutchik$/);
    expect(
      coloringTemplatesVi.palette.find((p) => p.id === 'sadness')?.colorName
    ).toBe('Xanh dương trầm');

    // Header mini sprout badge reflects 1 water drop
    expect(
      screen.getByRole('link', { name: 'Khu vườn mầm cây tâm trí: 1 giọt nước' })
    ).toBeInTheDocument();
  });

  it('evolves Mood Garden across 3 stages and Worry Shredder adds +1 drop WITHOUT saving negative text', async () => {
    const sampleCheckins: MoodCheckin[] = [
      {
        id: 'm1',
        dateKey: '2026-12-20',
        emotion: 'joy',
        intensity: 3,
        plutchik: { primaryBranch: 'joy', level: 2 },
        createdAt: '2026-12-20T09:00:00Z',
        updatedAt: '2026-12-20T09:00:00Z',
      },
    ];
    expect(buildGardenState(0, sampleCheckins).stage).toBe('sprout');
    expect(buildGardenState(3, sampleCheckins).stage).toBe('leafy');
    const bloom = buildGardenState(7, sampleCheckins, [
      {
        id: 'a-test',
        templateId: 'sprout-clouds',
        title: 'Test',
        regionColors: { bud: '#84A98C', sky: '#5FA8D3' },
        createdAt: '2026-12-21T09:00:00Z',
        updatedAt: '2026-12-21T09:00:00Z',
      },
    ]);
    expect(bloom.stage).toBe('bloom');
    expect(bloom.petalColors).toHaveLength(8);
    expect(bloom.petalColors[0]).toBe('#F4D35E');
    expect(bloom.hasPaletteData).toBe(true);
    expect(bloom.weeklyPalette.length).toBeGreaterThanOrEqual(2);

    window.location.hash = '#/trai-nghiem';
    render(<App />);

    // Worry Shredder (2A)
    fireEvent.click(await screen.findByRole('tab', { name: 'Xé nháp nỗi sợ' }));
    const secretWorry = 'Mình rất sợ rớt môn và thất vọng về bản thân hôm nay';
    fireEvent.change(screen.getByLabelText(/Điều bạn muốn thả trôi ngay lúc này/), {
      target: { value: secretWorry },
    });
    fireEvent.click(screen.getByRole('button', { name: /Xé nháp & thả trôi/ }));

    expect(await screen.findByText(/Nỗi bận tâm đã trôi đi/)).toBeInTheDocument();
    expect(readStorageState().waterDrops).toBe(1);
    const serialized = JSON.stringify(readStorageState());
    expect(serialized).not.toContain(secretWorry);

    // Mood Garden tab interaction
    fireEvent.click(screen.getByRole('tab', { name: 'Khu vườn Mầm cây' }));
    const potBtn = await screen.findByRole('button', {
      name: 'Chạm vào chậu mầm cây tâm trí để tương tác',
    });
    fireEvent.click(potBtn);
    expect(await screen.findByText(/Mỗi bước nhỏ bạn chăm sóc bản thân/)).toBeInTheDocument();
  });

  it('computes Stress Reduction Delta %, Top 3 distortions, Plutchik breakdown, and Weekly Insight Letter', () => {
    const entries: ExerciseEntry[] = [
      {
        id: 'e1',
        exerciseId: 'thought-record',
        answers: {},
        summary: {
          emotionBefore: { emotion: 'fear', intensity: 5 },
          emotionAfter: 2,
          distortionIds: ['mind-reading', 'catastrophizing'],
          balancedThought: 'Mình vẫn truyền đạt được ý chính dù hơi run.',
        },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'e2',
        exerciseId: 'thought-reframing',
        answers: {},
        summary: {
          emotionBefore: { emotion: 'fear', intensity: 4 },
          emotionAfter: 2,
          distortionIds: ['mind-reading', 'labeling'],
          balancedThought: 'Vấp một từ không định nghĩa năng lực của mình.',
        },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ];

    const checkins: MoodCheckin[] = [
      {
        id: 'c1',
        dateKey: '2026-12-20',
        emotion: 'fear',
        intensity: 3,
        plutchik: { primaryBranch: 'fear', level: 2 },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'c2',
        dateKey: '2026-12-21',
        emotion: 'joy',
        intensity: 3,
        plutchik: { primaryBranch: 'joy', level: 2 },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ];

    const delta = computeStressReductionDelta(entries);
    expect(delta.pairCount).toBe(2);
    expect(delta.avgBefore).toBe(4.5);
    expect(delta.avgAfter).toBe(2);
    expect(delta.avgReductionPercent).toBe(56);

    const top3 = computeTopDistortions(entries, 'vi');
    expect(top3[0]?.id).toBe('mind-reading');
    expect(top3[0]?.count).toBe(2);
    expect(top3[0]?.rank).toBe(1);

    const dist = computePlutchikDistribution(checkins, 'vi');
    expect(dist).toHaveLength(2);
    expect(dist[0]?.percent).toBe(50);

    const letter = buildWeeklyInsightLetter(checkins, entries, 4, 'vi');
    expect(letter.exerciseCount).toBe(2);
    expect(letter.waterDrops).toBe(4);
    expect(letter.dateRangeLabel).toMatch(/^\d{2}\/\d{2} – \d{2}\/\d{2}$/);
    expect(letter.dominantColorName).toBe('Tím xám');
    expect(letter.favoriteBalancedThought).toBeTruthy();
  });

  it('renders Journal analytics, 31-day grid, saved artwork gallery, and triggers window.print() cleanly', async () => {
    await experienceService.saveArtwork({
      templateId: 'sprout-clouds',
      title: 'Mầm cây buổi chiều',
      regionColors: { pot: '#E07A5F', bud: '#F4D35E' },
    });

    const printSpy = vi.spyOn(window, 'print').mockImplementation(() => undefined);

    window.location.hash = '#/nhat-ky';
    render(<App />);

    expect(await screen.findByText('Chỉ số Hạ Nhiệt Căng Thẳng')).toBeInTheDocument();
    expect(screen.getByText('Thư tóm tắt tuần của bạn')).toBeInTheDocument();
    expect(screen.getByText('Mầm cây buổi chiều')).toBeInTheDocument();

    // Tap Day 15 in 31-day grid
    fireEvent.click(screen.getByRole('button', { name: 'Ngày 15 trong tháng' }));
    const noteArea = screen.getByLabelText('Kỷ niệm đáng nhớ trong tháng');
    fireEvent.change(noteArea, { target: { value: 'Hoàn thành bài nói nhóm trọn vẹn.' } });
    fireEvent.click(screen.getByRole('button', { name: 'Lưu ghi chú tháng' }));
    expect(await screen.findByText('Đã lưu kỷ niệm tháng vào sổ tay web.')).toBeInTheDocument();

    // Export PDF button
    fireEvent.click(screen.getByRole('button', { name: 'Đóng gói nhật ký thành PDF' }));
    expect(printSpy).toHaveBeenCalledTimes(1);

    const bannerContainer = screen.getByText('Thư viện Bức Họa Cảm Xúc đã lưu').closest('section');
    expect(within(bannerContainer!).getByText('Mầm cây buổi chiều')).toBeInTheDocument();
  });

  it('contains zero banned terms across M3 templates and locales', () => {
    const allowedDisclaimers = new Set<string>([
      viLocale.demo.disclaimer,
      enLocale.demo.disclaimer,
    ]);
    const texts = [
      ...flattenStrings(coloringTemplatesVi),
      ...flattenStrings(coloringTemplatesEn),
      ...flattenStrings(viLocale.experience),
      ...flattenStrings(enLocale.experience),
      ...flattenStrings(viLocale.journal),
      ...flattenStrings(enLocale.journal),
    ].filter((txt) => !allowedDisclaimers.has(txt));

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
