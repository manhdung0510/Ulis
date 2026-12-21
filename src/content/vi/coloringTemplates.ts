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
    { id: 'sadness', colorHex: '#3B63B8', label: 'Buồn bã', colorName: 'Xanh dương trâm' },
    { id: 'disgust', colorHex: '#7A5C91', label: 'Chán ghét', colorName: 'Tím sẫm' },
    { id: 'anger', colorHex: '#E07A5F', label: 'Giận dữ', colorName: 'Đỏ cam' },
    { id: 'anticipation', colorHex: '#F4A261', label: 'Mong đợi', colorName: 'Cam đào' },
  ],
  templates: [
    {
      id: 'plutchik-flower',
      name: 'Bông hoa 8 cánh Plutchik',
      subtitle: 'Tô từng cánh hoa trong–ngoài để ghi dấu bức tranh cảm xúc hài hòa hôm nay.',
      regions: [
        { id: 'center', label: 'Tâm hoa' },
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
      subtitle: 'Chậm rãi tô màu chậu mầm cây, từng chiếc lá và những đám mây dịu êm.',
      regions: [
        { id: 'sky', label: 'Nền trời' },
        { id: 'sun', label: 'Mặt trời' },
        { id: 'cloud-left', label: 'Mây trái' },
        { id: 'cloud-right', label: 'Mây phải' },
        { id: 'pot', label: 'Chậu cây' },
        { id: 'rim', label: 'Miệng chậu' },
        { id: 'stem', label: 'Thân mầm' },
        { id: 'leaf-left', label: 'Lá trái' },
        { id: 'leaf-right', label: 'Lá phải' },
        { id: 'bud', label: 'Nụ hoa trên ngọn' },
      ],
    },
    {
      id: 'galaxy-moon',
      name: 'Dải thiên hà & Mặt trăng',
      subtitle: 'Thả lỏng tâm trí giữa bầu trời đêm sao, vầng trăng khuyết và các hành tinh nhỏ.',
      regions: [
        { id: 'backdrop', label: 'Nền bầu trời đêm' },
        { id: 'nebula-top', label: 'Dải tinh vân trên' },
        { id: 'nebula-bottom', label: 'Dải tinh vân dưới' },
        { id: 'moon', label: 'Mặt trăng khuyết' },
        { id: 'planet-1', label: 'Hành tinh lớn' },
        { id: 'planet-2', label: 'Hành tinh nhỏ' },
        { id: 'star-1', label: 'Ngôi sao 1' },
        { id: 'star-2', label: 'Ngôi sao 2' },
        { id: 'star-3', label: 'Ngôi sao 3' },
      ],
    },
    {
      id: 'six-slice-wheel',
      name: 'Bánh xe 6 lát tự đặt tên',
      subtitle: 'Phiên bản web từ Trang trải nghiệm giấy: tô 5 lát quen thuộc và đặt tên cho lát thứ 6.',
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
      subtitle: 'Gán màu cho từng cảm xúc rồi tô đầy khuôn mặt theo tỷ lệ bạn cảm nhận hôm nay.',
      supportsLegendTable: true,
      regions: [
        { id: 'forehead', label: 'Vùng trán (Suy nghĩ)' },
        { id: 'eyes-band', label: 'Vùng ánh nhìn' },
        { id: 'cheek-left', label: 'Má trái' },
        { id: 'cheek-right', label: 'Má phải' },
        { id: 'mouth-chin', label: 'Vùng miệng & cằm' },
        { id: 'neck-shoulders', label: 'Vùng cổ & bờ vai' },
      ],
    },
  ],
};
