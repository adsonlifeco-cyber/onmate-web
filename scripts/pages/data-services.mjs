// Single source of service copy for the corporate pages (Hành trình khách hàng, Dự án, Liên hệ, Blog).
// Scope, process and timing come from the supplied company documents; prices, guarantees,
// ranking/traffic promises and certification claims are intentionally NOT carried over.
// Slugs match dist/navigation-data.js, which stays the canonical taxonomy.
export const timelineNote = 'Thời gian chỉ mang tính tham khảo; lịch cụ thể được chốt theo phạm vi, dữ liệu và nguồn lực của doanh nghiệp.';

export const serviceGroups = [
{
 slug:'quang-cao-da-kenh', short:'Quảng cáo', icon:'target',
 headline:'Đưa đúng thông điệp đến đúng người, rồi đo xem mỗi đồng ngân sách tạo ra điều gì.',
 signs:['Đang chạy quảng cáo nhưng khó biết kênh nào mang về khách hàng thật.','Ngân sách tăng nhưng chi phí cho mỗi yêu cầu cũng tăng theo.','Nội dung quảng cáo, trang đích và bộ phận tiếp nhận chưa khớp với nhau.'],
 scope:['Phân tích sản phẩm, dịch vụ và hành vi khách hàng mục tiêu','Nghiên cứu từ khóa (Google) và nhóm đối tượng (Facebook, TikTok, Zalo)','Lập kế hoạch ngân sách và chọn kênh phù hợp','Thiết kế hình ảnh, video và nội dung quảng cáo','Thiết lập chiến dịch trên Google, Facebook, TikTok, Zalo','Theo dõi và tối ưu theo CTR, CPC, CPA, ROAS','Remarketing và tối ưu tệp khách hàng tiềm năng','Báo cáo theo tuần và theo tháng'],
 steps:['Tiếp nhận sản phẩm, dịch vụ và mục tiêu quảng cáo','Phân tích thị trường, đối thủ và khách hàng mục tiêu','Đề xuất chiến lược và kế hoạch ngân sách','Thiết kế nội dung và thiết lập chiến dịch','Chạy thử, kiểm tra A/B và phân bổ lại ngân sách','Triển khai chính thức, theo dõi hằng ngày','Báo cáo và đề xuất tối ưu theo tuần, tháng'],
 timeline:[['Nhịp báo cáo','Theo tuần và theo tháng'],['Bộ hình ảnh quảng cáo','Thường 1–5 ngày tùy số lượng'],['Giai đoạn đầu','Chạy thử để chọn thông điệp và tệp khách hàng trước khi tăng ngân sách']],
 outputs:['Kế hoạch kênh, thông điệp và ngân sách theo mục tiêu.','Bộ nội dung quảng cáo và cấu trúc chiến dịch đã thiết lập.','Báo cáo gắn chi phí với chất lượng khách hàng tiềm năng, kèm đề xuất thử nghiệm tiếp theo.'],
 prepare:['Sản phẩm hoặc dịch vụ chủ lực và mục tiêu mong muốn (số yêu cầu, số đơn).','Ngân sách dự kiến mỗi tháng và thời điểm muốn bắt đầu.','Tài khoản quảng cáo, fanpage hoặc website đang sử dụng (nếu có).','Chiến dịch đã chạy trước đây và kết quả bạn còn lưu.'],
 featured:['google-ads','facebook-ads','tiktok-ads','zalo-ads']
},
{
 slug:'thuong-mai-dien-tu', short:'Thương mại điện tử', icon:'flow',
 headline:'Chọn đúng kênh bán, thiết lập gian hàng và vận hành để đơn hàng đi đều.',
 signs:['Có sản phẩm nhưng chưa rõ nên ưu tiên Shopee, TikTok Shop hay website riêng.','Gian hàng có lượt xem nhưng ít đơn, thông tin sản phẩm chưa thuyết phục.','Đội ngũ quá tải với việc đăng sản phẩm, xử lý đơn hàng và chăm sóc khách.'],
 scope:['Nghiên cứu ngành, đối thủ và khách hàng để chọn kênh bán','Tạo kênh và thiết lập gian hàng Shopee, Lazada, TikTok Shop','Tối ưu tên, mô tả, hình ảnh và từ khóa sản phẩm','Kết nối hệ thống quản lý để đồng bộ tồn kho','Vận hành: sản phẩm, đơn hàng, chăm sóc khách, chương trình của sàn','Chạy quảng cáo, affiliate, KOL/KOC cho gian hàng','Thiết lập gian hàng trên ứng dụng giao đồ ăn cho quán F&B','Báo cáo định kỳ và đề xuất mở rộng'],
 steps:['Tư vấn và chiến lược: phân tích sản phẩm, thị trường, đối thủ','Xây dựng hạ tầng bán hàng: gian hàng, hình ảnh, nội dung','Vận hành và quản lý: đơn hàng, kho vận, chăm sóc khách hàng','Marketing và tối ưu doanh thu: quảng cáo đa kênh, phân tích dữ liệu','Báo cáo định kỳ và phát triển lâu dài'],
 timeline:[['Báo cáo','Hằng tuần và hằng tháng'],['Gian hàng trên app giao đồ ăn','Thường 3–7 ngày sau khi đủ hồ sơ'],['Vận hành','Liên tục theo tháng, đánh giá lại theo mục tiêu']],
 outputs:['Gian hàng được thiết lập đầy đủ thông tin, hình ảnh và nội dung sản phẩm.','Quy trình xử lý đơn hàng, tồn kho và chăm sóc khách hàng đã thống nhất.','Báo cáo theo kênh, không cộng trùng dữ liệu, kèm đề xuất mở rộng.'],
 prepare:['Danh mục sản phẩm chính và số lượng sản phẩm cần đăng.','Kênh đang bán (nếu có) và cách quản lý kho hiện tại.','Hình ảnh sản phẩm và thương hiệu đã có.','Mục tiêu doanh thu hoặc số đơn theo tháng.'],
 featured:['shopee','tiktok-shop','thiet-lap-gian-hang','van-hanh-gian-hang']
},
{
 slug:'website-landing-page', short:'Website & Landing Page', icon:'browser',
 headline:'Xây trang giúp khách hiểu nhanh, tin tưởng và để lại yêu cầu hoặc đặt hàng.',
 signs:['Khách vào website rồi rời đi mà không hỏi giá hay để lại thông tin.','Trang chạy chậm hoặc khó dùng trên điện thoại.','Không biết khách đi qua những bước nào trước khi liên hệ.'],
 scope:['Tư vấn cấu trúc theo mục tiêu: giới thiệu, thu khách hàng tiềm năng, bán hàng, sự kiện','Thiết kế UI/UX theo nhận diện thương hiệu','Lập trình và hệ quản trị nội dung dễ sử dụng','Biểu mẫu, bản đồ, chat trực tuyến, blog tin tức','Website bán hàng: giỏ hàng, thanh toán, kho, vận chuyển','Tối ưu tốc độ, SEO cơ bản và hiển thị trên mọi thiết bị','Kết nối CRM, email và đo lường (GA, GTM, Pixel)','Bảo mật SSL, sao lưu; tên miền và hosting khi cần; hướng dẫn quản trị'],
 steps:['Tiếp nhận yêu cầu, phân tích nhu cầu và phác thảo wireframe','Thống nhất phạm vi và kế hoạch','Thiết kế chi tiết, chỉnh theo phản hồi','Lập trình và tích hợp tính năng','Kiểm thử chức năng và tối ưu hiệu suất','Nghiệm thu và chỉnh sửa lần cuối','Triển khai chính thức và bàn giao','Hướng dẫn sử dụng và hỗ trợ kỹ thuật'],
 timeline:[['Landing page cơ bản','3–5 ngày'],['Landing page bán hàng','5–7 ngày'],['Website giới thiệu doanh nghiệp','9–12 ngày'],['Website nhiều trang, có blog','15–20 ngày'],['Website tích hợp hệ thống','25–30 ngày']],
 outputs:['Sơ đồ trang, giao diện và nội dung theo mục tiêu đã thống nhất.','Website hoặc landing page chạy tốt trên điện thoại, có biểu mẫu và đo lường.','Hướng dẫn quản trị và tài liệu bàn giao để đội ngũ tự cập nhật.'],
 prepare:['Mục tiêu của trang: giới thiệu, thu yêu cầu hay bán hàng.','Website hoặc trang hiện tại (nếu có) và điều bạn chưa hài lòng.','Logo, nội dung, hình ảnh, tài liệu thương hiệu đã có.','Hệ thống cần kết nối: CRM, email, thanh toán, vận chuyển.'],
 featured:['website-doanh-nghiep','website-ban-hang','landing-page','cro-toi-uu-chuyen-doi']
},
{
 slug:'social-media', short:'Fanpage & Social', icon:'book',
 headline:'Giữ kênh mạng xã hội hoạt động đều, đúng nội dung và dẫn khách đến bước tiếp theo.',
 signs:['Đăng bài đều nhưng ít tương tác và không tạo thêm yêu cầu.','Chưa có kế hoạch nội dung theo từng mục tiêu.','Không có người theo dõi bình luận, tin nhắn và báo cáo.'],
 scope:['Xây dựng và tối ưu thông tin Fanpage','Phân tích nhu cầu và thói quen của khách hàng','Lập kế hoạch và lịch đăng nội dung','Viết bài, thiết kế hình ảnh, dựng video ngắn và slide ảnh','Quản lý bình luận và tương tác với cộng đồng','Kết nối nội dung với quảng cáo khi cần','Đo lường và báo cáo công việc theo tháng hoặc tuần'],
 steps:['Rà soát kênh hiện tại và mục tiêu','Phân tích insight khách hàng','Lập kế hoạch và lịch nội dung','Sản xuất bài viết, hình ảnh, video','Đăng bài và quản lý tương tác','Đo lường, báo cáo và điều chỉnh'],
 timeline:[['Nhịp báo cáo','Theo tháng hoặc theo tuần tùy mức độ triển khai'],['Kế hoạch nội dung','Lập trước theo tháng và điều chỉnh từ số liệu']],
 outputs:['Kế hoạch nội dung gắn với mục tiêu và từng bước hành động của khách hàng.','Bài viết, hình ảnh và video ngắn theo lịch đã thống nhất.','Báo cáo tương tác và đề xuất nội dung kỳ tiếp theo.'],
 prepare:['Kênh mạng xã hội đang dùng và mức độ cập nhật hiện tại.','Sản phẩm, dịch vụ cần ưu tiên truyền thông.','Tài liệu thương hiệu, hình ảnh sản phẩm đã có.','Ai trong doanh nghiệp sẽ phối hợp duyệt nội dung.'],
 featured:['quan-tri-fanpage','content-plan','short-video','community-management']
},
{
 slug:'ai-tu-dong-hoa', short:'AI & Tự động hóa', icon:'flow',
 headline:'Giao cho AI những việc lặp lại, giữ con người ở những điểm cần kiểm tra và quyết định.',
 signs:['Đội ngũ trả lời cùng một nhóm câu hỏi của khách hàng mỗi ngày.','Dữ liệu và quy trình nằm ở nhiều nơi, dễ sót khi bàn giao.','Muốn dùng AI nhưng chưa biết bắt đầu từ công việc nào.'],
 scope:['Tư vấn giải pháp AI Agent phù hợp: chatbot, trợ lý ảo, tư vấn khách hàng, tự động hóa marketing','Thu thập và phân tích dữ liệu: sản phẩm, câu hỏi thường gặp, kịch bản bán hàng, tài liệu nội bộ','Thiết kế kịch bản hội thoại cho bán hàng, chăm sóc khách hàng, hỗ trợ kỹ thuật','Xây dựng và huấn luyện AI Agent trên mô hình phù hợp','Tích hợp Website, Messenger, Zalo OA, WhatsApp, email, CRM','Điều chỉnh giọng điệu và ngôn ngữ theo thương hiệu','Chạy thử, thu phản hồi thực tế và điều chỉnh','Bàn giao, báo cáo và hướng dẫn vận hành'],
 steps:['Chọn quy trình có đầu vào, đầu ra và người chịu trách nhiệm rõ','Thu thập dữ liệu và thiết kế kịch bản','Xây dựng và huấn luyện AI Agent','Tích hợp vào kênh và hệ thống đang dùng','Chạy thử trong phạm vi nhỏ, có bước kiểm tra của con người','Bàn giao, báo cáo và nâng cấp theo nhu cầu'],
 timeline:[['Quy mô nhỏ (câu hỏi thường gặp, 1 kênh)','Khoảng 2–3 tuần'],['Quy mô vừa (nhiều kênh, kịch bản bán hàng, chăm sóc khách)','Khoảng 4–6 tuần'],['Quy mô lớn (nhiều kịch bản, tích hợp CRM/ERP)','Khoảng 2–3 tháng']],
 outputs:['Phạm vi thử nghiệm rõ ràng, có điểm bàn giao cho con người.','AI Agent đã kết nối kênh cần thiết và được kiểm thử với tình huống thực.','Tài liệu vận hành, cách xử lý ngoại lệ và cách đo thời gian, chất lượng xử lý.'],
 prepare:['Việc lặp lại nhiều nhất cần giảm tải và người phụ trách hiện tại.','Tài liệu sản phẩm, câu hỏi thường gặp, kịch bản trả lời đang dùng.','Kênh khách hàng nhắn tin nhiều nhất (Zalo, Messenger, website).','Hệ thống cần kết nối: CRM, đơn hàng, lịch hẹn.'],
 featured:['ai-agent','ai-chatbot','marketing-automation','crm-automation']
},
{
 slug:'du-lieu-phan-tich', short:'Dữ liệu & CRM', icon:'chart',
 headline:'Gom khách hàng và số liệu về một nơi, để biết ai cần được chăm sóc và điều gì đang hiệu quả.',
 signs:['Thông tin khách hàng nằm trong nhiều file, nhiều người giữ.','Không rõ ai đang phụ trách khách hàng và bước tiếp theo là gì.','Báo cáo mất nhiều thời gian tổng hợp và khó tin cậy.'],
 scope:['Khảo sát nhu cầu và quy trình làm việc hiện tại','Đề xuất giải pháp triển khai Bitrix24: CRM, dự án, nhân sự, tự động hóa','Cấu hình người dùng, phòng ban, phân quyền và quy trình','CRM và bán hàng: khách hàng, pipeline, báo giá, hợp đồng','Quản lý công việc và dự án: deadline, Kanban, Gantt','Kết nối email, tổng đài IP, website, mạng xã hội','Thiết lập đo lường: GA4, Tag Manager, Pixel, báo cáo','Đào tạo sử dụng theo phòng ban và hỗ trợ giai đoạn đầu'],
 steps:['Thu thập thông tin và cài đặt nền tảng','Tư vấn triển khai, làm việc cùng các phòng ban','Cài đặt kết nối, quy trình và dữ liệu vào hệ thống','Đào tạo và hướng dẫn sử dụng','Hỗ trợ, tùy chỉnh và bảo trì trong quá trình sử dụng'],
 timeline:[['Thu thập thông tin và cài đặt','Khoảng 2 ngày'],['Tư vấn cùng các phòng ban','Khoảng 1 ngày'],['Cài đặt kết nối, quy trình, dữ liệu','Khoảng 2 ngày'],['Đào tạo và hướng dẫn','Khoảng 2 ngày'],['Hỗ trợ và tùy chỉnh','Trong suốt thời gian sử dụng']],
 outputs:['Danh mục trường dữ liệu, giai đoạn khách hàng và quy tắc phân công.','Hệ thống đã cấu hình, phân quyền và kết nối với công cụ đang dùng.','Tài liệu sử dụng, đào tạo theo phòng ban và báo cáo vận hành.'],
 prepare:['Cách hiện tại lưu thông tin khách hàng (file, phần mềm, sổ sách).','Các bước từ khi có khách hàng đến khi chốt hoặc chăm sóc sau bán.','Số phòng ban và người dùng sẽ sử dụng hệ thống.','Công cụ cần kết nối: email, tổng đài, website, mạng xã hội.'],
 featured:['crm','ga4','google-tag-manager','looker-studio']
},
{
 slug:'seo', short:'SEO', icon:'chart',
 headline:'Xây nguồn khách hàng từ tìm kiếm bằng nội dung và nền tảng kỹ thuật vững, theo hướng bền vững.',
 signs:['Website ít xuất hiện khi khách tìm sản phẩm hoặc dịch vụ liên quan.','Có bài viết nhưng không tạo thêm lượt truy cập hay yêu cầu.','Chưa biết website đang thiếu gì về kỹ thuật và nội dung.'],
 scope:['Nghiên cứu và phân tích từ khóa theo ngành, mức cạnh tranh, hành vi tìm kiếm','Kiểm tra và tối ưu kỹ thuật: tốc độ, bảo mật, cấu trúc URL, sitemap','Tối ưu on-page: tiêu đề, mô tả, heading, liên kết nội bộ, hình ảnh, schema','Nội dung chuẩn SEO: bài viết, landing page, mô tả sản phẩm và dịch vụ','Xây dựng liên kết chất lượng và tín hiệu thương hiệu','Tối ưu trải nghiệm người dùng, tương thích di động','SEO bổ trợ: Local (Google Maps), YouTube, mạng xã hội','Theo dõi, đo lường và báo cáo định kỳ'],
 steps:['Khảo sát website, mục tiêu và ngành hàng','Nghiên cứu từ khóa và chủ đề','Kiểm tra và tối ưu kỹ thuật','Tối ưu on-page và sản xuất nội dung','Xây dựng liên kết và tín hiệu thương hiệu','Theo dõi thứ hạng, lượt truy cập, khách hàng tiềm năng và báo cáo'],
 timeline:[['Thời gian làm việc','SEO là hoạt động dài hạn, thường từ 6 tháng trở lên để thấy kết quả bền vững'],['Nhịp báo cáo','Hằng tháng']],
 outputs:['Bảng từ khóa, chủ đề nội dung và danh sách việc kỹ thuật cần xử lý.','Nội dung và trang đã tối ưu theo kế hoạch đã thống nhất.','Báo cáo thứ hạng, lượt truy cập và yêu cầu phát sinh từ tìm kiếm.'],
 prepare:['Website và sản phẩm, dịch vụ cần ưu tiên tìm thấy.','Từ khóa hoặc đối thủ bạn quan tâm (nếu có).','Quyền truy cập Google Analytics, Search Console (nếu có).','Người trong doanh nghiệp có thể duyệt nội dung chuyên môn.'],
 featured:['seo-tong-the','seo-tu-khoa','technical-seo','content-seo']
},
{
 slug:'tu-van-chien-luoc', short:'Tư vấn chiến lược', icon:'target',
 headline:'Xác định điểm nghẽn và lộ trình ưu tiên trước khi đầu tư vào công cụ hay ngân sách.',
 signs:['Nhiều việc cần làm nhưng chưa rõ việc nào nên làm trước.','Marketing, website và vận hành đang chạy tách rời nhau.','Muốn chuyển đổi số nhưng chưa biết bắt đầu từ đâu.'],
 scope:['Phân tích sản phẩm, thị trường và đối thủ','Xây dựng kế hoạch phát triển kênh online phù hợp','Phân tích hành trình khách hàng và phễu marketing','Chọn kênh, ngân sách và mức ưu tiên','Rà soát nền tảng công nghệ, dữ liệu và vận hành','Xác định vai trò và người phụ trách từng hạng mục','Lộ trình triển khai, mốc kiểm tra và tiêu chí đánh giá'],
 steps:['Tiếp nhận mục tiêu và hiện trạng','Phân tích thị trường, đối thủ, khách hàng','Chẩn đoán điểm nghẽn theo hành trình khách hàng','Đề xuất chiến lược và lộ trình ưu tiên','Thống nhất phạm vi, người phụ trách và cách đo','Theo dõi và điều chỉnh theo dữ liệu'],
 timeline:[['Giai đoạn chẩn đoán','Chốt sau buổi trao đổi đầu tiên dựa trên quy mô doanh nghiệp'],['Rà soát lại','Theo mốc đã thống nhất trong lộ trình']],
 outputs:['Bản chẩn đoán hiện trạng và danh sách điểm nghẽn theo mức ưu tiên.','Lộ trình triển khai theo giai đoạn, có người phụ trách và cách đánh giá.','Đề xuất dịch vụ cần thiết, không triển khai toàn bộ cùng lúc.'],
 prepare:['Mục tiêu kinh doanh trong 6–12 tháng tới.','Các kênh và hệ thống đang dùng, kết quả gần nhất.','Điều bạn thấy đang cản trở tăng trưởng.','Người ra quyết định và nguồn lực có thể dành cho dự án.'],
 featured:['marketing-strategy','digital-transformation','customer-journey','marketing-funnel']
},
{
 slug:'dao-tao-digital-marketing', short:'Đào tạo', icon:'book',
 headline:'Trang bị cho đội ngũ cách dùng AI và marketing số vào công việc hằng ngày, có thực hành.',
 signs:['Đội ngũ có công cụ nhưng chưa dùng hiệu quả vào công việc thực.','Mỗi người dùng AI một kiểu, chưa có quy chuẩn chung.','Cần đào tạo cho đúng phòng ban thay vì khóa học đại trà.'],
 scope:['Đào tạo ứng dụng Gemini và hệ sinh thái AI Google cho quản lý và nhân sự văn phòng','Thư viện prompt cho email, tài liệu, báo cáo, họp, giao việc','Gmail, Docs, Drive, Sheets, Slides, Meet, Chat ở mức nâng cao','NotebookLM và quản lý tri thức nội bộ','Module theo phòng ban: Sales, chăm sóc khách hàng, HR, truyền thông','AI sáng tạo nội dung: hình ảnh, video, kịch bản','Quy chế sử dụng AI an toàn, kiểm chứng đầu ra, bảo mật dữ liệu','Chương trình Digital Marketing thực chiến theo kênh đội ngũ đang dùng'],
 steps:['Xác định đối tượng và mục tiêu đào tạo','Chọn gói nền tảng và module phù hợp','Học có thực hành trên tình huống công việc thật','Xây thư viện prompt và mẫu làm việc cho phòng ban','Đánh giá và định hướng áp dụng sau khóa'],
 timeline:[['Gói nền tảng cho quản lý','5 buổi, mỗi buổi khoảng 3–3,5 giờ (15–17 giờ)'],['Module nâng cao','1 buổi hoặc 1 ngày'],['Module theo phòng ban','1–2 ngày'],['Hình thức','Online, tại doanh nghiệp hoặc kết hợp']],
 outputs:['Thư viện prompt nội bộ 5–10 mẫu cho công việc quản lý.','Một mô hình sổ tay tri thức mẫu cho phòng ban.','Nguyên tắc dùng AI an toàn: luôn kiểm chứng, ẩn danh dữ liệu nhạy cảm.'],
 prepare:['Đối tượng tham gia: chức danh, phòng ban, số người.','Công việc hằng ngày mất nhiều thời gian nhất.','Công cụ đang dùng (Google Workspace, Microsoft, CRM).','Hình thức mong muốn và thời gian có thể dành.'],
 featured:['ai-marketing','google-ads','seo','dao-tao-doi-ngu-marketing-noi-bo']
},
{
 slug:'crm-quan-ly-khach-hang', short:'CRM', icon:'users',
 headline:'Gom khách hàng về một hệ thống, để mỗi khách có người phụ trách và bước tiếp theo rõ ràng.',
 signs:['Khách để lại thông tin ở nhiều nơi: form, tin nhắn, cuộc gọi, bảng tính.','Không rõ ai đang theo khách nào và khách đang ở bước nào của quá trình bán.','Có CRM nhưng đội ngũ ít dùng, dữ liệu trùng lặp hoặc báo cáo không khớp thực tế.'],
 scope:['Tư vấn chọn nền tảng CRM theo quy trình bán, số người dùng và kênh cần kết nối','Mô tả quy trình bán và dựng bộ trường thông tin vừa đủ','Thiết lập pipeline, giai đoạn, điều kiện chuyển bước và quy tắc phân công','Cấu hình Bitrix24 hoặc HubSpot theo tài liệu hiện hành của nhà cung cấp','Kết nối form website, tin nhắn, cuộc gọi và đơn hàng vào CRM','Rà trùng, chuẩn hóa và chuyển dữ liệu cũ sang CRM, có nhập thử trước','Dựng báo cáo và dashboard theo vai trò quản lý, bán hàng, chăm sóc','Hướng dẫn đội ngũ và rà soát cách dùng định kỳ'],
 steps:['Mô tả quy trình bán, nguồn khách và người dùng CRM','Chọn nền tảng, dựng trường thông tin, pipeline và phân quyền','Kết nối nguồn khách, chuyển dữ liệu cũ và kiểm thử bằng khách mẫu','Đào tạo đội ngũ và đặt báo cáo theo vai trò','Rà soát cách dùng và điều chỉnh sau khi vận hành'],
 timeline:[['Tư vấn và mô tả quy trình','Chốt sau buổi khảo sát đầu tiên, theo quy mô đội bán hàng'],['Cấu hình và kết nối','Tùy số nguồn khách, số pipeline và số người dùng'],['Chuyển dữ liệu cũ','Tùy lượng dữ liệu và mức độ sạch của dữ liệu'],['Đào tạo và chạy thử','Theo số nhóm người dùng đã thống nhất'],['Hỗ trợ và rà soát','Theo mốc đã thống nhất sau bàn giao']],
 outputs:['Quy trình bán, bộ trường thông tin và quy tắc phân công đã thống nhất.','CRM đã cấu hình, kết nối nguồn khách và được kiểm thử bằng khách mẫu.','Tài liệu hướng dẫn, báo cáo theo vai trò và nhịp rà soát sau bàn giao.'],
 prepare:['Cách hiện tại lưu thông tin khách hàng (bảng tính, phần mềm, sổ sách, tin nhắn).','Các bước từ khi có khách đến khi chốt hoặc chăm sóc sau bán.','Số người dùng, vai trò và nơi khách để lại thông tin hiện nay.','CRM đang dùng (nếu có) và điều bạn chưa hài lòng ở cách dùng hiện tại.'],
 featured:['tu-van-chon-crm','bitrix24','lead-pipeline','bao-cao-dashboard-crm']
}
];

export const serviceBySlug = Object.fromEntries(serviceGroups.map(group => [group.slug, group]));

// Project categories (evidence-backed client groups) mapped to the service groups that explain them.
export const projectServiceMap = {
 website:['website-landing-page'],
 ecommerce:['thuong-mai-dien-tu','quang-cao-da-kenh'],
 crm:['crm-quan-ly-khach-hang','du-lieu-phan-tich'],
 'ai-systems':['ai-tu-dong-hoa','dao-tao-digital-marketing']
};
