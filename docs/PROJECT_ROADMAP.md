# Lộ trình Phát triển Dự án Họa v2 (Project Roadmap — ULIS Hackathon 2026)

Tài liệu này tổng hợp kế hoạch nâng cấp toàn diện **Web App Họa** từ bản MVP hiện tại (v1) lên **Hệ sinh thái Họa v2**, đồng bộ chặt chẽ giữa **Sổ tay vật lý Họa** — **Web App (`https://ulis-pi.vercel.app`)** — **Fanpage Họa** phục vụ **Vòng Tập huấn & Chung kết ULIS Hackathon 2026**.

> **Trạng thái hiện tại:** Đã hoàn thành toàn bộ **4 Milestones (v2)** và hoàn thiện đồng bộ giao diện (Splash Intro, Navy Blue Palette, Plutchik 8×3 & 8 Dyads, 4 bài tập CBT + 12 bẫy 4 tab, Tab Trải nghiệm 5 mẫu tô màu + Mầm cây + Xé nháp, Nhật ký thống kê + PDF, bộ dữ liệu demo 7 ngày). Bộ kiểm tra chất lượng hiện đạt **`9/9` tệp test (`40/40` tests pass)**, `ESLint` 0 lỗi/cảnh báo, `tsc --noEmit` 0 lỗi và `vite build` sạch.

---

## 1. Bức tranh tài liệu đầu vào đã tổng hợp (`docs/`)

| Tài liệu / Nguồn | Trạng thái | Ghi chú áp dụng |
|---|---|---|
| [WEB HỌA.docx](WEB%20H%E1%BB%8CA.docx) | Đọc 100% (598 đoạn + 14 ảnh) | Đặc tả chi tiết 7 phân hệ mới: Splash Intro (`image1`), Trang chủ & *ULIS Peer Color Mosaic*, Bánh xe Plutchik 8×3 + đủ 8 cặp Dyads tiếng Việt (`image13`: *Lạc quan, Yêu mến, Quy phục, Kính sợ, Chối bỏ, Hối hận, Khinh thường, Hiếu thắng*), 4 bài tập CBT (2 khu vực Nhanh/Sâu, 12 bẫy 4 tab, Wizard "Mình chưa chắc", gợi ý từ khóa cục bộ, 3 khung phản biện, Tone Shift + 15 cảm xúc), Tab **Trải nghiệm**, Nhật ký phân tích & xuất PDF, và bảng màu Navy Blue (`image2`) + nền sao mặt biển (`image14`). |
| [Sổ tay Họa - bản mềm để in vật lý-đã nén.pdf](S%E1%BB%95%20tay%20H%E1%BB%8Da%20-%20b%E1%BA%A3n%20m%E1%BB%81m%20%C4%91%E1%BB%83%20in%20v%E1%BA%ADt%20l%C3%BD-%C4%91%C3%A3%20n%C3%A9n.pdf) | Đọc 71 trang | Chốt cấu trúc 4 phần (*Hiểu về Họa* `tr.6`, *Nét vẽ đầu tiên* `tr.12`, *Bức Họa* `tr.19`, *Chiêm nghiệm* `tr.53`), đáp án 12 bẫy (`tr.18`), bộ 13 câu *Kiểm tra suy nghĩ* (`tr.21–52`, lưu ý tránh lặp 2 câu giống nhau ở `tr.31` & `tr.51`), *Bảng 31 ngày tô màu cảm xúc* (`tr.62–67`), thông tin thật **Trung tâm tư vấn và phát triển cá nhân UPC — Phòng 400, Giảng đường B2, ĐH Ngoại ngữ - ĐHQGHN (`Upc.tlgd.ulis@gmail.com`)** (`tr.69`) và liên hệ nhóm (`mainhi15032004@gmail.com`, `0393765698` — Mai Nhi, `tr.2`). |
| [Sổ tay Họa - Trang hướng dẫn.pdf](S%E1%BB%95%20tay%20H%E1%BB%8Da%20-%20Trang%20h%C6%B0%E1%BB%9Bng%20d%E1%BA%ABn.pdf) | Đọc 15 trang | Cơ sở khoa học CBT (*J.S. Beck 2020*, *King 2021*, *Greenberger & Padesky 2016*), bảng 12 sai lệch nhận thức chuẩn và 11 tài liệu tham khảo học thuật (`tr.14–15`). *Lưu ý:* Khi đưa lên `/huong-dan`, phải biên tập lại các từ cấm như `bệnh nhân`, `điều trị` sang ngôn ngữ tự hỗ trợ an toàn theo [RULES.md](RULES.md). |
| [Trang trải nghiệm](S%E1%BB%95%20tay%20H%E1%BB%8Da%20-%20trang%20tr%E1%BA%A3i%20nghi%E1%BB%87m-%C4%91%C3%A3%20n%C3%A9n.pdf) + 3 ảnh chụp (`Screenshot 2026-12-20 220126/220133/220138.png`) | Đọc 100% chữ & hình | Xác nhận đủ 3 mẫu trải nghiệm giấy: (1) *Vẽ lại cảm xúc hôm nay* (khung trắng vẽ tự do), (2) *Bánh xe Cảm xúc 6 lát* (Hạnh phúc, Buồn bã, Chán nản, Giận dữ, Bình tĩnh + 1 lát tự đặt tên), (3) *Gam màu Cảm xúc trong tôi* (bảng 6 dòng gán màu + hình khuôn mặt & vai nét xanh cobalt). |
| Bộ nhận diện ảnh (`background.png`, `[notebook cover]*`, `avatar + cover của page...zip`) | Đọc 100% | Nền đêm sao & mặt biển (`#111D67`..`#4C7CDC`), trái tim phát sáng nhiều màu, bìa trước nam/nữ, bìa sau, cùng `[Họa] ava.png` & `[Họa] Cover.png` trong tệp ZIP. |
| [SỔ TAY (TIẾNG ANH).docx](S%E1%BB%94%20TAY%20%28TI%E1%BA%BENG%20ANH%29.docx) | **Tạm gác theo xác nhận (`5A`)** | Tệp hiện đang trống (0 đoạn chữ); tạm dịch gọn sạch các nhãn/nội dung mới sang tiếng Anh (`status: 'draft-needs-review'`) để nút `EN` luôn hoạt động không lỗi và vượt qua kiểm thử song ngữ (`i18n parity`). |

