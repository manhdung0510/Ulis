import type { ColoringTemplateId, ContentStatus, PlutchikBranchId } from '@/types/domain';

export interface ColoringPaletteItem {
  id: PlutchikBranchId;
  colorHex: string;
  label: string;
  colorName: string;
}

export interface ColoringRegionMeta {
  id: string;
  label: string;
}

export interface ColoringTemplateMeta {
  id: ColoringTemplateId;
  name: string;
  subtitle: string;
  supportsCustomSliceLabel?: boolean;
  supportsLegendTable?: boolean;
  regions: ColoringRegionMeta[];
}

export interface ColoringTemplatesContent {
  status: ContentStatus;
  palette: ColoringPaletteItem[];
  templates: ColoringTemplateMeta[];
}

export const coloringTemplatesVi: ColoringTemplatesContent = {
  status: 'final',
  palette: [
    { id: 'joy', colorHex: '#F4D35E', label: 'Vui vẻ', colorName: 'Vàng ấm' },
    { id: 'trust', colorHex: '#84A98C', label: 'Tin tưởng', colorName: 'Xanh xô thơm' },
    { id: 'fear', colorHex: '#8D89A6', label: 'Sợ hãi', colorName: 'Tím xám' },
    { id: 'surprise', colorHex: '#5FA8D3', label: 'Bất ngờ', colorName: 'Xanh ngọc' },
    { id: 'sadness', colorHex: '#3B63B8', label: 'Buồn bã', colorName: 'Xanh dương trầm' },
    { id: 'disgust', colorHex: '#7A5C91', label: 'Chán ghét', colorName: 'Tím sẫm' },
    { id: 'anger', colorHex: '#E07A5F', label: 'Giận dữ', colorName: 'Đỏ cam' },
    { id: 'anticipation', colorHex: '#F4A261', label: 'Mong đợi', colorName: 'Cam đào' },
  ],
  templates: [
    {
      id: 'plutchik-flower',
      name: 'Bông hoa 8 cánh Plutchik',
      subtitle: 'Tô cánh hoa, vòng nhụy và trái tim để ghi dấu cảm xúc hôm nay.',
      regions: [
        { id: 'center', label: 'Vòng nhụy quanh tim' },
        { id: 'heart', label: 'Trái tim ở tâm' },
        ...Array.from({ length: 8 }, (_, idx) => ({
          id: `outer-${idx}`,
          label: `Cánh ngoài ${idx + 1}`,
        })),
        ...Array.from({ length: 8 }, (_, idx) => ({
          id: `inner-${idx}`,
          label: `Cánh trong ${idx + 1}`,
        })),
      ],
    },
    {
      id: 'sprout-clouds',
      name: 'Mầm cây vươn mây',
      subtitle: 'Tô chậu cây, đồi cỏ, lá, nụ hoa 3 cánh và những đám mây thoáng.',
      regions: [
        { id: 'sky', label: 'Nền trời' },
        { id: 'sun', label: 'Mặt trời' },
        { id: 'cloud-left', label: 'Mây trái' },
        { id: 'cloud-right', label: 'Mây phải' },
        { id: 'hill-left', label: 'Đồi cỏ trái' },
        { id: 'hill-right', label: 'Đồi cỏ phải' },
        { id: 'pot', label: 'Thân chậu cây' },
        { id: 'pot-band', label: 'Dải trang trí chậu' },
        { id: 'rim', label: 'Miệng chậu' },
        { id: 'soil', label: 'Đất trồng' },
        { id: 'stem', label: 'Thân mầm' },
        { id: 'leaf-left', label: 'Lá trái' },
        { id: 'leaf-right', label: 'Lá phải' },
        { id: 'leaf-top-left', label: 'Lá non trên' },
        { id: 'bud-left', label: 'Cánh nụ trái' },
        { id: 'bud-center', label: 'Cánh nụ giữa' },
        { id: 'bud-right', label: 'Cánh nụ phải' },
      ],
    },
    {
      id: 'galaxy-moon',
      name: 'Dải thiên hà & Mặt trăng',
      subtitle: 'Thả lỏng tâm trí giữa bầu trời đêm sao, hành tinh và sóng biển.',
      regions: [
        { id: 'backdrop', label: 'Nền bầu trời đêm' },
        { id: 'nebula-top', label: 'Dải cực quang trên' },
        { id: 'sea-base', label: 'Sóng biển trên' },
        { id: 'sea-wave', label: 'Sóng biển sâu' },
        { id: 'moon', label: 'Mặt trăng khuyết' },
        { id: 'planet-1', label: 'Hành tinh có vành đai' },
        { id: 'planet-ring', label: 'Vành đai hành tinh' },
        { id: 'planet-2', label: 'Hành tinh nhỏ' },
        { id: 'star-1', label: 'Ngôi sao 1' },
        { id: 'star-2', label: 'Ngôi sao 2' },
        { id: 'star-3', label: 'Ngôi sao 3' },
        { id: 'star-4', label: 'Ngôi sao 4' },
      ],
    },
    {
      id: 'six-slice-wheel',
      name: 'Bánh xe 6 lát tự đặt tên',
      subtitle: 'Tô 5 lát cảm xúc quen thuộc và tự đặt tên cho lát thứ 6.',
      supportsCustomSliceLabel: true,
      regions: [
        { id: 'slice-0', label: 'Hạnh phúc' },
        { id: 'slice-1', label: 'Buồn bã' },
        { id: 'slice-2', label: 'Chán nản' },
        { id: 'slice-3', label: 'Giận dữ' },
        { id: 'slice-4', label: 'Bình tĩnh' },
        { id: 'slice-5', label: 'Lát tự đặt tên' },
      ],
    },
    {
      id: 'emotion-face',
      name: 'Gam màu Cảm xúc trong tôi',
      subtitle: 'Chọn màu và quét cọ trong khuôn mặt theo tỷ lệ cảm xúc hôm nay.',
      supportsLegendTable: true,
      regions: [{ id: 'face-silhouette', label: 'Khuôn mặt & Bờ vai' }],
    },
  ],
};
