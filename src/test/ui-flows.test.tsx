import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import App from '@/app/App';
import { resetSimulatedDelayRange, setSimulatedDelayRange } from '@/services/delay';
import { clearAllUserDataInStorage, readStorageState } from '@/services/storage';
import { changeAppLanguage } from '@/i18n';

describe('end-to-end UI flows across P0 and P1 pages', () => {
  const originalConsoleError = console.error;
  const originalConsoleWarn = console.warn;
  let capturedErrors: unknown[][] = [];
  let capturedWarnings: unknown[][] = [];

  beforeEach(() => {
    setSimulatedDelayRange(0, 0);
    window.localStorage.clear();
    clearAllUserDataInStorage();
    // Reset onboarding so we also verify first-visit onboarding dialog
    window.localStorage.removeItem('hoa-demo:v1');
    window.localStorage.removeItem('hoa-demo:v2');
    window.sessionStorage.setItem('hoa:splash-seen:v1', '1');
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
  });

  it('completes check-in, Thought Record 5-step flow, journal inspection, and delete all data without blocking modal', async () => {
    render(<App />);

    // 1. Navigate to Check-in directly without an interrupting first-visit modal
    const checkinCta = await screen.findByRole(
      'link',
      { name: /Check-in hôm nay|Cập nhật check-in/ },
      { timeout: 4000 }
    );
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    fireEvent.click(checkinCta);
    expect(await screen.findByRole('heading', { name: 'Check-in cảm xúc hôm nay' })).toBeInTheDocument();

    // Validation when no emotion chosen
    fireEvent.click(screen.getByRole('button', { name: 'Lưu check-in hôm nay' }));
    expect(
      await screen.findByText('Bạn hãy chọn một cảm xúc trên bánh xe trước khi lưu nhé.')
    ).toBeInTheDocument();

    // Select Plutchik emotion + intensity + note and save
    fireEvent.click(screen.getByRole('button', { name: /Sợ hãi — Nhẹ · E sợ/ }));
    fireEvent.change(screen.getByLabelText(/Vài dòng ghi chú nếu muốn/), {
      target: { value: 'Hơi hồi hộp trước buổi thuyết trình tiếng Anh.' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Lưu check-in hôm nay' }));

    expect(await screen.findByText('Cảm ơn bạn đã dừng lại một chút')).toBeInTheDocument();
    expect(screen.getByText('Nhật ký suy nghĩ')).toBeInTheDocument();

    // 3. Start suggested exercise (Thought Record)
    const startButtons = screen.getAllByRole('link', { name: 'Bắt đầu bài tập' });
    fireEvent.click(startButtons[0]!);

    expect(
      await screen.findByText('1. Chuyện gì vừa xảy ra khiến bạn bận tâm?')
    ).toBeInTheDocument();
    // Auto-filled note from Check-in is already present; test min-length check when cleared
    fireEvent.change(screen.getByLabelText(/Tình huống/), { target: { value: '' } });
    fireEvent.click(screen.getByRole('button', { name: 'Tiếp tục' }));
    expect(await screen.findByText(/ít nhất 10 ký tự/)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Tình huống/), {
      target: { value: 'Sáng thứ Tư ở lớp kỹ năng nói tiếng Anh trước giờ thuyết trình.' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Tiếp tục' }));

    // Step 2: Thought + Plutchik Emotion
    expect(
      await screen.findByText('2. Cảm xúc & Suy nghĩ xuất hiện trong bạn lúc đó là gì?')
    ).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText(/Suy nghĩ tự động đang chạy trong đầu/), {
      target: { value: 'Mình chắc chắn sẽ quên hết từ vựng và làm hỏng bài nói.' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Tiếp tục' }));

    // Step 3: Distortions (4 tabs)
    expect(
      await screen.findByText('3. Suy nghĩ trên có thuộc loại sai lệch nhận thức nào không?')
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole('tab', { name: /Tuyệt đối hóa & Bẫy cảm xúc/ }));
    const selectPatternButtons = screen.getAllByRole('button', { name: 'Chọn kiểu này' });
    fireEvent.click(selectPatternButtons[selectPatternButtons.length - 1]!);
    fireEvent.click(screen.getByRole('button', { name: 'Tiếp tục' }));

    // Step 4: Tailored Reframing
    expect(await screen.findByText('4. Tìm góc nhìn thực tế & dịu dàng hơn')).toBeInTheDocument();
    fireEvent.change(
      screen.getByLabelText(/Câu tái cấu trúc hoàn chỉnh/),
      { target: { value: 'Có thể mình hơi run lúc mở đầu, nhưng mình vẫn truyền đạt được ý chính.' } }
    );
    fireEvent.click(screen.getByRole('button', { name: 'Tiếp tục' }));

    // Step 5: Re-evaluate + Visual & Tone Shift
    expect(
      await screen.findByText('5. Nhìn lại & Cảm nhận sự thay đổi trong bạn')
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Nấc 1 — Dịu nhẹ/ }));
    fireEvent.click(screen.getByRole('button', { name: 'Tiếp tục' }));

    // Summary screen
    expect(await screen.findByText('Bản tóm tắt bài tập')).toBeInTheDocument();
    expect(screen.getByText('Suy nghĩ ban đầu')).toBeInTheDocument();
    expect(screen.getByText('Suy nghĩ cân bằng hơn')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Lưu vào nhật ký' }));
    expect(await screen.findByRole('link', { name: 'Mở Nhật ký' })).toBeInTheDocument();

    // 4. Open Journal and verify both entries
    fireEvent.click(screen.getByRole('link', { name: 'Mở Nhật ký' }));
    expect(await screen.findByRole('heading', { name: 'Nhật ký của bạn' })).toBeInTheDocument();
    expect(await screen.findByText('Check-in cảm xúc')).toBeInTheDocument();
    expect(screen.getByText('Bài tập CBT')).toBeInTheDocument();

    // 5. Delete all user data (2-step confirmation)
    fireEvent.click(screen.getAllByRole('button', { name: 'Xóa toàn bộ dữ liệu của tôi' })[0]!);
    expect(await screen.findByText('Bạn muốn xóa toàn bộ dữ liệu cá nhân?')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Tiếp tục xác nhận' }));
    expect(await screen.findByText('Xác nhận lần cuối')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Xóa toàn bộ ngay' }));

    expect(await screen.findByText('Nhật ký còn đang trống')).toBeInTheDocument();
    expect(readStorageState().moodCheckins).toHaveLength(0);
    expect(readStorageState().exerciseEntries).toHaveLength(0);
    expect(capturedErrors).toHaveLength(0);
    expect(capturedWarnings).toHaveLength(0);
  });

  it('supports consultation Q&A, 1-on-1 booking, support page, and live VI/EN toggle', async () => {
    // Mark onboarding dismissed so we jump straight in
    window.localStorage.setItem(
      'hoa-demo:v1',
      JSON.stringify({
        version: 1,
        language: 'vi',
        onboardingDismissed: true,
        moodCheckins: [],
        exerciseEntries: [],
        exerciseDrafts: {},
        consultPosts: [],
        appointments: [],
      })
    );
    window.location.hash = '#/tham-van';

    render(<App />);

    expect(await screen.findByRole('heading', { name: 'Cổng tham vấn ULIS' })).toBeInTheDocument();
    expect(screen.getByText('Bản demo: nội dung không được gửi tới giảng viên thật.')).toBeInTheDocument();

    // Empty state on "Bài của tôi" filter before posting
    fireEvent.click(screen.getByRole('button', { name: 'Bài của tôi' }));
    expect(
      await screen.findByText(/Bạn chưa đăng câu hỏi nào trên thiết bị này/)
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Tất cả chủ đề' }));

    // Ask question flow — verify typing never steals focus to the close button
    fireEvent.click(await screen.findByRole('button', { name: 'Đặt câu hỏi' }));
    expect(await screen.findByText('Đặt câu hỏi tham vấn')).toBeInTheDocument();
    const titleInput = screen.getByLabelText(/Tiêu đề ngắn gọn/);
    titleInput.focus();
    fireEvent.change(titleInput, { target: { value: 'Á' } });
    await new Promise((r) => window.setTimeout(r, 25));
    expect(document.activeElement).toBe(titleInput);
    fireEvent.change(titleInput, {
      target: { value: 'Áp lực trước kỳ thi nói' },
    });
    expect(document.activeElement).toBe(titleInput);
    fireEvent.change(screen.getByLabelText(/Điều bạn muốn chia sẻ/), {
      target: { value: 'Mình hơi lo lắng mỗi khi phải trả lời vấn đáp trước giảng viên.' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Tiếp tục' }));
    expect(await screen.findByText('Kiểm tra lại trước khi đăng')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Đăng câu hỏi' }));
    await waitFor(() => {
      expect(screen.queryByText('Kiểm tra lại trước khi đăng')).not.toBeInTheDocument();
    });

    expect(await screen.findByText('Áp lực trước kỳ thi nói')).toBeInTheDocument();
    expect(screen.getAllByText('Đang chờ phản hồi').length).toBeGreaterThanOrEqual(1);

    // Switch to Counselors tab & book a session
    fireEvent.click(screen.getByRole('tab', { name: 'Giảng viên' }));
    expect(await screen.findByText('Cô Minh Thư')).toBeInTheDocument();
    const bookButtons = screen.getAllByRole('button', { name: 'Đặt lịch' });
    fireEvent.click(bookButtons[0]!);

    // Step 2 (date pre-selected from counselor card)
    expect(await screen.findByText('Đặt lịch hẹn 1-1')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Tiếp tục' }));

    // Step 3: pick first available slot
    const availableBtn = (await screen.findAllByRole('button', { name: /Còn trống/ }))[0]!;
    fireEvent.click(availableBtn);
    fireEvent.click(screen.getByRole('button', { name: 'Tiếp tục' }));

    // Step 4: form + demo acknowledgement — verify typing name never steals focus to close button
    const nameInput = screen.getByLabelText(/Tên hoặc biệt danh của bạn/);
    nameInput.focus();
    fireEvent.change(nameInput, { target: { value: 'T' } });
    await new Promise((r) => window.setTimeout(r, 25));
    expect(document.activeElement).toBe(nameInput);
    fireEvent.change(nameInput, {
      target: { value: 'Thảo Vy' },
    });
    expect(document.activeElement).toBe(nameInput);
    fireEvent.change(screen.getByLabelText(/Email \/ Zalo \/ SĐT/), {
      target: { value: 'thaovy@example.com' },
    });
    fireEvent.click(screen.getByLabelText(/Mình hiểu đây là bản demo/));
    fireEvent.click(screen.getByRole('button', { name: 'Xác nhận đặt lịch' }));

    expect(await screen.findByText('Đã lưu lịch hẹn')).toBeInTheDocument();
    expect(screen.getByText(/^HOA-[A-Z0-9]{6}$/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Tải lịch hẹn (.ics)' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Lịch hẹn của tôi' }));
    expect(await screen.findByText('Lịch hẹn sắp tới')).toBeInTheDocument();

    // Toggle language VI -> EN without reload
    const langBtn = screen.getByRole('button', { name: /Ngôn ngữ/ });
    fireEvent.click(langBtn);
    expect(
      await screen.findByRole('heading', { name: 'ULIS Consultation Portal' })
    ).toBeInTheDocument();
    expect(document.documentElement.lang).toBe('en');

    // Navigate to Support page in EN
    fireEvent.click(screen.getByRole('link', { name: 'Need support' }));
    expect(
      await screen.findByRole('heading', { name: 'When you need support right now' })
    ).toBeInTheDocument();
    expect(screen.getByText('Medical Emergency 115')).toBeInTheDocument();
    expect(screen.getByText('National Child Protection Helpline 111')).toBeInTheDocument();
    expect(vi.isFakeTimers()).toBe(false);
    expect(capturedErrors).toHaveLength(0);
    expect(capturedWarnings).toHaveLength(0);
  });

  it('allows selecting an emotion group in step 1 of emotion-awareness and completing the flow', async () => {
    window.localStorage.setItem(
      'hoa-demo:v1',
      JSON.stringify({
        version: 1,
        language: 'vi',
        onboardingDismissed: true,
        moodCheckins: [],
        exerciseEntries: [],
        exerciseDrafts: {},
        consultPosts: [],
        appointments: [],
      })
    );
    window.location.hash = '#/bai-tap/emotion-awareness';

    render(<App />);

    expect(
      await screen.findByRole('heading', { name: '1. Chọn nhánh cảm xúc gần với bạn nhất' })
    ).toBeInTheDocument();

    // Select Plutchik emotion branch in Step 1
    const groupRadio = screen.getByRole('radio', { name: /Sợ hãi/ });
    fireEvent.click(groupRadio);
    expect(groupRadio).toBeChecked();

    fireEvent.click(screen.getByRole('button', { name: 'Tiếp tục' }));

    // Step 2 should display 3 intensity levels matching the selected Plutchik branch
    expect(
      await screen.findByRole('heading', { name: '2. Gọi tên cường độ hoặc vẽ lại cảm xúc' })
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Nhẹ · E sợ/ }));
    fireEvent.click(screen.getByRole('button', { name: 'Tiếp tục' }));

    // Step 3: body sensations
    expect(
      await screen.findByRole('heading', { name: '3. Cơ thể đang báo hiệu điều gì?' })
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole('checkbox', { name: /Vai hoặc cổ hơi căng cứng/ }));
    fireEvent.click(screen.getByRole('button', { name: 'Tiếp tục' }));

    // Step 4: related context
    expect(
      await screen.findByRole('heading', { name: '4. Điều gì liên quan đến cảm xúc này?' })
    ).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText(/Điều liên quan lúc này/), {
      target: { value: 'Ngày mai có bài kiểm tra nói tiếng Anh đầu giờ sáng.' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Tiếp tục' }));

    // Summary & Save to Journal
    expect(await screen.findByText(/Mình đang cảm thấy/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Lưu vào nhật ký' }));

    expect(await screen.findByRole('link', { name: 'Mở Nhật ký' })).toBeInTheDocument();
    expect(readStorageState().exerciseEntries).toHaveLength(1);
    fireEvent.click(screen.getByRole('link', { name: 'Mở Nhật ký' }));
    expect(await screen.findByRole('heading', { name: 'Nhật ký của bạn' })).toBeInTheDocument();
    expect(capturedErrors).toHaveLength(0);
    expect(capturedWarnings).toHaveLength(0);
  });
});