---

## 2. Lộ trình thực hiện theo 4 Cột mốc (Milestones)

Mỗi Milestone chỉ được làm cuốn chiếu từng bước, không sửa lan man sang Milestone sau và chỉ khép lại khi vượt qua bộ kiểm tra bắt buộc trong [RULES.md](RULES.md) (`npm test`, `npm run lint`, `npx tsc --noEmit`, `npm run build`).

```mermaid
flowchart LR
  M1["Milestone 1 (Phase 1–2)<br/>Nhận diện Navy Blue, Ảnh WebP,<br/>Splash Intro & Trang chủ Hệ sinh thái"] --> M2["Milestone 2 (Phase 3–4)<br/>Storage v2, Bánh xe Plutchik 8x3,<br/>4 Bài tập CBT & 12 Bẫy 4 Tab"]
  M2 --> M3["Milestone 3 (Phase 5–6)<br/>Tab Trải nghiệm (Tô màu 9:16 + Mầm cây)<br/>& Nhật ký Thống kê + Xuất PDF"]
  M3 --> M4["Milestone 4 (Chốt thi)<br/>Dữ liệu Demo 7 ngày, Bảo mật & Từ cấm,<br/>QA Mobile/Desktop & Deploy Production"]
```

### Milestone 1 — Nhận diện Thương hiệu, Trang chủ Hệ sinh thái & Thông tin thật (`Phase 1–2`) — *Đã hoàn thành*
- **Mục tiêu**: Lột xác diện mạo web khớp 100% với cuốn sổ tay vật lý, kết nối đủ 3 trụ cột hệ sinh thái và cập nhật thông tin ULIS thật.
- **Đầu việc chi tiết**:
  1. Tối ưu tài nguyên ảnh từ `docs/` sang định dạng `.webp` gọn nhẹ (`<= 250 KB/ảnh`) đặt trong `src/assets/brand/` (cấm nhúng file gốc 15–19 MB): `background.png` → `night-sea-bg.webp`, `[notebook cover] heart.png` → `heart-glow.webp`, `[Họa] ava.png` → `hoa-avatar.webp`, `[Họa] Cover.png` → `hoa-cover.webp`, và ảnh bìa sổ tay cho `Illustration.tsx`.
  2. Chuyển bảng màu trong `src/styles/tokens.css` sang hệ **Navy Blue** (`#111D67`, `#1E32B1`, `#2344DC`, `#3357C2`, `#4C7CDC`) kết hợp nền đêm `bg-night-sea` + bề mặt thẻ đọc trắng sạch `#FFFFFF`. Đảm bảo **WCAG AA >= 4.5:1** cho toàn bộ chữ đọc (`#111D67`/`#1E32B1`/`#2344DC`/`#3357C2` dùng cho chữ & liên kết trên nền trắng; `#4C7CDC` đạt `>= 3:1` chỉ dùng cho viền, nền nhấn/minh họa) và cập nhật `src/test/foundation.test.ts` khớp bảng màu mới.
  3. Tạo `SplashIntro` (*"Họa nên bản sắc - Tô sắc tâm hồn"*, lời dẫn dịu dàng, trái tim phát sáng, nút `Skip` + `Khám phá Họa ↓`, hiện 1 lần/phiên qua `sessionStorage`, hỗ trợ `prefers-reduced-motion`, không chặn luồng accessibility hoặc test tự động).
  4. Cập nhật `AppLayout`: logo `hoa-avatar.webp`, giữ đủ **6 mục nav theo thứ tự** `Trang chủ`, `Check-in`, `Bài tập`, **`Trải nghiệm`** (`/trai-nghiem` ngay bên phải `Bài tập`), `Tham vấn`, `Nhật ký` (`Đã chốt 1A`), gắn route `/trai-nghiem` hiển thị khung xem trước gọn ở M1 (tránh lỗi 404 redirect) và widget mini **Mầm cây (`💧`)** ở góc Header (hiển thị trạng thái khởi đầu cho đến khi M3 kích hoạt logic tích lũy đầy đủ).
  5. Cập nhật `HomePage`: Text mới + 3 thẻ Hệ sinh thái (Sổ tay vật lý → `/huong-dan`, Web App → `/check-in`, Fanpage → `https://web.facebook.com/profile.php?id=61594460310671`) + **Bức Tường Màu Cảm Xúc Ẩn Danh (`ULIS Peer Color Mosaic`)** đi qua `src/services/`, cho phép di chuột/chạm xem lời cổ vũ, thả `"Gửi một cái ôm 🤍"` (ưu tiên SVG icon) và góp ô màu mới lưu cục bộ, ghi rõ các ô cộng đồng ban đầu là dữ liệu minh họa cục bộ (không bịa tên thật, không gắn hậu tố `(mẫu)` lặp lại lên tiêu đề/nút).
  6. Cập nhật trang Hỗ trợ (`/ho-tro`) bằng thông tin thật của **Trung tâm tư vấn và phát triển cá nhân UPC — Phòng 400, Giảng đường B2, Trường ĐH Ngoại ngữ - ĐHQGHN (`Upc.tlgd.ulis@gmail.com`)** (`status: 'final'`) và cập nhật trang Hướng dẫn (`/huong-dan`) theo đúng 4 phần sổ tay + cơ sở khoa học CBT (*Trang hướng dẫn.pdf*, đã biên tập sạch từ cấm).
