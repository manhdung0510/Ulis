export interface KeywordMatchSuggestion {
  distortionId: string;
  matchedKeyword: string;
  reasonVi: string;
  reasonEn: string;
}

interface KeywordRule {
  distortionId: string;
  patterns: string[];
  reasonVi: string;
  reasonEn: string;
}

const KEYWORD_RULES: KeywordRule[] = [
  {
    distortionId: 'mind-reading',
    patterns: [
      'nghi minh',
      'ghet minh',
      'thay minh phien',
      'chac moi nguoi',
      'chac ban ay',
      'chac thay co',
      'coi thuong',
      'che cuoi',
      'evaluating me',
      'thinks i am',
      'hates me',
      'judging me',
      'annoying',
    ],
    reasonVi: 'Có cụm từ suy đoán suy nghĩ hoặc thái độ của người khác khi chưa kiểm chứng.',
    reasonEn: 'Contains phrasing that guesses what others think without direct evidence.',
  },
  {
    distortionId: 'catastrophizing',
    patterns: [
      'truot mon',
      'hong tuong lai',
      'tham hoa',
      'khung khiep',
      'te nhat',
      'khong cuu van',
      'cham dut',
      'fail this course',
      'ruin my future',
      'worst case',
      'disaster',
      'out of control',
    ],
    reasonVi: 'Có dấu hiệu dự đoán kịch bản xấu nhất sẽ lập tức xảy ra.',
    reasonEn: 'Points toward jumping straight to a worst-case future scenario.',
  },
  {
    distortionId: 'labeling',
    patterns: [
      'vo dung',
      'ke that bai',
      'cau tha',
      'ngoc nghech',
      'bat tai',
      'kem coi',
      'loser',
      'worthless',
      'careless',
      'stupid',
      'useless',
      'failure',
    ],
    reasonVi: 'Có từ tự dán nhãn cố định lên giá trị bản thân thay vì mô tả một sự việc.',
    reasonEn: 'Attaches a fixed negative label to yourself rather than describing a single event.',
  },
  {
    distortionId: 'should-statements',
    patterns: [
      'dang le',
      'le ra',
      'phai tu tin',
      'khong duoc phep',
      'khong duoc run',
      'bat buoc phai',
      'must not',
      'should have',
      'supposed to',
      'not allowed to',
    ],
    reasonVi: 'Có quy tắc cứng nhắc với chữ "phải", "lẽ ra" hoặc "không được phép".',
    reasonEn: 'Uses rigid "should", "must", or "not allowed to" expectations.',
  },
  {
    distortionId: 'all-or-nothing',
    patterns: [
      'hong het',
      'that bai hoan toan',
      'hoan hao',
      'chang ra gi',
      'vo nghia',
      'tat ca hoac',
      'completely ruined',
      'total failure',
      'perfect',
      'all or nothing',
    ],
    reasonVi: 'Đánh giá sự việc theo hai cực tuyệt đối hoàn hảo hoặc thất bại hoàn toàn.',
    reasonEn: 'Frames the situation in strict extremes with no middle ground.',
  },
  {
    distortionId: 'overgeneralization',
    patterns: [
      'chang bao gio',
      'khong bao gio',
      'luc nao cung',
      'luon lam hong',
      'mai mai',
      'lan nao cung',
      'never',
      'always fail',
      'every single time',
      'nothing works',
    ],
    reasonVi: 'Khái quát từ một lần chưa trọn vẹn thành quy luật mãi mãi.',
    reasonEn: 'Turns one difficult moment into an "always" or "never" conclusion.',
  },
  {
    distortionId: 'personalization',
    patterns: [
      'tai minh',
      'loi cua minh',
      'do minh ma',
      'chac tai minh',
      'my fault',
      'because of me',
      'to blame',
    ],
    reasonVi: 'Tự nhận toàn bộ trách nhiệm về mình dù có nhiều yếu tố khách quan khác.',
    reasonEn: 'Takes full personal blame for outcomes involving other people or factors.',
  },
  {
    distortionId: 'mental-filter',
    patterns: [
      'chi vi 1',
      'chi vi mot',
      'mot loi',
      'quen mat',
      'sai ngu phap',
      'chi nho moi',
      'one mistake',
      'just because of one',
      'only focus on',
    ],
    reasonVi: 'Tập trung quá mức vào một chi tiết sai sót nhỏ và bỏ qua phần còn lại.',
    reasonEn: 'Zooms in on a single flaw while overlooking what went well.',
  },
  {
    distortionId: 'disqualifying-positive',
    patterns: [
      'an may',
      'xa giao',
      'co gi dau',
      'lam dai',
      'tinh co',
      'just luck',
      'being polite',
      'does not count',
      'no big deal',
    ],
    reasonVi: 'Có xu hướng gạt bỏ lời khen hoặc kết quả tốt là do may mắn/xã giao.',
    reasonEn: 'Brushes off positive feedback or progress as luck or politeness.',
  },
  {
    distortionId: 'emotional-reasoning',
    patterns: [
      'thay lo nen',
      'cam thay te nen',
      'nang ne qua chac la',
      'thay so nen',
      'because i feel',
      'feel like a failure',
      'feel worthless',
    ],
    reasonVi: 'Lấy cảm giác lo âu hoặc nặng nề lúc này làm bằng chứng thực tế.',
    reasonEn: 'Treats a passing heavy emotion as objective proof about reality.',
  },
  {
    distortionId: 'tunnel-vision',
    patterns: [
      'chang lam duoc gi',
      'toan chi trich',
      'chang co gi tot',
      'chi thay te',
      'only bad',
      'nothing good about',
    ],
    reasonVi: 'Chỉ nhìn một khía cạnh tiêu cực duy nhất qua ống kính hẹp.',
    reasonEn: 'Looks exclusively through a narrow negative lens on someone or a situation.',
  },
  {
    distortionId: 'magnification-minimization',
    patterns: [
      'chang noi len dieu gi',
      'be xe ra to',
      'dan vat ca tuan',
      'sai sot nho ma',
      'means nothing',
      'blown out of proportion',
    ],
    reasonVi: 'Phóng đại lỗi nhỏ trong khi thu nhỏ điểm mạnh của bản thân.',
    reasonEn: 'Magnifies a slip while shrinking your strengths and accomplishments.',
  },
];

export function normalizeVietnameseForMatch(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Gợi ý tối đa 2 bẫy tư duy bằng từ điển quy tắc thuần cục bộ (deterministic).
 */
export function matchDistortionsByKeywords(
  thoughtText: string
): KeywordMatchSuggestion[] {
  const normalized = normalizeVietnameseForMatch(thoughtText);
  if (normalized.length < 4) {
    return [];
  }

  const matches: KeywordMatchSuggestion[] = [];
  for (const rule of KEYWORD_RULES) {
    const hit = rule.patterns.find((pattern) => normalized.includes(pattern));
    if (hit) {
      matches.push({
        distortionId: rule.distortionId,
        matchedKeyword: hit,
        reasonVi: rule.reasonVi,
        reasonEn: rule.reasonEn,
      });
    }
    if (matches.length >= 2) {
      break;
    }
  }

  return matches;
}
