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
      label: 'Tự khắt khe & Tự trách',
      subtitle: 'Dành cho lúc bạn hay tự chê bai, dán nhãn tiêu cực hoặc tự nhận hết lỗi về mình.',
    },
    {
      id: 'gloomy-catastrophic',
      label: 'Nhìn u tối & Thảm họa',
      subtitle: 'Dành cho lúc chỉ thấy điểm chưa tốt hoặc tưởng tượng ra kịch bản tồi tệ nhất.',
    },
    {
      id: 'jumping-tunnel',
      label: 'Suy diễn & Ống kính hẹp',
      subtitle: 'Dành cho lúc tự đoán suy nghĩ người khác hoặc vội kết luận cho tương lai.',
    },
    {
      id: 'absolute-emotional',
      label: 'Tuyệt đối & Bẫy cảm xúc',
      subtitle: 'Dành cho lúc mọi thứ bị chia rạch ròi trắng–đen hoặc bị cảm xúc tạm thời chi phối.',
    },
  ],
  items: [
    {
      id: 'labeling',
      categoryId: 'self-criticism',
      name: 'Gán nhãn',
      description:
        'Dán một chiếc mác tiêu cực cố định lên bản thân hoặc người khác chỉ vì một hành động hay khoảnh khắc chưa trọn vẹn.',
      example:
        'Quên mang tài liệu thảo luận nhóm → Tự dán nhãn mình là "đứa cẩu thả, vô dụng".',
      promptQuestion:
        'Bạn đang mô tả một hành động cụ thể vừa xảy ra, hay đang gắn nhãn cho cả con người mình?',
      tip: '"Nói vấp 1 câu" là hành động vừa xảy ra, còn "mình vô dụng" chỉ là chiếc mác tâm trí tự dán lên.',
      pageRef: 'Sổ tay tr.9, tr.18',
    },
    {
      id: 'personalization',
      categoryId: 'self-criticism',
      name: 'Quy về bản thân (Cá nhân hóa)',
      description:
        'Tự nhận toàn bộ lỗi lầm và trách nhiệm về mình đối với những việc vượt ngoài tầm kiểm soát.',
      example:
        'Thấy không khí buổi họp nhóm trầm lắng → Nghĩ ngay: "Chắc tại mình nói câu lúc nãy nên mọi người im."',
      promptQuestion:
        'Ngoài bản thân bạn ra, còn những yếu tố khách quan hay lý do nào khác góp phần vào tình huống này?',
      pageRef: 'Sổ tay tr.10, tr.18',
    },
    {
      id: 'should-statements',
      categoryId: 'self-criticism',
      name: 'Tư duy "Phải" & "Nên"',
      description:
        'Đặt ra những quy tắc cứng nhắc bằng chữ "phải", "lẽ ra" cho bản thân hoặc người khác, tạo cảm giác tội lỗi hay bực bội.',
      example:
        'Đã là sinh viên năm hai rồi thì phải tự tin thuyết trình trước lớp, không được phép run.',
      promptQuestion:
        'Quy tắc này có đang quá khắt khe? Nếu đổi "mình phải..." thành "mình mong muốn...", áp lực có dịu bớt không?',
      pageRef: 'Sổ tay tr.10, tr.18',
    },
    {
      id: 'mental-filter',
      categoryId: 'gloomy-catastrophic',
      name: 'Màng lọc tâm trí (Bỏ qua tích cực)',
      description:
        'Chỉ tập trung vào một chi tiết tiêu cực nhỏ và phóng lớn nó lên, bỏ qua toàn bộ phần tích cực xung quanh.',
      example:
        'Cô giáo khen bài viết mạch lạc nhưng sửa 2 lỗi ngữ pháp → Cả tối chỉ day dứt "Mình làm tệ quá".',
      promptQuestion:
        'Nếu thu nhỏ chi tiết chưa như ý lại một chút, bạn thấy còn những điểm sáng hay nỗ lực nào khác đang bị bỏ quên?',
      pageRef: 'Sổ tay tr.9, tr.18',
    },
    {
      id: 'disqualifying-positive',
      categoryId: 'gloomy-catastrophic',
      name: 'Giảm nhẹ điều tích cực',
      description:
        'Phủ nhận hoặc xem nhẹ lời khen hay thành quả của bản thân bằng cách cho rằng đó chỉ là ăn may hoặc xã giao.',
      example:
        'Được khen slide thuyết trình đẹp → Đáp lại ngay: "Có gì đâu, do ăn may / khen xã giao thôi mà."',
      promptQuestion:
        'Nếu một người bạn thân ULIS đạt được kết quả này, bạn có xem nhẹ công sức của bạn ấy như vậy không?',
      pageRef: 'Sổ tay tr.9, tr.18',
    },
    {
      id: 'catastrophizing',
      categoryId: 'gloomy-catastrophic',
      name: 'Thảm họa hóa (Đoán trước điều tệ hại)',
      description:
        'Luôn dự đoán kịch bản tồi tệ nhất sẽ xảy ra và thổi phồng mức độ nghiêm trọng khi chưa có bằng chứng rõ ràng.',
      example:
        'Lỡ nộp trễ deadline 10 phút → Hoảng loạn nghĩ: "Chắc chắn mình bị trượt môn và hỏng tương lai."',
      promptQuestion:
        'Kịch bản tồi tệ nhất có bao nhiêu phần trăm thực sự xảy ra, và một kịch bản thực tế vừa vặn hơn là gì?',
      pageRef: 'Sổ tay tr.9, tr.18',
    },
    {
      id: 'mind-reading',
      categoryId: 'jumping-tunnel',
      name: 'Đọc ý người khác',
      description:
        'Tự cho rằng mình biết chắc người khác đang nghĩ xấu về mình mà không cần bằng chứng hay xác nhận.',
      example:
        'Nhắn tin hỏi bài tập nhóm từ trưa chưa thấy bạn trả lời → Nghĩ ngay: "Chắc bạn ấy thấy mình phiền và ghét mình."',
      promptQuestion:
        'Bạn có bằng chứng khách quan nào không, hay còn giải thích đời thường nào khác (bận học, chưa cầm máy)?',
      pageRef: 'Sổ tay tr.9, tr.18',
    },
    {
      id: 'overgeneralization',
      categoryId: 'jumping-tunnel',
      name: 'Quy chụp (Khái quát hóa quá mức)',
      description:
        'Rút ra kết luận u tối cho cả tương lai chỉ từ một sự việc đơn lẻ chưa như ý.',
      example:
        'Điểm kiểm tra giữa kỳ thấp hơn kỳ vọng → Kết luận: "Môn này chắc mình chẳng bao giờ học khá nổi."',
      promptQuestion:
        'Một lần chưa trọn vẹn hôm nay có thực sự quyết định toàn bộ năng lực và tương lai của bạn sau này không?',
      pageRef: 'Sổ tay tr.10, tr.18',
    },
    {
      id: 'tunnel-vision',
      categoryId: 'jumping-tunnel',
      name: 'Tầm nhìn đường hầm',
      description:
        'Chỉ nhìn thấy một khía cạnh tiêu cực duy nhất của một người hoặc tình huống mà bỏ qua bức tranh toàn cảnh.',
      example:
        'Giảng viên góp ý 1 lỗi slide → Đánh giá ngay: "Thầy chẳng ghi nhận gì, chỉ toàn chỉ trích."',
      promptQuestion:
        'Nếu lùi lại một bước để nhìn bức tranh đa chiều hơn, có khía cạnh nào khác giúp bạn hiểu trọn vẹn hơn không?',
      pageRef: 'Sổ tay tr.10, tr.18',
    },
    {
      id: 'all-or-nothing',
      categoryId: 'absolute-emotional',
      name: 'Trắng đen rạch ròi',
      description:
        'Đánh giá mọi việc theo hai cực tuyệt đối: hoàn hảo hoàn toàn hoặc thất bại toàn tập, bỏ qua vùng xám ở giữa.',
      example:
        'Nói vấp 2 câu khi thuyết trình tiếng Anh → Nghĩ: "Hỏng hết rồi, bài nói này thất bại hoàn toàn."',
      promptQuestion:
        'Nằm giữa hai cực "Hoàn hảo" và "Thất bại", khoảng màu xám "Chấp nhận được / Đang nỗ lực" ở giữa là mức nào?',
      pageRef: 'Sổ tay tr.9, tr.18',
    },
    {
      id: 'emotional-reasoning',
      categoryId: 'absolute-emotional',
      name: 'Lý luận dựa trên cảm xúc',
      description:
        'Tin rằng cảm xúc tiêu cực mình đang trải qua chính là sự thật khách quan phản ánh giá trị bản thân.',
      example:
        'Hôm nay thấy lo âu và nặng nề → Kết luận ngay: "Mình thật sự là kẻ vô dụng."',
      promptQuestion:
        'Cảm xúc lúc này là một tín hiệu tạm thời ghé qua, hay là bằng chứng thực tế khẳng định con người bạn?',
      pageRef: 'Sổ tay tr.9, tr.18',
    },
    {
      id: 'magnification-minimization',
      categoryId: 'absolute-emotional',
      name: 'Phóng đại và giảm nhẹ',
      description:
        'Phóng đại sai sót nhỏ của mình nhưng lại thu nhỏ hoặc coi nhẹ thành công và điểm mạnh của bản thân.',
      example:
        'Vấp 1 từ tiếng Anh thì day dứt cả tuần, nhưng được 9 điểm bài thi lại bảo "Chẳng nói lên điều gì".',
      promptQuestion:
        'Bạn có đang dùng chiếc kính phóng đại để soi lỗi sai, nhưng lại dùng kính thu nhỏ để nhìn thành quả của mình?',
      pageRef: 'Sổ tay tr.9, tr.18',
    },
  ],
};
