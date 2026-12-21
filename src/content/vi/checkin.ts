import type { ContentStatus, EmotionId, ExerciseId, PlutchikBranchId } from '@/types/domain';

export interface CheckinContent {
  status: ContentStatus;
  emotionOrder: PlutchikBranchId[];
  warmResponses: Record<EmotionId, string>;
  moodToExercises: Record<EmotionId, ExerciseId[]>;
}

export const checkinContentVi: CheckinContent = {
  status: 'final',
  emotionOrder: [
    'joy',
    'trust',
    'fear',
    'surprise',
    'sadness',
    'disgust',
    'anger',
    'anticipation',
  ],
  warmResponses: {
    joy:
      'Thật ấm áp khi hôm nay có điều giúp bạn nhẹ lòng hoặc mỉm cười. Bạn có thể ghi lại khoảnh khắc nhỏ này để tự nhắc mình khi cần.',
    trust:
      'Cảm giác tin tưởng và an tâm là một điểm tựa rất quý. Hãy tận hưởng sự bình ổn này và ghi chú điều giúp bạn thấy vững vàng.',
    fear:
      'Cảm giác e sợ hoặc lo lắng thường xuất hiện khi điều sắp tới rất quan trọng với bạn. Viết suy nghĩ ấy ra từng bước sẽ giúp bạn nhìn rõ hơn.',
    surprise:
      'Một điều bất ngờ vừa chạm tới bạn và kéo sự chú ý đi rất nhanh. Dừng lại vài nhịp thở sẽ giúp bạn nhận ra điều gì đang diễn ra.',
    sadness:
      'Buồn là phản ứng tự nhiên khi có điều chưa như kỳ vọng. Bạn không cần vội xua nó đi, cứ cho mình một khoảng lặng dịu dàng.',
    disgust:
      'Khi thấy chán nản hoặc muốn tránh né, tâm trí có thể đang báo hiệu bạn đã quá tải. Hãy cho phép mình giảm bớt nhịp một chút.',
    anger:
      'Cơn bực bội hay giận dữ thường báo hiệu một giới hạn hoặc giá trị của bạn vừa bị chạm tới. Gọi tên rõ điều đó giúp bạn bình tĩnh lại.',
    anticipation:
      'Trạng thái mong đợi hay cảnh giác cho thấy bạn đang chuẩn bị rất kỹ cho bước tiếp theo. Thử tách phần mình kiểm soát được khỏi nỗi lo xa nhé.',
    peaceful:
      'Khoảnh khắc bình yên rất đáng quý. Bạn có thể ghi lại điều nhỏ bé nào đang giúp mình thấy dễ chịu lúc này.',
    joyful:
      'Thật vui khi hôm nay có điều làm bạn mỉm cười. Nếu muốn, bạn thử gọi tên cảm xúc cụ thể hơn để giữ lại khoảnh khắc này.',
    anxious:
      'Cảm giác lo lắng thường xuất hiện khi mình quan tâm nhiều đến điều sắp tới. Bạn có thể viết suy nghĩ ấy ra giấy để nhìn rõ hơn.',
    stressed:
      'Khi nhiều đầu việc dồn lại, đầu óc rất dễ căng lên. Chậm lại một nhịp và tách từng suy nghĩ ra sẽ giúp bạn nhẹ hơn đôi chút.',
    sad:
      'Buồn là một phản ứng tự nhiên khi có điều chưa như ý. Bạn không cần vội xua nó đi, cứ cho mình một khoảng lặng vừa đủ.',
    angry:
      'Cơn giận thường báo hiệu một giới hạn hoặc kỳ vọng của bạn vừa bị chạm tới. Gọi tên điều đó rõ ràng sẽ giúp bạn bình tĩnh hơn.',
    tired:
      'Cơ thể và tâm trí đang nhắc bạn nghỉ một chút. Hôm nay bạn không cần ép mình giải quyết mọi thứ ngay lập tức.',
    confused:
      'Khi mọi thứ còn rối, việc chưa biết bắt đầu từ đâu là điều bình thường. Thử tách cảm xúc và suy nghĩ thành từng mảnh nhỏ nhé.',
  },
  moodToExercises: {
    joy: ['emotion-awareness'],
    trust: ['emotion-awareness'],
    fear: ['thought-record', 'distortion-spotter'],
    surprise: ['emotion-awareness', 'distortion-spotter'],
    sadness: ['thought-reframing', 'emotion-awareness'],
    disgust: ['emotion-awareness', 'thought-reframing'],
    anger: ['emotion-awareness', 'thought-record'],
    anticipation: ['thought-record', 'thought-reframing'],
    anxious: ['thought-record', 'distortion-spotter'],
    stressed: ['thought-record', 'thought-reframing'],
    sad: ['thought-reframing', 'emotion-awareness'],
    angry: ['emotion-awareness', 'thought-record'],
    tired: ['emotion-awareness'],
    confused: ['emotion-awareness', 'distortion-spotter'],
    joyful: ['emotion-awareness'],
    peaceful: ['emotion-awareness'],
  },
};
