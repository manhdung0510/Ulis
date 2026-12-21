import type { ContentStatus } from '@/types/domain';

export interface EmotionGroupOption {
  id: string;
  label: string;
  description: string;
  words: string[];
}

export interface ExercisesContent {
  status: ContentStatus;
  thoughtRecord: {
    steps: {
      situation: {
        title: string;
        instruction: string;
        label: string;
        placeholder: string;
        example: string;
      };
      thoughtEmotion: {
        title: string;
        instruction: string;
        thoughtLabel: string;
        thoughtPlaceholder: string;
        emotionLabel: string;
        intensityLabel: string;
        example: string;
      };
      distortions: {
        title: string;
        instruction: string;
        unsureLabel: string;
        unsureDescription: string;
        example: string;
      };
      evidence: {
        title: string;
        instruction: string;
        forLabel: string;
        forPlaceholder: string;
        againstLabel: string;
        againstPlaceholder: string;
        example: string;
      };
      reframe: {
        title: string;
        instruction: string;
        balancedLabel: string;
        balancedPlaceholder: string;
        afterIntensityLabel: string;
        example: string;
      };
    };
  };
  distortionSpotter: {
    steps: {
      thought: {
        title: string;
        instruction: string;
        label: string;
        placeholder: string;
        example: string;
      };
      pickDistortion: {
        title: string;
        instruction: string;
        unsureLabel: string;
        unsureDescription: string;
        example: string;
      };
      reflect: {
        title: string;
        instruction: string;
        unsureExplain: string;
        unsureQuestion: string;
        noteLabel: string;
        notePlaceholder: string;
        example: string;
      };
    };
  };
  thoughtReframing: {
    questions: Array<{ id: string; label: string; helper: string }>;
    steps: {
      thought: {
        title: string;
        instruction: string;
        label: string;
        placeholder: string;
        intensityLabel: string;
        example: string;
      };
      pickQuestions: {
        title: string;
        instruction: string;
        limitHint: string;
        maxError: string;
        example: string;
      };
      rewrite: {
        title: string;
        instruction: string;
        selectedPromptsHeading: string;
        label: string;
        placeholder: string;
        example: string;
      };
      afterIntensity: {
        title: string;
        instruction: string;
        label: string;
        example: string;
      };
    };
  };
  emotionAwareness: {
    groups: EmotionGroupOption[];
    otherOption: {
      id: string;
      label: string;
      description: string;
    };
    bodySensations: Array<{ id: string; label: string }>;
    steps: {
      group: {
        title: string;
        instruction: string;
        example: string;
      };
      words: {
        title: string;
        instruction: string;
        example: string;
      };
      body: {
        title: string;
        instruction: string;
        example: string;
      };
      context: {
        title: string;
        instruction: string;
        label: string;
        placeholder: string;
        example: string;
      };
    };
    summaryTemplatePrefix: string;
  };
}