- **Tiêu chí nghiệm thu (DoD)**: Giao diện khớp bộ nhận diện sổ tay trên Desktop (`1280px`) & Mobile (`375px`, thanh đáy 6 tab đủ vùng chạm `>= 44px`), `npm test`, `npm run lint`, `npx tsc --noEmit`, `npm run build` pass 100%, 0 lỗi console/tương phản; giữ thay đổi cục bộ chờ người dùng kiểm tra trước khi commit/deploy.

### Milestone 2 — Schema v2, Check-in Plutchik 8×3 & Nâng cấp 4 Bài tập CBT (`Phase 3–4`) — *Đã hoàn thành*
- **Mục tiêu**: Nâng cấp lõi chuyên môn CBT theo đúng đặc tả 8 nhánh Plutchik × 3 cường độ, 12 sai lệch nhận thức 4 nhóm và giảm áp lực khi viết.
- **Đầu việc chi tiết**:
  1. Thiết kế `HoaStorageState` `version: 2` (`src/types/domain.ts`) kèm hàm `migrateStorageState()` trong `src/services/storage.ts`: đọc an toàn dữ liệu cũ từ `hoa-demo:v1` (kể cả `MoodCheckin` v1 với 8 cảm xúc cũ `peaceful..confused` & cường độ `1..5`, cùng 10 `distortionIds` cũ như `jumping-to-conclusions`, `magnification-catastrophizing`) chuyển đổi không mất dữ liệu sang cấu trúc v2 (giữ bảo toàn nhật ký và các ô mosaic đã góp ở M1).
  2. Xây dựng **Bánh xe Cảm xúc Plutchik SVG 8 nhánh × 3 tầng cường độ** (Level 1 Nhẹ → Level 2 Vừa → Level 3 Mạnh) hỗ trợ 2 cách chạm (trực tiếp trên cánh hoa SVG + bảng nút bên dưới), **Dyads Auto-Detection** cho đủ **8 cặp cảm xúc liền kề** (*Lạc quan, Yêu mến, Quy phục, Kính sợ, Chối bỏ, Hối hận, Khinh thường, Hiếu thắng*), Trigger Chips và cơ chế **auto-fill** sang `/bai-tap` qua `src/services/` hoặc router state.
  3. Chia `/bai-tap` thành **Khu vực 1: Thực hành nhanh (~30s–1m)** (`emotion-awareness`, `distortion-spotter`) và **Khu vực 2: Thực hành sâu (~4–8m)** (`thought-reframing`, `thought-record`) + khối tra cứu **12 Kiểu sai lệch nhận thức** 4 tab ở cuối trang (gắn đúng số trang tham chiếu `tr.6–52`, đồng bộ toàn bộ chữ `"10 kiểu suy nghĩ"` → `"12 kiểu suy nghĩ"` trong `exercisesMeta`, `guide`, `i18n`).
  4. Bổ sung **13 Context Chips ULIS** + **11 Thought Starter Chips** + **Canvas vẽ lại cảm xúc** (`PointerEvents` chuột & cảm ứng) cho Nhánh B *"Cảm xúc khác"*.
  5. Gom 12 bẫy (`labeling`, `personalization`, `should-statements`, `mental-filter`, `disqualifying-positive`, `catastrophizing`, `mind-reading`, `overgeneralization`, `tunnel-vision`, `all-or-nothing`, `emotional-reasoning`, `magnification-minimization`) vào **4 Tab × 3 Thẻ rút gọn** (Collapsed + nút `?` xem mô tả/câu hỏi may đo) + **Wizard phân nhánh 2 nấc** cho lựa chọn *"Mình chưa chắc"* (biên tập lại cụm `"Hệ thống chẩn đoán..."` trong tài liệu thô thành `"Họa gợi ý..."`).
  6. Bổ sung **Gợi ý theo cụm từ cục bộ (`src/utils/keywordMatcher.ts`, không dùng AI/từ "Smart")** ở Bước 3, **3 Khung gợi ý phản biện** ở Bước 4, và **Visual Tone Shift** sang tông xanh xô thơm dịu mát (`#8A9A86`, tôn trọng `prefers-reduced-motion`, giữ tương phản chữ `>= 4.5:1`) + **15 sắc thái cảm xúc mới** (4 nhóm, chọn tối đa 2 + ô tự do) ở Bước 5.
