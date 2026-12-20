# Quy tắc làm việc cho Agent & Nhóm phát triển — Dự án Họa

> **Bộ quy tắc kỷ luật đầy đủ & lộ trình dự án**: Luôn đọc kèm [docs/RULES.md](docs/RULES.md) và [docs/PROJECT_ROADMAP.md](docs/PROJECT_ROADMAP.md) trước khi thực hiện mọi thay đổi mã nguồn.

## 1. Quy trình trao đổi & làm rõ yêu cầu
- **Hỏi lại khi chưa chắc 100%**: Ngay sau khi nhận yêu cầu mới, nếu có điểm nào chưa rõ nghĩa, có nhiều cách hiểu, hoặc ảnh hưởng đến kiến trúc/trải nghiệm mà chưa chắc 100%, **phải hỏi lại trước khi sửa code**, nêu rõ:
  1. Điểm nào chưa chắc 100% và vì sao.
  2. Các phương án xử lý kèm phương án khuyến nghị.
- **Khóa phạm vi theo Milestone**: Trong giai đoạn phát triển Họa v2, bám sát từng Milestone đã duyệt trong [docs/PROJECT_ROADMAP.md](docs/PROJECT_ROADMAP.md), không tự ý sửa lan man hay xóa tính năng đang hoạt động đúng.
- **Gợi ý bước tiếp theo**: Sau mỗi thao tác hoàn thành, luôn gợi ý 2–3 hướng làm tiếp theo thiết thực cho người dùng.

## 2. Minh bạch & Bằng chứng
- Mọi báo cáo kết quả phải kèm bằng chứng thực tế vừa kiểm tra trong phiên (tên tệp/dòng code đã đọc hoặc sửa, kết quả `npm test`, `npm run lint`, `npx tsc --noEmit`, `npm run build`, mã commit `git`).
- Nếu có bước chưa kiểm tra được (ví dụ: không có `gh` CLI, chưa mở được trình duyệt thật, hay chưa kiểm tra được link live), phải ghi rõ giới hạn đó, tuyệt đối không suy đoán hoặc báo "đã xong" khi chưa chạy kiểm chứng.

## 3. Tự động Commit, Push & Deploy (Vercel + dự phòng GitHub Pages)
- **Link deploy chính (Vercel)**: `https://ulis-pi.vercel.app` (cấu hình tại [vercel.json](vercel.json)), tự động cập nhật khi push lên `main` qua Vercel Git Integration hoặc deploy thủ công bằng `vercel --prod` (xem chi tiết tại [docs/CLI_GUIDE.md](docs/CLI_GUIDE.md)).
- **Link GitHub Pages dự phòng**: `https://manhdung0510.github.io/Ulis/` qua [.github/workflows/deploy.yml](.github/workflows/deploy.yml) (giữ nguyên để chạy dự phòng trừ khi tắt trên GitHub Settings).
- **Vệ sinh Git & Tự động cập nhật sau mỗi lần hoàn thành**:
  1. Chạy đầy đủ kiểm tra: `npm test`, `npm run lint`, `npx tsc --noEmit`, `npm run build`.
  2. Kiểm tra `git status --short` để **chỉ stage đích danh các tệp hợp lệ** (tuyệt đối không dùng `git add .` nếu có file PDF/PNG gốc dung lượng lớn `> 5 MB` trong `docs/`, không commit `.vercel/` hay `node_modules/`).
  3. Thực hiện `git commit` với message rõ nghĩa và `git push origin main`.
  4. Khi push lên `main`, Vercel Git Integration tự động build và cập nhật lên `https://ulis-pi.vercel.app`.

## 4. Nguyên tắc sản phẩm, Mã nguồn & Bản quyền Họa
- **An toàn & nội dung**: Không dùng chữ `AI`, `thông minh`, `chữa khỏi`, `bệnh nhân`, `chẩn đoán`, hoặc `điều trị` (trừ dòng tuyên bố miễn trừ chuẩn). Không bịa số liệu, tên người thật, số điện thoại hay đường link.
- **Hiển thị demo**: Giữ dải thông báo cố định phía trên (`DemoNotice` banner) và tuyên bố miễn trừ ở footer, đầu mỗi bài tập, đầu cổng tham vấn; **không** dùng hộp thoại modal chặn lúc mới vào trang.
  - **Không lặp hậu tố mẫu & ưu tiên SVG**: Không gắn `(mẫu)`, `(mô phỏng)`, `(demo)`, `(sample)` lên tiêu đề, tên giảng viên hay nút bấm (vì đã có `DemoNotice` ở đầu trang); ưu tiên icon SVG nét mảnh thay cho nhãn chữ đơn thuần (như nút `×` đóng hộp thoại) hoặc emoji.
- **Kiến trúc tách lớp & Migration**: Mọi nội dung nằm ở `src/content/{vi,en}/` và `src/i18n/{vi,en}.ts`; mọi đọc/ghi dữ liệu đi qua `src/services/` và bắt buộc giữ hàm migration không mất dữ liệu cũ; TypeScript `strict` (không `any`, không `@ts-ignore`, không warning khi lint/build).
- **Ngân sách tài nguyên ảnh & Tương phản**: Nén ảnh thương hiệu từ `docs/` thành WebP gọn nhẹ (`<= 250 KB/ảnh`) trong `src/assets/brand/` trước khi dùng; vùng chữ dài luôn giữ nền sáng tương phản **WCAG AA >= 4.5:1**.
- **Bản quyền mã nguồn mở**: Cấm copy-paste mã nguồn từ repo GPL hoặc không rõ License; chi tiết tuân thủ [docs/RULES.md](docs/RULES.md).
