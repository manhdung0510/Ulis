# Hướng dẫn chỉnh sửa nội dung cho nhóm Họa

Toàn bộ nội dung văn bản của ứng dụng được tách khỏi giao diện và đặt tại `src/content/vi/`, `src/content/en/` và `src/i18n/`. Khi thay nội dung chính thức từ sổ tay giấy hoặc giảng viên cố vấn, nhóm chỉ cần sửa các tệp dưới đây.

## 1. Trạng thái nội dung (`status`)

Mỗi tệp nội dung có trường `status`:
- `placeholder`: Bản nháp mẫu dùng cho demo, cần nhóm thay bằng nội dung chính thức.
- `draft-needs-review`: Bản dịch tiếng Anh do nhóm cần rà soát lại thuật ngữ và văn phong.
- `final`: Nội dung đã chốt (ví dụ số khẩn cấp `115`, `111`).

## 2. Danh sách các tệp nội dung

| Tệp (Tiếng Việt / Tiếng Anh) | Nội dung bên trong | Ghi chú khi chỉnh sửa |
|---|---|---|
| `src/content/{vi,en}/checkin.ts` | Phản hồi ấm theo cảm xúc và bảng ánh xạ `moodToExercises` | Dùng cho màn tóm tắt Check-in và gợi ý bài tập |
| `src/content/{vi,en}/plutchik.ts` | 8 nhánh cảm xúc × 3 tầng cường độ, 8 cặp Dyads tiếng Việt/Anh và danh sách Trigger Chips | Đồng bộ với Bánh xe cảm xúc Plutchik ở `/check-in` |
| `src/content/{vi,en}/cbtChips.ts` | 13 Context Chips ULIS, 11 Thought Starter Chips, 3 khung gợi ý phản biện, 15 sắc thái cảm xúc sau bài tập và dữ liệu câu hỏi Wizard | Dùng trong các bước làm bài tập CBT |
| `src/content/{vi,en}/coloringTemplates.ts` | Bảng 8 màu Plutchik và mô tả/vùng tô của 5 mẫu tô màu trong tab `Trải nghiệm` | Giữ nguyên `id` vùng khớp với `ColoringSvgTemplate.tsx` |
| `src/content/{vi,en}/mosaic.ts` | Bộ ô màu cộng đồng khởi tạo (minh họa cục bộ) và bộ chọn màu/nhãn cho `ULIS Peer Color Mosaic` | Có ghi chú minh bạch là dữ liệu khởi tạo cục bộ |
| `src/content/{vi,en}/exercisesMeta.ts` | Tên, mô tả ngắn, thời lượng ước tính, tham chiếu trang sổ tay của 4 bài tập | Giữ nguyên `id` của bài tập (`thought-record`, `distortion-spotter`, `thought-reframing`, `emotion-awareness`) |
| `src/content/{vi,en}/distortions.ts` | 12 sai lệch nhận thức chia 4 nhóm tab theo bảng chuẩn CBT (tên, mô tả đời thường, ví dụ sinh viên, câu hỏi gợi mở, số trang sổ tay) | Giữ đủ mô tả, ví dụ và câu hỏi gợi mở |
| `src/content/{vi,en}/exercises.ts` | Hướng dẫn từng bước, câu hỏi gợi ý, nhãn ô nhập và ví dụ cho 4 bài tập | Giữ nguyên cấu trúc khóa bước |
| `src/content/{vi,en}/consult.ts` | 3 hồ sơ giảng viên minh họa, 9 bài hỏi đáp minh họa, 5 phản hồi theo chủ đề | Không gắn hậu tố `(mẫu)` / `(sample)` vào tên hoặc tiêu đề (đã có `DemoNotice` ở đầu trang) |
| `src/content/{vi,en}/support.ts` | Thông tin `115`, `111` và liên hệ chính thức của Trung tâm tư vấn UPC (P.400 B2 ULIS, `Upc.tlgd.ulis@gmail.com`, `status: 'final'`) | Đã cập nhật thông tin ULIS thật |
| `src/content/{vi,en}/guide.ts` | Cấu trúc 4 phần sổ tay, nội dung "Khi nào mở sổ tay giấy / dùng web", 3 bước nhịp sử dụng và cơ sở khoa học CBT | Dùng ở cả Trang chủ và `/huong-dan` |
| `src/i18n/{vi,en}.ts` | Toàn bộ chuỗi giao diện (nút, tiêu đề, thông báo, nhãn biểu mẫu) | Chạy `npm test` sau khi sửa để kiểm tra hai bộ khóa khớp nhau |

## 3. Lưu ý an toàn & giọng điệu

- Không dùng từ: `AI`, `thông minh`, `điều trị`, `chữa khỏi`, `bệnh nhân`, `chẩn đoán` (ngoài dòng tuyên bố miễn trừ chuẩn).
- Giữ giọng điệu gần gũi (`bạn` / `mình`), ngắn gọn, không phán xét hay gây áp lực.
- Không đưa số liệu nghiên cứu chưa kiểm chứng hoặc lời chứng thực hư cấu vào giao diện.
