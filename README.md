# Họa — Nền tảng web bổ trợ sổ tay CBT dành cho sinh viên

**Họa** là sổ tay vật lý kết hợp nền tảng web tương tác, hỗ trợ sinh viên (15–24 tuổi) gọi tên cảm xúc, nhận diện sai lệch nhận thức và thực hành viết lại suy nghĩ cân bằng hơn dựa trên liệu pháp nhận thức – hành vi (CBT). Dự án của nhóm sinh viên Trường Đại học Ngoại ngữ – ĐHQGHN (ULIS), tham gia cuộc thi *Thắp lửa khởi nghiệp sáng tạo ULIS 2026* (Bảng B – Sản phẩm ứng dụng).

- **Website chính thức (Vercel):** https://ulis-pi.vercel.app
- **Bản dự phòng (GitHub Pages):** https://manhdung0510.github.io/Ulis/

> **Lưu ý về bản demo:** Phiên bản hiện tại chạy hoàn toàn cục bộ trên trình duyệt (`localStorage`, key `hoa-demo:v2` có tự động chuyển đổi từ dữ liệu `hoa-demo:v1`), không gửi dữ liệu người dùng ra máy chủ ngoài. Phần Cổng tham vấn ULIS và các ô màu cộng đồng khởi tạo là dữ liệu minh họa cục bộ.

---

## 1. Tính năng nổi bật của Họa v2

| Phân hệ / Đường dẫn | Mô tả chức năng chính |
|---|---|
| **Màn mở đầu (`SplashIntro`)** | Hiện 1 lần mỗi phiên (`sessionStorage`), tôn trọng `prefers-reduced-motion`, có nút `Bỏ qua` và `Khám phá Họa` |
| **Trang chủ (`/`)** | Giới thiệu 3 điểm chạm hệ sinh thái (Sổ tay vật lý — Web App — Fanpage Họa) và **Bức Tường Màu Cảm Xúc Ẩn Danh (ULIS Peer Color Mosaic)** cho phép xem lời cổ vũ, thả cái ôm và góp ô màu cục bộ |
| **Check-in (`/check-in`)** | **Bánh xe Plutchik 8 nhánh × 3 tầng cường độ** (SVG tương tác + bảng chọn nhanh), tự động nhận diện đủ **8 cặp cảm xúc đan xen (Dyads)**, thẻ yếu tố kích hoạt và tự điền bối cảnh sang bài tập |
| **Bài tập CBT (`/bai-tap`)** | Chia 2 khu vực **Thực hành nhanh (~1 phút)** và **Thực hành sâu (~5–8 phút)** gồm 4 bài tập (*Nhận diện cảm xúc* kèm canvas vẽ tay, *Nhận diện sai lệch nhận thức*, *Tái cấu trúc suy nghĩ*, *Nhật ký suy nghĩ*), bảng tra cứu **12 kiểu sai lệch nhận thức (4 nhóm tab)**, **Wizard 2 nấc "Mình chưa chắc"**, gợi ý từ khóa cục bộ (`src/utils/keywordMatcher.ts`), 3 khung gợi ý phản biện, hiệu ứng dịu mắt Tone Shift và 15 sắc thái cảm xúc sau bài tập |
| **Trải nghiệm (`/trai-nghiem`)** | **Tô màu cảm xúc** (5 mẫu phác thảo: *Bông hoa 8 cánh Plutchik*, *Mầm cây vươn mây*, *Dải thiên hà & Mặt trăng*, *Bánh xe 6 lát tự đặt tên*, *Gam màu Cảm xúc trong tôi* kèm cọ vẽ và xuất ảnh nền **9:16 PNG**), **Khu vườn Mầm cây** tích lũy giọt nước & phổ màu tuần, **Xé nháp nỗi sợ** không lưu nội dung tiêu cực |
| **Cổng tham vấn (`/tham-van`)** | Hỏi đáp ẩn danh theo chủ đề (mô phỏng phản hồi cục bộ), hồ sơ giảng viên minh họa và đặt lịch 1-1 xuất tệp lịch `.ics` |
| **Nhật ký (`/nhat-ky`)** | Chỉ số **Hạ nhiệt căng thẳng (Delta %)** + biểu đồ SVG Trước/Sau, **Top 3 bẫy tư duy**, **Thư tóm tắt tuần**, **Bảng 31 ngày tô màu**, thư viện tranh đã tô, **xuất PDF (`@media print`)** và công cụ nạp dữ liệu demo 7 ngày |
| **Hướng dẫn & Hỗ trợ (`/huong-dan`, `/ho-tro`)** | Cấu trúc 4 phần sổ tay vật lý, cơ sở khoa học CBT và thông tin liên hệ thật của **Trung tâm tư vấn và phát triển cá nhân UPC — Phòng 400, Giảng đường B2, ĐH Ngoại ngữ - ĐHQGHN** (`Upc.tlgd.ulis@gmail.com`) cùng tổng đài `115` / `111` |

