# ONMATE website và CMS

Website: https://onmate.vn · Trang quản trị: https://onmate.vn/admin/

Kho riêng tư: https://github.com/adsonlifeco-cyber/onmate-web

**Trạng thái hiện tại (03/11/2026):** CMS hỗ trợ tên tài khoản/mật khẩu, không cần email; có quyền Quản trị viên và Biên tập viên. Giữ Cloudflare Free, không nâng gói trả phí. GitHub của chủ website vẫn là cách đăng nhập dự phòng.

## Viết bài, không cần sửa code

1. Mở trang quản trị, đăng nhập bằng **tên tài khoản và mật khẩu**. Chủ website có thể chọn GitHub `adsonlifeco-cyber`.
2. Chọn **Bài viết → Tạo bài**. Điền tiêu đề, chuyên mục, ngày đăng, tóm tắt và nội dung. Ảnh có thể tải từ máy; nếu để trống, website dùng minh họa có sẵn.
3. Dùng **Heading 2** cho các mục chính. Website tự tạo mục lục. Hỗ trợ chữ đậm, danh sách, liên kết, bảng, ảnh.
4. Với tài khoản/mật khẩu, chọn **Công bố** để cập nhật nội dung. Nếu cần lưu bài chưa công khai, bật **Tạm ẩn bài khỏi website** trước khi công bố. Với chế độ GitHub truyền thống: **Lưu → Sẵn sàng → Công bố**.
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

Đăng nhập bằng tên tài khoản/mật khẩu đã được bật. Không chia sẻ tài khoản GitHub của chủ website cho biên tập viên.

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

Cần Git, Node.js 24, Rust 1.85 trở lên và Cargo. Trên Windows, cài bộ công cụ C++ MSVC khi rustup yêu cầu. Chạy `rustup target add wasm32-unknown-unknown` cho bộ Rust dùng để dựng trang. Từ thư mục `onmate-cms`, chạy `npm ci` lần đầu để cài các thư viện của CMS và Wrangler. Lần dựng đầu tiên, Cargo tải thư viện theo `phân sửa rust/Cargo.lock`.

`npm run build` gọi bộ dựng Rust tại `phân sửa rust/`. Lệnh ưu tiên bộ công cụ cục bộ trong `reports/rust-tools/` nếu có, rồi dùng Rust trong PATH. Cargo lưu tệp biên dịch tạm ở `reports/cargo-target/`. Để xem trước trên máy, chạy `npm run dev` sau khi cập nhật nội dung từ CMS.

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
- `phân sửa rust/src/` chứa mã Rust quản lý đường dẫn, dựng trang, kiểm tra và xuất bản dựng tĩnh.
- `phân sửa rust/templates/` chứa mẫu MiniJinja của Trang chủ, Hỏi đáp, Blog, Trọn gói và menu điều hướng.
- `phân sửa rust/src/catalog/` là nguồn nội dung cho từng nhóm gói, ba mức dịch vụ, tiêu chí so sánh và các lựa chọn đi kèm. Giữ mã gói và mã tùy chọn ổn định để khách mở lại được liên kết cũ.
- `phân sửa rust/src/browser/` xử lý menu, chọn gói và danh sách báo giá bằng Rust. Bản dựng tạo WebAssembly và mã kết nối trình duyệt trong `build/studio/`.
- `tools/site-input.mjs` và `tools/site-adapter.mjs` kết nối Rust với dữ liệu CMS, biểu mẫu, SEO và các bước xử lý HTML hiện có.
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

Trên Cloudflare Pages, chọn dự án `onmate-web`, thư mục gốc của kho `onmate-cms`, Node.js 24, lệnh dựng `npm test && npm run build && npm run check` và thư mục đầu ra `build`. Khi máy dựng Linux của Pages đặt `CF_PAGES=1` và thiếu Rust phù hợp, `tools/build.mjs` tải rustup, kiểm tra SHA-256 và cài Rust trong thư mục tạm của dự án. Rust chỉ chạy lúc dựng trang. Gói web gồm tệp tĩnh và `_worker.js/` cho CMS.

Có thể deploy thủ công sau khi đăng nhập `npx wrangler login`: `npm run deploy:preview` hoặc `npm run deploy:production`. Dùng Git làm quy trình mặc định để mã nguồn và website cùng phiên bản.

## Quyền truy cập và khôi phục

Tạo biên tập viên trực tiếp trong **Quản lý tài khoản**, không mời họ vào kho GitHub. `CMS_ALLOWED_USERS` chỉ dành cho chủ website/quản trị GitHub dự phòng; người có quyền Write repo có thể sửa code ngoài CMS nên không dùng cách này để phân quyền biên tập.

OAuth app **ONMATE CMS** thuộc GitHub của bạn; callback cố định `https://onmate.vn/auth/callback`. `GITHUB_CLIENT_SECRET` được lưu dạng Secret trong Cloudflare, không có trong repo. Không chia sẻ secret qua chat. Khi phiên GitHub hết hạn, đăng nhập lại CMS.

