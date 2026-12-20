# Lộ trình Phát triển Dự án Họa v2 (Project Roadmap — ULIS Hackathon 2026)

Tài liệu này tổng hợp kế hoạch nâng cấp toàn diện **Web App Họa** từ bản MVP hiện tại (v1) lên **Hệ sinh thái Họa v2**, đồng bộ chặt chẽ giữa **Sổ tay vật lý Họa** — **Web App (`https://ulis-pi.vercel.app`)** — **Fanpage Họa** phục vụ **Vòng Tập huấn & Chung kết ULIS Hackathon 2026**.

---

## 1. Bức tranh tài liệu đầu vào đã tổng hợp (`docs/`)

| Tài liệu / Nguồn | Trạng thái | Ghi chú áp dụng |
|---|---|---|
| [WEB HỌA.docx](WEB%20H%E1%BB%8CA.docx) | Đọc 100% (638 dòng + 14 ảnh) | Đặc tả chi tiết 7 phân hệ mới: Splash Intro, Trang chủ & *ULIS Peer Color Mosaic*, Bánh xe Plutchik 8×3 + Dyads, 4 bài tập CBT (2 khu vực Nhanh/Sâu, 12 bẫy 4 tab, Wizard "Mình chưa chắc", Gợi ý từ khóa cục bộ, 3 khung phản biện, Tone Shift + 15 cảm xúc), Tab **Trải nghiệm**, Nhật ký phân tích & xuất PDF, và bảng màu Navy Blue. |
| [Sổ tay Họa - bản mềm để in vật lý-đã nén.pdf](S%E1%BB%95%20tay%20H%E1%BB%8Da%20-%20b%E1%BA%A3n%20m%E1%BB%81m%20%C4%91%E1%BB%83%20in%20v%E1%BA%ADt%20l%C3%BD-%C4%91%C3%A3%20n%C3%A9n.pdf) | Đọc 71 trang | Chốt cấu trúc 4 phần (`tr.6`, `tr.12`, `tr.19`, `tr.53`), đáp án 12 bẫy (`tr.18`), bộ 13 câu *Kiểm tra suy nghĩ* (`tr.21–52`, lưu ý tránh lặp 2 câu giống nhau ở tr.31 & 51), *Bảng 31 ngày tô màu cảm xúc* (`tr.62–67`), thông tin thật **Trung tâm tư vấn UPC — P.400 B2 ULIS (`Upc.tlgd.ulis@gmail.com`)** (`tr.69`) và liên hệ nhóm (`mainhi15032004@gmail.com`, `0393765698`, `tr.2`). |
| [Sổ tay Họa - Trang hướng dẫn.pdf](S%E1%BB%95%20tay%20H%E1%BB%8Da%20-%20Trang%20h%C6%B0%E1%BB%9Bng%20d%E1%BA%ABn.pdf) | Đọc 15 trang | Cơ sở khoa học CBT (*J.S. Beck 2020*, *King 2021*, *Greenberger & Padesky 2016*), bảng 12 sai lệch nhận thức chuẩn và 8 tài liệu tham khảo học thuật. |
| [Trang trải nghiệm](S%E1%BB%95%20tay%20H%E1%BB%8Da%20-%20trang%20tr%E1%BA%A3i%20nghi%E1%BB%87m-%C4%91%C3%A3%20n%C3%A9n.pdf) + 3 ảnh chụp (`Screenshot 2026-12-20 220126/220133/220138.png`) | Đọc 100% chữ & hình | Xác nhận đủ 3 mẫu trải nghiệm giấy: (1) *Vẽ lại cảm xúc hôm nay* (khung trắng vẽ tự do), (2) *Bánh xe Cảm xúc 6 lát* (Hạnh phúc, Buồn bã, Chán nản, Giận dữ, Bình tĩnh + 1 lát tự đặt tên), (3) *Gam màu Cảm xúc trong tôi* (bảng 6 dòng gán màu + hình khuôn mặt & vai nét xanh cobalt). |
| Bộ nhận diện ảnh (`background.png`, `[notebook cover]*`, `[Họa] ava.png`, `[Họa] Cover.png`) | Đọc 100% | Nền đêm sao & mặt biển (`#111D67`..`#4C7CDC`), trái tim phát sáng nhiều màu, bìa trước nam/nữ và bìa đôi Page. |
| [SỔ TAY (TIẾNG ANH).docx](S%E1%BB%94%20TAY%20%28TI%E1%BA%BENG%20ANH%29.docx) | **Tạm gác theo xác nhận** | Tệp hiện đang trống; giữ bộ khóa i18n tiếng Anh đồng bộ kỹ thuật để không lỗi build/test, nội dung dịch thuật sâu sẽ cập nhật sau khi nhóm bổ sung file. |