---

## 2. Công nghệ & Kiến trúc mã nguồn

- **Frontend:** React 18, TypeScript (`strict`), Tailwind CSS v3 (bảng màu Navy Blue `#111D67`..`#4C7CDC` đạt chuẩn tương phản WCAG AA), React Router (`HashRouter`), i18next (song ngữ `VI / EN`), Vite 6.
- **Thư viện giao diện mở (Permissive License):** `lucide-react` (ISC), `perfect-freehand` (MIT), `canvas-confetti` (ISC), `@fontsource/be-vietnam-pro` & `@fontsource/lora` (nhúng sẵn offline).
- **Cấu trúc phân lớp rõ ràng:**
  - `src/content/{vi,en}/`: Toàn bộ 11 cặp tệp nội dung CBT, Plutchik, 12 bẫy, 5 mẫu tô màu, tham vấn, hỗ trợ, hướng dẫn.
  - `src/i18n/{vi,en}.ts`: Từ điển nhãn giao diện song ngữ đồng bộ 100% khóa.
  - `src/services/`: Tầng truy cập dữ liệu (`storage.ts` v2, `moodService.ts`, `journalService.ts`, `experienceService.ts`, `mosaicService.ts`, `consultService.ts`, `appointmentService.ts`, `demoSeedService.ts`).
  - `src/utils/`: Logic thuần (`plutchik.ts`, `keywordMatcher.ts`, `journalAnalytics.ts`, `exportArtworkPng.ts`, `ics.ts`, `date.ts`, `contrast.ts`, `safeConfetti.ts`).
  - `src/test/`: Bộ kiểm thử Vitest + Testing Library gồm **9 tệp / 40 test cases** (bao gồm kiểm thử chuyển đổi dữ liệu `v1 → v2`, quét từ cấm an toàn tâm lý và kiểm tra tương đương song ngữ `VI/EN`).

---

## 3. Chạy thử trên máy tính

