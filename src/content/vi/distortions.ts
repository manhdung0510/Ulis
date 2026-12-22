import type { ContentStatus } from '@/types/domain';

export type DistortionCategoryId =
  | 'self-criticism'
  | 'gloomy-catastrophic'
  | 'jumping-tunnel'
  | 'absolute-emotional';

export interface DistortionCategory {
  id: DistortionCategoryId;
  label: string;
  subtitle: string;
}

export interface DistortionItem {
  id: string;
  categoryId: DistortionCategoryId;
  name: string;
  description: string;
  example: string;
  promptQuestion: string;
  tip?: string;
  pageRef: string;
}

export interface DistortionsContent {
  status: ContentStatus;
  categories: DistortionCategory[];
  items: DistortionItem[];
}

export const distortionsVi: DistortionsContent = {
  status: 'final',
  categories: [
    {
      id: 'self-criticism',
      label: 'Tự khắt khe & Tự trách bản thân',
      subtitle: 'Dành cho lúc bạn hay tự chê bai, dán nhãn tiêu cực hoặc tự nhận hết lỗi về mình.',
    },
    {
      id: 'gloomy-catastrophic',
      label: 'Nhìn u tối & Thảm họa',
      subtitle: 'Dành cho lúc chỉ thấy điểm chưa tốt hoặc tưởng tượng ra kịch bản tồi tệ nhất.',
    },
    {
      id: 'jumping-tunnel',
      label: 'Suy diễn vội vàng & Ống kính hẹp',
      subtitle: 'Dành cho lúc tự đoán suy nghĩ người khác hoặc vội kết luận cho tương lai.',
    },
    {
      id: 'absolute-emotional',
      label: 'Tuyệt đối hóa & Bẫy cảm xúc',
      subtitle: 'Dành cho lúc mọi thứ bị chia rạch ròi trắng–đen hoặc bị cảm xúc tạm thời chi phối.',
    },
  ],
  items: [
    {
      id: 'labeling',
      categoryId: 'self-criticism',
      name: 'Gán nhãn',
      description:
        'Dán mác tiêu cực cố định lên bản thân hoặc người khác chỉ vì một hành động hay sự cố chưa trọn vẹn.',
      example:
        'Quên mang tài liệu thảo luận nhóm → Tự dán nhãn mình là "đứa cẩu thả, vô dụng".',
      promptQuestion:
        'Bạn đang mô tả một hành động vừa xảy ra, hay đang tự dán mác cho cả con người mình?',
      tip: '"Nói vấp 1 câu" là hành động vừa xảy ra, còn "mình vô dụng" chỉ là chiếc mác tâm trí tự dán lên.',
      pageRef: 'Sổ tay tr.9, tr.18',
    },
    {
      id: 'personalization',
      categoryId: 'self-criticism',
      name: 'Quy về bản thân / Cá nhân hóa',
      description:
        'Tự nhận toàn bộ lỗi lầm và trách nhiệm về mình đối với những sự việc vượt ngoài tầm kiểm soát.',
      example:
        'Thấy không khí buổi họp nhóm trầm lắng → Nghĩ ngay: "Chắc tại mình nói câu lúc nãy nên mọi người mới im".',
      promptQuestion:
        'Trách nhiệm thực sự thuộc về những yếu tố nào khác ngoài một mình bạn?',
      pageRef: 'Sổ tay tr.10, tr.18',
    },
    {
      id: 'should-statements',
      categoryId: 'self-criticism',
      name: 'Tư duy "Phải" & "Nên"',
      description:
        'Vô thức đặt ra quy tắc cứng nhắc về việc mình hoặc người khác phải làm, tự tạo cảm giác tội lỗi hay bực bội.',
      example:
        'Đã là sinh viên năm hai rồi thì phải tự tin thuyết trình trước lớp, không được run.',
      promptQuestion:
        'Quy tắc này có thực sự linh hoạt và dịu dàng với bản thân bạn lúc này không?',
      pageRef: 'Sổ tay tr.10, tr.18',
    },
    {
      id: 'mental-filter',
      categoryId: 'gloomy-catastrophic',
      name: 'Màng lọc tâm trí',
      description:
        'Chỉ tập trung vào một chi tiết tiêu cực nhỏ mà bỏ qua toàn bộ những phần tích cực xung quanh.',
      example:
        'Cô giáo khen bài viết tốt nhưng góp ý 2 lỗi ngữ pháp → Cả tối day dứt "Mình làm việc rất tệ".',
      promptQuestion:
        'Có bức tranh toàn cảnh hay điểm tích cực nào khác mà bạn đang vô tình lỡ mất không?',
      pageRef: 'Sổ tay tr.9, tr.18',
    },
    {
      id: 'disqualifying-positive',
      categoryId: 'gloomy-catastrophic',
      name: 'Giảm nhẹ điều tích cực',
      description:
        'Phủ nhận hoặc xem nhẹ thành quả của bản thân, cho rằng đó chỉ là "ăn may" hoặc "chuyện nhỏ".',
      example:
        'Được bạn cùng nhóm khen slide thuyết trình đẹp → Đáp lại: "Có gì đâu, làm đại / ăn may thôi mà".',
      promptQuestion:
        'Nếu công nhận nỗ lực của chính mình thì điều đó có nghĩa là gì?',
      pageRef: 'Sổ tay tr.9, tr.18',
    },
    {
      id: 'catastrophizing',
      categoryId: 'gloomy-catastrophic',
      name: 'Thảm họa hóa',
      description:
        'Luôn dự đoán kịch bản tồi tệ nhất sẽ xảy ra, thổi phồng vấn đề mà không có bằng chứng rõ ràng.',
      example:
        'Lỡ nộp trễ deadline bài tập 10 phút → Hoảng loạn nghĩ: "Chắc chắn mình bị trượt môn và hỏng tương lai".',
      promptQuestion:
        'Kịch bản thực tế và thực sự có khả năng xảy ra nhất là gì?',
      pageRef: 'Sổ tay tr.9, tr.18',
    },
    {
      id: 'mind-reading',
      categoryId: 'jumping-tunnel',
      name: 'Đọc ý người khác',
      description:
        'Tự cho rằng mình biết người khác đang nghĩ xấu về mình mà không cần bằng chứng hay xác nhận.',
      example:
        'Nhắn tin hỏi bài tập nhóm từ trưa chưa thấy bạn trả lời → Tự nghĩ: "Chắc bạn ấy thấy mình phiền và ghét mình".',
      promptQuestion:
        'Có giải thích thực tế nào khác cho phản ứng của người đó (như họ đang bận thi/đi học) không?',
      pageRef: 'Sổ tay tr.9, tr.18',
    },
    {
      id: 'overgeneralization',
      categoryId: 'jumping-tunnel',
      name: 'Quy chụp / Khái quát hóa quá mức',
      description:
        'Rút ra kết luận tổng quát u tối cho cả tương lai chỉ từ một sự việc đơn lẻ không như ý.',
      example:
        'Điểm kiểm tra giữa kỳ thấp hơn kỳ vọng → Kết luận: "Môn này chắc mình chẳng bao giờ học khá nổi".',
      promptQuestion:
        'Một lần chưa trọn vẹn có thực sự quyết định toàn bộ năng lực và tương lai của bạn?',
      pageRef: 'Sổ tay tr.10, tr.18',
    },
    {
      id: 'tunnel-vision',
      categoryId: 'jumping-tunnel',
      name: 'Tầm nhìn đường hầm',
      description:
        'Chỉ nhìn thấy một khía cạnh tiêu cực duy nhất của một người/tình huống, bỏ qua toàn cảnh xung quanh.',
      example:
        'Giảng viên góp ý 1 lỗi slide → Đánh giá ngay: "Thầy chẳng ghi nhận gì, chỉ toàn chỉ trích".',
      promptQuestion:
        'Bạn có thể nhìn nhận tình huống này từ một góc nhìn rộng mở và đa chiều hơn không?',
      pageRef: 'Sổ tay tr.10, tr.18',
    },
    {
      id: 'all-or-nothing',
      categoryId: 'absolute-emotional',
      name: 'Trắng đen rạch ròi',
      description:
        'Nhìn mọi chuyện theo hai cực tuyệt đối (hoàn hảo hoặc thất bại), không chấp nhận vùng xám ở giữa.',
      example:
        'Nói vấp 2 câu khi thuyết trình tiếng Anh → Nghĩ: "Hỏng hết rồi, bài nói này thất bại hoàn toàn".',
      promptQuestion:
        'Giữa hai cực trắng và đen, khoảng màu xám chấp nhận được ở giữa là gì?',
      pageRef: 'Sổ tay tr.9, tr.18',
    },
    {
      id: 'emotional-reasoning',
      categoryId: 'absolute-emotional',
      name: 'Lý luận dựa trên cảm xúc',
      description:
        'Tin rằng cảm xúc tiêu cực mình đang trải qua chính là sự thật khách quan về bản thân hoặc tình huống.',
      example:
        'Hôm nay cảm thấy lo âu và nặng nề → Kết luận ngay: "Mình thật sự là kẻ vô dụng".',
      promptQuestion:
        'Cảm xúc lúc này là một tín hiệu tạm thời hay là bằng chứng thực tế về con người bạn?',
      pageRef: 'Sổ tay tr.9, tr.18',
    },
    {
      id: 'magnification-minimization',
      categoryId: 'absolute-emotional',
      name: 'Phóng đại và giảm nhẹ',
      description:
        'Phóng đại lỗi lầm nhỏ của mình nhưng lại thu nhỏ/coi nhẹ thành công và điểm mạnh của bản thân.',
      example:
        'Vấp 1 từ tiếng Anh thì day dứt cả tuần, nhưng được 9 điểm bài thi lại bảo "Chẳng nói lên điều gì".',
      promptQuestion:
        'Bạn có đang dùng 2 thước đo khác nhau cho điểm mạnh và điểm yếu của mình?',
      pageRef: 'Sổ tay tr.9, tr.18',
    },
  ],
};
