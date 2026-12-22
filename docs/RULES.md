# Bộ Quy tắc Kỷ luật Kỹ thuật & Sản phẩm — Dự án Họa (Strict Rules)

Tài liệu này dùng để **siết chặt kỷ luật làm việc** cho cả Agent và nhóm phát triển khi nâng cấp Họa lên v2 (theo [PROJECT_ROADMAP.md](PROJECT_ROADMAP.md)), tránh tình trạng viết code tự phát gây vỡ kiến trúc, lỗi hiển thị hoặc vướng rủi ro bản quyền/bảo mật khi thi **ULIS Hackathon 2026**.

---

## Luật 1 — Chốt yêu cầu trước khi sửa code (Spec & Scope Gate)

1. **Không tự đoán khi chưa chắc 100%**: Mọi thay đổi ảnh hưởng đến bố cục điều hướng, phối màu chủ đạo, schema dữ liệu hoặc luồng bài tập bắt buộc phải được hỏi rõ theo 3 ý: *(1) Điểm chưa chắc vì sao → (2) Các phương án → (3) Phương án khuyến nghị*.
2. **Làm cuốn chiếu theo từng Milestone**: Không sửa lan man qua nhiều Milestone trong một lần làm. Chỉ mở Milestone tiếp theo khi Milestone hiện tại đã pass đủ kiểm tra tự động và ổn định.
3. **Không xóa tính năng đang chạy đúng của v1** trừ khi được đặc tả trong [PROJECT_ROADMAP.md](PROJECT_ROADMAP.md) hoặc có xác nhận thay thế rõ ràng.

---

## Luật 2 — Kỷ luật Kiến trúc & An toàn Dữ liệu

1. **Tách lớp bắt buộc**:
   - Giao diện (`src/features/`, `src/components/`) **không** gọi trực tiếp `window.localStorage`, `fetch` thô hay nhúng chuỗi văn bản dài cố định.
   - Mọi đọc/ghi dữ liệu đi qua `src/services/`.
   - Mọi nhãn nút/tiêu đề giao diện nằm trong `src/i18n/{vi,en}.ts`; mọi nội dung CBT/tâm lý/hướng dẫn/hỗ trợ nằm trong `src/content/{vi,en}/`.
2. **TypeScript `strict` tuyệt đối**:
   - Cấm `any`, `@ts-ignore`, `@ts-expect-error`, ép kiểu `as unknown as ...` vô căn cứ, hoặc chèn comment tắt cảnh báo ESLint (`eslint-disable`).
3. **Bảo toàn dữ liệu người dùng khi nâng cấp (`Migration v1 → v2`)**:
   - Mọi thay đổi schema lưu trữ bắt buộc tăng `version` trong `src/types/domain.ts` và bổ sung logic nâng cấp an toàn trong `migrateStorageState()` (`src/services/storage.ts`), **không được xóa trắng** dữ liệu cũ của người dùng hoặc làm crash app nếu gặp JSON cũ/hỏng.
4. **Cơ chế gợi ý bẫy tư duy thuần cục bộ**:
   - Mọi khớp từ khóa hỗ trợ sinh viên (Smart Keyword Match) bắt buộc chạy bằng từ điển quy tắc deterministic trên trình duyệt (`src/utils/keywordMatcher.ts`). Không gắn SDK/API LLM ngoài khi chưa có chủ trương kiến trúc backend.

---

## Luật 3 — An toàn Nội dung, Tâm lý & Tính trung thực Demo

1. **Danh sách từ cấm trên giao diện sản phẩm**:
   - Tuyệt đối không dùng các từ: `AI`, `thông minh`, `chữa khỏi`, `bệnh nhân`, `chẩn đoán`, hoặc `điều trị` (ngoại trừ đúng câu tuyên bố miễn trừ trách nhiệm chuẩn ở footer / đầu bài tập / cổng tham vấn).
   - Khi chuyển thể tài liệu thô (như cụm *"hệ thống chẩn đoán"* hay *"Smart Keyword Match"*), bắt buộc biên tập lại bằng ngôn từ tự hỗ trợ dịu dàng, không mang nghĩa chẩn đoán y khoa.
2. **Minh bạch trạng thái mô phỏng**:
   - Luôn giữ `DemoNotice` banner trên đầu trang chính (sau khi qua Splash Intro nếu có) và tuyên bố miễn trừ ở footer, đầu mỗi bài tập, đầu Cổng tham vấn.
   - Mọi số liệu, câu chuyện mẫu ở *Cổng tham vấn* hay *Bức Tường Màu ULIS (Peer Color Mosaic)* phải ghi chú rõ là dữ liệu minh họa/mô phỏng cục bộ khi chưa nối máy chủ thật; không bịa tên người thật, số điện thoại hay đường link ngoài thông tin nhóm đã xác nhận.
3. **Kiểm tra tự động ngôn từ**: Mọi tệp nội dung mới thêm vào `src/content/` và `src/i18n/` phải vượt qua test quét từ cấm trước khi commit.

---