---

## 2. Lộ trình thực hiện theo 4 Cột mốc (Milestones)

Mỗi Milestone chỉ được bắt đầu sau khi chốt các điểm chưa chắc chắn liên quan và chỉ khép lại khi vượt qua bộ kiểm tra bắt buộc trong [RULES.md](RULES.md).

```mermaid
flowchart LR
  M1["Milestone 1 (Phase 1–2)<br/>Nhận diện Navy Blue, Ảnh WebP,<br/>Splash Intro & Trang chủ Hệ sinh thái"] --> M2["Milestone 2 (Phase 3–4)<br/>Storage v2, Bánh xe Plutchik 8x3,<br/>4 Bài tập CBT & 12 Bẫy 4 Tab"]
  M2 --> M3["Milestone 3 (Phase 5–6)<br/>Tab Trải nghiệm (Tô màu 9:16 + Mầm cây)<br/>& Nhật ký Thống kê + Xuất PDF"]
  M3 --> M4["Milestone 4 (Chốt thi)<br/>Dữ liệu Demo 7 ngày, Bảo mật & Từ cấm,<br/>QA Mobile/Desktop & Deploy Production"]
```

### Milestone 1 — Nhận diện Thương hiệu, Trang chủ Hệ sinh thái & Thông tin thật (`Phase 1–2`)
- **Mục tiêu**: Lột xác diện mạo web khớp 100% với cuốn sổ tay vật lý, kết nối đủ 3 trụ cột hệ sinh thái và cập nhật thông tin ULIS thật.
- **Đầu việc chi tiết**:
  1. Tối ưu tài nguyên ảnh từ `docs/` sang định dạng `.webp` gọn nhẹ (`<= 250 KB/ảnh`) đặt trong `src/assets/brand/` (cấm nhúng file gốc 15–19 MB).
  2. Chuyển bảng màu trong `src/styles/tokens.css` sang hệ **Navy Blue** (`#111D67`, `#1E32B1`, `#2344DC`, `#3357C2`, `#4C7CDC`) kết hợp nền đêm `bg-night-sea` + bề mặt thẻ đọc trắng sạch `#FFFFFF` đảm bảo độ tương phản **WCAG AA >= 4.5:1**.
  3. Tạo `SplashIntro` (*"Họa nên bản sắc - Tô sắc tâm hồn"*, trái tim phát sáng, nút `Skip` + `Khám phá Họa ↓`, hiện 1 lần/phiên qua `sessionStorage`).
  4. Cập nhật `AppLayout`: logo `[Họa] ava.png`, thêm mục **`Trải nghiệm`** (`/trai-nghiem`) ngay **bên phải `Bài tập`**, và widget mini **Mầm cây (`💧`)** ở góc Header.
  5. Cập nhật `HomePage`: Text mới + 3 thẻ Hệ sinh thái (Sổ tay vật lý → `/huong-dan`, Web App → `/check-in`, Fanpage → `https://web.facebook.com/profile.php?id=61594460310671`) + **Bức Tường Màu Cảm Xúc Ẩn Danh (`ULIS Peer Color Mosaic`)** cho phép di chuột xem lời nhắn, thả `"Gửi một cái ôm 🤍"` và góp ô màu mới lưu cục bộ.
  6. Cập nhật trang Hỗ trợ (`/ho-tro`) bằng thông tin thật của **Trung tâm UPC — Phòng 400, Giảng đường B2, ULIS (`Upc.tlgd.ulis@gmail.com`)** và cập nhật trang Hướng dẫn (`/huong-dan`) theo đúng 4 phần sổ tay + cơ sở khoa học CBT (*Trang hướng dẫn.pdf*).
- **Tiêu chí nghiệm thu (DoD)**: Giao diện khớp bộ nhận diện sổ tay trên Desktop (`1280px`) & Mobile (`375px`), 0 cảnh báo tương phản/lỗi console, deploy xanh trên `https://ulis-pi.vercel.app`.

