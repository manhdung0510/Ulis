# Sổ tay lệnh CLI tự thao tác (Windows PowerShell)

Tài liệu này gom toàn bộ các lệnh dòng lệnh (CLI) cần thiết để bạn tự chạy kiểm tra, lưu Git, theo dõi và deploy dự án **Họa** lên **Vercel** từ thư mục `C:\Ulis`.

- **Link Production chính thức (Vercel):** https://ulis-pi.vercel.app
- **Link dự phòng (GitHub Pages):** https://manhdung0510.github.io/Ulis/

> **Lưu ý PowerShell 5.1 trên Windows**: Không dùng `&&` để nối lệnh. Hãy chạy **mỗi dòng một lần**, hoặc nối các lệnh bằng dấu `;`.

---

## 1. Quy trình cập nhật & tự động deploy (dùng hằng ngày)

Vercel đã nối trực tiếp với nhánh `main` của `manhdung0510/Ulis`, đồng thời `.gitignore` đã chặn sẵn `node_modules/` và `.vercel`. Mỗi khi có thay đổi mới, bạn chạy lần lượt:

```powershell
cd C:\Ulis                               # Di chuyển vào thư mục gốc dự án
npm test                                 # Chạy bộ kiểm thử tự động (Vitest)
npm run lint                             # Kiểm tra lỗi cú pháp & quy chuẩn ESLint
npm run build                            # Kiểm tra kiểu TypeScript (tsc --noEmit) + đóng gói thử vào dist/

git status --short                       # Kiểm tra nhanh danh sách tệp vừa thêm/sửa/xóa
git add src docs/*.md vercel.json .gitignore README.md AGENTS.md  # Chỉ stage mã nguồn & tài liệu nhẹ (KHÔNG add file PDF/PNG thô > 5 MB trong docs/)
git commit -m "feat: mo ta thay doi"     # Lưu lại một mốc thay đổi với mô tả ngắn gọn
git push origin main                     # Đẩy lên GitHub -> Vercel tự động build và cập nhật ulis-pi.vercel.app
```

---

## 2. Bộ lệnh kiểm tra & xử lý nhanh hôm đi thi

Dùng để kiểm tra trạng thái bản live ngay trên Terminal, deploy nóng trước giờ thuyết trình, quay xe nếu gặp lỗi hoặc chạy offline phòng mất Wi-Fi:

```powershell
# --- Theo dõi trạng thái & soi lỗi trên Vercel ---
vercel ls                                # Xem danh sách các lần deploy gần đây (trạng thái Ready / Error, URL)
vercel inspect https://ulis-pi.vercel.app # Xem chi tiết cấu hình & thông tin bản Production đang chạy
vercel logs --deployment <url-deploy>    # Xem log build/runtime nếu một bản deploy gặp sự cố

# --- Deploy trực tiếp từ máy (không cần đợi GitHub trigger) ---
vercel                                   # Tạo một link Preview nháp để kiểm tra trước khi đưa lên bản chính
vercel --prod                            # Đẩy thẳng code hiện tại trên máy lên link chính ulis-pi.vercel.app
vercel --prod --force                    # Ép Vercel build lại sạch từ đầu (bỏ qua build cache cũ)

# --- Quay lại bản ổn định cũ trong vài giây nếu bản mới gặp sự cố ---
vercel rollback <url-hoac-id>            # Trả Production về ngay bản deploy ổn định trước đó

# --- Chạy dự phòng offline trên laptop (nếu hội trường mất mạng) ---
npm run build                            # Đóng gói bản mới nhất vào thư mục dist/
npm run preview                          # Mở web chạy cục bộ từ dist/ (font chữ & dữ liệu đã đóng gói sẵn)
```

---

## 3. Lệnh chạy thử lúc phát triển, kiểm tra & xem bảng Sức khỏe Hệ thống

```powershell
cd C:\Ulis                               # Di chuyển vào thư mục gốc dự án
npm run dev                              # Chạy server phát triển ở máy cá nhân (thường tại http://localhost:5173)
npx tsc --noEmit                         # Chỉ kiểm tra lỗi kiểu TypeScript (không xuất tệp ra dist/)
npm run qa:gate                          # Chạy đủ 4 cổng kiểm tra (test, lint, tsc, build) và tự cập nhật hoa-status.html
npm run status:sync                      # Quét lại nhanh tệp nguồn/từ cấm/ảnh WebP/Git và làm mới hoa-status.html
start hoa-status.html                    # Mở bảng theo dõi sức khỏe & tiến độ chỉ-xem (nhấn F5 trên trình duyệt để cập nhật)
```

---

## 4. Thiết lập trên máy tính mới (chỉ làm 1 lần trên mỗi máy)

Nếu chuyển sang laptop khác của thành viên nhóm (cài sẵn Node.js >= 20 và `npm i -g vercel`):

```powershell
cd C:\Ulis                               # Di chuyển vào thư mục dự án
vercel login                             # Mở trình duyệt để đăng nhập tài khoản Vercel
vercel whoami                            # Kiểm tra đang đăng nhập đúng tài khoản/team chưa
vercel link                              # Liên kết thư mục với project "ulis" (tạo .vercel/, đã được .gitignore bỏ qua)
vercel project inspect --non-interactive # Xác nhận lại thư mục đang trỏ đúng project và team
```

---

## 5. Checklist 5 lệnh tủ trước giờ lên sân khấu

```powershell
cd C:\Ulis
npm test
npm run build
git push origin main
vercel ls
```

*(Nếu hội trường mất mạng ngay lúc thuyết trình, chạy thêm `npm run preview` để trình diễn bản đóng gói offline từ `dist/`.)*
