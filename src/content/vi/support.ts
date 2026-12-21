import type { ContentStatus } from '@/types/domain';

export interface SupportResourceItem {
  id: string;
  title: string;
  description: string;
  address?: string;
  email?: string;
  phone?: string;
  hours?: string;
  status: ContentStatus;
}

export interface SupportContent {
  status: ContentStatus;
  resources: SupportResourceItem[];
}

export const supportContentVi: SupportContent = {
  status: 'final',
  resources: [
    {
      id: '115',
      title: 'Cấp cứu y tế 115',
      description: 'Liên hệ ngay khi bạn hoặc người xung quanh cần hỗ trợ y tế khẩn cấp.',
      phone: '115',
      hours: '24/7',
      status: 'final',
    },
    {
      id: '111',
      title: 'Tổng đài Quốc gia Bảo vệ Trẻ em 111',
      description:
        'Hỗ trợ lắng nghe, tư vấn và kết nối bảo vệ miễn phí dành cho người dưới 18 tuổi.',
      phone: '111',
      hours: '24/7',
      status: 'final',
    },
    {
      id: 'ulis-counseling',
      title: 'Trung tâm tư vấn và phát triển cá nhân UPC',
      description:
        'Điểm tựa lắng nghe và tham vấn trực tiếp dành cho sinh viên Trường Đại học Ngoại ngữ – Đại học Quốc gia Hà Nội.',
      address: 'Phòng 400, Giảng đường B2, Trường Đại học Ngoại ngữ – ĐHQGHN',
      email: 'Upc.tlgd.ulis@gmail.com',
      status: 'final',
    },
  ],
};
