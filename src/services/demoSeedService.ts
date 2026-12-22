import { resolveColorHexForBranch } from '@/services/experienceService';
import { updateStorageState } from '@/services/storage';
import type {
  ColoringArtworkEntry,
  ExerciseEntry,
  MoodCheckin,
  PlutchikBranchId,
  PlutchikLevel,
} from '@/types/domain';
import { addDaysDateKey } from '@/utils/date';
import { plutchikLevelToIntensity } from '@/utils/plutchik';

function isoAtOffset(baseDate: Date, dayOffset: number, hour = 20): string {
  const key = addDaysDateKey(baseDate, dayOffset);
  return `${key}T${String(hour).padStart(2, '0')}:00:00+07:00`;
}

export const demoSeedService = {
  /**
   * Nạp nhanh bộ dữ liệu 7 ngày cục bộ cho phần Nhật ký & Khu vườn Mầm cây khi trình diễn sân khấu.
   */
  seedSevenDays(now: Date = new Date()): void {
    const moodPlan: Array<{
      offset: number;
      branch: PlutchikBranchId;
      level: PlutchikLevel;
      trigger: string;
      note: string;
    }> = [
      {
        offset: -6,
        branch: 'fear',
        level: 3,
        trigger: 'Nói tiếng Anh trên lớp',
        note: 'Hơi căng thẳng trước buổi thuyết trình môn nói.',
      },
      {
        offset: -5,
        branch: 'sadness',
        level: 2,
        trigger: 'Điểm thi giữa kỳ',
        note: 'Điểm thấp hơn kỳ vọng một chút nên hơi hụt hẫng.',
      },
      {
        offset: -4,
        branch: 'anticipation',
        level: 2,
        trigger: 'Deadline bài tập nhóm',
        note: 'Đang lên danh sách từng phần nhỏ để làm cùng nhóm.',
      },
      {
        offset: -3,
        branch: 'fear',
        level: 1,
        trigger: 'Nói tiếng Anh trên lớp',
        note: 'Vẫn hơi hồi hộp nhưng đã chủ động giơ tay một lần.',
      },
      {
        offset: -2,
        branch: 'trust',
        level: 2,
        trigger: 'Xung đột bạn bè',
        note: 'Đã nói chuyện thẳng thắn và hiểu nhau hơn.',
      },
      {
        offset: -1,
        branch: 'joy',
        level: 1,
        trigger: 'Kiệt sức cuối ngày',
        note: 'Hoàn thành xong deadline sớm và được nghỉ ngơi.',
      },
      {
        offset: 0,
        branch: 'joy',
        level: 2,
        trigger: 'Nói tiếng Anh trên lớp',
        note: 'Cảm thấy nhẹ lòng và tự tin hơn sau một tuần thực hành.',
      },
    ];

    const seededCheckins: MoodCheckin[] = moodPlan.map((item, idx) => {
      const dateKey = addDaysDateKey(now, item.offset);
      const createdAt = isoAtOffset(now, item.offset, 19);
      return {
        id: `demo-mood-${idx + 1}`,
        dateKey,
        emotion: item.branch,
        intensity: plutchikLevelToIntensity(item.level),
        plutchik: {
          primaryBranch: item.branch,
          level: item.level,
          trigger: item.trigger,
        },
        note: item.note,
        createdAt,
        updatedAt: createdAt,
      };
    });

    const seededExercises: ExerciseEntry[] = [
      {
        id: 'demo-ex-1',
        exerciseId: 'thought-record',
        answers: {
          situation: 'Chuẩn bị thuyết trình tiếng Anh trước lớp vào sáng thứ Hai.',
          initialThought: 'Chỉ cần vấp một từ là cả lớp sẽ nghĩ mình kém cỏi.',
          distortionIds: ['mind-reading', 'catastrophizing'],
          evidenceAgainst: 'Mình đã tập dượt hai lần với bạn cùng nhóm và có thẻ từ khóa.',
          balancedThought: 'Vấp một từ khi nói tiếng Anh không có nghĩa là mình kém cỏi.',
          emotionAfter: 2,
        },
        summary: {
          initialThought: 'Chỉ cần vấp một từ là cả lớp sẽ nghĩ mình kém cỏi.',
          balancedThought: 'Vấp một từ khi nói tiếng Anh không có nghĩa là mình kém cỏi.',
          emotionBefore: {
            emotion: 'fear',
            intensity: 5,
            plutchik: { primaryBranch: 'fear', level: 3 },
          },
          emotionAfter: 2,
          distortionIds: ['mind-reading', 'catastrophizing'],
          postEmotions: ['Nhẹ nhõm', 'Hy vọng'],
        },
        createdAt: isoAtOffset(now, -5, 21),
        updatedAt: isoAtOffset(now, -5, 21),
      },
      {
        id: 'demo-ex-2',
        exerciseId: 'thought-reframing',
        answers: {
          initialThought: 'Điểm nghe tiếng Nhật chưa cao như mình mong muốn.',
          balancedThought: 'Mỗi người có tốc độ học ngoại ngữ riêng; mình vẫn tiến bộ từng tuần.',
          emotionAfter: 2,
        },
        summary: {
          initialThought: 'Điểm nghe tiếng Nhật chưa cao như mình mong muốn.',
          balancedThought: 'Mỗi người có tốc độ học ngoại ngữ riêng; mình vẫn tiến bộ từng tuần.',
          emotionBefore: {
            emotion: 'sadness',
            intensity: 4,
            plutchik: { primaryBranch: 'sadness', level: 2 },
          },
          emotionAfter: 2,
          distortionIds: ['catastrophizing'],
          postEmotions: ['Thư thái', 'Vững vàng / Tự tin'],
        },
        createdAt: isoAtOffset(now, -3, 21),
        updatedAt: isoAtOffset(now, -3, 21),
      },
      {
        id: 'demo-ex-3',
        exerciseId: 'distortion-spotter',
        answers: {
          initialThought: 'Nhắn tin hỏi bài trưa giờ bạn chưa trả lời, chắc bạn ấy giận mình.',
          distortionId: 'mind-reading',
        },
        summary: {
          initialThought: 'Nhắn tin hỏi bài trưa giờ bạn chưa trả lời, chắc bạn ấy giận mình.',
          distortionIds: ['mind-reading'],
        },
        createdAt: isoAtOffset(now, -2, 20),
        updatedAt: isoAtOffset(now, -2, 20),
      },
      {
        id: 'demo-ex-4',
        exerciseId: 'thought-record',
        answers: {
          situation: 'Quên mang bản in tài liệu thảo luận nhóm.',
          initialThought: 'Mình đúng là đứa cẩu thả, mọi người chắc chắn đang trách mình.',
          distortionIds: ['mind-reading', 'labeling'],
          balancedThought: 'Một lần quên tài liệu là sai sót nhỏ có thể gửi file bù ngay, không định nghĩa con người mình.',
          emotionAfter: 1,
        },
        summary: {
          initialThought: 'Mình đúng là đứa cẩu thả, mọi người chắc chắn đang trách mình.',
          balancedThought: 'Một lần quên tài liệu là sai sót nhỏ có thể gửi file bù ngay, không định nghĩa con người mình.',
          emotionBefore: {
            emotion: 'fear',
            intensity: 4,
            plutchik: { primaryBranch: 'fear', level: 2 },
          },
          emotionAfter: 1,
          distortionIds: ['mind-reading', 'labeling'],
          postEmotions: ['Bình yên', 'Dịu dàng với bản thân'],
        },
        createdAt: isoAtOffset(now, -1, 21),
        updatedAt: isoAtOffset(now, -1, 21),
      },
    ];

    const seededArtworks: ColoringArtworkEntry[] = [
      {
        id: 'demo-art-1',
        templateId: 'plutchik-flower',
        title: 'Bông hoa 8 cánh Plutchik · Tuần thực hành',
        regionColors: {
          center: '#F4D35E',
          heart: '#E07A5F',
          'outer-0': '#F4D35E',
          'outer-1': '#84A98C',
          'outer-2': '#8D89A6',
          'outer-3': '#5FA8D3',
          'outer-4': '#3B63B8',
          'outer-5': '#7A5C91',
          'outer-6': '#E07A5F',
          'outer-7': '#F4A261',
          'inner-0': '#F4D35E',
          'inner-1': '#84A98C',
          'inner-7': '#F4A261',
        },
        createdAt: isoAtOffset(now, -1, 18),
        updatedAt: isoAtOffset(now, -1, 18),
      },
      {
        id: 'demo-art-2',
        templateId: 'sprout-clouds',
        title: 'Mầm cây vươn mây · Bình yên',
        regionColors: {
          sky: '#5FA8D3',
          sun: '#F4D35E',
          'cloud-left': '#FFFFFF',
          'cloud-right': '#FFFFFF',
          'hill-left': '#84A98C',
          'hill-right': '#84A98C',
          pot: '#E07A5F',
          'pot-band': '#F4D35E',
          rim: '#F4A261',
          soil: '#7A5C91',
          stem: '#84A98C',
          'leaf-left': '#84A98C',
          'leaf-right': '#84A98C',
          'leaf-top-left': '#84A98C',
          'bud-left': '#F4D35E',
          'bud-center': '#F4A261',
          'bud-right': '#F4D35E',
        },
        createdAt: isoAtOffset(now, 0, 17),
        updatedAt: isoAtOffset(now, 0, 17),
      },
    ];

    const currentMonthKey = addDaysDateKey(now, 0).slice(0, 7);
    const dayColors: Record<number, string> = {};
    for (const c of seededCheckins) {
      if (c.dateKey.startsWith(currentMonthKey)) {
        const dayNum = Number.parseInt(c.dateKey.slice(8, 10), 10);
        if (!Number.isNaN(dayNum)) {
          dayColors[dayNum] = resolveColorHexForBranch(c.plutchik?.primaryBranch ?? 'joy');
        }
      }
    }

    updateStorageState((prev) => ({
      ...prev,
      moodCheckins: seededCheckins,
      exerciseEntries: seededExercises,
      coloringArtworks: seededArtworks,
      waterDrops: 8,
      monthlyColorLogs: {
        ...(prev.monthlyColorLogs ?? {}),
        [currentMonthKey]: {
          monthKey: currentMonthKey,
          dayColors,
          memorableNote: 'Duy trì trọn 7 ngày lắng nghe cảm xúc và nở hoa Plutchik.',
          updatedAt: now.toISOString(),
        },
      },
    }));

    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('hoa:garden-updated'));
    }
  },
};
