# ONMATE website và CMS

Website: https://onmate.vn · Trang quản trị: https://onmate.vn/admin/

Kho riêng tư: https://github.com/adsonlifeco-cyber/onmate-web

**Trạng thái hiện tại (03/11/2026):** theo lựa chọn giữ Cloudflare Free, CMS dùng đăng nhập GitHub. Tài khoản/mật khẩu và bảng phân quyền đã có mã nguồn nhưng đang tắt bằng `CMS_ACCOUNTS_ENABLED=0`. Kiểm thử trên website phát hiện thao tác mật khẩu vượt CPU của gói Free; chưa bàn giao tính năng này để sử dụng chính thức. Không có nâng cấp trả phí.

## Viết bài, không cần sửa code

1. Mở trang quản trị, đăng nhập bằng **GitHub `adsonlifeco-cyber`**.
2. Chọn **Bài viết → Tạo bài**. Điền tiêu đề, chuyên mục, ngày đăng, tóm tắt và nội dung. Ảnh có thể tải từ máy; nếu để trống, website dùng minh họa có sẵn.
3. Dùng **Heading 2** cho các mục chính. Website tự tạo mục lục. Hỗ trợ chữ đậm, danh sách, liên kết, bảng, ảnh.
4. Chọn **Lưu** để tạo bản nháp và bản xem trước; chuyển trạng thái **Sẵn sàng**, rồi **Công bố**. Muốn giữ bài chưa công khai, bật **Tạm ẩn bài khỏi website** trước khi lưu.
5. Khi công bố, nội dung được hợp nhất vào `main`; Cloudflare tự kiểm thử, build và cập nhật website. Chờ deployment báo thành công rồi mở trang bài viết.

**Chuyên mục** cho phép thêm tên nhóm và liên kết dịch vụ mặc định. Công bố chuyên mục mới trước khi chọn nó cho bài viết. Nút **Tạm ẩn bài khỏi website** gỡ bài khỏi trang công khai ở lần build tiếp theo. Đây khác với trạng thái bản nháp đang soạn trong CMS.

**Xoá bài viết:** vào **Bài viết**, mở bài muốn xoá, chọn **Xoá mục đã được công bố này** rồi xác nhận. Bài đã công bố sẽ được xoá khỏi GitHub `main` ngay; Cloudflare tự deploy để gỡ trang bài, mục trong Blog, sitemap và thẻ nổi bật tương ứng trên trang chủ. Không cần công bố thêm một lần. Với bài đang sửa nháp, nút xoá có thể chỉ bỏ thay đổi chưa công bố; quay về bản đã công bố để xoá bài gốc. Có thể khôi phục nội dung qua lịch sử Git. Nếu chỉ cần ẩn tạm, dùng công tắc **Tạm ẩn bài khỏi website**.

CMS quản lý Blog, Chuyên mục và mã theo dõi toàn website. Giao diện, trang chủ, dịch vụ, menu và tính năng cần sửa mã nguồn bên dưới.

## Cài Meta Pixel, Google Tag Manager và Analytics trong Admin

1. Vào **Cấu hình website → Mã theo dõi — Head & Footer**.
2. Dán toàn bộ đoạn mã HTML do nền tảng cung cấp, giữ nguyên các thẻ `<script>`, `<noscript>` hoặc `<meta>`.
3. Bật **Bật mã theo dõi trên website**, kiểm tra rồi **Công bố**. Với phiên GitHub truyền thống, chọn **Lưu**, chuyển **Sẵn sàng**, rồi **Công bố**; chỉ lưu nháp chưa thay đổi website thật.
4. Cloudflare tự build sau khi cấu hình được hợp nhất vào `main`. Khi deployment thành công, tải lại onmate.vn và kiểm tra bằng công cụ chẩn đoán của nền tảng theo dõi bạn sử dụng.

| Ô cấu hình | Nội dung phù hợp | Vị trí chèn |
| --- | --- | --- |
| Mã trong Head | Meta Pixel, mã Google Analytics/gtag, phần script của GTM, thẻ meta xác minh | Trước `</head>` |
| Mã ngay đầu Body | Phần `<noscript>` của GTM | Ngay sau `<body>` |
| Mã cuối trang — Footer | Widget chat hoặc mã yêu cầu đặt cuối trang | Trước `</body>` |

Nếu đã cài Pixel/Analytics bằng GTM, không dán lại cùng mã trực tiếp để tránh ghi nhận hai lần. Có thể dán nhiều đoạn mã nối tiếp trong mỗi ô, tối đa 64 KiB/ô. Tắt công tắc rồi công bố để ngừng toàn bộ mã mà vẫn giữ nội dung đã nhập; xóa nội dung một ô rồi công bố để gỡ riêng đoạn đó.