export const exercisesContentVi: ExercisesContent = {
  status: 'final',
  thoughtRecord: {
    steps: {
      situation: {
        title: '1. Chuyện gì vừa xảy ra khiến bạn bận tâm?',
        instruction:
          'Ghi lại ngắn gọn tình huống, thời điểm hoặc sự việc cụ thể vừa xảy ra làm nảy sinh cảm xúc trong bạn.',
        label: 'Tình huống',
        placeholder:
          'Ví dụ: Sáng thứ Tư, trước giờ thuyết trình môn Kỹ năng nói, mình thấy tim đập nhanh và quên mất ý mở đầu...',
        example:
          'Chiều qua khi xem điểm bài kiểm tra giữa kỳ, mình được 6.5 trong khi đặt mục tiêu 8.0. Lúc đó mình đang ngồi ở thư viện một mình.',
      },
      thoughtEmotion: {
        title: '2. Cảm xúc & Suy nghĩ xuất hiện trong bạn lúc đó là gì?',
        instruction:
          'Dừng lại một chút để gọi tên cảm xúc theo Plutchik (hoặc vẽ nhanh nét cảm xúc) và ghi lại câu suy nghĩ đầu tiên thoáng qua trong đầu.',
        thoughtLabel: 'Điều thoáng qua trong đầu mình',
        thoughtPlaceholder: 'Ví dụ: "Mình học kém quá, kiểu này cuối kỳ chắc trượt mất..."',
        emotionLabel: 'Cảm xúc nổi bật nhất lúc đó',
        intensityLabel: 'Mức độ cảm xúc ban đầu (1–5)',
        example:
          'Suy nghĩ: "Mình học hành chán quá, chẳng tiến bộ nổi." Cảm xúc: Sợ hãi (E sợ / Lo lắng).',
      },
      distortions: {
        title: '3. Suy nghĩ trên có mang nét sai lệch nhận thức nào không?',
        instruction:
          'Xem qua 4 nhóm bẫy tư duy rút gọn dưới đây để chọn một hoặc nhiều kiểu gần nhất. Nếu phân vân, bấm "Mình chưa chắc" để Họa gợi ý giúp bạn.',
        unsureLabel: 'Mình chưa chắc',
        unsureDescription: 'Mở hướng dẫn 2 bước ngắn để tìm kiểu suy nghĩ gần nhất.',
        example:
          'Với câu "Mình chẳng tiến bộ nổi" chỉ sau một bài kiểm tra, mình có thể đang "Quy chụp / Khái quát hóa quá mức" hoặc "Trắng đen rạch ròi".',
      },
      evidence: {
        title: '4. Kiểm chứng bằng chứng thực tế',
        instruction:
          'Đặt suy nghĩ ấy lên bàn cân giống một người quan sát công bằng: điều gì ủng hộ nó và điều gì cho thấy bức tranh rộng hơn?',
        forLabel: 'Điều gì khiến mình tin suy nghĩ đó? (không bắt buộc)',
        forPlaceholder: 'Ví dụ: Điểm lần này thấp hơn mục tiêu mình đặt ra...',
        againstLabel: 'Điều gì cho thấy suy nghĩ đó chưa hẳn là toàn bộ sự thật?',
        againstPlaceholder:
          'Ví dụ: Hai tuần trước bài nói nhóm mình vẫn làm tốt; môn này mình mới đổi cách học nên cần thêm thời gian...',
        example:
          'Ủng hộ: Điểm 6.5 thấp hơn kỳ vọng. Không ủng hộ: Mình vẫn qua môn và phần phát âm của mình được cô khen tiến bộ hơn đầu kỳ.',
      },
      reframe: {
        title: '5. Viết lại suy nghĩ cân bằng & Cảm nhận sự thay đổi',
        instruction:
          'Chọn nhanh một khung gợi ý nếu muốn để viết câu cân bằng hơn, rồi đánh giá lại mức độ căng thẳng và chọn sắc thái cảm xúc mới.',
        balancedLabel: 'Suy nghĩ cân bằng hơn',
        balancedPlaceholder:
          'Ví dụ: "Điểm 6.5 chưa như mình mong muốn, nhưng nó cho mình biết phần nào cần ôn lại chứ không có nghĩa là mình kém."',
        afterIntensityLabel: 'Mức độ căng thẳng sau khi viết lại (1–5)',
        example:
          '"Kết quả này chưa cao như mình kỳ vọng, nhưng một bài giữa kỳ không quyết định cả quá trình. Mình có thể hỏi lại bạn bè hoặc giảng viên phần mình hay nhầm."',
      },
    },
  },
  distortionSpotter: {
    steps: {
      thought: {
        title: '1. Ghi lại một suy nghĩ đang làm bạn nặng lòng',
        instruction:
          'Chọn nhanh bối cảnh hoặc vế câu mở đầu nếu đang bí từ, sau đó hoàn thiện câu suy nghĩ đang lặp lại trong đầu bạn.',
        label: 'Suy nghĩ mình muốn soi lại',
        placeholder: 'Ví dụ: "Nhắn tin mà bạn ấy không trả lời chắc là bạn ấy giận mình rồi."',
        example:
          '"Hôm nay cả nhóm im lặng khi mình góp ý, chắc mọi người thấy ý tưởng của mình ngớ ngẩn."',
      },
      pickDistortion: {
        title: '2. Kiểu suy nghĩ nào nghe gần giống nhất?',
        instruction:
          'Duyệt qua 12 kiểu sai lệch nhận thức chia theo 4 nhóm gọn nhẹ, hoặc bấm "Mình chưa chắc" để Họa gợi ý qua 2 câu hỏi nhanh.',
        unsureLabel: 'Mình chưa chắc',
        unsureDescription: 'Mở hướng dẫn 2 bước để thu hẹp 1–2 bẫy gần nhất.',
        example:
          'Khi tự đoán người khác đang nghĩ gì về mình mà chưa hỏi lại, đó thường là "Đọc ý người khác".',
      },
      reflect: {
        title: '3. Gợi ý nhìn lại nhẹ nhàng',
        instruction: 'Đọc mô tả ngắn và thử tự trả lời câu hỏi gợi mở bên dưới nếu bạn muốn.',
        unsureExplain:
          'Không cần gọi tên chính xác ngay cũng không sao. Điều quan trọng là bạn đã dừng lại để nhìn suy nghĩ như một ý nghĩ thoáng qua, chứ chưa hẳn là sự thật.',
        unsureQuestion:
          'Nếu nhìn lại chuyện này sau một giấc ngủ ngon, điều gì vẫn là sự thật khách quan và điều gì chỉ là phỏng đoán?',
        noteLabel: 'Vài dòng suy ngẫm thêm (không bắt buộc)',
        notePlaceholder: 'Ví dụ: Có thể lúc họp nhóm mọi người đang mệt hoặc bận ghi chép...',
        example:
          'Bạn có thể viết 1–2 câu ngắn ghi lại góc nhìn khác mà bạn vừa nhận ra.',
      },
    },
  },
  thoughtReframing: {
    questions: [
      {
        id: 'evidence',
        label: 'Bằng chứng thật sự là gì?',
        helper: 'Có dữ kiện cụ thể nào chứng minh suy nghĩ này đúng 100%, hay chỉ là cảm giác lo lắng?',
      },
      {
        id: 'friend',
        label: 'Nếu bạn thân gặp chuyện này, bạn sẽ nói gì?',
        helper: 'Mình thường tử tế và thực tế với bạn bè hơn rất nhiều so với chính mình.',
      },
      {
        id: 'outcomes',
        label: 'Điều tệ nhất, tốt nhất và dễ xảy ra nhất là gì?',
        helper: 'Tách kịch bản thực tế ra khỏi kịch bản thảm họa hóa trong đầu.',
      },
      {
        id: 'time-zoom',
        label: 'Một tháng hoặc sáu tháng nữa nhìn lại thì sao?',
        helper: 'Khoảng cách thời gian giúp nhìn rõ mức độ quan trọng thật sự của sự việc.',
      },
      {
        id: 'control',
        label: 'Phần nào mình kiểm soát được, phần nào thì không?',
        helper: 'Đặt năng lượng vào một bước nhỏ trong tầm tay thay vì tự trách chuyện ngoài ý muốn.',
      },
    ],
    steps: {
      thought: {
        title: '1. Suy nghĩ bạn muốn xem lại',
        instruction:
          'Viết xuống một suy nghĩ khiến bạn căng thẳng hoặc mất tự tin hôm nay, và chọn mức độ cảm xúc hiện tại.',
        label: 'Suy nghĩ cần xem lại',
        placeholder:
          'Ví dụ: "Gia đình kỳ vọng nhiều mà mình cứ chậm chạp thế này, chắc làm mọi người thất vọng."',
        intensityLabel: 'Mức độ cảm xúc hiện tại (1–5)',
        example:
          '"Bạn cùng phòng học giỏi tiếng Anh quá, còn mình nói mãi vẫn vấp, chắc mình không hợp ngành này."',
      },
      pickQuestions: {
        title: '2. Chọn 1–3 câu hỏi để nhìn từ góc khác',
        instruction:
          'Chọn từ 1 đến 3 câu hỏi bạn thấy dễ trả lời nhất cho tình huống lúc này.',
        limitHint: 'Chọn tối thiểu 1 và tối đa 3 câu hỏi.',
        maxError: 'Bạn chọn tối đa 3 câu hỏi để tránh bị ngợp nhé.',
        example:
          'Nhiều bạn sinh viên thấy câu "Nếu bạn thân gặp chuyện này, mình sẽ nói gì?" rất dễ mở nút thắt.',
      },
      rewrite: {
        title: '3. Viết lại một suy nghĩ cân bằng hơn',
        instruction:
          'Dựa vào các câu hỏi và 3 khung gợi ý bên dưới, thử diễn đạt lại suy nghĩ ban đầu theo hướng công bằng và dịu dàng hơn.',
        selectedPromptsHeading: 'Câu hỏi bạn đã chọn để gợi ý',
        label: 'Suy nghĩ mới cân bằng hơn',
        placeholder:
          'Ví dụ: "Mỗi người có xuất phát điểm và tốc độ khác nhau. Việc mình còn vấp nghĩa là mình đang luyện tập, không phải không hợp."',
        example:
          '"Bố mẹ lo cho mình nên mới hay hỏi han. Mình vẫn đang cố gắng từng bước theo lịch của mình."',
      },
      afterIntensity: {
        title: '4. Nhìn lại cảm xúc lúc này',
        instruction:
          'Sau khi thử viết lại, mức độ căng thẳng đang ở nấc nào và bạn có thấy một sắc thái cảm xúc mới nào nhẹ hơn không?',
        label: 'Mức độ cảm xúc hiện tại (1–5)',
        example:
          'Đôi khi cảm xúc chỉ dịu đi 1 bậc từ 4 xuống 3, như vậy cũng đã là một khoảng thở đáng kể.',
      },
    },
  },
  emotionAwareness: {
    groups: [
      {
        id: 'joy',
        label: 'Vui vẻ',
        description: 'Tích cực, phấn chấn, mỉm cười, muốn chia sẻ.',
        words: ['Thư thái', 'Vui vẻ', 'Ngất ngây'],
      },
      {
        id: 'trust',
        label: 'Tin tưởng',
        description: 'An tâm, cởi mở, không đề phòng.',
        words: ['Chấp nhận', 'Tin tưởng', 'Ngưỡng mộ'],
      },
      {
        id: 'fear',
        label: 'Sợ hãi',
        description: 'Bất an, lo lắng, bồn chồn, tim đập nhanh.',
        words: ['E sợ', 'Sợ hãi', 'Khiếp đảm'],
      },
      {
        id: 'surprise',
        label: 'Bất ngờ',
        description: 'Ngạc nhiên, mở to mắt, tò mò.',
        words: ['Bị lôi cuốn', 'Bất ngờ', 'Kinh ngạc'],
      },
      {
        id: 'sadness',
        label: 'Buồn bã',
        description: 'Hụt hẫng, ít nói, muốn ở một mình.',
        words: ['Trầm ngâm', 'Buồn bã', 'Đau khổ'],
      },
      {
        id: 'disgust',
        label: 'Chán ghét',
        description: 'Uể oải, nhăn mặt, không thiện cảm.',
        words: ['Chán nản', 'Chán ghét', 'Ghê tởm'],
      },
      {
        id: 'anger',
        label: 'Giận dữ',
        description: 'Nóng mặt, bực bội, cau mày, căng thẳng.',
        words: ['Bực bội', 'Giận dữ', 'Thịnh nộ'],
      },
      {
        id: 'anticipation',
        label: 'Mong đợi',
        description: 'Háo hức, kỳ vọng, tò mò, quan tâm.',
        words: ['Hứng thú', 'Mong đợi', 'Cảnh giác'],
      },
    ],
    otherOption: {
      id: 'other',
      label: 'Cảm xúc khác / Chưa rõ tên',
      description: 'Dành cho lúc bạn thấy mơ hồ, hỗn loạn, trống rỗng hoặc muốn vẽ nét thả lỏng thay cho lời nói.',
    },
    bodySensations: [
      { id: 'shoulders', label: 'Vai hoặc cổ hơi căng cứng' },
      { id: 'heartbeat', label: 'Tim đập nhanh hoặc thình thịch' },
      { id: 'chest', label: 'Nặng hoặc tức nhẹ ở ngực' },
      { id: 'stomach', label: 'Bụng cồn cào hoặc thắt lại' },
      { id: 'head', label: 'Đầu nặng hoặc khó tập trung' },
      { id: 'breath', label: 'Hơi thở nông, ngắn' },
      { id: 'relaxed', label: 'Cơ thể thả lỏng, thở đều' },
      { id: 'unsure-body', label: 'Mình chưa cảm nhận rõ ở cơ thể' },
    ],
    steps: {
      group: {
        title: '1. Chọn nhánh cảm xúc gần với bạn nhất',
        instruction: 'Chọn 1 trong 8 nhánh Plutchik hoặc chọn "Cảm xúc khác" để tự mô tả hay vẽ nhanh.',
        example: 'Ví dụ trước ngày nộp bài cuối kỳ, bạn có thể thấy gần nhánh "Sợ hãi" hoặc "Mong đợi".',
      },
      words: {
        title: '2. Gọi tên cường độ hoặc vẽ lại cảm xúc',
        instruction: 'Chọn nấc cường độ từ nhẹ đến mạnh kèm tín hiệu cơ thể, hoặc diễn đạt tự do nếu chọn Cảm xúc khác.',
        example: 'Cùng là nhóm Sợ hãi, nhưng "E sợ" nhẹ nhàng hơn rất nhiều so với "Khiếp đảm".',
      },
      body: {
        title: '3. Cơ thể đang báo hiệu điều gì?',
        instruction:
          'Quan sát nhanh từ đầu xuống chân xem cảm xúc này đang nằm ở đâu trong cơ thể (chọn nhiều mục nếu có).',
        example: 'Nhiều bạn nhận ra khi lo lắng thì hai vai nhô lên và hơi thở ngắn hơn bình thường.',
      },
      context: {
        title: '4. Điều gì liên quan đến cảm xúc này?',
        instruction: 'Chọn thẻ bối cảnh ULIS hoặc viết ngắn gọn sự việc vừa diễn ra.',
        label: 'Điều liên quan lúc này',
        placeholder:
          'Ví dụ: Từ sáng đến giờ mình học liên tục 3 ca mà vẫn chưa xong phần đọc tài liệu...',
        example: 'Vừa gọi điện về nhà và nghe nhắc chuyện thực tập năm ba nên đầu óc hơi rối.',
      },
    },
    summaryTemplatePrefix: 'Mình đang cảm thấy',
  },
};
