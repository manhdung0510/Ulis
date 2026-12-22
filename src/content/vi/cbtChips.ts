import type { ContentStatus } from '@/types/domain';

export interface ContextChipGroup {
  id: string;
  label: string;
  chips: string[];
}

export interface ThoughtStarterGroup {
  id: string;
  label: string;
  chips: string[];
}

export interface ReframingFrameItem {
  id: 'evidence' | 'friend' | 'action';
  label: string;
  starter: string;
  tone: 'sage' | 'cobalt' | 'amber';
}

export interface PostEmotionGroup {
  id: string;
  label: string;
  description?: string;
  emotions: Array<{ id: string; label: string; description: string }>;
}

export interface CbtChipsContent {
  status: ContentStatus;
  contextChipGroups: ContextChipGroup[];
  thoughtStarterGroups: ThoughtStarterGroup[];
  reframingFrames: ReframingFrameItem[];
  postEmotionGroups: PostEmotionGroup[];
}

export const cbtChipsVi: CbtChipsContent = {
  status: 'final',
  contextChipGroups: [
    {
      id: 'academic-language',
      label: 'Học tập & Áp lực Ngoại ngữ',
      chips: [
        'Nói / Thuyết trình tiếng Anh trước lớp',
        'Bị gọi phát biểu / Nhận góp ý từ giảng viên',
        'Nhận điểm bài kiểm tra / Điểm thi giữa kỳ',
        'Học từ vựng / Nhớ ngữ pháp mãi không vào',
        'Thi chứng chỉ / Chuẩn bị test đầu ra',
      ],
    },
    {
      id: 'groupwork-peer',
      label: 'Bài tập nhóm & Áp lực Đồng lứa',
      chips: [
        'Chạy deadline bài tập nhóm dồn dập',
        'Hiểu lầm / Xung đột với bạn cùng nhóm',
        'Nhắn tin hỏi bài trưa giờ bạn chưa trả lời',
        'Thấy bạn bè xung quanh ai cũng giỏi giang, năng nổ',
      ],
    },
    {
      id: 'career-personal',
      label: 'Định hướng & Đời sống cá nhân',
      chips: [
        'Áp lực chọn chuyên ngành / Đồ án / Tìm chỗ thực tập',
        'Kỳ vọng / Áp lực từ gia đình',
        'Kiệt sức / Mất ngủ sau một ngày dài ở trường',
        'Bế tắc tài chính / Chi tiêu sinh hoạt tháng này',
      ],
    },
  ],
  thoughtStarterGroups: [
    {
      id: 'self-doubt',
      label: 'Tự trách & Nghi ngờ năng lực',
      chips: [
        'Mình cảm thấy mình không đủ giỏi vì...',
        'Mình luôn làm mọi thứ hỏng bét mỗi khi...',
        'Dù đã nỗ lực nhưng mình vẫn cảm thấy...',
      ],
    },
    {
      id: 'mind-reading',
      label: 'Sợ bị đánh giá & Đoán ý người khác',
      chips: [
        'Chắc chắn mọi người xung quanh đang nghĩ mình...',
        'Giảng viên / Bạn bè nhìn mình như thể...',
        'Nếu mình cất lời nói lúc này, chắc là mọi người sẽ...',
      ],
    },
    {
      id: 'catastrophizing',
      label: 'Thảm họa hóa & Lo sợ tương lai',
      chips: [
        'Nếu lần này làm không tốt thì hậu quả sẽ là...',
        'Mọi chuyện đang dần vượt khỏi tầm kiểm soát vì...',
        'Cứ với đà này thì sắp tới mình sẽ...',
      ],
    },
    {
      id: 'rigid-rules',
      label: 'Áp lực "Phải" & "Nên" cứng nhắc',
      chips: [
        'Đáng lẽ ra ở độ tuổi này / môn học này mình phải...',
        'Mình không được phép mắc bất kỳ sai sót nào trong việc...',
      ],
    },
  ],
  reframingFrames: [
    {
      id: 'evidence',
      label: 'Khung Bằng chứng',
      starter: 'Bằng chứng thực tế phản đối suy nghĩ tiêu cực này là ',
      tone: 'sage',
    },
    {
      id: 'friend',
      label: 'Khung Lời khuyên bạn thân',
      starter: 'Nếu một người bạn thân ULIS gặp chuyện này, mình sẽ khuyên bạn là ',
      tone: 'cobalt',
    },
    {
      id: 'action',
      label: 'Khung Hành động nhỏ',
      starter: 'Góc nhìn khách quan và hành động nhỏ mình có thể làm ngay là ',
      tone: 'amber',
    },
  ],
  postEmotionGroups: [
    {
      id: 'relief-calm',
      label: 'Nhẹ Nhõm & An Yên',
      description: 'Dành cho cảm giác trút bỏ được gánh nặng, cơ thể thả lỏng.',
      emotions: [
        {
          id: 'nhẹ nhõm',
          label: 'Nhẹ nhõm',
          description: 'Cảm thấy nút thắt tâm trí được tháo gỡ, trút bớt sự hoảng loạn/lo âu ban đầu.',
        },
        {
          id: 'thư thái',
          label: 'Thư thái',
          description: 'Cơ thể thả lỏng, nhịp thở ổn định, nhịp tim bình tĩnh lại.',
        },
        {
          id: 'bình yên',
          label: 'Bình yên',
          description: 'Không còn dằn vặt hay bức bối, tâm trí phẳng lặng.',
        },
        {
          id: 'chấp nhận',
          label: 'Chấp nhận',
          description: 'Mở lòng đón nhận sự việc như nó vốn là, không còn đề phòng hay chống đối.',
        },
      ],
    },
    {
      id: 'empathy-connection',
      label: 'Thấu Cảm & Kết Nối',
      description: 'Dành cho cảm giác biết xoa dịu bản thân, không còn tự trách.',
      emotions: [
        {
          id: 'dịu dàng với bản thân',
          label: 'Dịu dàng với bản thân',
          description: 'Bao dung hơn với sai sót của mình, dừng việc dán nhãn tiêu cực.',
        },
        {
          id: 'an tâm',
          label: 'An tâm / Tin tưởng',
          description: 'Cảm thấy an toàn, được nâng đỡ và tin vào sự trợ giúp xung quanh.',
        },
        {
          id: 'được thấu hiểu',
          label: 'Được thấu hiểu',
          description: 'Bớt cảm giác cô độc, thấy suy nghĩ của mình được gọi tên và lắng nghe.',
        },
      ],
    },
    {
      id: 'hope-energy',
      label: 'Hy Vọng & Phấn Chấn',
      description: 'Dành cho cảm giác năng lượng tích cực quay trở lại.',
      emotions: [
        {
          id: 'hy vọng',
          label: 'Hy vọng',
          description: 'Nhìn thấy ánh sáng cuối đường hầm, tin rằng mọi chuyện rồi sẽ ổn.',
        },
        {
          id: 'lạc quan',
          label: 'Lạc quan',
          description: 'Nhìn thấy góc nhìn mới cân bằng và nhiều khả năng tốt đẹp hơn.',
        },
        {
          id: 'hứng thú',
          label: 'Hứng thú',
          description: 'Tò mò, quan tâm và muốn tìm hiểu bước tiếp theo.',
        },
        {
          id: 'phấn chấn',
          label: 'Phấn chấn / Vui vẻ',
          description: 'Cảm thấy nhẹ nhàng, muốn mỉm cười hoặc chia sẻ với bạn bè.',
        },
      ],
    },
    {
      id: 'steady-proactive',
      label: 'Vững Vàng & Chủ Động',
      description: 'Dành cho cảm giác lấy lại sự kiểm soát và sẵn sàng hành động.',
      emotions: [
        {
          id: 'vững vàng',
          label: 'Vững vàng / Tự tin',
          description: 'Thấy bản thân đủ khả năng ứng phó với tình huống.',
        },
        {
          id: 'sẵn sàng',
          label: 'Sẵn sàng',
          description: 'Có động lực để bắt tay vào làm một hành động nhỏ cụ thể ngay lập tức.',
        },
        {
          id: 'biết ơn',
          label: 'Biết ơn',
          description: 'Trân trọng bài học rút ra, sự giúp đỡ hoặc những điểm sáng vừa nhận ra.',
        },
        {
          id: 'cởi mở',
          label: 'Cởi mở',
          description: 'Sẵn sàng thử những góc nhìn khác mà trước đây mình chưa từng nghĩ tới.',
        },
      ],
    },
  ],
};