Mã được chèn vào tất cả trang công khai, gồm trang chủ, dịch vụ, Blog và trang 404; không chèn vào Admin/OAuth. Bản local và bản xem trước theo nhánh không chạy mã theo dõi. Cấu hình ban đầu để trống và tắt, chờ mã thực tế của bạn. Chỉ đặt mã nhúng công khai tại đây, không đặt access token hoặc client secret.

Không cần tải một bản website lên thủ công sau khi công bố trong Admin. Bài viết, ảnh và cấu hình đều được CMS lưu vào GitHub; Cloudflare tự deploy. Chỉ quản trị viên được thay đổi mã Head/Footer.

## Tài khoản và phân quyền

**Phần này đang tạm tắt.** Các hướng dẫn và bảng quyền bên dưới áp dụng sau khi bật lại và kiểm thử thành công. Hiện dùng GitHub của chủ website; chưa cấp quyền biên tập hạn chế cho người khác. Không chia sẻ tài khoản GitHub của chủ website cho biên tập viên.

Đăng nhập: https://onmate.vn/admin/login · Quản lý: https://onmate.vn/admin/accounts

| Chức năng | Quản trị viên | Biên tập viên |
| --- | --- | --- |
| Thêm, sửa, công bố và tạm ẩn bài | Có | Có |
| Tải ảnh bài viết | Có | Có |
| Xoá bài, xoá ảnh | Có | Không |
| Sửa chuyên mục, Head/Footer | Có | Không |
| Tạo tài khoản, cấp quyền, khoá, đặt lại mật khẩu | Có | Không |
| Đổi mật khẩu của mình | Có | Có |

Trong Admin chọn **Quản lý tài khoản → Thêm tài khoản**, nhập tên hiển thị, tên đăng nhập, vai trò và mật khẩu tạm (từ 12 ký tự). Tên đăng nhập gồm 3–32 ký tự không dấu, số, `.`, `_`, `-`; không cần email. Gửi thông tin riêng cho người được cấp. Lần đầu họ phải đổi mật khẩu. Quên mật khẩu thì quản trị viên đặt lại; không có luồng gửi email.

**Chỉnh quyền / khoá** và **Đặt lại mật khẩu** thu hồi ngay các phiên đang đăng nhập. Không thể tự khoá hoặc tự đổi quyền tài khoản đang dùng. Tài khoản GitHub của chủ website là quản trị dự phòng, được bảo vệ khỏi sửa trong bảng này. Quyền được kiểm tra tại máy chủ, kể cả khi gọi API trực tiếp.

Biên tập viên không cần GitHub hay Cloudflare. Chủ website kết nối GitHub một lần tại **Kết nối nội dung**; CMS lưu kết nối được mã hoá phía máy chủ. Nếu GitHub bị thu hồi/hết hạn, chủ website bấm **Kết nối lại GitHub**. Phiên tài khoản/mật khẩu có hiệu lực tối đa 8 giờ.

## Sơ đồ hệ thống

```mermaid
flowchart LR
  Editor[Người viết bài] --> CMS[Decap CMS /admin]
  CMS --> Accounts[API tài khoản và nội dung /api/cms]
  Accounts --> D1[D1: tài khoản, phiên, phân quyền]
  Accounts --> Content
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
- `functions/`: đăng nhập OAuth, API tài khoản và API nội dung giới hạn theo vai trò.
- `migrations/`: cấu trúc cơ sở dữ liệu tài khoản Cloudflare D1.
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

Khi tính năng tài khoản được bật lại, tạo biên tập viên trực tiếp trong **Quản lý tài khoản**, không mời họ vào kho GitHub. `CMS_ALLOWED_USERS` chỉ dành cho chủ website/quản trị GitHub dự phòng; người có quyền Write repo có thể sửa code ngoài CMS nên không dùng cách này để phân quyền biên tập.

OAuth app **ONMATE CMS** thuộc GitHub của bạn; callback cố định `https://onmate.vn/auth/callback`. `GITHUB_CLIENT_SECRET` được lưu dạng Secret trong Cloudflare, không có trong repo. Không chia sẻ secret qua chat. Khi phiên GitHub hết hạn, đăng nhập lại CMS.

