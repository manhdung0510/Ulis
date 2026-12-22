import type { ContentStatus, ExerciseId } from '@/types/domain';

export interface ExerciseMetaItem {
  id: ExerciseId;
  area: 'quick' | 'deep';
  title: string;
  shortDescription: string;
  estimatedMinutes: number;
  notebookReference: string;
}

export interface ExercisesMetaContent {
  status: ContentStatus;
  items: Record<ExerciseId, ExerciseMetaItem>;
}

export const exercisesMetaVi: ExercisesMetaContent = {
  status: 'final',
  items: {
    'emotion-awareness': {
      id: 'emotion-awareness',
      area: 'quick',
      title: 'Nhận diện cảm xúc',
      shortDescription: 'Tìm từ gọi tên cảm xúc cụ thể của bạn và lắng nghe tín hiệu cơ thể ngay lúc này.',
      estimatedMinutes: 1,
      notebookReference: 'Tương ứng phần Gọi tên cảm xúc trong sổ tay Họa',
    },
    'distortion-spotter': {
      id: 'distortion-spotter',
      area: 'quick',
      title: 'Nhận diện sai lệch nhận thức',
      shortDescription: 'Gọi tên kiểu suy nghĩ quen thuộc đang làm bạn nặng lòng chỉ trong 3 bước ngắn.',
      estimatedMinutes: 1,
      notebookReference: 'Tương ứng bảng 12 kiểu suy nghĩ trong sổ tay Họa (tr.9–10, tr.18)',
    },
    'thought-reframing': {
      id: 'thought-reframing',
      area: 'deep',
      title: 'Tái cấu trúc suy nghĩ',
      shortDescription: 'Thử đặt 1–3 câu hỏi kiểm chứng nhẹ nhàng để nới rộng góc nhìn cho một suy nghĩ căng thẳng.',
      estimatedMinutes: 5,
      notebookReference: 'Tương ứng bài tập Tái cấu trúc trong sổ tay Họa (tr.19–52)',
    },
    'thought-record': {
      id: 'thought-record',
      area: 'deep',
      title: 'Nhật ký suy nghĩ',
      shortDescription: 'Đi qua 5 bước trọn vẹn từ sự kiện kích hoạt, cảm xúc, 12 bẫy đến viết lại góc nhìn cân bằng.',
      estimatedMinutes: 8,
      notebookReference: 'Tương ứng phần Nhật ký suy nghĩ trong sổ tay Họa (tr.10, tr.21–52)',
    },
  },
};
