import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import App from '@/app/App';
import { cbtChipsEn } from '@/content/en/cbtChips';
import { cbtChipsVi } from '@/content/vi/cbtChips';
import { distortionsEn } from '@/content/en/distortions';
import { distortionsVi } from '@/content/vi/distortions';
import { exercisesContentEn } from '@/content/en/exercises';
import { exercisesContentVi } from '@/content/vi/exercises';
import { exercisesMetaEn } from '@/content/en/exercisesMeta';
import { exercisesMetaVi } from '@/content/vi/exercisesMeta';
import { plutchikContentEn } from '@/content/en/plutchik';
import { plutchikContentVi } from '@/content/vi/plutchik';
import { changeAppLanguage } from '@/i18n';
import { en as enLocale } from '@/i18n/en';
import { vi as viLocale } from '@/i18n/vi';
import { resetSimulatedDelayRange, setSimulatedDelayRange } from '@/services/delay';
import { clearAllUserDataInStorage } from '@/services/storage';
import { matchDistortionsByKeywords } from '@/utils/keywordMatcher';
import {
  PLUTCHIK_BRANCH_ORDER,
  detectPlutchikDyad,
  getAdjacentBranches,
} from '@/utils/plutchik';

function flattenStrings(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.flatMap(flattenStrings);
  if (value && typeof value === 'object') {
    return Object.values(value).flatMap(flattenStrings);
  }
  return [];
}

