import type { ContentStatus } from '@/types/domain';

export interface GuidePart {
  partNumber: string;
  title: string;
  subtitle: string;
  pageRef: string;
}

export interface GuideContent {
  status: ContentStatus;
  paperItems: string[];
  webItems: string[];
  rhythmSteps: Array<{ title: string; detail: string }>;
  principles: Array<{ title: string; detail: string }>;
  handbookParts: GuidePart[];
  cbtFoundation: {
    title: string;
    summary: string;
    triangleTitle: string;
    triangleNodes: Array<{ label: string; detail: string }>;
    referencesTitle: string;
    references: string[];
  };
}

export const guideContentVi: GuideContent = {
  status: 'final',
  paperItems: [
    'Buổi tối trước khi ngủ hoặc lúc cần tách khỏi màn hình điện thoại để viết chậm bằng tay.',
    'Khi muốn vẽ phác, tô màu bảng 31 ngày cảm xúc hoặc lưu giữ trang viết dài cho riêng mình.',
    'Lúc cần ngồi yên tĩnh 10–15 phút để hoàn thành trọn vẹn một trang bài tập CBT.',
  ],
  webItems: [
    'Giữa giờ học hoặc lúc đang ở trường cần check-in nhanh cảm xúc chỉ trong 30 giây.',
    'Khi muốn xem lại hướng dẫn từng bước hoặc tra cứu 12 kiểu suy nghĩ thường gặp.',
    'Lúc muốn đặt câu hỏi ẩn danh hoặc xem quy trình đặt lịch tham vấn cùng giảng viên.',
  ],
  rhythmSteps: [
    {
      title: '1. Dừng lại và check-in nhanh',
      detail: 'Mở web để gọi tên cảm xúc và mức độ hiện tại bất cứ lúc nào trong ngày.',
    },
    {
      title: '2. Chọn viết trên giấy hoặc trên web',
      detail:
        'Nếu đang tiện cầm sổ tay Họa, bạn mở đúng phần tương ứng; nếu đang di chuyển, bạn viết nháp ngay trên web.',
    },
    {
      title: '3. Nhìn lại nhẹ nhàng',
      detail:
        'Cuối tuần mở Nhật ký hoặc lật lại sổ giấy để nhận ra điều gì giúp bạn thấy vững hơn, không chấm điểm hay tự trách.',
    },
  ],
  principles: [
    {
      title: 'Thành thật',
      detail: 'Hãy thành thật với suy nghĩ và cảm xúc của chính mình tại thời điểm hiện tại.',
    },
    {
      title: 'Kiên nhẫn',
      detail: 'Họa là một quá trình thực hành đều đặn từng chút một, không phải phép màu tức thì.',
    },
    {
      title: 'Không phán xét',
      detail: 'Khi ghi lại suy nghĩ, chỉ quan sát và ghi nhận nhẹ nhàng, tránh tự phê bình gay gắt.',
    },
  ],
  handbookParts: [
    {
      partNumber: 'Phần một',
      title: 'Hiểu về Họa',
      subtitle: 'Cơ sở lý thuyết về Liệu pháp Nhận thức – Hành vi (CBT), suy nghĩ tự động và 12 sai lệch nhận thức.',
      pageRef: 'Từ trang 6',
    },
    {
      partNumber: 'Phần hai',
      title: 'Nét vẽ đầu tiên',
      subtitle: 'Các bài thực hành ban đầu nhằm nhận diện suy nghĩ và gọi tên sai lệch nhận thức quen thuộc.',
      pageRef: 'Từ trang 12',
    },
    {
      partNumber: 'Phần ba',
      title: 'Bức Họa',
      subtitle: 'Không gian thực hành viết ứng dụng từ CBT cùng bộ câu kiểm tra suy nghĩ hằng ngày.',
      pageRef: 'Từ trang 19',
    },
    {
      partNumber: 'Phần bốn',
      title: 'Chiêm nghiệm',
      subtitle: 'Đánh giá sự thay đổi, tô màu Bảng 31 ngày cảm xúc và tổng kết tiến trình tự chăm sóc.',
      pageRef: 'Từ trang 53',
    },
  ],
  cbtFoundation: {
    title: 'Cơ sở khoa học của Liệu pháp Nhận thức – Hành vi (CBT)',
    summary:
      'Liệu pháp Nhận thức – Hành vi (CBT) là phương pháp tâm lý có cấu trúc rõ ràng, được chứng minh hiệu quả trong hơn 2.000 nghiên cứu khoa học về chăm sóc sức khỏe tinh thần. Mô hình nhận thức nhấn mạnh cách chúng ta diễn giải một tình huống sẽ ảnh hưởng trực tiếp tới cảm xúc, phản ứng cơ thể và hành vi sau đó. Khi học cách quan sát và đánh giá lại suy nghĩ theo hướng thực tế và dịu dàng hơn, cảm xúc căng thẳng cũng dần hạ nhiệt.',
    triangleTitle: 'Vòng kết nối 3 chiều trong CBT',
    triangleNodes: [
      {
        label: 'Suy nghĩ (Thoughts)',
        detail: 'Cách ta diễn giải sự việc tác động trực tiếp đến cảm nhận và lựa chọn phản ứng.',
      },
      {
        label: 'Cảm xúc (Feelings)',
        detail: 'Cảm xúc và tín hiệu cơ thể phản hồi lại dòng suy nghĩ tự động đang diễn ra.',
      },
      {
        label: 'Hành vi (Behaviors)',
        detail: 'Hành động ta chọn (né tránh hay đối diện từng bước) lại củng cố hoặc làm dịu suy nghĩ ban đầu.',
      },
    ],
    referencesTitle: 'Nguồn tài liệu tham khảo chọn lọc',
    references: [
      'Beck, J. S. (2020). Cognitive behavior therapy: Basics and beyond. Guilford Publications.',
      'Beck, J. S. (2020). CBT worksheet packet. Beck Institute for Cognitive Behavior Therapy.',
      'Clark, D. A., & Beck, A. T. (2023). Anxiety and worry workbook. Guilford Publications.',
      'Greenberger, D., & Padesky, C. A. (2016). Mind over mood (2nd ed.). Guilford Press.',
      'Gregory, B. M. (2010). CBT Skills Workbook: Practical exercises and worksheets to promote change. PESI Publishing.',
      'King, A. M. (2021). Using the Thought Record for Anger Reduction in CBT. The Chicago School of Professional Psychology.',
      'Tolin, D. F. (2024). Doing CBT. Guilford Publications.',
      'Vũ, G. T., & Duy, T. T. (2025). Tạp chí Khoa học Trường ĐH Sư phạm TP.HCM, 22(9).',
    ],
  },
};
