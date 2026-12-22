import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import App from '@/app/App';
import { changeAppLanguage } from '@/i18n';
import { en as enLocale } from '@/i18n/en';
import { vi as viLocale } from '@/i18n/vi';
import { resetSimulatedDelayRange, setSimulatedDelayRange } from '@/services/delay';
import { clearAllUserDataInStorage, readStorageState } from '@/services/storage';

const contentModules = import.meta.glob('../content/**/*.ts', { eager: true });

function flattenStrings(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.flatMap(flattenStrings);
  if (value && typeof value === 'object') {
    return Object.values(value).flatMap(flattenStrings);
  }
  return [];
}

describe('Milestone 4 — 7-Day Showcase Seed, Full Content Safety Scan & EN Parity', () => {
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

  it('loads 7-day showcase data from /nhat-ky, populates Delta/Top3/Artworks/8 drops, and switches cleanly to EN', async () => {
    window.location.hash = '#/nhat-ky';
    render(<App />);

    const loadBtn = await screen.findByRole(
      'button',
      { name: 'Nạp dữ liệu 7 ngày để xem thử' },
      { timeout: 4000 }
    );
    fireEvent.click(loadBtn);

    expect(
      await screen.findByText(/Đã nạp dữ liệu 7 ngày và 8 giọt nước cho khu vườn/)
    ).toBeInTheDocument();

    const state = readStorageState();
    expect(state.moodCheckins).toHaveLength(7);
    expect(state.exerciseEntries).toHaveLength(4);
    expect(state.coloringArtworks).toHaveLength(2);
    expect(state.waterDrops).toBe(8);

    // Header mini widget syncs to 8 drops
    expect(
      screen.getByRole('link', { name: 'Khu vườn mầm cây tâm trí: 8 giọt nước' })
    ).toBeInTheDocument();

    // Analytics populated (58% reduction: 5->2, 4->2, 4->1 => 13->5)
    expect(screen.getByText(/Giảm 62%/)).toBeInTheDocument();
    expect(screen.getByText(/#1 Đọc ý người khác/)).toBeInTheDocument();
    expect(screen.getByText('Bông hoa 8 cánh Plutchik · Tuần thực hành')).toBeInTheDocument();
    expect(
      screen.getByRole('img', { name: 'Biểu đồ cột so sánh mức độ căng thẳng trước và sau bài tập' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('img', { name: 'Biểu đồ tròn phân bổ các nhóm cảm xúc Plutchik' })
    ).toBeInTheDocument();

    // Switch live to EN (5A)
    fireEvent.click(screen.getByRole('button', { name: /Ngôn ngữ/ }));
    expect(await screen.findByRole('heading', { name: 'Your journal' })).toBeInTheDocument();
    expect(screen.getByText('Stress Reduction Delta')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Load 7-day showcase data' })).toBeInTheDocument();
  });

  it('scans 100% of src/content/** and src/i18n/{vi,en} for zero banned medical/AI terms', () => {
    const allowedDisclaimers = new Set<string>([
      viLocale.demo.disclaimer,
      enLocale.demo.disclaimer,
    ]);

    const entries: Array<{ source: string; text: string }> = [];
    for (const [filePath, mod] of Object.entries(contentModules)) {
      for (const text of flattenStrings(mod)) {
        entries.push({ source: filePath, text });
      }
    }
    for (const text of flattenStrings(viLocale)) {
      entries.push({ source: 'src/i18n/vi.ts', text });
    }
    for (const text of flattenStrings(enLocale)) {
      entries.push({ source: 'src/i18n/en.ts', text });
    }

    expect(entries.length).toBeGreaterThan(200);

    const bannedPatterns = [
      /\bAI\b/,
      /thông minh/i,
      /chữa khỏi/i,
      /bệnh nhân/i,
      /chẩn đoán/i,
      /điều trị/i,
      /\btreatment\b/i,
      /\bdiagnosis\b/i,
      /\bdiagnose\b/i,
      /\bcure\b/i,
    ];

    for (const item of entries) {
      if (allowedDisclaimers.has(item.text)) continue;
      for (const pattern of bannedPatterns) {
        expect(item.text, `Violation in ${item.source}: "${item.text}"`).not.toMatch(pattern);
      }
    }
  });
});