- **Tiêu chí nghiệm thu (DoD)**: Unit test chứng minh `migrateStorageState` (`v1 -> v2` bảo toàn check-in & bài tập cũ), logic 8×3 Plutchik & 8 cặp Dyads, `keywordMatcher`, Wizard 2 nấc và đủ flow 4 bài tập pass 100%; `lint`, `tsc --noEmit`, `build` sạch 0 warning.

### Milestone 3 — Tab mới "Trải nghiệm" & Nhật ký Thống kê / Xuất PDF (`Phase 5–6`) — *Đã hoàn thành*
- **Mục tiêu**: Hoàn thiện vòng lặp tạo động lực hằng ngày (Art Therapy + Mood Garden) và cung cấp số liệu định lượng giảm căng thẳng trong Nhật ký.
- **Đầu việc chi tiết**:
  1. Kích hoạt đầy đủ trang **`/trai-nghiem`** gồm 3 không gian (kết hợp `WEB HỌA.docx` và 3 ảnh `Trang trải nghiệm`):
     - **Tô Màu Cảm Xúc Hôm Nay** (`Đã chốt 3A` — đủ **5 mẫu**): *Bông hoa 8 cánh Plutchik*, *Mầm cây vươn mây*, *Dải thiên hà & Mặt trăng*, *Bánh xe 6 lát tự đặt tên* & *Khuôn mặt Gam màu Cảm xúc trong tôi*; bảng 8 màu Plutchik, Tap-to-Fill lan màu (`prefers-reduced-motion` aware). Lưu trữ vector trạng thái vùng tô (`templateId`, `regionColors`, `customLabels`) vào `localStorage` để tiết kiệm dung lượng (tránh tràn `QuotaExceededError`), kết xuất ảnh **9:16** (`1080×1920`) on-demand qua offscreen `<canvas>` với tên `"Bức Họa Cảm Xúc - [DD/MM/YYYY]"`, có nút **Tải hình nền PNG** & **Lưu vào Sổ tay Web**.
     - **Khu Vườn Mầm Cây Tâm Trí**: Logic tích lũy **Giọt nước `💧`** sau mỗi Check-in / Bài tập / Tô màu / Xé nháp (đồng bộ trực tiếp với widget mini trên Header); 3 cấp độ sinh trưởng SVG (Ngày 1–2 nhú mầm → Ngày 3–5 vươn lá → Ngày 7+ nở Bông hoa Plutchik tổng hợp màu sắc cả tuần); chạm chậu cây bật bounce animation (`prefers-reduced-motion` aware) + lời thoại động viên.
     - **Xé nháp nỗi sợ** (`Đã chốt 2A`): Viết nỗi bận tâm → bấm nút xé/thả trôi kèm animation nhẹ nhàng (+1 giọt nước `💧`, **không lưu lại nội dung tiêu cực** vào nhật ký).
  2. Nâng cấp **`/nhat-ky`** với 4 module phân tích + thư viện tranh:
     - **Chỉ số Hạ Nhiệt Căng Thẳng (`Stress Reduction Delta`)**: % giảm căng thẳng trung bình + biểu đồ cột sóng đôi SVG (Trước vs Sau).
     - **Thống kê Cảm xúc Plutchik & Top 3 Bẫy Tư Duy Thường Gặp** (`🥇 #1`, `🥈 #2`, `🥉 #3`).
     - **Thẻ Thư Tóm Tắt Tuần (`Weekly Insight Letter`)** tổng hợp hoàn toàn cục bộ số bài tập, giọt nước, màu hoa tuần và câu cân bằng hay dùng.
     - **Bảng 31 ngày tô màu cảm xúc trong tháng** (đồng bộ `tr.62–67` sổ tay giấy) + bộ sưu tập tranh đã tô + nút **Đóng gói nhật ký tháng thành PDF** (`window.print()` + CSS `@media print` sổ in sạch sẽ, ẩn nav/banner/nút thao tác).
