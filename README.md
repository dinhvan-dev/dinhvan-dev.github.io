# Đặng Đình Văn — Java Backend Portfolio
Bản xem thử V7: nối chính xác hai icon DB, nhãn ở trên, đường chuyển dữ liệu thẳng không mũi tên, hiệu ứng tia sáng chuyển dữ liệu, hover kỹ năng và các bước, hiệu ứng Current Focus, hiệu ứng hover và chữ xuất hiện theo dòng, dự án kể theo ngôi thứ nhất, một trang, tiếng Anh mặc định, chuyển EN/VI. Chưa công khai.

## Chạy trên máy (Windows / PowerShell)
Giải nén, mở terminal tại thư mục có package.json:
```
npm ci
npm run dev
```
Mở URL Vite hiển thị. Yêu cầu Node.js 22.12+ hoặc 24.

## Kiểm tra bản build
```
npm run build
npm run preview
```

## Tùy chỉnh
- Nội dung tiếng Anh và Việt trong src/main.jsx (translations).
- Màu sắc, bố cục trong src/style.css.
- Email và GitHub ở emailAddress, github. Xác nhận email công khai trước khi xuất bản.
- CV chưa gắn PDF. Khi chọn bản CV công khai, thêm vào public/ rồi đặt liên kết đến tệp đó.
- Xác nhận lại học vấn, phạm vi từng phần việc và kết quả kiểm thử trước khi xuất bản. Không tải mã nguồn ASM, dữ liệu khách, file .env hoặc bản sao lưu DB lên website.
- Case study Resort dựa vào tài liệu dự án; đây là kết quả kiểm thử được ghi nhận ngày 13/12/2026, không được chạy lại độc lập trong lần tạo portfolio này.
- Tham khảo kỹ thuật (không cần đưa link repo chứa backup vào portfolio): https://github.com/dinhvan-dev/Do_An_HotelHub.PSM/blob/main/docs/assistant/07-testing.md

## GitHub Pages (khi bạn duyệt bản xem thử)
1. Tạo repo public dinhvan-dev.github.io bằng tài khoản của bạn.
2. Push mã nguồn (không đưa node_modules, dist, secrets).
3. Settings → Pages → Source: GitHub Actions.
4. Actions → Deploy portfolio to GitHub Pages → Run workflow.
   Workflow ban đầu chạy thủ công, không tự public khi push.
5. Sau khi deploy, kiểm tra trang trên điện thoại; thêm URL Pages vào mục Website của GitHub profile.
Nguồn: https://vite.dev/guide/static-deploy.html#github-pages