Tài khoản nằm trong D1 `onmate-cms-auth`, binding `CMS_DB`. Mật khẩu được băm scrypt với salt riêng và pepper `CMS_AUTH_SECRET`; kết nối GitHub dùng AES-GCM. Hai secret chỉ lưu trong Cloudflare. Không tự thay `CMS_AUTH_SECRET`: thay khoá sẽ làm mật khẩu và kết nối hiện có không dùng được; cần quy trình đặt lại/kết nối lại có chủ đích. D1 lưu nhật ký thao tác; có thể dùng D1 Time Travel để khôi phục dữ liệu tài khoản. Bản preview không gắn database production.

Build dùng phiên bản Wrangler cố định trong dự án để biên dịch Functions thành `build/_worker.js/cms.js`; `index.js` chỉ xuất lại module này. Cách đóng gói Advanced Mode giữ nguyên thư viện `node:crypto` native khi Pages dùng bộ biên dịch cũ. Build kiểm tra import crypto trước khi xuất kết quả. Ngày tương thích là 2026-11-03; cần kiểm tra đăng nhập/đổi mật khẩu trên Cloudflare thật khi nâng Wrangler hoặc thay cấu hình runtime. `Buffer` được import rõ từ `node:buffer`.

Khi dựng môi trường mới: tạo D1, cập nhật UUID trong `wrangler.jsonc`, chạy `npx wrangler d1 execute onmate-cms-auth --remote --file migrations/0001_cms_accounts.sql`, đặt `CMS_AUTH_SECRET` ngẫu nhiên tối thiểu 32 ký tự qua `wrangler pages secret put`. Chỉ đặt `CMS_ACCOUNTS_ENABLED=1` khi hạ tầng đủ tài nguyên và đã kiểm thử vòng đời mật khẩu; build/deploy lại để đồng bộ giao diện và API. Chủ website vào `/auth?mode=accounts` bằng GitHub để có tài khoản quản trị dự phòng và tạo tài khoản/mật khẩu đầu tiên. Không có tài khoản hoặc mật khẩu mặc định trong mã nguồn.

Kiểm thử tài khoản trên máy: `npm run build`, `npm run accounts:migrate:local`, `npm run accounts:dev`. Máy chủ ở `http://127.0.0.1:8788`; `.dev.vars` và D1 local nằm ngoài Git. Chế độ này chặn ghi vào GitHub thật. Quy trình sửa bài local thông thường vẫn là `npm run dev` ở cổng 4187.

Muốn quay về phiên bản cũ: chọn deployment production thành công trước đó trong Cloudflare → Rollback, rồi revert commit tương ứng trên GitHub để lần build tiếp theo không ghi đè lại. Mỗi lần sửa bài đều có lịch sử Git.

## Phạm vi kiểm tra

Build kiểm tra nội dung, đường dẫn ảnh, liên kết nội bộ, giới hạn Cloudflare và file riêng tư bị lẫn vào upload. Ngoài Blog, HTML chỉ được thay đổi phần chèn mã theo dõi và gỡ thẻ bài nổi bật không còn công khai trên trang chủ; nguồn `site/` luôn được giữ nguyên. Test kiểm tra Markdown, lọc mã độc, bài ẩn/chuyên mục, ký tự tiêu đề, bản xem trước Cloudflare và OAuth state, PKCE, cookie, allowlist, quyền repo. Các test tracking kiểm tra vị trí chèn, giữ nguyên mã, loại trừ Admin/OAuth/local/preview, bật/tắt và dữ liệu cấu hình lỗi.

Kiểm tra ngày 03/11/2026: 36 test đạt, gồm đăng nhập, thu hồi phiên, CSRF, giới hạn thử mật khẩu, phân quyền API và chống ghi đè phiên bản cũ. Bản Cloudflare local đã đăng nhập quản trị/biên tập và đọc đủ 8 bài; biên tập bị chặn truy cập tài khoản/cấu hình. Bộ build tiếp tục kiểm tra 161 trang công khai. CMS tự chuyển từ www hoặc pages.dev về onmate.vn để dùng đúng phiên đăng nhập.

Giới hạn đã biết: bản Decap được ghim phiên bản có 38 cảnh báo phụ thuộc npm (11 high), chủ yếu ở chuỗi phụ thuộc trình biên tập và công cụ phát triển. Chưa xử lý hết các cảnh báo upstream; Pages Functions OAuth không dùng các gói này. Kiểm tra `npm audit` khi nâng phiên bản, không tự dùng `npm audit fix --force`. Công cụ tự động trên Chrome chưa được quyền chọn file local; bước chọn file qua giao diện cần kiểm tra thủ công, còn nhánh nội dung và việc render ảnh đã được kiểm tra riêng.