- **Tiêu chí nghiệm thu (DoD)**: Test kiểm chứng tính toán Delta %, xếp hạng Top 3 bẫy, logic giọt nước/nở hoa/xé nháp không lưu nội dung tiêu cực, lưu & tải PNG 9:16, và kiểm thử Print-to-PDF không vỡ khung; `npm test`, `npm run lint`, `npx tsc --noEmit`, `npm run build` pass 100%.

### Milestone 4 — Dữ liệu Demo Sân khấu, Soát An toàn & Chốt đi thi — *Đã hoàn thành*
- **Mục tiêu**: Đảm bảo trình diễn Chung kết ULIS Hackathon 2026 mượt mà trong 3 phút, 0 lỗi vặt trên máy chiếu và điện thoại ban giám khảo.
- **Đầu việc chi tiết**:
  1. Bổ sung công cụ **Nạp dữ liệu demo 7 ngày mẫu** (`Đã chốt 4A`) đặt gọn ở phần quản lý dữ liệu cuối trang `/nhat-ky` để trình diễn ngay biểu đồ giảm căng thẳng, lịch 31 ngày, Top 3 bẫy, tranh tô màu và Mầm cây nở hoa ngày 7 mà không cần gõ tay trên sân khấu.
  2. Bổ sung unit test tự động rà soát toàn bộ kho chữ `src/content/{vi,en}/` và `src/i18n/{vi,en}.ts` chống từ cấm (`AI`, `thông minh`, `chữa khỏi`, `bệnh nhân`, `chẩn đoán`, `điều trị` — chỉ whitelist đúng câu tuyên bố miễn trừ chuẩn).
  3. Rà soát trọn bộ nhãn tiếng Anh (`EN`, `Đã chốt 5A`, `status: 'draft-needs-review'`) khớp 100% khóa `i18n`.
  4. Kiểm thử E2E trên trình duyệt thật ở 2 độ phân giải (`1280×800` & `375×812` — gồm thanh đáy 6 tab, vùng chạm `>= 44px`, xem trước Print-to-PDF) và kiểm tra chế độ `npm run preview` offline phòng hội trường mất mạng.
  5. Khi và chỉ khi người dùng yêu cầu rõ ràng: stage đích danh file hợp lệ (`Cấm git add .`), commit, `git push origin main` (hoặc `vercel --prod`) và kiểm tra live URL `https://ulis-pi.vercel.app`.

