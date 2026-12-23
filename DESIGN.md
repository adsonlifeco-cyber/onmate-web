# ONMATE Studio · Mực xanh

Mực xanh là giao diện mặc định cho toàn bộ website công khai, bao gồm bản phát triển và bản xem thử. Lệnh `node tools/build.mjs --studio` tạo thêm một bản để duyệt riêng. Các phương án từ mục Bản khắc đêm trở xuống được lưu làm tài liệu lịch sử.

- **Hình ảnh** — Chân dung nét mực nhận diện ONMATE trên trang chủ. Các trang dịch vụ dùng ảnh minh họa công việc trong `studio/work`, ánh sáng tự nhiên, nền ấm và điểm nhấn xanh. Chọn chủ thể theo việc khách cần làm. Ví dụ, Content Plan mở bằng lịch có ảnh sản phẩm, phần quy trình cho thấy hai người duyệt hình. Ảnh bìa, quy trình và các hạng mục trong một trang phải khác nhau.
- **Tranh trong trang** — Dành riêng chân dung nét khắc xanh cho trang chủ. Chọn chủ thể khác nhau trong cùng nhóm dịch vụ và trong từng trang. Search dùng kính lúp, Bảng tin dùng chim ruồi, AI Business OS dùng vỏ ốc xoắn. Đặt tranh trực tiếp lên nền giấy, tách khỏi chữ và giữ nguyên tỉ lệ. Trang chủ, Blog và bài viết dùng cùng ảnh bìa, ưu tiên ảnh do biên tập viên tải lên.
- **Hạng mục dịch vụ** — Danh sách dùng ảnh nhỏ và tên ngắn. Phần giải thích nằm trong hạng mục đã chọn. Mở sẵn mẫu đầu tiên. Năm thẻ Xem mẫu, Quy trình, Chuẩn bị, Đo lường và Tình huống dùng chung một vùng đọc. Tên mẫu được xuống dòng trên điện thoại. Cho phép chọn mẫu trực tiếp, chuyển bằng mũi tên và mở đúng thẻ từ đường dẫn đã lưu.
- **Quy trình và hỏi đáp** — Trên máy tính, ghép tiêu đề và ảnh với danh sách bước ở cột bên phải. Từ 900 px trở xuống, chuyển thành một cột. Mở sẵn bước đầu, nêu công việc và kết quả bàn giao riêng. Câu trả lời mở theo yêu cầu. Các nguồn tham khảo dùng chung một danh sách cuối phần.
- **Màu** — Giấy `#FAFAF7`, chữ `#101D36`, màu hành động `#174BD4`, đường chia `#D8DFE8`. Trên nền đêm `#101E3E` dùng nét sáng `#A9C6FF`. Tranh hòa vào nền bằng multiply trên giấy và screen trên nền đêm.
- **Chữ và lưới** — Newsreader cho tiêu đề, chữ nghiêng nhấn vế thứ hai ở đầu trang. ONMATE Vietnam cho nội dung và điều khiển. Khung rộng tối đa 1400 px, lề co giãn 6vw trong khoảng 20–106 px. Trên điện thoại, đặt hành động trước tranh và dàn logo thành bốn cột.
- **Tương tác** — Nút chính mở bộ chọn giải pháp, nút phụ mở hội thoại mẫu. Dùng biểu tượng nét mảnh, vùng chạm tối thiểu 44 px cho hành động chính. Mũi tên dịch 4 px trong 200 ms khi rê chuột và tắt chuyển động theo tùy chọn giảm chuyển động của thiết bị.

## Mạch nội dung trên các trang công khai

- Khách cần hiểu ONMATE làm gì trước khi chọn dịch vụ. Mở đầu trên nền giấy với một tiêu đề, một lời dẫn ngắn và hành động chính. Dành nền mực cho phần khách có thể tương tác hoặc đối chiếu kết quả. Giao diện tối dùng màu chữ thích ứng theo chủ đề.
- Ở trang Giới thiệu, tranh hạc và đồi chè gợi Bảo Lộc. Ba tình huống mua hàng nối nhu cầu với dịch vụ. Khách chủ động mở từng tình huống bằng chuột, bàn phím hoặc chạm. Minh họa đổi cùng nội dung.
- Ở trang Dự án, phân biệt số thương hiệu trong hồ sơ và số logo có thể lọc. Sau mỗi lựa chọn, cập nhật số đang hiển thị và đường dẫn đến phạm vi công việc tương ứng.
- Người đã biết tên dịch vụ có thể tìm trực tiếp. Người còn phân vân đi theo tình huống của mình. Trang chi tiết ưu tiên thao tác thêm dịch vụ vào báo giá, tiếp đến là hạng mục và tư vấn.
- Trang chi tiết dịch vụ mở bằng ảnh công việc và lời giới thiệu. Nút “Xem mẫu” đổi ảnh thành màn hình sản phẩm ngay tại chỗ. Liên kết có `?buoc=` mở đúng bước của mẫu. Dùng gạch chân xanh cho trang đang đọc và vạch xanh bên trái cho mục đang chọn.
- Tiêu đề chính dùng Newsreader đứng, một vế nghiêng màu mực lam. Chữ nội dung 15–19 px, điều khiển 14–15 px, vùng bấm chính tối thiểu 44 px. Giữ lề 6vw và khoảng cách phần 48–96 px. Tranh giữ đúng tỉ lệ, hiệu ứng đổi hình tắt theo lựa chọn giảm chuyển động.