### Milestone 2 — Schema v2, Check-in Plutchik 8×3 & Nâng cấp 4 Bài tập CBT (`Phase 3–4`)
- **Mục tiêu**: Nâng cấp lõi chuyên môn CBT theo đúng đặc tả 8 nhánh Plutchik × 3 cường độ, 12 sai lệch nhận thức 4 nhóm và giảm áp lực khi viết.
- **Đầu việc chi tiết**:
  1. Thiết kế `HoaStorageState` `version: 2` (`domain.ts`) kèm hàm `migrateStorageState()` chuyển đổi an toàn dữ liệu check-in cũ (`v1`) sang `v2` (không làm mất nhật ký cũ).
  2. Xây dựng **Bánh xe Cảm xúc Plutchik SVG 8 nhánh × 3 tầng cường độ** (Level 1 Nhẹ → Level 2 Vừa → Level 3 Mạnh) hỗ trợ 2 cách chạm (trực tiếp trên cánh hoa SVG + bảng nút bên dưới), **Dyads Auto-Detection** cho 8 cặp cảm xúc liền kề, và Trigger Chips để **auto-fill** sang Bài tập.
  3. Chia `/bai-tap` thành **Khu vực 1: Thực hành nhanh (~30s–1m)** và **Khu vực 2: Thực hành sâu (~4–8m)** + khối tra cứu **12 Kiểu sai lệch nhận thức** 4 tab ở cuối trang (gắn đúng số trang tham chiếu `tr.6–52`).
  4. Bổ sung **13 Context Chips ULIS** + **11 Thought Starter Chips** + **Canvas vẽ lại cảm xúc** (`PointerEvents` chuột & cảm ứng) cho Nhánh B *"Cảm xúc khác"*.
  5. Gom 12 bẫy vào **4 Tab × 3 Thẻ rút gọn** (Collapsed + nút `?` xem mô tả/câu hỏi may đo) + **Wizard phân nhánh 2 nấc** cho lựa chọn *"Mình chưa chắc"*.
  6. Bổ sung **Gợi ý theo cụm từ cục bộ (`keywordMatcher.ts`, không dùng AI)** ở Bước 3, **3 Khung gợi ý phản biện** ở Bước 4, và **Visual Tone Shift** sang xanh xô thơm (`#8A9A86`) + **15 sắc thái cảm xúc mới** (4 nhóm, chọn tối đa 2 + ô tự do) ở Bước 5.
- **Tiêu chí nghiệm thu (DoD)**: Unit test chứng minh `migrateStorageState` (`v1 -> v2`), logic 8×3 Plutchik & 8 cặp Dyads, `keywordMatcher`, Wizard 2 nấc và đủ flow 4 bài tập pass 100%.

