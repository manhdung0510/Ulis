import type { ContentStatus, PeerColorTile } from '@/types/domain';

export interface MosaicColorPreset {
  id: string;
  colorHex: string;
  label: string;
}

export interface MosaicContent {
  status: ContentStatus;
  presets: MosaicColorPreset[];
  seedTiles: PeerColorTile[];
}

export const mosaicContentVi: MosaicContent = {
  status: 'final',
  presets: [
    { id: 'joy', colorHex: '#F2C94C', label: 'Vui vẻ' },
    { id: 'trust', colorHex: '#7FA38B', label: 'Tin tưởng' },
    { id: 'fear', colorHex: '#7E78A8', label: 'E sợ / Lo lắng' },
    { id: 'surprise', colorHex: '#5FA8D3', label: 'Bất ngờ' },
    { id: 'sadness', colorHex: '#3B63B8', label: 'Trầm ngâm' },
    { id: 'disgust', colorHex: '#6F5E96', label: 'Mệt mỏi' },
    { id: 'anger', colorHex: '#E07A5F', label: 'Bực bội' },
    { id: 'anticipation', colorHex: '#F4A261', label: 'Mong đợi' },
  ],
  seedTiles: [
    {
      id: 'mosaic-seed-1',
      colorHex: '#F2C94C',
      emotionLabel: 'Vui vẻ',
      message: 'Hôm nay mình đã dám giơ tay phát biểu một câu tiếng Anh dù giọng còn hơi run.',
      hugs: 14,
      isIllustrativeSeed: true,
      createdAt: '2026-12-18T09:00:00+07:00',
    },
    {
      id: 'mosaic-seed-2',
      colorHex: '#7FA38B',
      emotionLabel: 'Tin tưởng',
      message: 'Chậm lại một nhịp cũng không sao, bạn đã đi được xa hơn tuần trước rồi đấy.',
      hugs: 19,
      isIllustrativeSeed: true,
      createdAt: '2026-12-18T11:30:00+07:00',
    },
    {
      id: 'mosaic-seed-3',
      colorHex: '#3B63B8',
      emotionLabel: 'Trầm ngâm',
      message: 'Tối muộn ở ký túc xá hơi chênh vênh một chút, nhưng viết ra xong thấy lòng nhẹ hơn.',
      hugs: 12,
      isIllustrativeSeed: true,
      createdAt: '2026-12-18T21:10:00+07:00',
    },
    {
      id: 'mosaic-seed-4',
      colorHex: '#F4A261',
      emotionLabel: 'Mong đợi',
      message: 'Chúc ai đang đọc ô màu này có đủ bình tĩnh cho buổi thuyết trình ngày mai nhé.',
      hugs: 23,
      isIllustrativeSeed: true,
      createdAt: '2026-12-19T08:15:00+07:00',
    },
    {
      id: 'mosaic-seed-5',
      colorHex: '#5FA8D3',
      emotionLabel: 'Bất ngờ',
      message: 'Hóa ra khi gọi tên được nỗi lo, nó không còn mơ hồ và đáng sợ như lúc đầu nữa.',
      hugs: 11,
      isIllustrativeSeed: true,
      createdAt: '2026-12-19T14:40:00+07:00',
    },
    {
      id: 'mosaic-seed-6',
      colorHex: '#7E78A8',
      emotionLabel: 'Lo lắng',
      message: 'Deadline chồng chất làm mình hơi ngộp, nhưng mình sẽ làm từng việc nhỏ một thôi.',
      hugs: 17,
      isIllustrativeSeed: true,
      createdAt: '2026-12-19T19:20:00+07:00',
    },
    {
      id: 'mosaic-seed-7',
      colorHex: '#6F5E96',
      emotionLabel: 'Mệt mỏi',
      message: 'Hôm nay cho phép bản thân đi ngủ sớm hơn 30 phút để sạc lại năng lượng.',
      hugs: 15,
      isIllustrativeSeed: true,
      createdAt: '2026-12-20T22:05:00+07:00',
    },
    {
      id: 'mosaic-seed-8',
      colorHex: '#E07A5F',
      emotionLabel: 'Bực bội',
      message: 'Lúc nóng giận mình dừng lại hít thở sâu trước khi nhắn tin lại cho nhóm.',
      hugs: 9,
      isIllustrativeSeed: true,
      createdAt: '2026-12-20T16:45:00+07:00',
    },
  ],
};