---

# ONMATE · Bản khắc đêm

## Hình và màu

Quỹ đạo lụa lấy biểu tượng ONMATE xanh làm tâm trang chủ. Nét đồng và chấm tròn ở đầu nét nối nhãn với nội dung cần khám phá. Trang Dịch vụ dùng cánh bướm trên nền mực, Giới thiệu dùng nút lụa trên nền giấy, Liên hệ dùng vỏ hạt. Tranh có hai kích thước WebP 768 và 1536 px. Logo dùng tệp SVG chính thức theo độ sáng của bề mặt.

| Vai trò | Màu | Ứng dụng |
| --- | --- | --- |
| Giấy | `#F6F1E7` | Nền đọc và thanh điều hướng |
| Giấy sáng | `#FFFBF3` | Biểu mẫu và cửa sổ minh họa |
| Giấy lót | `#ECE3D4` | Nền quanh ảnh sản phẩm |
| Nâu mực | `#2D241E` | Chữ và đường phân cấp |
| Mực phụ | `#63564B` | Đoạn dẫn và chú thích |
| Đất nung | `#914524` | Hành động chính trên nền giấy |
| Nâu đỏ | `#894221` | Liên kết và trạng thái chọn |
| Nét mảnh | `#D1C2AE` | Phân cách nội dung |
| Nền bản khắc đêm | `#241813` | Bìa trang chủ và chân trang |
| Đồng nhạt | `#E9B783` | Nút chính và điểm nhấn trên bìa tối |
| Giấy trên nền mực | `#FFF6E5` | Tiêu đề trên nền tối |

## Chữ, bố cục và chuyển động

Newsreader dùng cho nhan đề và tên chương. Vế “với vận hành.” trên trang chủ dùng màu đồng nhạt và cùng cỡ với vế mở. Be Vietnam Pro dùng cho mô tả, biểu mẫu, chỉ số và điều hướng. Cả hai họ chữ phục vụ cục bộ, có dấu tiếng Việt. Chữ nội dung có chiều dài dòng tối đa khoảng 70 ký tự.

Khung rộng tối đa 1500 px với lề 18–76 px. Dùng khoảng cách 8, 12, 16, 24, 40 và 64 px để nhóm nội dung. Đường kẻ đôi dùng ở ranh giới các bản in. Góc mặc định 3 px, viền tiêu điểm riêng và vùng chạm chính tối thiểu 44 px. Tác vụ dùng biểu tượng SVG có tên truy cập khi đứng độc lập.

Tranh đứng yên. Mẫu dịch vụ dùng ảnh và dữ liệu của chính dịch vụ. Cảnh WebGL, dải logo và video dùng các điều khiển sẵn có và tôn trọng chế độ giảm chuyển động.

## Cách áp dụng

Biểu mẫu tư vấn đưa họ tên, điện thoại và dịch vụ quan tâm lên trước. Lời nhắn và ngân sách nằm trong mục bổ sung mở bằng bàn phím hoặc thao tác chạm.

Danh sách bài viết, tài liệu liên quan và mục hướng dẫn dùng hàng có đường phân cách. Tên bài hiển thị đủ, đi cùng chủ đề hoặc thời gian đọc. Ảnh thu nhỏ dẫn về cùng bài với tiêu đề. Phần mô tả dịch vụ có thể bật theo nhóm và hiện khi tìm kiếm. Mỗi chương hướng dẫn mở bằng chính tiêu đề của chương. Liên kết tới một mục cụ thể mở đúng chương trên mọi cỡ màn hình.

Tiêu đề và nút chính trên nền mực dùng chữ ngà và màu đồng. Mẫu sản phẩm, biểu mẫu và phần đọc dùng màu theo chủ đề của khách. Nét đồng đánh dấu liên kết trên tranh, mẫu công việc đang chọn và năm mốc quy trình. Bìa bài viết dùng cùng nét vẽ ở trang chủ, danh sách Blog và trang đọc. Ảnh do CMS cung cấp hiển thị đúng màu gốc.

- **Trang chủ** đặt lời giới thiệu và nút tư vấn cạnh bản khắc lụa trên nền nâu mực. Biểu tượng ONMATE nằm trong khoảng trống giữa tranh. Bốn liên kết quanh hình mở các nhóm dịch vụ Website, Quảng cáo, Dữ liệu và AI. Dưới 741 px, lời giới thiệu và hai hành động nằm trước hình, các liên kết dịch ra mép trên và dưới để ngón tay dễ chạm. Phần mẫu công việc đặt tên dịch vụ cạnh khung xem và chuyển thành hai cột nút trên màn hình nhỏ.
- **Dịch vụ** đặt tìm kiếm trước bản đồ cánh bướm. Bốn nhãn mở nhóm tương ứng ngay trên trang và chuyển tiêu điểm tới danh sách. Trang chi tiết đặt phần giới thiệu trên nền mực cạnh mẫu nghiệp vụ trên nền đọc.
- **Giới thiệu, dự án và phần mềm** lần lượt dùng tranh nút lụa, bộ logo đối tác và cửa sổ sản phẩm. Mô hình ba năng lực của ONMATE vẫn mở được ngay sau phần thông tin doanh nghiệp.
- **Bài viết và liên hệ** có phần dẫn trên nền mực. Nội dung bài, biểu mẫu và chính sách nằm trên nền đọc đang chọn.
- **Chân trang** đặt logo và số điện thoại ở hai đầu khung, nối chúng bằng tranh quỹ đạo lụa trên màn hình rộng. Trên điện thoại, phần liên hệ và địa chỉ đứng trước các liên kết.
- **Chủ đề** giữ các lựa chọn màu hiện có. Nền mực và nền giấy của tranh là bề mặt cố định, còn menu, biểu mẫu và nội dung thông thường theo lựa chọn người đọc.

