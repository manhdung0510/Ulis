# Sổ tay lệnh CLI tự thao tác (Windows PowerShell)

Tài liệu này gom các lệnh dòng lệnh (CLI) cơ bản để bạn tự chạy kiểm tra, lưu Git và deploy dự án **Họa** lên **Vercel** từ thư mục `C:\Ulis` mà không cần nhờ người khác thao tác hộ.

> **Lưu ý PowerShell 5.1 trên Windows**: Không dùng `&&` để nối lệnh. Hãy chạy **mỗi dòng một lần**, hoặc nối bằng dấu `;`.

---

## 1. Di chuyển vào thư mục dự án

```powershell
cd C:\Ulis
```

---

## 2. Chạy thử & kiểm tra chất lượng trước khi đẩy code

```powershell
npm run dev          # Chạy web ở máy cá nhân (thường tại http://localhost:5173)
npm test             # Chạy bộ test tự động Vitest
npm run lint         # Kiểm tra lỗi cú pháp / quy chuẩn ESLint
npx tsc --noEmit     # Kiểm tra kiểu TypeScript (không xuất file)
npm run build        # Chạy tsc --noEmit + đóng gói bản chạy thật vào dist/
npm run preview      # Xem thử bản đã đóng gói trong dist/ ngay trên máy (kể cả offline)
```

---

## 3. Thiết lập Vercel lần đầu (chỉ làm 1 lần trên máy)

Máy đã cài sẵn `vercel` CLI (`65.9.0`). Bạn chạy lần lượt 3 lệnh sau:

```powershell
vercel login         # Mở trình duyệt để đăng nhập tài khoản Vercel
vercel whoami        # Kiểm tra bạn đang đăng nhập đúng tài khoản/team chưa
vercel link          # Liên kết C:\Ulis với project trên Vercel (tạo .vercel/, đã được .gitignore bỏ qua)
```

Kiểm tra nhanh thư mục hiện tại đang liên kết đúng project chưa:

```powershell
vercel project inspect --non-interactive
```

---

## 4. Deploy & quản lý bản dựng trên Vercel

### Nếu đã bật Vercel Git Integration (khuyên dùng)
- Chỉ cần chạy quy trình Git ở **Mục 5** (`git push origin main`), Vercel sẽ tự động lấy code mới về build và cập nhật link Production.

### Nếu muốn tự tay deploy / kiểm tra ngay bằng CLI
```powershell
vercel                    # Deploy bản Preview (link nháp để kiểm tra trước)
vercel --prod             # Deploy trực tiếp lên link Production chính thức
vercel --prod --force     # Deploy Production và build lại từ đầu (bỏ qua cache cũ)
```

### Theo dõi, xem log và quay lại bản cũ
```powershell
vercel ls                         # Xem danh sách các lần deploy gần đây
vercel inspect <url-deploy>       # Xem thông tin chi tiết một lần deploy
vercel logs --deployment <url>    # Xem log của bản deploy
vercel rollback <url-hoac-id>     # Quay lại bản deploy trước đó nếu bản mới gặp sự cố
```

---

## 5. Lưu thay đổi & đẩy code lên GitHub

```powershell
git status --short
```

Chỉ thêm các tệp hợp lệ đã sửa (tuyệt đối **không** stage cache trong `node_modules/.vite/` hay `node_modules/.package-lock.json`):

```powershell
git add src docs vercel.json .gitignore README.md AGENTS.md
git commit -m "mo ta ngan gon thay doi"
git push origin main
```

Sau khi `git push origin main`:
- **Vercel** (nếu đã nối Git Integration tới repo `manhdung0510/Ulis`) sẽ tự động build và phát hành bản mới.
- **GitHub Pages** (nếu vẫn giữ workflow `.github/workflows/deploy.yml`) cũng chạy bản dự phòng tại `https://manhdung0510.github.io/Ulis/`.