describe('Milestone 2 — Plutchik 8x3, 8 Dyads, 12 Distortions, KeywordMatcher, Wizard & 4 Exercises', () => {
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
    console.error = originalConsoleError;
    console.warn = originalConsoleWarn;
    expect(capturedErrors).toHaveLength(0);
    expect(capturedWarnings).toHaveLength(0);
  });

  it('supports all 8 Plutchik branches x 3 levels and detects all 8 adjacent dyads symmetrically', () => {
    expect(PLUTCHIK_BRANCH_ORDER).toHaveLength(8);
    for (const branch of PLUTCHIK_BRANCH_ORDER) {
      expect(Object.keys(plutchikContentVi.branches[branch].levels)).toEqual(['1', '2', '3']);
      expect(getAdjacentBranches(branch)).toHaveLength(2);
    }

    expect(detectPlutchikDyad('joy', 'anticipation')).toBe('optimism');
    expect(detectPlutchikDyad('anticipation', 'joy')).toBe('optimism');
    expect(detectPlutchikDyad('joy', 'trust')).toBe('love');
    expect(detectPlutchikDyad('trust', 'fear')).toBe('submission');
    expect(detectPlutchikDyad('fear', 'surprise')).toBe('awe');
    expect(detectPlutchikDyad('surprise', 'sadness')).toBe('disapproval');
    expect(detectPlutchikDyad('sadness', 'disgust')).toBe('remorse');
    expect(detectPlutchikDyad('disgust', 'anger')).toBe('contempt');
    expect(detectPlutchikDyad('anger', 'anticipation')).toBe('aggressiveness');
    expect(detectPlutchikDyad('joy', 'sadness')).toBeNull();
  });

  it('matches cognitive distortions deterministically with local keywordMatcher', () => {
    const mindReading = matchDistortionsByKeywords('Chắc bạn ấy thấy mình phiền và ghét mình rồi.');
    expect(mindReading.some((m) => m.distortionId === 'mind-reading')).toBe(true);

    const catastrophizing = matchDistortionsByKeywords('Kiểu này chắc chắn trượt môn và hỏng tương lai.');
    expect(catastrophizing.some((m) => m.distortionId === 'catastrophizing')).toBe(true);

    const labeling = matchDistortionsByKeywords('Mình đúng là đứa cẩu thả vô dụng.');
    expect(labeling.some((m) => m.distortionId === 'labeling')).toBe(true);

    const should = matchDistortionsByKeywords('Sinh viên năm hai phải tự tin, không được run.');
    expect(should.some((m) => m.distortionId === 'should-statements')).toBe(true);
  });

  it('displays 8x3 Plutchik wheel, Dyad auto-detection, and Trigger auto-fill to /bai-tap', async () => {
    window.location.hash = '#/check-in';
    render(<App />);

    const joySector = await screen.findByRole('button', { name: /Vui vẻ — Vừa · Vui vẻ/ });
    fireEvent.click(joySector);

    // Click adjacent dyad pair button (+ Mong đợi = Lạc quan)
    fireEvent.click(screen.getByRole('button', { name: /\+ Mong đợi = Lạc quan/ }));
    expect(
      await screen.findByText(/Họa nhận thấy bạn đang có cảm xúc pha trộn: Lạc quan/)
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Nói tiếng Anh trên lớp' }));
    fireEvent.click(screen.getByRole('button', { name: 'Lưu check-in hôm nay' }));

    expect(await screen.findByText('Cảm ơn bạn đã dừng lại một chút')).toBeInTheDocument();
  });

  it('organizes /bai-tap into Quick/Deep areas and 12 distortions across 4 lookup tabs', async () => {
    window.location.hash = '#/bai-tap';
    render(<App />);

    expect(await screen.findByText('Khu vực 1: Thực hành nhanh (~30s – 1 phút)')).toBeInTheDocument();
    expect(screen.getByText('Khu vực 2: Thực hành sâu (~4 – 8 phút)')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Xem 12 kiểu suy nghĩ' }));
    expect(screen.getByRole('tab', { name: 'Tự khắt khe & Tự trách' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Nhìn u tối & Thảm họa' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Suy diễn & Ống kính hẹp' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Tuyệt đối & Bẫy cảm xúc' })).toBeInTheDocument();
    expect(screen.getByText('Gán nhãn')).toBeInTheDocument();
  });

  it('runs Distortion Spotter with chips, local keyword match, 2-step Wizard, and Tone Shift', async () => {
    window.location.hash = '#/bai-tap/distortion-spotter';
    render(<App />);

    expect(
      await screen.findByText('1. Ghi lại một suy nghĩ đang làm bạn nặng lòng')
    ).toBeInTheDocument();

    // Tap Thought Starter chip & finish thought
    fireEvent.click(screen.getByRole('button', { name: 'Sợ bị đánh giá & Đoán ý người khác' }));
    fireEvent.click(screen.getByRole('button', { name: /Chắc chắn mọi người xung quanh đang nghĩ mình/ }));
    const textarea = screen.getByLabelText(/Suy nghĩ mình muốn soi lại/);
    fireEvent.change(textarea, {
      target: { value: 'Chắc chắn mọi người xung quanh đang nghĩ mình vô dụng và ghét mình.' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Tiếp tục' }));

    // Step 2: Local keyword match banner + 4-tab picker + 2-step Wizard
    expect(await screen.findByText(/Gợi ý từ khóa cục bộ/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Mình chưa chắc — Gợi ý 2 bước/ }));
    const dialog = await screen.findByRole('dialog');
    fireEvent.click(within(dialog).getByRole('button', { name: /Về chính bản thân mình/ }));
    fireEvent.click(within(dialog).getByRole('button', { name: /A1/ }));
    expect(
      await within(dialog).findByText(/Họa gợi ý 2 kiểu suy nghĩ có vẻ gần nhất/)
    ).toBeInTheDocument();
    fireEvent.click(within(dialog).getByRole('button', { name: 'Áp dụng các gợi ý này' }));

    fireEvent.click(screen.getByRole('button', { name: 'Tiếp tục' }));
    expect(await screen.findByText('3. Gợi ý nhìn lại nhẹ nhàng')).toBeInTheDocument();
  });

  it('supports Tone Shift + 15 post-emotions in Thought Reframing and Drawing Canvas in Emotion Awareness', async () => {
    // 1. Thought Reframing Tone Shift + 15 post-emotions
    window.location.hash = '#/bai-tap/thought-reframing';
    const { unmount } = render(<App />);

    fireEvent.change(await screen.findByLabelText(/Suy nghĩ cần xem lại/), {
      target: { value: 'Mình thấy rất lo lắng trước bài kiểm tra nói ngày mai.' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Tiếp tục' }));

    fireEvent.click(await screen.findByLabelText(/Bằng chứng thật sự là gì/, { selector: 'input' }));
    fireEvent.click(screen.getByRole('button', { name: 'Tiếp tục' }));

    // Step 3: 3 reframing prompt frames
    fireEvent.click(await screen.findByRole('button', { name: 'Khung Bằng chứng' }));
    fireEvent.change(screen.getByLabelText(/Suy nghĩ mới cân bằng hơn/), {
      target: {
        value: 'Bằng chứng thực tế là mình đã chuẩn bị thẻ ý chính và luyện tập trước đó.',
      },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Tiếp tục' }));

    // Step 4: Tone shift to calm zone (1/5) + pick 2 of 15 post-emotions
    const toneContainer = await screen.findByTestId('tone-shift-container');
    fireEvent.click(within(toneContainer).getByRole('button', { name: '1/5' }));
    expect(toneContainer.className).toContain('#8A9A86');

    fireEvent.click(within(toneContainer).getByRole('button', { name: 'Nhẹ nhõm' }));
    fireEvent.click(within(toneContainer).getByRole('button', { name: 'Thư thái' }));
    expect(within(toneContainer).getByText('Đã chọn 2/2')).toBeInTheDocument();
    unmount();

    // 2. Emotion Awareness Branch B Drawing Canvas
    window.location.hash = '#/bai-tap/emotion-awareness';
    render(<App />);
    fireEvent.click(await screen.findByRole('radio', { name: /Cảm xúc khác \/ Chưa rõ tên/ }));
    fireEvent.click(screen.getByRole('button', { name: 'Tiếp tục' }));

    fireEvent.click(await screen.findByRole('button', { name: 'Vẽ lại cảm xúc' }));
    const canvas = await screen.findByRole('img', {
      name: 'Khung vẽ lại cảm xúc bằng chuột hoặc ngón tay',
    });
    fireEvent.pointerDown(canvas, { clientX: 20, clientY: 20, pointerId: 1 });
    fireEvent.pointerMove(canvas, { clientX: 60, clientY: 50, pointerId: 1 });
    fireEvent.pointerUp(canvas, { clientX: 60, clientY: 50, pointerId: 1 });

    expect(await screen.findByText('Đã phác 1 nét vẽ trên khung.')).toBeInTheDocument();
  });

  it('has 12 distortions in both VI and EN and zero banned terms across all M2 content', () => {
    expect(distortionsVi.items).toHaveLength(12);
    expect(distortionsEn.items).toHaveLength(12);
    expect(cbtChipsVi.contextChipGroups.flatMap((g) => g.chips)).toHaveLength(13);
    expect(cbtChipsVi.thoughtStarterGroups.flatMap((g) => g.chips)).toHaveLength(11);
    expect(cbtChipsVi.postEmotionGroups.flatMap((g) => g.emotions)).toHaveLength(15);
    expect(cbtChipsEn.postEmotionGroups.flatMap((g) => g.emotions)).toHaveLength(15);

    const allowedDisclaimers = new Set<string>([
      viLocale.demo.disclaimer,
      enLocale.demo.disclaimer,
    ]);

    const allTexts = [
      ...flattenStrings(plutchikContentVi),
      ...flattenStrings(plutchikContentEn),
      ...flattenStrings(distortionsVi),
      ...flattenStrings(distortionsEn),
      ...flattenStrings(cbtChipsVi),
      ...flattenStrings(cbtChipsEn),
      ...flattenStrings(exercisesMetaVi),
      ...flattenStrings(exercisesMetaEn),
      ...flattenStrings(exercisesContentVi),
      ...flattenStrings(exercisesContentEn),
      ...flattenStrings(viLocale),
      ...flattenStrings(enLocale),
    ].filter((txt) => !allowedDisclaimers.has(txt));

    const bannedPatterns = [
      /\bAI\b/,
      /thông minh/i,
      /chữa khỏi/i,
      /bệnh nhân/i,
      /chẩn đoán/i,
      /điều trị/i,
    ];

    for (const text of allTexts) {
      for (const pattern of bannedPatterns) {
        expect(text).not.toMatch(pattern);
      }
    }
  });
});