## Luật 4 — Tiêu chuẩn Giao diện (UI/UX), Tương phản & Ngân sách Tài nguyên

1. **Ngân sách dung lượng ảnh & tài sản tĩnh (Asset Budget)**:
   - Tuyệt đối **không import trực tiếp** ảnh gốc độ phân giải in ấn (`10–20 MB/ảnh`) từ `docs/` vào `src/` hoặc `public/`.
   - Mọi ảnh đưa lên web phải được tối ưu (nén `.webp` hoặc `.png` kích thước hiển thị phù hợp, khuyến nghị **`<= 250 KB/tệp`**) và lưu trong `src/assets/brand/` để đảm bảo tốc độ tải trên 4G hội trường.
2. **Tương phản đọc chữ (WCAG AA)**:
   - Nền tối Navy Blue (`#111D67`) / ảnh bầu trời đêm chỉ dùng làm nền bao, Header, Splash Screen hoặc các khối tiêu đề ngắn chữ trắng rõ nét; toàn bộ vùng bài viết dài và form nhập liệu CBT phải đặt trên nền sáng sạch với chữ đậm đạt độ tương phản tối thiểu **`4.5:1`** (chữ lớn / nút tối thiểu `3:1`).
   - Hỗ trợ `prefers-reduced-motion`: mọi hiệu ứng chạy chữ, nảy chậu cây, lan màu hay xé nháp phải tự dịu hoặc tắt chuyển động khi thiết bị bật giảm hiệu ứng.
3. **Trải nghiệm chạm & bố cục**:
   - Giữ tương thích mượt cả **Desktop (`>= 1024px`, tối đa `max-w-[1440px]`)** và **Mobile (`375px`)**.
   - Vùng chạm tối thiểu **`44×44px`** cho mọi nút, tab, ô chọn trên bánh xe cảm xúc và nút điều hướng.
   - Không lặp 2 nút cùng chức năng trong cùng một khung hình/tab; nút bấm được phải có trạng thái `cursor-pointer`, viền/nền và phản hồi hover/focus rõ ràng.

---

## Luật 5 — Bản quyền & Tham khảo Mã nguồn mở GitHub

1. **Phân loại giấy phép trước khi tham khảo**:
   - Chỉ được cân nhắc sử dụng trực tiếp đoạn tiện ích nhỏ (có giữ nguyên ghi chú tác giả theo điều khoản) từ các repo dùng giấy phép mở permissive như **MIT / Apache-2.0 / BSD**.
   - Đối với các repo dùng **GPL** (ví dụ `Flaque/quirk`) hoặc **chưa khai báo License**, chỉ được đọc để học ý tưởng thiết kế UX hoặc công thức toán học (như tọa độ cực Plutchik), **tuyệt đối không copy-paste mã nguồn** vào repo `c:\Ulis` nhằm bảo vệ quyền sở hữu trí tuệ sản phẩm dự thi & khả năng thương mại hóa/triển khai tại ULIS.

---

## Luật 6 — Kiểm soát Phát hành, Vệ sinh Git & Báo cáo Bằng chứng

1. **Chỉ Commit, Push & Deploy khi có lệnh rõ ràng**:
   - Sau khi sửa mã nguồn hoặc tài liệu, chỉ chạy bộ kiểm tra cục bộ và giữ thay đổi trên máy để người dùng xem trước (`npm run dev` / kiểm thử). Tuyệt đối **không tự động** `git commit`, `git push` hay `vercel --prod` nếu người dùng chưa yêu cầu trực tiếp.
2. **Bảo vệ repo khỏi file nhị phân nặng (`Git Hygiene`)**:
   - Tuyệt đối **không dùng `git add .` một cách mù quáng** khi trong `docs/` đang chứa các tệp thiết kế in ấn gốc (`*.pdf`, `*.png` dung lượng `5–55 MB` chưa liệt kê trong `.gitignore`).
   - Chỉ `git add` đích danh các tệp mã nguồn (`src/`), cấu hình (`vercel.json`, `package.json`), tài liệu `.md`, và ảnh đã tối ưu trong `src/assets/brand/`. Không bao giờ commit `node_modules/` hay `.vercel/`.
3. **Cổng kiểm tra chất lượng bắt buộc (Quality Gate) trước mọi commit**:
   - Chạy lần lượt trên Windows PowerShell (không dùng `&&`):
     ```powershell
     npm test
     npm run lint
     npx tsc --noEmit
     npm run build
     ```
   - Mọi test phải pass 100% (không xóa/skip test cũ để ép xanh), 0 lỗi & 0 warning ESLint/TypeScript.
4. **Báo cáo trung thực có bằng chứng**:
   - Mọi kết quả gửi lại phải kèm đường dẫn file thực tế, số lượng test vừa chạy, mã commit `git` và kết quả push/deploy; ghi rõ giới hạn nếu mới kiểm thử trên `jsdom` mà chưa mở trực tiếp bằng trình duyệt thật.
   - Sau mỗi thao tác hoàn thành, luôn gợi ý 2–3 bước tiếp theo thiết thực cho người dùng.
