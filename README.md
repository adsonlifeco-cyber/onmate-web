# ONMATE website và CMS

Website: https://onmate.vn · Trang quản trị: https://onmate.vn/admin/

Kho riêng tư: https://github.com/adsonlifeco-cyber/onmate-web

## Viết bài, không cần sửa code

1. Mở trang quản trị, đăng nhập GitHub bằng tài khoản `adsonlifeco-cyber`.
2. Chọn **Bài viết → Tạo bài**. Điền tiêu đề, chuyên mục, ngày đăng, tóm tắt và nội dung. Ảnh có thể tải từ máy; nếu để trống, website dùng minh họa có sẵn.
3. Dùng **Heading 2** cho các mục chính. Website tự tạo mục lục. Hỗ trợ chữ đậm, danh sách, liên kết, bảng, ảnh.
4. Lưu bản nháp. CMS tạo nhánh và pull request trong GitHub; Cloudflare xây bản xem trước. Kiểm tra nội dung trước khi chuyển sang trạng thái sẵn sàng và **Công bố**.
5. Khi công bố, nội dung được hợp nhất vào `main`; Cloudflare tự kiểm thử, build và cập nhật website. Chờ deployment báo thành công rồi mở trang bài viết.

**Chuyên mục** cho phép thêm tên nhóm và liên kết dịch vụ mặc định. Công bố chuyên mục mới trước khi chọn nó cho bài viết. Nút **Tạm ẩn bài khỏi website** gỡ bài khỏi trang công khai ở lần build tiếp theo. Đây khác với trạng thái bản nháp đang soạn trong CMS.

**Xoá bài viết:** vào **Bài viết**, mở bài muốn xoá, chọn **Xoá mục đã được công bố này** rồi xác nhận. Bài đã công bố sẽ được xoá khỏi GitHub `main` ngay; Cloudflare tự deploy để gỡ trang bài, mục trong Blog, sitemap và thẻ nổi bật tương ứng trên trang chủ. Không cần công bố thêm một lần. Với bài đang sửa nháp, nút xoá có thể chỉ bỏ thay đổi chưa công bố; quay về bản đã công bố để xoá bài gốc. Có thể khôi phục nội dung qua lịch sử Git. Nếu chỉ cần ẩn tạm, dùng công tắc **Tạm ẩn bài khỏi website**.

CMS quản lý Blog, Chuyên mục và mã theo dõi toàn website. Giao diện, trang chủ, dịch vụ, menu và tính năng cần sửa mã nguồn bên dưới.

## Cài Meta Pixel, Google Tag Manager và Analytics trong Admin

1. Vào **Cấu hình website → Mã theo dõi — Head & Footer**.
2. Dán toàn bộ đoạn mã HTML do nền tảng cung cấp, giữ nguyên các thẻ `<script>`, `<noscript>` hoặc `<meta>`.
3. Bật **Bật mã theo dõi trên website**. Chọn **Lưu**, chuyển trạng thái sang **Sẵn sàng**, rồi **Công bố**. Chỉ lưu bản nháp sẽ chưa thay đổi website thật.
4. Cloudflare tự build sau khi cấu hình được hợp nhất vào `main`. Khi deployment thành công, tải lại onmate.vn và kiểm tra bằng công cụ chẩn đoán của nền tảng theo dõi bạn sử dụng.

| Ô cấu hình | Nội dung phù hợp | Vị trí chèn |
| --- | --- | --- |
| Mã trong Head | Meta Pixel, mã Google Analytics/gtag, phần script của GTM, thẻ meta xác minh | Trước `</head>` |
| Mã ngay đầu Body | Phần `<noscript>` của GTM | Ngay sau `<body>` |
| Mã cuối trang — Footer | Widget chat hoặc mã yêu cầu đặt cuối trang | Trước `</body>` |

Nếu đã cài Pixel/Analytics bằng GTM, không dán lại cùng mã trực tiếp để tránh ghi nhận hai lần. Có thể dán nhiều đoạn mã nối tiếp trong mỗi ô, tối đa 64 KiB/ô. Tắt công tắc rồi công bố để ngừng toàn bộ mã mà vẫn giữ nội dung đã nhập; xóa nội dung một ô rồi công bố để gỡ riêng đoạn đó.

Mã được chèn vào tất cả trang công khai, gồm trang chủ, dịch vụ, Blog và trang 404; không chèn vào Admin/OAuth. Bản local và bản xem trước theo nhánh không chạy mã theo dõi. Cấu hình ban đầu để trống và tắt, chờ mã thực tế của bạn. Chỉ đặt mã nhúng công khai tại đây, không đặt access token hoặc client secret.

Không cần tải một bản website lên thủ công sau khi công bố trong Admin. Bài viết, ảnh và cấu hình đều được CMS lưu vào GitHub; Cloudflare tự deploy. Cấu hình này dùng cùng quy trình nháp/công bố với bài viết.

## Sơ đồ hệ thống

```mermaid
flowchart LR
  Editor[Người viết bài] --> CMS[Decap CMS /admin]
  CMS --> Auth[Pages Functions /auth]
  Auth --> GitHub[GitHub OAuth]
  CMS --> Content[Bài viết, ảnh và cấu hình tracking trong GitHub]
  Dev[Sửa code trên máy] --> Repo[Kho onmate-web]
  Content --> Repo
  Repo --> Checks[Cloudflare chạy test và build]
  Checks --> Preview[Bản xem trước theo nhánh]
  Checks --> Main[Nhánh main]
  Main --> Website[Cloudflare Pages: onmate.vn]
  Website --> Form[Form liên hệ hiện có]
  Form --> Sheets[Google Apps Script và Sheets]
```