[Tranh và mô tả tạo ảnh](reports/design-review-20261208/nocturne/art-direction.md)


---

# Lịch sử thiết kế · Sứ, mực và son

## Màu và hình ảnh

| Vai trò | Màu | Ứng dụng |
| --- | --- | --- |
| Sứ | `#F3F5FA` | Nền đọc và khoảng nghỉ giữa các phần |
| Trắng | `#FFFFFF` | Thanh điều hướng, bề mặt biểu mẫu, phần nội dung của khung sản phẩm |
| Nhôm | `#E2E8F2` | Nền bao quanh ảnh sản phẩm |
| Mực | `#14213D` | Tiêu đề và nội dung chính |
| Xám lam | `#46536B` | Đoạn dẫn, chú thích và nhãn phụ |
| Lam | `#2B4380` | Liên kết và lựa chọn đang mở |
| Son | `#B63220` | Nút hành động chính, đậm lên `#942819` khi rê chuột |
| Xanh đêm | `#101A36` | Chân trang và thanh tiêu đề khung sản phẩm |

Tác phẩm kính ở trang chủ dùng ánh đỏ đồng trên nền xanh đen. Ở desktop, văn bản nằm trong phần tối bên trái. Ở mobile, vật thể nằm bên dưới hành động chính. Nút sứ trên ảnh có chữ xanh đêm. Màu xanh lam dành cho vòng tiêu điểm trên nền sáng, san hô dùng trên nền ảnh. Mũi tên và nét gạch đánh dấu lựa chọn đang mở.

Sứ là giao diện mặc định. Đêm, Cực quang và Đại dương dùng cùng các vai trò màu. Hình minh họa nghiệp vụ, logo đối tác và ảnh màn hình giữ màu gốc.

## Chữ và khoảng cách

Dùng Be Vietnam Pro cục bộ. Tiêu đề đậm 500, nội dung 400, điều khiển chủ đạo 600. Các phần trên trang chủ gọi đúng tên việc người đọc cần tìm, ví dụ “Quy trình hợp tác” và “Câu hỏi thường gặp”. Nhãn trạng thái, lỗi biểu mẫu, thông tin pháp lý và tên thao tác được ưu tiên.

Lề 18–76 px, khoảng cách chính 4, 8, 12, 16, 24, 40 và 64 px. Mỗi phần có một tiêu đề chính. Đường phân cách mảnh và khoảng trắng chia vùng nội dung, giữ màn hình sản phẩm là điểm nhìn trong trang dịch vụ. Desktop đặt mô tả cạnh hình. Khi bề ngang giảm, hình chuyển xuống dưới mô tả.

## Thành phần

Trang dịch vụ có mô tả dài hiện câu mở đầu. Người đọc mở “Phạm vi công việc” để xem phần còn lại. Trang chủ dùng cùng khung minh họa và giữ bước đã chọn khi chuyển sang trang dịch vụ. Hộp phóng to hỗ trợ Escape và trả tiêu điểm về nút mở. Bộ liên hệ nổi dùng một nút mở ba kênh. Chọn kênh bằng biểu tượng, tên và tiêu điểm bàn phím. Nút chính và nút nổi có vùng tương tác tối thiểu 44 px.

