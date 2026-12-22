import type {
  ContentStatus,
  PlutchikBranchId,
  PlutchikDyadId,
  PlutchikLevel,
} from '@/types/domain';

export interface PlutchikLevelDetail {
  level: PlutchikLevel;
  label: string;
  aliasLabel?: string;
  intensityTitle: string;
  bodyCue: string;
}

export interface PlutchikBranchInfo {
  id: PlutchikBranchId;
  name: string;
  shortHint: string;
  levels: Record<PlutchikLevel, PlutchikLevelDetail>;
}

export interface PlutchikDyadInfo {
  id: PlutchikDyadId;
  name: string;
  fullLabel?: string;
  pairLabel: string;
  description: string;
}

export interface PlutchikContent {
  status: ContentStatus;
  branches: Record<PlutchikBranchId, PlutchikBranchInfo>;
  dyads: Record<PlutchikDyadId, PlutchikDyadInfo>;
  triggerChips: string[];
}

export const plutchikContentVi: PlutchikContent = {
  status: 'final',
  branches: {
    joy: {
      id: 'joy',
      name: 'Vui vẻ',
      shortHint: 'Tích cực, phấn chấn, mỉm cười, muốn chia sẻ',
      levels: {
        1: {
          level: 1,
          label: 'Thư thái',
          aliasLabel: 'Bình yên',
          intensityTitle: 'Nhẹ · Thư thái',
          bodyCue: 'Cảm giác nhẹ nhõm, thoải mái, cơ thể thả lỏng, nhịp thở ổn định, tâm trí dịu lại.',
        },
        2: {
          level: 2,
          label: 'Vui vẻ',
          intensityTitle: 'Vừa · Vui vẻ',
          bodyCue: 'Tâm trạng tích cực, phấn chấn, thường xuyên mỉm cười, nói chuyện cởi mở, muốn chia sẻ với mọi người.',
        },
        3: {
          level: 3,
          label: 'Ngất ngây',
          intensityTitle: 'Mạnh · Ngất ngây',
          bodyCue: 'Cảm giác lâng lâng, tim đập nhanh, phấn khích tột độ, reo lên, cười lớn hoặc xúc động đến rơi nước mắt.',
        },
      },
    },
    trust: {
      id: 'trust',
      name: 'Tin tưởng',
      shortHint: 'An tâm, cởi mở, không đề phòng',
      levels: {
        1: {
          level: 1,
          label: 'Chấp nhận',
          intensityTitle: 'Nhẹ · Chấp nhận',
          bodyCue: 'Cởi mở, không đề phòng, sẵn sàng lắng nghe, để đối phương được là chính họ mà không phán xét.',
        },
        2: {
          level: 2,
          label: 'Tin tưởng',
          intensityTitle: 'Vừa · Tin tưởng',
          bodyCue: 'Cảm thấy an tâm khi ở bên cạnh, sẵn sàng chia sẻ chuyện riêng tư và dựa vào sự giúp đỡ của người khác.',
        },
        3: {
          level: 3,
          label: 'Ngưỡng mộ',
          intensityTitle: 'Mạnh · Ngưỡng mộ',
          bodyCue: 'Kính trọng, khâm phục, cảm thấy được truyền cảm hứng mạnh mẽ và muốn học hỏi, noi theo.',
        },
      },
    },
    fear: {
      id: 'fear',
      name: 'Sợ hãi',
      shortHint: 'Bất an, lo lắng, bồn chồn, tim đập nhanh',
      levels: {
        1: {
          level: 1,
          label: 'E sợ',
          aliasLabel: 'Lo âu',
          intensityTitle: 'Nhẹ · E sợ',
          bodyCue: 'Dè chừng, lo ngại, thiếu tự tin, ngập ngừng trước hành động, có thể hơi thắt nhẹ vùng bụng.',
        },
        2: {
          level: 2,
          label: 'Sợ hãi',
          intensityTitle: 'Vừa · Sợ hãi',
          bodyCue: 'Bất an, lo lắng, bồn chồn, đổ mồ hôi tay/trán, tim đập nhanh, khó tập trung vào việc hiện tại.',
        },
        3: {
          level: 3,
          label: 'Khiếp đảm',
          intensityTitle: 'Mạnh · Khiếp đảm',
          bodyCue: 'Tim đập nhanh dữ dội, cơ thể căng cứng, run rẩy, thở gấp, đầu óc trống rỗng, muốn trốn chạy ngay lập tức.',
        },
      },
    },
    surprise: {
      id: 'surprise',
      name: 'Bất ngờ',
      shortHint: 'Ngạc nhiên, mở to mắt, tò mò',
      levels: {
        1: {
          level: 1,
          label: 'Bị lôi cuốn',
          intensityTitle: 'Nhẹ · Bị lôi cuốn',
          bodyCue: 'Bị thu hút ánh nhìn, tò mò, chú ý nhiều hơn vào đối tượng/sự việc đang diễn ra.',
        },
        2: {
          level: 2,
          label: 'Bất ngờ',
          intensityTitle: 'Vừa · Bất ngờ',
          bodyCue: 'Ngạc nhiên, mắt mở to, nảy sinh mong muốn đặt câu hỏi hoặc tìm hiểu thêm ngay lập tức.',
        },
        3: {
          level: 3,
          label: 'Kinh ngạc',
          intensityTitle: 'Mạnh · Kinh ngạc',
          bodyCue: 'Sững sờ, mắt mở to, há miệng, phản ứng chậm lại và tạm thời không nói nên lời.',
        },
      },
    },
    sadness: {
      id: 'sadness',
      name: 'Buồn bã',
      shortHint: 'Hụt hẫng, ít nói, muốn ở một mình',
      levels: {
        1: {
          level: 1,
          label: 'Trầm ngâm',
          intensityTitle: 'Nhẹ · Trầm ngâm',
          bodyCue: 'Nhìn xa xăm, suy tư, lặng lẽ, có nhiều dòng suy nghĩ nội tâm cần khoảng trống riêng.',
        },
        2: {
          level: 2,
          label: 'Buồn bã',
          intensityTitle: 'Vừa · Buồn bã',
          bodyCue: 'Tâm trạng không vui, hụt hẫng, ít nói hơn thường ngày, muốn ở một mình hoặc muốn được ai đó an ủi.',
        },
        3: {
          level: 3,
          label: 'Đau khổ',
          intensityTitle: 'Mạnh · Đau khổ',
          bodyCue: 'Nỗi buồn sâu sắc (mất mát, tổn thương...), khóc nghẹn ngào, thu mình hoàn toàn, mất tập trung, rối loạn giấc ngủ/ăn uống.',
        },
      },
    },
    disgust: {
      id: 'disgust',
      name: 'Chán ghét',
      shortHint: 'Uể oải, nhăn mặt, muốn giữ khoảng cách',
      levels: {
        1: {
          level: 1,
          label: 'Chán nản',
          intensityTitle: 'Nhẹ · Chán nản',
          bodyCue: 'Uể oải, mất hứng thú, dễ thở dài, không có động lực để bắt đầu công việc hay giao tiếp.',
        },
        2: {
          level: 2,
          label: 'Chán ghét',
          intensityTitle: 'Vừa · Chán ghét',
          bodyCue: 'Cau mày, không có thiện cảm, muốn giữ khoảng cách hoặc có tâm lý phản đối rõ rệt.',
        },
        3: {
          level: 3,
          label: 'Ghê tởm',
          intensityTitle: 'Mạnh · Ghê tởm',
          bodyCue: 'Khó chịu dội ngược, buồn nôn, rùng mình, nhăn mặt và lập tức muốn né tránh/tránh xa nguồn kích thích.',
        },
      },
    },
    anger: {
      id: 'anger',
      name: 'Giận dữ',
      shortHint: 'Nóng mặt, bực bội, cau mày, căng thẳng',
      levels: {
        1: {
          level: 1,
          label: 'Bực bội',
          intensityTitle: 'Nhẹ · Bực bội',
          bodyCue: 'Cáu kỉnh, khó chịu, cau mày nhẹ, dễ thở dài, mất kiên nhẫn với những chi tiết nhỏ.',
        },
        2: {
          level: 2,
          label: 'Giận dữ',
          intensityTitle: 'Vừa · Giận dữ',
          bodyCue: 'Nóng mặt, bất bình, cau mày sâu, nói to hoặc nhanh, giọng điệu căng thẳng và gắt gỏng.',
        },
        3: {
          level: 3,
          label: 'Thịnh nộ',
          intensityTitle: 'Mạnh · Thịnh nộ',
          bodyCue: 'Khó kiểm soát lời nói và hành động, quát tháo, cơ thể căng cứng, siết chặt hàm hoặc nắm chặt tay.',
        },
      },
    },
    anticipation: {
      id: 'anticipation',
      name: 'Mong đợi',
      shortHint: 'Háo hức, kỳ vọng, quan tâm, chuẩn bị',
      levels: {
        1: {
          level: 1,
          label: 'Hứng thú',
          intensityTitle: 'Nhẹ · Hứng thú',
          bodyCue: 'Tò mò, quan tâm, muốn tìm hiểu sâu hơn, chủ động đặt câu hỏi và khám phá thông tin.',
        },
        2: {
          level: 2,
          label: 'Mong đợi',
          intensityTitle: 'Vừa · Mong đợi',
          bodyCue: 'Háo hức, kỳ vọng, hồi hộp nhẹ, thường liên tục suy nghĩ, lên kế hoạch hoặc tưởng tượng về kết quả tốt đẹp.',
        },
        3: {
          level: 3,
          label: 'Cảnh giác',
          intensityTitle: 'Mạnh · Cảnh giác',
          bodyCue: 'Tập trung cao độ, quan sát kỹ xung quanh, chủ động dự đoán rủi ro và chuẩn bị phương án, khó thư giãn hoàn toàn.',
        },
      },
    },
  },
  dyads: {
    optimism: {
      id: 'optimism',
      name: 'Lạc quan',
      pairLabel: 'Vui vẻ + Mong đợi',
      description: 'Cảm giác háo hức tích cực và tin rằng điều phía trước sẽ mở ra hướng tốt.',
    },
    love: {
      id: 'love',
      name: 'Yêu mến',
      fullLabel: 'Yêu thương / Yêu mến',
      pairLabel: 'Vui vẻ + Tin tưởng',
      description: 'Sự ấm áp, trân trọng và an tâm khi kết nối với người khác hoặc chính mình.',
    },
    submission: {
      id: 'submission',
      name: 'Quy phục',
      fullLabel: 'Quy phục / E ấp',
      pairLabel: 'Tin tưởng + Sợ hãi',
      description: 'Vừa muốn tin theo/làm vừa lòng, vừa e ngại sai sót hoặc sợ mất an toàn.',
    },
    awe: {
      id: 'awe',
      name: 'Kính sợ',
      fullLabel: 'Kính sợ / Hoảng ngợp',
      pairLabel: 'Sợ hãi + Bất ngờ',
      description: 'Choáng ngợp trước một điều quá lớn hoặc thay đổi bất ngờ khiến bạn thấy nhỏ bé.',
    },
    disapproval: {
      id: 'disapproval',
      name: 'Chối bỏ',
      pairLabel: 'Bất ngờ + Buồn bã',
      description: 'Cảm giác hụt hẫng, bất ngờ trước một thực tế chưa như kỳ vọng nên khó chấp nhận.',
    },
    remorse: {
      id: 'remorse',
      name: 'Hối hận',
      pairLabel: 'Buồn bã + Chán ghét',
      description: 'Tiếc nuối kèm cảm giác tự trách bản thân sau một chuyện đã qua.',
    },
    contempt: {
      id: 'contempt',
      name: 'Khinh thường',
      pairLabel: 'Chán ghét + Giận dữ',
      description: 'Cảm giác bực bội pha lẫn chán nản và muốn gạt bỏ hoàn toàn đối tượng gây khó chịu.',
    },
    aggressiveness: {
      id: 'aggressiveness',
      name: 'Hiếu thắng',
      fullLabel: 'Quyết liệt / Hiếu thắng',
      pairLabel: 'Giận dữ + Mong đợi',
      description: 'Trạng thái căng mình muốn lao vào đối đầu hoặc quyết liệt chứng tỏ ngay lập tức.',
    },
  },
  triggerChips: [
    'Nói tiếng Anh trên lớp',
    'Deadline bài tập nhóm',
    'Điểm thi giữa kỳ',
    'Xung đột bạn bè',
    'Kỳ vọng gia đình',
    'Kiệt sức cuối ngày',
  ],
};