---

## 3. Các quyết định kiến trúc ĐÃ CHỐT trước Phase 1

1. **Cách bố trí Mobile Nav khi thêm tab `Trải nghiệm` (6 mục chính) — `Đã chốt 1A`**: Giữ đủ **6 tab ngang thu gọn** trên thanh đáy mobile `375px` (`Trang chủ`, `Check-in`, `Bài tập`, `Trải nghiệm`, `Tham vấn`, `Nhật ký`), giữ vùng chạm tối thiểu `>= 44px` cao.
2. **Mục `Xé nháp nỗi sợ` — `Đã chốt 2A`**: Thêm hoạt động mini *"Xé nháp nỗi sợ"* làm mục thứ 3 trong tab `Trải nghiệm` bên cạnh *Tô màu* và *Mầm cây* (viết nhanh → animation xé/thả trôi + `+1` giọt nước `💧`, không lưu vết nặng lòng).
3. **Mẫu tô màu trong `Trải nghiệm` — `Đã chốt 3A`**: Gộp đủ **5 mẫu** — 3 mẫu trong `WEB HỌA.docx` (*Bông hoa 8 cánh Plutchik*, *Mầm cây vươn mây*, *Dải thiên hà & Mặt trăng*) + 2 mẫu từ ảnh *Trang trải nghiệm* (*Bánh xe 6 lát tự đặt tên* & *Khuôn mặt Gam màu Cảm xúc trong tôi*).
4. **Nút "Nạp dữ liệu demo 7 ngày" — `Đã chốt 4A`**: Có — đặt gọn ở cuối/mục quản lý dữ liệu của Nhật ký để trình diễn nhanh trên sân khấu Hackathon.
5. **Bản tiếng Anh (`EN`) — `Đã chốt 5A`**: Trong lúc tạm gác [SỔ TAY (TIẾNG ANH).docx](S%E1%BB%94%20TAY%20%28TI%E1%BA%BENG%20ANH%29.docx), tạm dịch gọn sạch các nhãn mới sang tiếng Anh (`status: 'draft-needs-review'`) để nút `EN` luôn hoạt động không lỗi và khớp kiểm thử song ngữ.

---

## 4. Nguồn Repo Mã nguồn mở GitHub & Thư viện Tham khảo (Đã kiểm tra)

> **Lưu ý pháp lý (xem chi tiết tại [RULES.md](RULES.md))**: Chỉ sử dụng trực tiếp hoặc tham khảo từ các repo/thư viện có giấy phép mở permissive (**MIT / ISC / BSD / Apache-2.0**); tuyệt đối **không copy-paste mã nguồn từ repo GPL hoặc không khai báo License**.