Tài khoản nằm trong D1 `onmate-cms-auth`, binding `CMS_DB`. Xác thực dùng OPAQUE qua `@serenity-kit/opaque` phiên bản 1.1.0; trình duyệt xử lý Argon2id trong Web Worker, Cloudflare xác minh bằng chứng đăng nhập. Mật khẩu không gửi lên máy chủ. D1 lưu bản ghi OPAQUE, phiên và nhật ký; trạng thái xác thực trung gian được mã hoá, hết hạn sau 3 phút và chỉ dùng một lần. Kết nối GitHub dùng AES-GCM. `CMS_AUTH_SECRET` và `CMS_OPAQUE_SETUP` chỉ lưu dạng Secret trên Cloudflare; không tự thay hai khoá này. `CMS_OPAQUE_PUBLIC_KEY` là khoá công khai được ghim trong trình duyệt, được phép có trong repo. Thay setup OPAQUE cần đặt lại toàn bộ mật khẩu; thay secret mã hoá cần kết nối lại GitHub. D1 Time Travel hỗ trợ khôi phục. Bản preview không gắn database production.

Build dùng phiên bản Wrangler cố định trong dự án để biên dịch Functions thành `build/_worker.js/cms.js`; `index.js` chỉ xuất lại module này. Cách đóng gói Advanced Mode giữ nguyên thư viện `node:crypto` native khi Pages dùng bộ biên dịch cũ. Build kiểm tra import crypto và chỉ đổi cách nạp WASM của OPAQUE sang module Cloudflare; giữ nguyên byte của thư viện mật mã upstream. Bản trình duyệt được đóng gói local, không tải từ CDN. Ngày tương thích là 2026-11-03; cần kiểm tra đăng nhập/đổi mật khẩu trên Cloudflare thật khi nâng Wrangler hoặc thay cấu hình runtime. `Buffer` được import rõ từ `node:buffer`.

Khi dựng môi trường mới: tạo D1 và cập nhật UUID trong `wrangler.jsonc`; chạy lần lượt các SQL trong `migrations/` theo thứ tự với `wrangler d1 execute ... --remote --file ...`. Tạo `CMS_AUTH_SECRET` ngẫu nhiên tối thiểu 32 ký tự. Dùng `server.createSetup()` của thư viện OPAQUE để tạo `CMS_OPAQUE_SETUP`, đặt bằng `wrangler pages secret put`; đưa `server.getPublicKey(setup)` vào biến công khai `CMS_OPAQUE_PUBLIC_KEY`. Không ghi setup hoặc mật khẩu vào Git/log. Đặt `CMS_ACCOUNTS_ENABLED=1`, build/deploy và kiểm thử thực tế. Chủ website vào `/auth?mode=accounts` bằng GitHub để kết nối nội dung và tạo tài khoản đầu tiên. Không có mật khẩu mặc định trong mã nguồn.

Kiểm thử tài khoản trên máy: `npm run build`, `npm run accounts:migrate:local`, `npm run accounts:dev`. Máy chủ ở `http://127.0.0.1:8788`; `.dev.vars` và D1 local nằm ngoài Git. Chế độ này chặn ghi vào GitHub thật. Quy trình sửa bài local thông thường vẫn là `npm run dev` ở cổng 4187.

Muốn quay về phiên bản cũ: chọn deployment production thành công trước đó trong Cloudflare → Rollback, rồi revert commit tương ứng trên GitHub để lần build tiếp theo không ghi đè lại. Mỗi lần sửa bài đều có lịch sử Git.

## Phạm vi kiểm tra

Build kiểm tra nội dung, đường dẫn ảnh, liên kết nội bộ, giới hạn Cloudflare và file riêng tư bị lẫn vào upload. Build giữ nguyên nguồn `site/`, tạo canonical và Open Graph trên các trang công khai, loại trang `noindex` và URL phụ khỏi sitemap. Bài Blog dùng ảnh CMS khi có, hoặc ảnh chia sẻ của minh họa có sẵn. Trang dịch vụ tự liên kết đến tối đa ba bài công khai mới nhất có trường dịch vụ trùng URL. Build còn chèn tracking theo cấu hình và lọc thẻ trang chủ theo trạng thái công khai của bài. Test kiểm tra Markdown, bài ẩn/chuyên mục, ký tự tiêu đề, bản xem trước Cloudflare, OAuth, phân quyền, tracking và dữ liệu SEO.

Kiểm tra ngày 03/11/2026: bộ test kiểm tra OPAQUE, đăng nhập sai, đổi/đặt lại mật khẩu, thu hồi phiên, luồng xác thực một lần/hết hạn, CSRF, giới hạn thử mật khẩu, phân quyền API và chống ghi đè phiên bản cũ. Bản đóng gói WASM đã đăng nhập, đổi mật khẩu và đăng xuất trong workerd. Build kiểm tra 161 trang công khai và 8 bài gốc. Kiểm tra production và số đo CPU được lưu trong `reports/` local (không commit). CMS tự chuyển từ www hoặc pages.dev về onmate.vn để dùng đúng phiên đăng nhập.

Giới hạn đã biết: bản Decap được ghim phiên bản có 38 cảnh báo phụ thuộc npm (11 high), chủ yếu ở chuỗi phụ thuộc trình biên tập và công cụ phát triển. Chưa xử lý hết các cảnh báo upstream; Pages Functions OAuth không dùng các gói này. Kiểm tra `npm audit` khi nâng phiên bản, không tự dùng `npm audit fix --force`. Công cụ tự động trên Chrome chưa được quyền chọn file local; bước chọn file qua giao diện cần kiểm tra thủ công, còn nhánh nội dung và việc render ảnh đã được kiểm tra riêng.