## Sửa web trên máy

Nguồn chính là thư mục `onmate-cms`, không phải `dist` hay bản đóng gói `cloudflare-pages/site` cũ.

Cần Node.js 24 và Git. Trên máy hiện tại, mở PowerShell tại `D:\web-pow-ai-agent-main - GPT\onmate-cms`. Lần đầu trên máy khác: clone repo riêng tư rồi chạy `npm ci`. Các lần sau luôn kéo nội dung mới do CMS tạo trước khi sửa:

```sh
git switch main
git pull --ff-only
git switch -c sua-web
npm run dev
```

Mở http://127.0.0.1:4187 và http://127.0.0.1:4187/admin/. CMS local chỉ sửa các file trên máy, không cần GitHub đăng nhập. Giữ terminal mở, kết thúc bằng Ctrl+C. Không đưa máy chủ local ra Internet.

- `site/`: giao diện và tài nguyên các trang hiện có; ảnh tải lên ở `site/uploads/`.
- `content/posts/`: bài viết JSON; tên file chính là slug URL, giữ nguyên khi chỉ đổi tiêu đề.
- `content/categories/`: chuyên mục JSON.
- `content/settings/tracking.json`: mã Head, đầu Body, Footer và công tắc bật/tắt do Admin quản lý.
- `scripts/pages/blog*.mjs`: giao diện Blog; `scripts/onmate-inner-skin.mjs`: lớp giao diện trang trong.
- `admin/`: cấu hình và giao diện quản trị.
- `functions/`: đăng nhập OAuth, kiểm tra tài khoản và quyền ghi repo.
- `build/`: bản xuất tự sinh, không sửa và không đưa vào Git.

## Kiểm tra và đưa phiên bản mới lên

```sh
npm test
npm run build
npm run check
git add .
git commit -m "Mô tả thay đổi"
git push -u origin sua-web
```

Cloudflare tạo bản xem trước cho nhánh. Kiểm tra rồi mở pull request vào `main` trên GitHub. Hợp nhất khi bản kiểm thử/build thành công. `main` là website thật; push/merge vào nhánh này sẽ tự deploy.

Cloudflare Pages project: `onmate-web`. Build command: `npm test && npm run build && npm run check`; output: `build`; root: thư mục gốc repo; Node 24. Build thất bại sẽ không thay thế phiên bản đang hoạt động.

Có thể deploy thủ công sau khi đăng nhập `npx wrangler login`: `npm run deploy:preview` hoặc `npm run deploy:production`. Dùng Git làm quy trình mặc định để mã nguồn và website cùng phiên bản.

## Quyền truy cập và khôi phục

Tài khoản được cấp quyền CMS: `adsonlifeco-cyber`. Để thêm biên tập viên: mời collaborator có quyền Write vào repo và thêm username vào `CMS_ALLOWED_USERS` trong `wrangler.jsonc`, sau đó deploy. Người viết bài không cần quyền quản trị Cloudflare.

OAuth app **ONMATE CMS** thuộc GitHub của bạn; callback cố định `https://onmate.vn/auth/callback`. `GITHUB_CLIENT_SECRET` được lưu dạng Secret trong Cloudflare, không có trong repo. Không chia sẻ secret qua chat. Khi phiên GitHub hết hạn, đăng nhập lại CMS.

Muốn quay về phiên bản cũ: chọn deployment production thành công trước đó trong Cloudflare → Rollback, rồi revert commit tương ứng trên GitHub để lần build tiếp theo không ghi đè lại. Mỗi lần sửa bài đều có lịch sử Git.

## Phạm vi kiểm tra

Build kiểm tra nội dung, đường dẫn ảnh, liên kết nội bộ, giới hạn Cloudflare và file riêng tư bị lẫn vào upload. Ngoài Blog, HTML chỉ được thay đổi phần chèn mã theo dõi và gỡ thẻ bài nổi bật không còn công khai trên trang chủ; nguồn `site/` luôn được giữ nguyên. Test kiểm tra Markdown, lọc mã độc, bài ẩn/chuyên mục, ký tự tiêu đề, bản xem trước Cloudflare và OAuth state, PKCE, cookie, allowlist, quyền repo. Các test tracking kiểm tra vị trí chèn, giữ nguyên mã, loại trừ Admin/OAuth/local/preview, bật/tắt và dữ liệu cấu hình lỗi.

Kiểm tra ngày 03/11/2026: 21 test đạt; 161 trang công khai; 8 bài cũ đã đối chiếu nội dung; đã thử tạo bài mới, ẩn bài và giữ bản dựng trước khi gặp nội dung lỗi. Đã đăng nhập CMS thực tế, lưu bản nháp và nhận bản xem trước từ GitHub/Cloudflare. CMS tự chuyển từ www hoặc pages.dev về onmate.vn để dùng đúng phiên đăng nhập.

Giới hạn đã biết: bản Decap được ghim phiên bản có 38 cảnh báo phụ thuộc npm (11 high), chủ yếu ở chuỗi phụ thuộc trình biên tập và công cụ phát triển. Chưa xử lý hết các cảnh báo upstream; Pages Functions OAuth không dùng các gói này. Kiểm tra `npm audit` khi nâng phiên bản, không tự dùng `npm audit fix --force`. Công cụ tự động trên Chrome chưa được quyền chọn file local; bước chọn file qua giao diện cần kiểm tra thủ công, còn nhánh nội dung và việc render ảnh đã được kiểm tra riêng.