### Đã cài đặt sẵn vào `package.json` (Sẵn sàng code M1–M3)
| Hạng mục Họa v2 | Package / Repo GitHub | License | Áp dụng trong Họa v2 |
|---|---|---|---|
| Hệ thống icon SVG nét mảnh | [lucide-icons/lucide](https://github.com/lucide-icons/lucide) (`lucide-react`) | **ISC License** | Bộ icon SVG nét mảnh tree-shakable cho 6 tab điều hướng, nút đóng `×`, `?`, giọt nước, mầm cây, in PDF (M1–M4). |
| Vẽ lại cảm xúc mượt (`PointerEvents`) | [steveruizok/perfect-freehand](https://github.com/steveruizok/perfect-freehand) (`perfect-freehand`) | **MIT License** | Tạo nét bút tự nhiên theo tốc độ/lực nhấn chuột & ngón tay cho Canvas Nhánh B *"Vẽ lại cảm xúc"* (M2). |
| Hiệu ứng nở hoa / thả trôi dịu nhẹ | [catdad/canvas-confetti](https://github.com/catdad/canvas-confetti) (`canvas-confetti`) | **ISC License** | Hiệu ứng cánh hoa/lấp lánh nhẹ khi Mầm cây nở hoa ngày 7 hoặc thả trôi nỗi bận tâm, luôn bật `disableForReducedMotion: true` (M3). |

### Nguồn Repo Tham khảo UX, Toán học & Kiến trúc
| Hạng mục Họa v2 | Repository GitHub | Stack & License | Điểm đáng học cho Họa |
|---|---|---|---|
| Quy trình CBT, Thought Record & 12 bẫy (MIT) | [Prawal-Sharma/recoverly](https://github.com/Prawal-Sharma/recoverly) | React, Next.js, TypeScript, Tailwind CSS • **MIT License** | Tham khảo trực tiếp kiến trúc React + Tailwind cho Thought Record, quiz nhận diện bẫy tư duy và trigger mapper theo chuẩn MIT. |
| Quy trình CBT tham khảo UX | [Flaque/quirk](https://github.com/Flaque/quirk) & [erosson/freecbt](https://github.com/erosson/freecbt) | React Native, TypeScript • **GPL** *(chỉ xem UX, không copy code)* | Cách chia luồng Thought Record từng màn ngắn, viết mô tả bẫy tư duy đời thường kèm câu hỏi kiểm chứng. |
| Bánh xe Cảm xúc Plutchik (Toán học & Dyads) | [alfonsosemeraro/pyplutchik](https://github.com/alfonsosemeraro/pyplutchik) | Python • **MIT License** | Toán học tính tọa độ cánh hoa 8 hướng × 3 tầng cường độ và cách biểu diễn cảm xúc pha trộn Primary/Secondary Dyads để chuyển sang SVG React. |
| Giao diện Emotion Wheel (React/TS) | [epleaner/emotions-wheel](https://github.com/epleaner/emotions-wheel) & [d3xeldev/Emotion-Wheel](https://github.com/d3xeldev/Emotion-Wheel) | React, TypeScript, D3/Tailwind • **MIT License** | Tham khảo cấu trúc component React/TS, phân lớp từ vựng cảm xúc và tương tác di động gọn mắt. |
| State Machine & UI Cảm xúc | [BrooklinJazz/emotion-wheel](https://github.com/BrooklinJazz/emotion-wheel) *(chưa rõ License)* & [D3W10/Emotion-Wheel](https://github.com/D3W10/Emotion-Wheel) (**MPL-2.0**) | React, TypeScript, XState / Tailwind | Ý tưởng tổ chức state chuyển tầng (Nhóm chính → Từ cụ thể → Ghi nhận) tránh đè state. |
| Thuật toán Flood-Fill Canvas (TS) | [pavelkukov/q-floodfill](https://github.com/pavelkukov/q-floodfill) | TypeScript, HTML5 Canvas • **MIT License** | Thuật toán scanline flood-fill không đệ quy, zero-dependency, dùng khi cần tô màu vùng raster trên Canvas. |
| Tô màu SVG Tap-to-Fill & PWA Canvas | [RyanDool/react-coloring-book](https://github.com/RyanDool/react-coloring-book) *(chưa rõ License)* & [darkzOGx/open-coloring-book](https://github.com/darkzOGx/open-coloring-book) *(kiểm tra LICENSE)* | React SVG / JS Canvas PWA | Tham khảo ý tưởng gắn `onClick` theo ID vùng `<path>` SVG, Reset và xuất ảnh PNG 9:16 từ SVG/Canvas offline-first. |
| Mầm cây ảo theo chuỗi ngày (`Mood Garden`) | [nocheerleader/gitgotchi](https://github.com/nocheerleader/gitgotchi) (**MIT**) & [rae-ralston/star-coyote](https://github.com/rae-ralston/star-coyote) | React, TypeScript, Tailwind CSS, Vite | Trùng stack với Họa; tham khảo cách chia trạng thái tiến hóa SVG của cây theo chuỗi ngày/điểm tích lũy. |
| Nhật ký tâm trạng & Xuất bản in PDF | [zorapeteri/mood-tracker](https://github.com/zorapeteri/mood-tracker) (**MIT**), [Sani-Mohibur/mental-health-tracker](https://github.com/Sani-Mohibur/mental-health-tracker) (**MIT**) & [MatthewHerbst/react-to-print](https://github.com/MatthewHerbst/react-to-print) (**MIT**) | React, TypeScript, Vite, Tailwind CSS | Cấu trúc lưu `localStorage`, lọc theo tháng, thống kê client-only và tham khảo cơ chế in scoped component nếu cần bổ sung cho `@media print`. |