Các bộ lọc, trang đọc, biểu mẫu và cảnh 3D tiếp tục dùng điều khiển chuyên biệt. Phim và hoạt ảnh áp dụng quy tắc giảm chuyển động của từng thành phần. [Thư mục giao diện](site/identity) · [Bản xem trên máy](http://127.0.0.1:4383/)


---

# Lịch sử thiết kế · Kết nối marketing với vận hành

Bản xem thử xuyên trang dành cho chủ doanh nghiệp và người phụ trách marketing. Khách truy cập có thể xem một công việc được thực hiện như thế nào trước khi đọc phạm vi dịch vụ hoặc liên hệ. Trang chủ, danh mục, dịch vụ, bài viết và biểu mẫu cùng sử dụng nhận diện ONMATE. [Bản tương tác](http://127.0.0.1:4381/)

## Nhận diện và hình ảnh

Logo ngang gốc dùng phiên bản sáng hoặc tối theo bề mặt. Ảnh sợi quang xanh điện tạo riêng bằng ImageGen cho trang mở đầu. Khoảng trống tối bên trái giữ chỗ cho chữ tiếng Việt. Khi màn hình hẹp, dịch điểm cắt ảnh về bên phải, giảm độ sáng sau đoạn mô tả. Ảnh WebP có hai kích thước 900 và 1800 px.

Hình ảnh giải thích dịch vụ dùng màn hình minh họa của CMS. Tên bước, hình, mô tả và liên kết đều lấy từ dữ liệu của cùng dịch vụ. Dữ liệu minh họa luôn được ghi rõ trên khung xem. Logo đối tác, bài viết, phim và cảnh quỹ đạo dùng tài sản sẵn có. Khách có thể chủ động mở cảnh gốc và điều khiển chuyển động của cảnh.

## Màu

| Vai trò | Đêm | Băng |
| --- | --- | --- |
| Nền trang | `#0B0D10` | `#F2F5F7` |
| Bề mặt tương tác | `#171B20` | `#FFFFFF` |
| Bề mặt đang nổi | `#222931` | `#E2E9ED` |
| Chữ chính | `#F3F5F7` | `#15212A` |
| Chữ phụ | `#AEBBC5` | `#40545F` |
| Đường phân cách | `#424951` | `#ACB8C0` |
| Hành động / đang chọn | `#83E3FF` | `#005D80` |
| Chữ trên nút chính | `#062331` | `#FFFFFF` |

Cực quang dùng xanh lục lạnh trên nền than lục. Đại dương dùng xanh băng trên nền xanh đen. Bộ chuyển giao diện gốc quản lý lựa chọn của người dùng. Nền khung mẫu dùng màu thép sáng để các ảnh chụp chân dung dễ phân biệt với phần giải thích. Các màu nghiệp vụ trong ảnh chụp thuộc ứng dụng được minh họa. Màu cơ sở, biến theo vai trò và ánh xạ sang thành phần nằm trong [tokens.css](reports/design-review-20261208/sitewide/tokens.css).

## Chữ và nhịp

Be Vietnam Pro lưu cục bộ với bốn độ đậm 400, 500, 600, 700. Dấu tiếng Việt có khoảng thoáng trên đầu chữ. Chữ đọc dài dùng 16–19 px với khoảng dòng 1,65–1,82 và chiều dài dòng khoảng 65–72 ký tự. H1 nội trang dùng cỡ linh hoạt 36–76 px. Tiêu đề mở đầu lớn hơn, ngắt ở ranh giới hai vế “Kết nối marketing / với vận hành.” Tiêu đề phần 27–54 px. Tên bước luôn đi kèm số thứ tự. [Giấy phép font](reports/design-review-20261208/sitewide/art/OFL.txt)

Thang khoảng cách chính là 4, 8, 12, 16, 24, 40 và 64 px. Lề trang từ 18 tới 76 px, phần nội dung rộng tối đa 1500 px. Nhịp giữa các phần lớn từ 48 tới 96 px. Đường phân cách 1 px và góc 5 px dùng cho thành phần thương hiệu. Ảnh minh họa phần mềm giữ nguyên hình dạng của giao diện trong ảnh.

## Bố cục theo tác vụ

| Màn hình | Bố cục và hành vi |
| --- | --- |
| Trang chủ | Dải ảnh nhận diện → bốn lựa chọn công việc → khung xem từng bước → đối tác, sứ mệnh, phim, dịch vụ, quy trình, bài viết, FAQ và tư vấn. Cam kết doanh thu gốc xuất hiện tại phần sứ mệnh. |
| Dịch vụ | Mục lục đường dẫn, phạm vi và hành động ở cột trái. Khung xem mẫu ở cột phải. Mở liên kết từ trang chủ mang theo bước đang đọc qua `buoc`. |
| Dự án và phần mềm | Bộ lọc thu hẹp danh sách thương hiệu. Các tab phần mềm giữ bố cục và phím điều hướng của ứng dụng gốc. |
| Blog và chính sách | Tiêu đề, hình dẫn, mục lục và thân bài có cấp độ riêng. Đường màu nhấn đánh dấu điểm bắt đầu đọc. |
| Liên hệ | Thông tin liên lạc và biểu mẫu đứng cạnh nhau ở desktop, xếp dọc khi hẹp. Trạng thái lỗi đặt ngay bên trường dữ liệu. |
| Trang dịch vụ | Nêu việc khách cần, kết quả bàn giao và cách yêu cầu báo giá. Mở mẫu theo đúng hạng mục, dùng dữ liệu minh họa có nhãn. |

## Thành phần và tương tác

Menu, chân trang, nút tư vấn và form dùng cùng font, đường viền và vai trò màu. Icon điều hướng dùng nét đơn, các kênh liên hệ dùng biểu tượng nhận biết gốc. Danh sách chọn dùng cả nét gạch, mũi tên và trạng thái chương trình. Chọn dịch vụ tải màn hình mẫu tương ứng. Thanh bước desktop cho phép đi thẳng tới một bước. Trên điện thoại có nút trước, sau và phóng to. Nút bước ở hai đầu có trạng thái vô hiệu. Hộp phóng to hỗ trợ Escape và trả tiêu điểm về nút mở.

Điều khiển chính có vùng chạm tối thiểu 44 px. Trạng thái focus dùng viền 3 px. Khung mẫu giữ tỉ lệ ảnh bằng `object-fit: contain`. Ở 960 px trang dịch vụ chuyển sang một cột. Ở 850 px danh mục công việc trên trang chủ xếp trên màn hình mẫu. Ở 600 px bốn lựa chọn thành lưới hai cột.

Chuyển bước cập nhật tức thì. Chuyển động trang trí trong phần phim tôn trọng tùy chọn giảm chuyển động. Các cảnh Three.js sử dụng cơ chế điều khiển của website gốc. [Ảnh và kết quả kiểm tra](reports/design-review-20261208/sitewide/REVIEW.md)


---

# ONMATE · Mặt cắt

Phương án trang chủ để duyệt ngày 08/12/2026. Thiết kế dành cho người điều hành doanh nghiệp và người phụ trách marketing muốn hiểu một dịch vụ sẽ hỗ trợ khâu nào trong hành trình mua hàng.

## Hình ảnh và nội dung

Một tiệm đĩa minh họa tại Sài Gòn xuất hiện trong hai lớp đăng ký cùng góc máy. Lớp mặt tiền là ảnh, lớp hệ thống là bản vẽ nét trắng trên nền xanh. Khi người xem chọn một chặng hoặc mở rộng lớp hệ thống, trang đưa ví dụ từ CMS vào khung hình. Tấm ảnh ở phần quy trình theo cùng đơn hàng đến lúc đóng gói. Ba hình minh họa được tạo riêng bằng ImageGen. Dữ liệu hiển thị trong ảnh màn hình dịch vụ là bộ demo có sẵn của ONMATE.

Tiêu đề mở đầu là “Phía sau một đơn hàng.”. Cam kết “Cơ hội tăng trưởng 100% doanh thu”, phần giải thích và hành động tư vấn gốc có vị trí riêng quanh phần sứ mệnh. Logo, tên nhóm, tên dịch vụ con, các bước minh họa, phim, lộ trình, bài viết, FAQ và form lấy từ website hiện tại.

## Màu và chữ

| Vai trò | Màu |
| --- | --- |
| Giấy và nền đọc mặc định | `#F6F3EB` |
| Chữ chính | `#20231F` |
| Nội dung phụ | `#495148` |
| Màu chữ nhấn | `#953522` |
| Dải hành trình | `#1C3466` |
| Nền quy trình | `#A53824` |
| Chữ sáng trên ảnh hoặc màu đậm | `#FFF8E8` |

DM Sans giữ vai trò điều hướng, nội dung và trường nhập liệu. Cormorant Garamond Italic 500 tạo nét nghiêng cho cụm “một đơn hàng”, cam kết doanh thu và lời mời liên hệ. Tệp WOFF2 tự lưu có các bảng ký tự Vietnamese, Latin và Latin Extended. Giữ nguyên dấu và chiều cao dòng khi điều chỉnh tiêu đề. Cỡ chữ nội dung 16 px, điều khiển 14 px, nhãn ngắn 12 px. Chế độ Ice dùng mặc định cho lần mở bản thử đầu tiên. Các lựa chọn giao diện tiếp tục dùng bộ chuyển theme gốc.

## Lưới và nhịp

Lề đọc linh hoạt từ 18 đến 72 px. Ảnh so sánh chạy hết chiều ngang. Trên desktop, tiêu đề và phần dẫn dùng hai cột. Phần dịch vụ đặt chỉ mục cạnh nội dung và ví dụ liên quan. Phần quy trình đặt ảnh đóng gói cạnh năm bước làm việc. Trên màn hẹp, đặt ảnh và nội dung theo thứ tự cuộn, giữ hình trước danh sách bước. Khoảng cách chính dùng các bội số 4, 8, 12, 16, 24, 32 và 48 px.

## Tương tác, biểu tượng và chuyển động

Dùng một thanh range HTML để kéo đường cắt bằng chuột hoặc cảm ứng. Phím mũi tên thay đổi từng nấc, Home và End đưa tới hai đầu. Ba nút “Mặt tiền”, “Hai lớp”, “Hệ thống” cho phép chọn trực tiếp. Lớp bản vẽ dùng cùng tỉ lệ, vị trí cắt và chiều cao với lớp ảnh.

Ba chặng gắn với ví dụ danh mục sản phẩm, bảng đơn và giá trị chuyển đổi. Mỗi chặng kích hoạt tab hiện có của CMS và mở lớp hệ thống. Cùng một nguồn quyết định hình thu nhỏ phía trên và màn hình mẫu chi tiết bên dưới. Giữ thao tác lùi, tiến và mở đường dẫn có sẵn của website.

Tay nắm tròn thể hiện vị trí có thể kéo. Mũi tên nhỏ hướng tới nội dung tiếp theo. Icon thương hiệu, dịch vụ và kênh liên lạc dùng tài nguyên gốc. Phần so sánh giữ yên cho đến khi khách tác động. Cảnh quỹ đạo và phim tiếp tục dùng điều khiển chuyển động riêng.

## Tham chiếu

Knight Lab dùng cùng một khung hình để người đọc quan sát thay đổi giữa hai lớp. Ở ONMATE, mặt tiền giữ nguyên làm mốc và phần thay đổi dẫn đến một ví dụ dịch vụ. Nghiên cứu kho mẫu Awwwards, Mobbin, Land-book và Refero được lưu ở hồ sơ khảo sát dự án. [Juxtapose của Knight Lab](https://juxtapose.knightlab.com/) · [Khảo sát ONMATE](reports/design-review-20261208/AUDIT.md)

## Đánh đổi

Tiệm đĩa giúp khách hình dung dịch vụ trong bối cảnh bán lẻ. Người làm B2B có lối “Khám phá giải pháp” ngay đầu trang và chỉ mục đủ mười năng lực ở phía dưới. Cặp ảnh WebP mở đầu tổng cộng khoảng 843 KiB. Ảnh quầy đóng gói tải khi cuộn tới phần quy trình.


# ONMATE · Mạch nối

Bản trang chủ tương tác để duyệt ngày 08/12/2026. Đối tượng chính là người phụ trách marketing hoặc vận hành đang tìm một đầu việc cụ thể. Hành động ưu tiên là nhận diện nhóm dịch vụ, xem ví dụ đầu ra, rồi quyết định có cần trao đổi.

## Bố cục

Mở đầu bằng câu “Mười năng lực. Một hệ thống kết nối.” trong CMS. Bên dưới là một bàn điều khiển gồm khung nhìn 3D và bảng dịch vụ. Mỗi phím quanh lõi ứng với đúng một nhóm theo thứ tự tab nguồn. Tên nhóm, phím được nâng, màu tín hiệu, mô tả, đường dẫn, ví dụ minh họa và tab nội dung dùng chung một lựa chọn. Thông điệp “Cơ hội tăng trưởng 100% doanh thu” đứng ngay sau dải đối tác, cạnh sứ mệnh và lối liên hệ.

Phim có danh sách chương cạnh màn hình. Phần dịch vụ đặt chỉ mục bên trái và phạm vi công việc bên phải. Bản minh họa đi qua từng bước bằng dữ liệu và ảnh thật của bộ demo CMS. Lộ trình chạy theo năm cột. Một bài viết dẫn đầu đi cùng hai bài ngắn. Khách hoàn tất trang tại bảng liên hệ và form gốc.

## Vật liệu và màu

| Vai trò | Màu mặc định | Nơi dùng |
| --- | --- | --- |
| Nền graphite | `#111615` | Khung trang, header, vùng đọc |
| Mặt điều khiển | `#222A28` | Bảng dịch vụ, chương phim, form |
| Chữ chính | `#F0F2E9` | Tiêu đề, nội dung cần đọc |
| Chữ phụ | `#B3BCB7` | Mô tả, hướng dẫn |
| Tín hiệu | `#C2EE67` | Nút chính, nhóm được chọn |
| Đường chia | `#46504B` | Các vùng cùng cấp |
| Mặt sáng | `#E5E8DF` | Sứ mệnh, đối chiếu hai thông điệp |
| Vùng liên hệ | `#D9ECC0` | Kênh liên lạc trước form |

Mô hình dùng hợp kim bạc, graphite và thấu kính khói. Trạng thái chọn kết hợp màu, độ cao cơ học, số mô-đun và tên dịch vụ. Các chế độ Ice, Aurora và Ocean thay nhóm màu theo vai trò, các ảnh demo giữ màu gốc.

## Chữ, khoảng cách và lưới

Dùng DM Sans tự lưu cho tiếng Việt. Tiêu đề chính co giãn 42–80 px trên desktop và 35–50 px trên mobile. Nội dung thông thường 14–18 px, chiều cao dòng 1,45–1,55. Số mô-đun và nhãn ngắn dùng Consolas hoặc monospace hệ thống. Khoảng cách chính dựa trên 4, 8, 12, 16, 24, 32 và 48 px. Lề ngoài từ 20 đến 76 px. Chiều rộng nội dung tối đa 1536 px.

Trên desktop, khung nhìn chiếm khoảng hai phần ba bàn điều khiển. Ở 768 px, bảng chọn còn đủ chiều rộng để đọc cạnh mô hình. Từ 760 px trở xuống, đặt mô hình trước bảng chọn, dùng select hệ thống cho mười nhóm. Lộ trình chuyển thành danh sách dọc, ảnh minh họa nằm trên chú thích.

## Thành phần, biểu tượng và chuyển động

Dùng nút, select, disclosure, tab và form HTML có nhãn. Mũi tên biểu thị đi đến liên kết hoặc chuyển bước. Giữ biểu tượng và tên kênh liên hệ của ONMATE. Trạng thái focus dùng đường viền 3 px và offset 3 px. Khung nhìn trang trí có phương thức chọn tương đương bằng bàn phím.

Three.js v170 từ chính website kết xuất mô hình. Lõi dao động chậm, vòng phím tìm cung ngắn tới vị trí mới. Nút dừng dùng chung với cảnh gốc. Tôn trọng giảm chuyển động của hệ điều hành, tạm ngừng vẽ khi khung nhìn khuất hoặc tab trình duyệt ẩn. Thiết bị thiếu WebGL dùng ảnh đúng trạng thái từ chính mô hình.

## Nghiên cứu và quyết định

- Oxide giới thiệu compute, storage, networking và software như các phần của một hệ thống. Ở ONMATE, quan hệ giữa mười dịch vụ trở thành đường vào danh mục. [Oxide](https://oxide.computer/)
- OP–1 field gắn nhiều tác vụ vào một thiết bị cụ thể. ONMATE mượn nguyên tắc mỗi điều khiển phải sinh ra một thay đổi quan sát được. [Teenage Engineering](https://teenage.engineering/products/op-1)
- Linear chia câu chuyện sản phẩm theo công việc như tiếp nhận và lập kế hoạch. Vì vậy bản thử đặt màn hình đầu ra từ CMS ngay sau phạm vi dịch vụ. [Linear](https://linear.app/)
- Nghiên cứu Awwwards, Mobbin, Land-book và Refero cùng phạm vi dữ liệu truy cập được đã ghi ở hồ sơ khảo sát ban đầu. [Khảo sát ONMATE](reports/design-review-20261208/AUDIT.md)


# Hồ sơ ba phương án trước

## Khách hàng và tác vụ

Thiết kế cho người phụ trách marketing, chủ doanh nghiệp và đội vận hành tại Việt Nam. Đây là giả định từ nội dung website, cần kiểm tra bằng dữ liệu người dùng khi có. Khách mới thường mang một bài toán như “khách vào web nhưng ít mua”. Khách quay lại thường biết tên dịch vụ như Google Ads hoặc CRM. Mỗi trang mở đường tới bước tiếp theo phù hợp: chọn tình huống, xem phạm vi công việc, tìm minh chứng hoặc liên hệ.

## Ba hướng trang chủ đang duyệt

A **Nếp gấp** dùng vòng giấy xanh, ảnh bàn tay tạo nếp và typography hình học cho một studio marketing × công nghệ. Con số trong tiêu đề nguồn tạo điểm nhấn. Danh mục và lộ trình dùng các hàng thẳng cột, chữ thương hiệu khép trang.

B **Một ngày mở cửa** kể từ quầy hoa tới thao tác gói hàng. Serif dành cho nhan đề, sans cho nội dung và điều khiển. Phim nằm trong vùng nâu rượu, quy trình trên nền xanh lá. FAQ và form chuyển về một cột đọc tập trung.

C **Tín hiệu** nối đồ họa máy hiện sóng với đường mực của máy vẽ. Tên nhóm thật ở đầu trang đưa tới đúng panel. Nhan đề cô đọng, bài viết trình bày như chỉ mục. Vạch cam xuất hiện ở trạng thái chọn, lộ trình và phần liên hệ.

## Màu theo vai trò

| Vai trò mặc định | A · Nếp gấp | B · Một ngày mở cửa | C · Tín hiệu |
|---|---|---|---|
| Nền | #F6F7F4 | #F6F0E3 | #16191A |
| Mặt phụ | #E4E9EF | #E8E0CB | #292C2B |
| Chữ chính | #121D37 | #263C2C | #F6F3E9 |
| Chữ phụ | #48546A | #525D4F | #C9C9BF |
| Nhấn | #243FBC | #75412F | #FF815A |
| Nút chính / chữ | #1737B1 / #FFFFFF | #254332 / #FFF8E5 | #FF815A / #201817 |
| Đường biên | #A7B1C3 | #B1AF95 | #62635D |
| Phần đảo màu | Cobalt #243DA6 | Lá sẫm #213E30 và nâu #301E1E | Giấy #E7E6DC và cam #F78762 |

Logo ONMATE có phiên bản trên sáng và tối. Bản A và B mở ở theme sáng, C mở ở theme tối. Công tắc theme dùng cơ chế sẵn có. Tín hiệu chọn có chữ, hình dạng hoặc thuộc tính truy cập đi cùng màu.

## Typography

DM Sans là chữ đọc và thao tác. A dùng cùng family cho số, tiêu đề và nội dung. B dùng Instrument Serif cho tiêu đề và DM Sans cho trường nhập. C dùng Barlow Condensed Semibold cho nhan đề, DM Sans cho dữ liệu và monospace hệ thống cho nhãn công cụ. Tải family hiển thị theo hướng. Font OFL nằm trong reports/design-review-20261208/previews/fonts.

Chữ đọc 16–20 px, nhãn điều khiển thường 14–16 px. H2 chính co giãn theo chiều ngang từ khoảng 40 đến 88 px. Số ở hero A có quy mô riêng, hạ xuống khoảng 68–108 px trên điện thoại. Dùng khoảng cách dòng rộng hơn với đoạn chữ thường. Cho phép dấu tiếng Việt có đủ khoảng phía trên, giữ tiêu đề và nhãn dài tự xuống dòng.

## Grid, spacing và hình ảnh

Khung tối đa 1536 px, lề từ 20 đến 72 px. Khoảng cách theo nhóm dùng nhịp 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 px. Khoảng cách chính giữa chương co giãn theo màn hình. Từ 760 px trở xuống chuyển phần mở đầu, sứ mệnh và hồ sơ dịch vụ về một luồng đọc. Danh mục mười nhóm vẫn hiện đủ. Đối tác chia 8 cột hoặc 4 cột.

Ưu tiên bằng chứng công việc và dữ liệu thật cho nội dung doanh nghiệp. Hình tạo riêng tại vòng này là minh họa nghệ thuật. Giữ nguyên logo đối tác, tiêu đề, liên kết bài viết và luồng nghiệp vụ của website. Vùng 3D dùng trình dựng và các điều khiển gốc trong phần mở rộng có thể thao tác bằng bàn phím.

[Tư liệu nghiên cứu, ảnh đối chiếu và kết quả kiểm tra](reports/design-review-20261208/homepages-v3/REVIEW.md)

## Component và trạng thái

| Thành phần | Cách triển khai |
|---|---|
| Header và menu | Logo về trang chủ ở bản triển khai. Giữ đầy đủ 8 đích điều hướng cùng mega menu, trạng thái đang xem và công tắc theme. Logo các trang chủ dẫn về trang chủ. Menu thu gọn trước khi chữ chạm nhau. |
| Hành động | Một CTA chính mỗi cụm, liên kết văn bản cho bước phụ. Hình chữ nhật bán kính 2–4 px. Tên hành động diễn tả đúng đích đến. |
| Danh mục, bộ lọc | Hàng có đường phân cách, tên nhóm, trạng thái mở. Tìm kiếm hỗ trợ tiếng Việt không dấu, đếm số nhóm còn lại, thông báo rỗng và nút đặt lại. Giữ bộ lọc, video và liên kết chi tiết hiện hành khi tích hợp. |
| Dự án và hình minh họa | Nhóm theo loại công việc. Ưu tiên giao diện bàn giao, ảnh thật có quyền dùng và mô tả phạm vi. Mẫu gian hàng, số liệu demo và ảnh dựng có nhãn rõ. Một logo chỉ đại diện mối quan hệ có trong hồ sơ. |
| Biểu mẫu | Nhãn luôn nhìn thấy, gợi ý ví dụ ngắn, đánh dấu bắt buộc bằng chữ. Trạng thái mặc định, focus, lỗi trường, đang gửi, gửi thành công và lỗi mạng theo đúng phản hồi của hệ thống. Giữ tên trường, validation, tracking, dropdown và hợp đồng gửi hiện hữu. |
| Bài viết và chính sách | Nội dung là trục chính. Dùng tiêu đề, trích dẫn và danh sách. Tìm kiếm blog, chuyên mục, mục lục và liên kết dịch vụ duy trì vị trí dễ thấy. |
| Video / hành trình / 3D | Tách điều khiển khỏi vùng chữ. Duy trì WebGL, chọn điểm đến, camera, video, phụ đề và pause theo hành vi hiện có. Dùng ảnh tĩnh cho trạng thái dự phòng và reduced-motion. |
| Trạng thái hệ thống | Trang 404 có lối về. CMS giữ đầy đủ đường đăng nhập, khôi phục và quản lý nội dung. Nội dung xác thực được kiểm thử với dữ liệu dành cho test. |

## Icon và chuyển động

Biểu tượng chức năng dùng SVG nét 1.5–1.75 px trên khung 20 hoặc 24 px. Dùng cùng một mũi tên cho liên kết đi tiếp, biểu tượng kính lúp cho tìm kiếm, dấu cộng/trừ cho disclosure. Nút chỉ có icon cần tên truy cập. Giữ logo nhãn hàng đúng tỉ lệ. Hình ảnh có alt theo vai trò, đồ họa trang trí ẩn khỏi công nghệ hỗ trợ.

Hover 140–180 ms; đổi lựa chọn 160–200 ms; menu 180–220 ms với ease-out. Phản hồi không phụ thuộc hover. Chỉ chuyển opacity hoặc transform cho trang nội dung. Khi người dùng bật reduced-motion, hiển thị trạng thái đích ngay. Chuyển động có thể lặp phải có pause cho cả bàn phím. Khoảng chạm mục tiêu 44×44 px, vòng focus 3 px cách mép 3–4 px. Mục tiêu cho chữ thường là 4.5:1, chữ lớn và nét chức năng 3:1.

## Nội dung dịch vụ và hình minh họa

Mỗi trang dịch vụ mở đầu bằng một câu gắn với việc khách cần làm. Phần phạm vi cho biết dữ liệu cần chuẩn bị và những gì ONMATE bàn giao. Mô tả ở danh mục và trang chi tiết phải khớp nhau.

Dùng nét mực xanh cho ảnh bìa. Dùng ảnh màn hình theo tác vụ cho phần ví dụ. Trên trang Phần mềm, ghi rõ ứng dụng đang dự kiến và dẫn người xem tới đúng bước trong mẫu dịch vụ. Trên điện thoại, dùng bộ chọn theo nhóm để xem ví dụ ngay dưới tên ứng dụng.

## Kiểm tra trước khi bàn giao

Trong hướng dẫn dịch vụ, mỗi tình huống hiện tên vấn đề và việc cần làm. Khách có thể mở từng hàng để xem số liệu minh họa, nguyên nhân và ghi chú. Với ví dụ định tính, lấy hành động từ trường “Việc cần làm”. Trên điện thoại, đặt hành động ngay dưới tên vấn đề. Bỏ lời dẫn lặp lại cách sử dụng khi tiêu đề và nút đã diễn đạt đủ. Giữ nhãn dữ liệu giả định ngay cạnh ví dụ.

Kiểm tra 360, 390, 768, 1024 và 1440 px cùng zoom 200%, bàn phím, reduced-motion, tên dịch vụ dài và trạng thái không có kết quả. Đối chiếu đường dẫn, theme, biểu mẫu, menu, blog, lọc dự án, phần mềm, video và hành trình với bản gốc. Chụp trước/sau cùng viewport. Chạy Impeccable critique/audit và Unprompted, ghi rõ từng phát hiện đã sửa, được chấp nhận hoặc còn cần bằng chứng. Chỉ cập nhật CSS, template và assets sau khi chủ website chọn A, B hoặc C.