Yêu cầu cài sẵn [Node.js](https://nodejs.org/) (phiên bản 20 trở lên). Mở terminal tại thư mục dự án và chạy:

```bash
npm install
npm run dev
```

Trình duyệt sẽ mở địa chỉ local (thường là `http://localhost:5173`).

### Tạo bản dựng dự phòng chạy offline (khi đi thi hoặc mất mạng)

Ứng dụng đã đóng gói sẵn phông chữ (`@fontsource/be-vietnam-pro` và `@fontsource/lora`), không gọi tài nguyên ngoài khi chạy:

```bash
npm run build
npm run preview
```

### Kiểm tra chất lượng mã nguồn

```bash
npm test             # 9 tệp test / 40 test cases (Vitest + Testing Library)
npm run lint         # ESLint (0 lỗi, 0 cảnh báo)
npx tsc --noEmit     # Kiểm tra kiểu TypeScript strict
npm run qa:gate      # Chạy đủ 4 cổng kiểm tra và đồng bộ hoa-status.html
```

---

## 4. Đưa lên đường link công khai (Deploy)

- Dự án cấu hình sẵn [vercel.json](vercel.json), đặt `base: './'` và dùng `HashRouter`, nên chạy ổn định trên cả tên miền gốc `/` của **Vercel** lẫn subpath `/Ulis/` của **GitHub Pages**.
- Xem bảng lệnh tự thao tác đầy đủ trong [docs/CLI_GUIDE.md](docs/CLI_GUIDE.md).

### Cách 1: Vercel (Khuyến nghị)
- **Link Production hiện tại:** https://ulis-pi.vercel.app
1. **Qua giao diện Web (tự động cập nhật khi push `main`)**: Vào Vercel chọn **Add New… → Project**, import repository `manhdung0510/Ulis`, đặt **Project Name** viết chữ thường (ví dụ `ulis` hoặc `ulis-hoa`) rồi bấm **Deploy** (Vercel tự đọc `vercel.json`: cài bằng `npm ci`, build `npm run build`, output `dist`).
2. **Hoặc qua Vercel CLI ngay trên máy**:
   ```powershell
   vercel login
   vercel link
   vercel --prod
   ```

### Cách 2: GitHub Pages (dự phòng)
1. Link GitHub Pages hiện có: https://manhdung0510.github.io/Ulis/
2. Mỗi lần commit và push lên nhánh `main`, workflow `.github/workflows/deploy.yml` chạy `npm ci`, kiểm tra kiểu, `npm run build` và cập nhật bản dự phòng.

---

## 5. Hướng dẫn cho thành viên không chuyên kỹ thuật

| Việc cần chỉnh | Mở tệp nào | Ghi chú |
|---|---|---|
| Sửa nội dung bài tập, câu phản hồi, giảng viên mẫu, thông tin hỗ trợ | Thư mục `src/content/vi/` và `src/content/en/` | Xem chi tiết trong [docs/CONTENT.md](docs/CONTENT.md) |
| Sửa nhãn nút, tiêu đề giao diện | `src/i18n/vi.ts` và `src/i18n/en.ts` | Giữ bộ khóa hai tệp khớp nhau (`npm test` sẽ tự kiểm tra) |
| Đổi bảng màu, phông chữ, bo góc, đổ bóng | `src/styles/tokens.css` | Sửa giá trị CSS variables ở đầu tệp |
| Thay hình minh họa từ sổ tay thật | `src/assets/illustrations/` và `src/components/illustration/Illustration.tsx` | Thêm ảnh vào `src/assets/illustrations/` rồi gắn vào `ILLUSTRATION_SOURCES` |
| Bật / tắt tính năng (Bài 4, đổi ngôn ngữ, nút Góp ý, trang Hỗ trợ) | `src/config/features.ts` | Đổi `true` / `false` |
| Gắn link Google Form Góp ý | `src/config/app.ts` | Điền URL vào `FEEDBACK_FORM_URL` (để `''` thì nút tự ẩn) |

---

## 6. Tài liệu kỹ thuật liên quan

- [AGENTS.md](AGENTS.md): Quy tắc làm việc chuẩn của dự án (hỏi lại khi chưa chắc 100%, báo cáo có bằng chứng, chỉ commit/push/deploy khi được yêu cầu).
- [docs/PROJECT_ROADMAP.md](docs/PROJECT_ROADMAP.md): Lộ trình nâng cấp toàn diện Họa v2 (4 Milestones) và danh sách repo tham khảo trên GitHub.
- [docs/RULES.md](docs/RULES.md): Bộ quy tắc kỷ luật kỹ thuật, an toàn tâm lý, ngân sách ảnh, bản quyền và kiểm soát Git cho dự án Họa.
- [docs/CLI_GUIDE.md](docs/CLI_GUIDE.md): Sổ tay lệnh CLI tự chạy kiểm tra, Git và deploy Vercel bằng PowerShell.
- [docs/CONTENT.md](docs/CONTENT.md): Bản đồ toàn bộ tệp nội dung và quy ước trạng thái (`placeholder` / `draft-needs-review` / `final`).
- [docs/HANDOFF.md](docs/HANDOFF.md): Mô tả các service trong `src/services/` và danh sách API cần có khi chuyển sang backend thật.
- [docs/DECISIONS.md](docs/DECISIONS.md): Nhật ký các quyết định thiết kế & kỹ thuật.