### Milestone 3 — Tab mới "Trải nghiệm" & Nhật ký Thống kê / Xuất PDF (`Phase 5–6`)
- **Mục tiêu**: Hoàn thiện vòng lặp tạo động lực hằng ngày (Art Therapy + Mood Garden) và cung cấp số liệu định lượng giảm căng thẳng trong Nhật ký.
- **Đầu việc chi tiết**:
  1. Tạo trang **`/trai-nghiem`** gồm 3 không gian (kết hợp `WEB HỌA.docx` và 3 ảnh `Trang trải nghiệm`):
     - **Tô Màu Cảm Xúc Hôm Nay**: Mẫu *Bông hoa 8 cánh Plutchik*, *Mầm cây vươn mây*, *Dải thiên hà & Mặt trăng*, cộng mẫu từ bản giấy (*Bánh xe 6 lát tự đặt tên* & *Khuôn mặt Gam màu Cảm xúc trong tôi*); bảng 8 màu Plutchik, Tap-to-Fill lan màu, xuất ảnh **9:16** (`1080×1920`) có nút **Tải hình nền PNG** & **Lưu vào Sổ tay Web**.
     - **Khu Vườn Mầm Cây Tâm Trí**: Logic tích lũy **Giọt nước `💧`** sau mỗi Check-in / Bài tập / Tô màu; 3 cấp độ sinh trưởng SVG (Ngày 1–2 nhú mầm → Ngày 3–5 vươn lá → Ngày 7+ nở Bông hoa Plutchik tổng hợp màu sắc cả tuần); chạm chậu cây bật bounce animation + lời thoại động viên.
     - *(Đã chốt 2A)* **Xé nháp nỗi sợ**: Viết nỗi bận tâm → bấm nút xé/thả trôi kèm animation nhẹ nhàng (+1 giọt nước, không lưu vết nặng lòng).
  2. Nâng cấp **`/nhat-ky`** với 4 module phân tích:
     - **Chỉ số Hạ Nhiệt Căng Thẳng (`Stress Reduction Delta`)**: % giảm căng thẳng trung bình + biểu đồ cột sóng đôi SVG (Trước vs Sau).
     - **Thống kê Cảm xúc Plutchik & Top 3 Bẫy Tư Duy Thường Gặp** (🥇 #1, 🥈 #2, 🥉 #3).
     - **Thẻ Thư Tóm Tắt Tuần (`Weekly Insight Letter`)** tổng hợp số bài tập, giọt nước và câu cân bằng hay dùng.
     - **Bảng 31 ngày tô màu cảm xúc trong tháng** (đồng bộ tr.62–67 sổ tay giấy) + nút **Đóng gói nhật ký tháng thành PDF** (`window.print()` + CSS `@media print` sổ in).
- **Tiêu chí nghiệm thu (DoD)**: Test kiểm chứng tính toán Delta %, xếp hạng Top 3 bẫy, logic giọt nước/nở hoa, hiển thị đúng lịch sử tranh tô màu và in thử bản Print-to-PDF không vỡ khung.

### Milestone 4 — Dữ liệu Demo Sân khấu, Soát An toàn & Chốt đi thi
- **Mục tiêu**: Đảm bảo trình diễn Chung kết ULIS Hackathon 2026 mượt mà trong 3 phút, 0 lỗi vặt trên máy chiếu và điện thoại ban giám khảo.
- **Đầu việc chi tiết**:
  1. Bổ sung công cụ **Nạp dữ liệu demo 7 ngày mẫu** *(đã chốt 4A)* để trình diễn ngay biểu đồ giảm căng thẳng, lịch 31 ngày, Top 3 bẫy và Mầm cây nở hoa ngày 7 mà không cần gõ tay trên sân khấu.
  2. Rà soát tự động toàn bộ kho chữ VI/EN bằng unit test chống từ cấm (`AI`, `thông minh`, `chữa khỏi`, `bệnh nhân`, `chẩn đoán`, `điều trị`).
  3. Kiểm thử E2E trên trình duyệt thật ở 2 độ phân giải (`1280×800` & `375×812`), kiểm tra chế độ `npm run preview` offline phòng hội trường mất mạng.
  4. Chốt Production deploy trên `https://ulis-pi.vercel.app`.

---

## 3. Các quyết định kiến trúc ĐÃ CHỐT trước Phase 1

1. **Cách bố trí Mobile Nav khi thêm tab `Trải nghiệm` (6 mục chính) — `Đã chốt 1A`**: Giữ đủ **6 tab ngang thu gọn** trên thanh đáy mobile `375px` (`Trang chủ`, `Check-in`, `Bài tập`, `Trải nghiệm`, `Tham vấn`, `Nhật ký`), giữ vùng chạm tối thiểu `>= 44px` cao.
2. **Mục `Xé nháp nỗi sợ` — `Đã chốt 2A`**: Thêm hoạt động mini *"Xé nháp nỗi sợ"* làm mục thứ 3 trong tab `Trải nghiệm` bên cạnh *Tô màu* và *Mầm cây* (viết nhanh → animation xé/thả trôi + `+1` giọt nước `💧`, không lưu vết nặng lòng).
3. **Mẫu tô màu trong `Trải nghiệm` — `Đã chốt 3A`**: Gộp đủ **5 mẫu** — 3 mẫu trong `WEB HỌA.docx` (*Bông hoa 8 cánh Plutchik*, *Mầm cây vươn mây*, *Dải thiên hà & Mặt trăng*) + 2 mẫu từ ảnh *Trang trải nghiệm* (*Bánh xe 6 lát tự đặt tên* & *Khuôn mặt Gam màu Cảm xúc trong tôi*).
4. **Nút "Nạp dữ liệu demo 7 ngày" — `Đã chốt 4A`**: Có — đặt gọn ở cuối/mục quản lý dữ liệu của Nhật ký để trình diễn nhanh trên sân khấu Hackathon.
5. **Bản tiếng Anh (`EN`) — `Đã chốt 5A`**: Trong lúc tạm gác [SỔ TAY (TIẾNG ANH).docx](S%E1%BB%94%20TAY%20%28TI%E1%BA%BENG%20ANH%29.docx), tạm dịch gọn sạch các nhãn mới sang tiếng Anh (`status: 'draft-needs-review'`) để nút `EN` luôn hoạt động không lỗi và khớp kiểm thử song ngữ.

---

## 4. Nguồn Repo Mã nguồn mở GitHub Tham khảo (Đã kiểm tra)

> **Lưu ý pháp lý (xem chi tiết tại [RULES.md](RULES.md))**: Chỉ tham khảo kiến trúc UX, cấu trúc dữ liệu và thuật toán hình học từ các repo dưới đây; **chỉ cân nhắc dùng lại đoạn nhỏ đối với repo có giấy phép mở như MIT**, tuyệt đối **không copy-paste mã nguồn từ repo GPL hoặc không khai báo License**.

| Hạng mục Họa v2 | Repository GitHub | Stack & License | Điểm đáng học cho Họa |
|---|---|---|---|
| Quy trình CBT & 12 bẫy tư duy | [Flaque/quirk](https://github.com/Flaque/quirk) | React Native, TypeScript • **GPL** *(chỉ xem UX, không copy code)* | Cách thiết kế luồng Thought Record từng màn ngắn, viết mô tả bẫy tư duy đời thường kèm câu hỏi kiểm chứng và lưu cục bộ ưu tiên quyền riêng tư. |
| Bánh xe Cảm xúc Plutchik (Hình học & Dyads) | [alfonsosemeraro/pyplutchik](https://github.com/alfonsosemeraro/pyplutchik) | Python • *(Không có License chuẩn — chỉ tham khảo công thức toán)* | Toán học tính tọa độ cánh hoa 8 hướng × 3 tầng cường độ và cách biểu diễn cảm xúc pha trộn Primary/Secondary Dyads để chuyển sang SVG React. |
| State Machine Bánh xe Cảm xúc | [BrooklinJazz/emotion-wheel](https://github.com/BrooklinJazz/emotion-wheel) | React, TypeScript, XState • *(Chưa rõ License — chỉ xem ý tưởng)* | Tổ chức state chuyển tầng (Nhóm chính → Từ cụ thể → Ghi nhận) rõ ràng, tránh lỗi đè state khi chọn nhiều bước. |
| Giao diện chọn từ vựng cảm xúc | [D3W10/Emotion-Wheel](https://github.com/D3W10/Emotion-Wheel) | Next.js, React, TypeScript, Tailwind CSS • **MPL-2.0** | Thiết kế UI chọn từ vựng cảm xúc phân lớp bằng Tailwind CSS gọn mắt trên di động. |
| Tô màu SVG Tap-to-Fill & Tải ảnh | [RyanDool/react-coloring-book](https://github.com/RyanDool/react-coloring-book) | React, SVG • *(Chưa rõ License — chỉ xem kiến trúc)* | Cách gắn `onClick` vào từng `<path>` SVG theo ID vùng tô, đổi state màu, Reset và xuất ảnh từ SVG. |
| Tô màu Canvas & Touch/Stylus Offline | [darkzOGx/open-coloring-book](https://github.com/darkzOGx/open-coloring-book) | JavaScript, Canvas, PWA • *(Kiểm tra repo license trước khi dùng)* | Hỗ trợ thao tác ngón tay/chuột trên Canvas, tô giữ trong nét (clip path) và chạy mượt dạng offline-first. |
| Mầm cây ảo theo chuỗi ngày (`Mood Garden`) | [nocheerleader/gitgotchi](https://github.com/nocheerleader/gitgotchi) | React 18, TypeScript, Tailwind CSS, Vite • **MIT License** | Trùng 100% stack với Họa; tham khảo cách chia trạng thái tiến hóa SVG của cây theo chuỗi ngày/điểm tích lũy. |
| Nhật ký tâm trạng client-only | [zorapeteri/mood-tracker](https://github.com/zorapeteri/mood-tracker) & [Sani-Mohibur/mental-health-tracker](https://github.com/Sani-Mohibur/mental-health-tracker) | React, TypeScript, Vite, Tailwind CSS • **MIT License** | Cấu trúc lưu `localStorage`, lọc theo tháng và hiển thị thống kê trực quan hoàn toàn trên trình duyệt. |
