# Quy tắc làm việc cho Agent & Nhóm phát triển — Dự án Họa

> **Bộ quy tắc kỷ luật đầy đủ & lộ trình dự án**: Luôn đọc kèm [docs/RULES.md](docs/RULES.md) và [docs/PROJECT_ROADMAP.md](docs/PROJECT_ROADMAP.md) trước khi thực hiện mọi thay đổi mã nguồn.

## 1. Quy trình trao đổi & làm rõ yêu cầu
- **Hỏi lại khi chưa chắc 100%**: Ngay sau khi nhận yêu cầu mới, nếu có điểm nào chưa rõ nghĩa, có nhiều cách hiểu, hoặc ảnh hưởng đến kiến trúc/trải nghiệm mà chưa chắc 100%, **phải hỏi lại trước khi sửa code**, nêu rõ:
  1. Điểm nào chưa chắc 100% và vì sao.
  2. Các phương án xử lý kèm phương án khuyến nghị.
- **Khóa phạm vi theo Milestone**: Trong giai đoạn phát triển Họa v2, bám sát từng Milestone đã duyệt trong [docs/PROJECT_ROADMAP.md](docs/PROJECT_ROADMAP.md), không tự ý sửa lan man hay xóa tính năng đang hoạt động đúng.
- **Không tự ý tối giản hóa trải nghiệm mở đầu/thị giác**: Khi `docs/` chưa đặc tả chi tiết animation hoặc bố cục (ví dụ màn mở đầu Splash/Intro), tuyệt đối không tự ý bịa hiệu ứng đơn điệu kiểu chỉ chạy chữ 1 dòng slogan; phải hỏi chốt phương án trước hoặc dựng bố cục chuyển động nhiều lớp (hình họa nhận diện + thông điệp + chuyển tiếp mượt) và sẵn sàng đối chiếu theo ảnh chụp từng phần từ `docs/`.
- **Gợi ý bước tiếp theo**: Sau mỗi thao tác hoàn thành, luôn gợi ý 2–3 hướng làm tiếp theo thiết thực cho người dùng.

## 2. Minh bạch, Bằng chứng & Bảng theo dõi Sức khỏe Hệ thống
- Mọi báo cáo kết quả phải kèm bằng chứng thực tế vừa kiểm tra trong phiên (tên tệp/dòng code đã đọc hoặc sửa, kết quả `npm test`, `npm run lint`, `npx tsc --noEmit`, `npm run build`, mã commit `git`).
- Nếu có bước chưa kiểm tra được (ví dụ: không có `gh` CLI, chưa mở được trình duyệt thật, hay chưa kiểm tra được link live), phải ghi rõ giới hạn đó, tuyệt đối không suy đoán hoặc báo "đã xong" khi chưa chạy kiểm chứng.
- **Phân biệt lỗi công cụ cục bộ**: Nếu panel `Problems` của IDE báo lỗi TypeScript cũ trong khi `npx tsc --noEmit`, `npm run lint`, và `npm test` đều pass sạch, phải đối chiếu dòng code thật và khuyến nghị `TypeScript: Restart TS Server` thay vì sửa bừa code đúng; nếu Chrome `chrome://inspect/#remote-debugging` kẹt ở `starting...` (`DevToolsActivePort` thiếu), dừng kết nối và báo thẳng giới hạn kiểm thử trình duyệt thật.
- **Tự động cập nhật bảng `hoa-status.html` (chỉ đọc)**: Mỗi khi hoàn thành một đầu việc/Milestone, chạy kiểm tra (`npm run qa:gate`), hoặc gặp sự cố phát sinh, bắt buộc cập nhật trạng thái vào `.hoa-status-state.json` và sinh lại `hoa-status.html` qua `node scripts/sync-status.mjs` (hoặc `npm run status:event`) để người dùng chỉ cần bấm `F5` trên trình duyệt là thấy ngay trạng thái mới nhất.

## 3. Quy trình Commit, Push & Deploy (Chỉ làm khi được yêu cầu)
- **Link deploy chính (Vercel)**: `https://ulis-pi.vercel.app` (cấu hình tại [vercel.json](vercel.json)), liên kết nhánh `main` qua Vercel Git Integration; **Link GitHub Pages dự phòng**: `https://manhdung0510.github.io/Ulis/` qua [.github/workflows/deploy.yml](.github/workflows/deploy.yml).
- **Cấm tự động Commit, Push & Deploy**: Sau khi hoàn thành công việc, chỉ chạy kiểm tra cục bộ (`npm test`, `npm run lint`, `npx tsc --noEmit`, `npm run build`) và giữ thay đổi trên máy để người dùng kiểm tra. **Tuyệt đối không tự ý chạy `git commit`, `git push`, hoặc `vercel --prod` nếu người dùng chưa yêu cầu rõ ràng.**
- **Thao tác khi được lệnh Commit / Push / Deploy**:
  1. Đảm bảo đã chạy đầy đủ `npm test`, `npm run lint`, `npx tsc --noEmit`, `npm run build` sau lần sửa cuối.
  2. Kiểm tra `git status --short` để **chỉ stage đích danh các tệp hợp lệ** (tuyệt đối không dùng `git add .` nếu có file PDF/PNG gốc dung lượng lớn `> 5 MB` trong `docs/`, không commit `.vercel/` hay `node_modules/`).
  3. Thực hiện `git commit`, `git push origin main` (hoặc `vercel --prod` nếu được yêu cầu) và báo cáo mã commit + trạng thái kiểm chứng (chi tiết lệnh xem tại [docs/CLI_GUIDE.md](docs/CLI_GUIDE.md)).

## 4. Nguyên tắc sản phẩm, Mã nguồn & Bản quyền Họa
- **An toàn & nội dung**: Không dùng chữ `AI`, `thông minh`, `chữa khỏi`, `bệnh nhân`, `chẩn đoán`, hoặc `điều trị` (trừ dòng tuyên bố miễn trừ chuẩn). Không bịa số liệu, tên người thật, số điện thoại hay đường link.
- **Hiển thị demo**: Giữ dải thông báo cố định phía trên (`DemoNotice` banner) và tuyên bố miễn trừ ở footer, đầu mỗi bài tập, đầu cổng tham vấn; **không** dùng hộp thoại modal chặn lúc mới vào trang.
  - **Không lặp hậu tố mẫu & ưu tiên SVG**: Không gắn `(mẫu)`, `(mô phỏng)`, `(demo)`, `(sample)` lên tiêu đề, tên giảng viên hay nút bấm (vì đã có `DemoNotice` ở đầu trang); ưu tiên icon SVG nét mảnh thay cho nhãn chữ đơn thuần (như nút `×` đóng hộp thoại) hoặc emoji.
- **Kiến trúc tách lớp & Migration**: Mọi nội dung nằm ở `src/content/{vi,en}/` và `src/i18n/{vi,en}.ts`; mọi đọc/ghi dữ liệu đi qua `src/services/` và bắt buộc giữ hàm migration không mất dữ liệu cũ; TypeScript `strict` (không `any`, không `@ts-ignore`, không warning khi lint/build).
- **Ngân sách tài nguyên ảnh & Tương phản**: Nén ảnh thương hiệu từ `docs/` thành WebP gọn nhẹ (`<= 250 KB/ảnh`) trong `src/assets/brand/` trước khi dùng; vùng chữ dài luôn giữ nền sáng tương phản **WCAG AA >= 4.5:1**.
- **Bản quyền mã nguồn mở**: Cấm copy-paste mã nguồn từ repo GPL hoặc không rõ License; chi tiết tuân thủ [docs/RULES.md](docs/RULES.md).
