export const assistantLane = {
  name: 'Trợ lý AI',
  keys: [
    '/dich-vu/ai-tu-dong-hoa/ai-chatbot/',
    '/dich-vu/ai-tu-dong-hoa/ai-agent/',
    '/dich-vu/ai-tu-dong-hoa/crm-automation/'
  ]
};

export const websiteLane = {
  name: 'Website',
  keys: [
    '/dich-vu/website-landing-page/landing-page/',
    '/dich-vu/website-landing-page/website-ban-hang/',
    '/dich-vu/website-landing-page/tich-hop-he-thong/'
  ]
};

export const advertisingLane = {
  name: 'Quảng cáo',
  keys: [
    '/dich-vu/quang-cao-da-kenh/google-ads/',
    '/dich-vu/quang-cao-da-kenh/facebook-ads/',
    '/dich-vu/quang-cao-da-kenh/tiktok-ads/'
  ]
};

export const lanes = [
  {
    name: 'Theo nhu cầu',
    keys: [
      '/dich-vu/quang-cao-da-kenh/toi-uu-chuyen-doi-quang-cao/',
      '/dich-vu/website-landing-page/cro-toi-uu-chuyen-doi/',
      '/dich-vu/crm-quan-ly-khach-hang/lead-pipeline/'
    ]
  },
  websiteLane,
  advertisingLane,
  {
    name: 'SEO',
    keys: [
      '/dich-vu/seo/seo-tong-the/',
      '/dich-vu/seo/local-seo/',
      '/dich-vu/seo/content-seo/'
    ]
  },
  {
    name: 'Social',
    keys: [
      '/dich-vu/social-media/quan-tri-fanpage/',
      '/dich-vu/social-media/facebook-content/',
      '/dich-vu/social-media/short-video/'
    ]
  },
  {
    name: 'Phần mềm',
    keys: [
      '/phan-mem/#sw-need-crm',
      '/phan-mem/#sw-need-shop',
      '/phan-mem/#sw-need-data'
    ]
  },
  assistantLane
];

export const plans = new Map([
  ['/dich-vu/quang-cao-da-kenh/toi-uu-chuyen-doi-quang-cao/', {
    label: "Quảng cáo chưa ra khách",
    title: "Đánh giá chiến dịch",
    desc: "Đối chiếu từ khóa, mẫu quảng cáo và trang đích để tìm những lượt nhấp tốn tiền nhưng sai nhu cầu.",
    items: [
      "Danh sách truy vấn nên giữ hoặc loại",
      "Kiểm tra biểu mẫu và cuộc gọi từ quảng cáo",
      "Đề xuất điều chỉnh ngân sách theo nhóm từ khóa"
    ],
    cost: "Tùy số chiến dịch, kênh và lịch sử dữ liệu. Ngân sách quảng cáo được tính riêng."
  }],
  ['/dich-vu/website-landing-page/cro-toi-uu-chuyen-doi/', {
    label: "Có lượt xem, ít đơn hoặc liên hệ",
    title: "Tối ưu chuyển đổi website",
    desc: "Tìm bước khách hay bỏ dở khi gửi yêu cầu hoặc đặt hàng, sửa điểm vướng và đo lại kết quả.",
    items: [
      "Bản ghi các bước gây khó cho khách",
      "Đề xuất sửa nội dung và giao diện",
      "Đối chiếu số lượt hoàn tất trước và sau khi sửa"
    ],
    cost: "Tùy số trang, nền tảng và phạm vi chỉnh sửa cần thực hiện."
  }],
  ['/dich-vu/crm-quan-ly-khach-hang/lead-pipeline/', {
    label: "Bỏ sót khách cần gọi lại",
    title: "Thiết lập CRM",
    desc: "Tập trung yêu cầu từ các kênh vào một nơi để đội ngũ biết ai cần gọi lại, vào lúc nào.",
    items: [
      "Các trạng thái chăm sóc khách hàng",
      "Quy tắc phân công người phụ trách",
      "Lịch nhắc việc và báo cáo theo nguồn"
    ],
    cost: "Tùy số người dùng và kênh cần kết nối. Phí phần mềm được ghi riêng."
  }],
  ['/dich-vu/website-landing-page/landing-page/', {
    label: "Nhận đăng ký từ quảng cáo",
    title: "Landing Page",
    desc: "Giới thiệu ưu đãi và nhận đăng ký trên một trang riêng cho chiến dịch.",
    items: [
      "Một trang đích trên máy tính và điện thoại",
      "Biểu mẫu gửi thông tin đến nơi bạn chọn",
      "Theo dõi lượt đăng ký thành công"
    ],
    cost: "Theo nội dung, hình ảnh và chức năng của một trang."
  }],
  ['/dich-vu/website-landing-page/website-ban-hang/', {
    label: "Bán hàng trực tuyến",
    title: "Website bán hàng",
    desc: "Cho cửa hàng nhiều sản phẩm. Khách lọc, chọn phiên bản và đặt hàng trên website.",
    items: [
      "Danh mục, bộ lọc và trang sản phẩm",
      "Giỏ hàng và quy trình đặt hàng",
      "Hướng dẫn quản lý sản phẩm và đơn hàng"
    ],
    cost: "Theo số sản phẩm, phương thức thanh toán và giao hàng."
  }],
  ['/dich-vu/website-landing-page/tich-hop-he-thong/', {
    label: "Kết nối phần mềm",
    title: "Tích hợp hệ thống",
    desc: "Kết nối website bạn đang dùng với CRM, kho hoặc cổng thanh toán để giảm nhập liệu thủ công.",
    items: [
      "Sơ đồ dữ liệu cần chuyển giữa hai hệ thống",
      "Kết nối và kiểm tra bằng dữ liệu thử",
      "Hướng dẫn đối soát và xử lý lỗi"
    ],
    cost: "Theo số kết nối và quy tắc xử lý dữ liệu. Phí phần mềm và chi phí làm website mới được báo riêng."
  }],
  ['/dich-vu/quang-cao-da-kenh/google-ads/', {
    label: 'Tìm khách trên Google',
    title: 'Google Ads',
    desc: 'Đưa khách đang tìm sản phẩm đến đúng trang bán hàng và theo dõi cuộc gọi, đơn hàng từ từng nhóm từ khóa.',
    items: [
      'Bộ từ khóa và danh sách từ cần loại trừ',
      'Mẫu quảng cáo kèm liên kết và nút gọi',
      'Báo cáo chi phí cho mỗi yêu cầu tư vấn'
    ],
    cost: 'Theo số chiến dịch và khu vực quảng cáo. Ngân sách trả cho Google tính riêng.'
  }],
  ['/dich-vu/quang-cao-da-kenh/facebook-ads/', {
    label: 'Nhận tin nhắn trên Facebook',
    title: 'Facebook Ads',
    desc: 'Thử nhiều cách giới thiệu sản phẩm và so sánh số cuộc trò chuyện có nhu cầu mua.',
    items: [
      'Mẫu ảnh và nội dung cho từng nhóm khách',
      'Lời chào và câu hỏi mở đầu trên Messenger',
      'Chi phí mỗi cuộc trò chuyện theo mẫu'
    ],
    cost: 'Theo số mẫu và nhóm khách. Ngân sách trả cho Meta tính riêng.'
  }],
  ['/dich-vu/quang-cao-da-kenh/tiktok-ads/', {
    label: 'Quảng cáo video trên TikTok',
    title: 'TikTok Ads',
    desc: 'So sánh các phiên bản video để biết cách mở đầu nào giữ được người xem và đưa họ đến trang sản phẩm.',
    items: [
      'Kịch bản video dọc theo sản phẩm',
      'Thiết lập quảng cáo và liên kết mua hàng',
      'Đối chiếu lượt xem, lượt nhấp và đơn hàng'
    ],
    cost: 'Theo số video và chiến dịch. Chi phí sản xuất và ngân sách quảng cáo được tách riêng.'
  }],
  ['/dich-vu/seo/seo-tong-the/', {
    label: 'Tăng lượt tìm kiếm tự nhiên',
    title: 'SEO tổng thể',
    desc: 'Xác định khách tìm gì trên Google và chọn trang dịch vụ, sản phẩm cần ưu tiên cải thiện.',
    items: [
      'Bộ từ khóa gắn với từng trang đích',
      'Danh sách lỗi kỹ thuật cần xử lý',
      'Báo cáo lượt tìm kiếm và yêu cầu tư vấn'
    ],
    cost: 'Theo quy mô website, số nhóm từ khóa và khối lượng nội dung mỗi tháng.'
  }],
  ['/dich-vu/seo/local-seo/', {
    label: 'Hiện diện trên Google Maps',
    title: 'SEO địa phương',
    desc: 'Giúp người tìm kiếm gần cửa hàng thấy đúng địa chỉ, giờ mở cửa và số điện thoại.',
    items: [
      'Rà soát hồ sơ từng địa điểm trên Google',
      'Đồng bộ thông tin cửa hàng trên website',
      'Theo dõi lượt gọi và yêu cầu chỉ đường'
    ],
    cost: 'Theo số địa điểm và tình trạng hồ sơ hiện tại.'
  }],
  ['/dich-vu/seo/content-seo/', {
    label: 'Xây dựng nội dung tìm kiếm',
    title: 'Nội dung SEO',
    desc: 'Trả lời câu hỏi khách thường đặt trước khi mua và dẫn họ đến sản phẩm phù hợp.',
    items: [
      'Bản đồ chủ đề và từ khóa',
      'Dàn ý, bài viết và liên kết nội bộ',
      'Kế hoạch cập nhật các bài đã đăng'
    ],
    cost: 'Theo số bài và mức độ nghiên cứu chuyên môn.'
  }],
  ['/dich-vu/social-media/quan-tri-fanpage/', {
    label: 'Chăm sóc trang Facebook',
    title: 'Quản trị Fanpage',
    desc: 'Lên lịch đăng đều đặn và phân công người trả lời khi khách bình luận hoặc gửi tin nhắn.',
    items: [
      'Rà soát hồ sơ và quyền quản lý trang',
      'Lịch nội dung và lịch trực hộp thư',
      'Báo cáo tương tác và tin nhắn mỗi tháng'
    ],
    cost: 'Theo số trang, tần suất đăng và thời gian hỗ trợ khách.'
  }],
  ['/dich-vu/social-media/facebook-content/', {
    label: 'Sản xuất bài đăng',
    title: 'Nội dung Facebook',
    desc: 'Giới thiệu sản phẩm qua bài ảnh, hỏi đáp và câu chuyện sử dụng thực tế.',
    items: [
      'Chủ đề từng tuần theo mục tiêu bán hàng',
      'Nội dung bài viết kèm hình ảnh',
      'Lịch duyệt và đăng bài'
    ],
    cost: 'Theo số bài và loại hình ảnh cần sản xuất.'
  }],
  ['/dich-vu/social-media/short-video/', {
    label: 'Làm video cho mạng xã hội',
    title: 'Video ngắn',
    desc: 'Từ một buổi quay, dựng các phiên bản phù hợp với Reels, TikTok và YouTube Shorts.',
    items: [
      'Kịch bản và danh sách cảnh quay',
      'Bản dựng dọc có phụ đề',
      'So sánh thời lượng xem trên từng kênh'
    ],
    cost: 'Theo số buổi quay, video và phiên bản cần bàn giao.'
  }],
  ['/phan-mem/#sw-need-crm', {
    label: 'Quản lý khách hàng',
    title: 'Chăm sóc khách hàng',
    sample: '/dich-vu/crm-quan-ly-khach-hang/cham-soc-khach-hang-tren-crm/',
    desc: 'Nhân viên xem danh sách cần gọi hôm nay, lịch hẹn tiếp theo và ghi chú từ lần trao đổi trước.',
    items: [
      'Hồ sơ và lịch sử tư vấn của từng khách',
      'Phân công và nhắc lịch gọi lại',
      'Danh sách khách cần chăm sóc sau mua'
    ],
    cost: 'Theo số người dùng và quy trình chăm sóc cần thiết lập.'
  }],
  ['/phan-mem/#sw-need-shop', {
    label: 'Quản lý đơn và thanh toán',
    title: 'Quản lý đơn hàng',
    sample: '/dich-vu/website-landing-page/website-ban-hang/',
    step: 4,
    desc: 'Đội vận hành kiểm tra đơn chờ xử lý, tình trạng giao hàng và khoản thanh toán cần đối soát.',
    items: [
      'Danh sách đơn theo trạng thái',
      'Thông tin sản phẩm và tồn kho',
      'Đối soát giao hàng và thanh toán'
    ],
    cost: 'Theo số kênh bán, kho và hệ thống cần kết nối.'
  }],
  ['/phan-mem/#sw-need-data', {
    label: 'Theo dõi doanh thu và chi phí',
    title: 'Báo cáo kinh doanh',
    sample: '/dich-vu/du-lieu-phan-tich/dashboard/',
    step: 3,
    desc: 'Xem doanh thu, chi phí quảng cáo và tỷ lệ chốt đơn trên cùng một báo cáo.',
    items: [
      'Kết nối dữ liệu bán hàng và quảng cáo',
      'Bảng chỉ số theo từng bộ phận',
      'Cảnh báo khi chỉ số vượt ngưỡng đã chọn'
    ],
    cost: 'Theo số nguồn dữ liệu, chỉ số và tần suất cập nhật.'
  }],
  ['/dich-vu/ai-tu-dong-hoa/ai-chatbot/', {
    label: "Tư vấn sản phẩm",
    title: "Trợ lý tư vấn sản phẩm",
    desc: "Trợ lý trả lời từ thông tin sản phẩm đã duyệt và mời nhân viên hỗ trợ khi thiếu dữ liệu.",
    items: [
      "Kho câu hỏi và nguồn trả lời",
      "Kịch bản tư vấn trên website",
      "Quy tắc chuyển cho nhân viên"
    ],
    cost: "Theo số sản phẩm và nguồn tài liệu. Phí sử dụng AI được ghi riêng."
  }],
  ['/dich-vu/ai-tu-dong-hoa/ai-agent/', {
    label: "Đặt lịch hẹn",
    title: "Trợ lý đặt lịch",
    desc: "Ghi nhận nhu cầu, thời gian khách mong muốn và chuyển lịch cho nhân viên xác nhận.",
    items: [
      "Kịch bản hỏi nhu cầu và giờ hẹn",
      "Thông báo lịch chờ xác nhận",
      "Quy tắc xử lý khi khách đổi giờ"
    ],
    cost: "Theo số điểm hẹn và hệ thống lịch cần kết nối."
  }],
  ['/dich-vu/ai-tu-dong-hoa/crm-automation/', {
    label: "Chuyển cho nhân viên",
    title: "Kết nối AI với CRM",
    desc: "Trợ lý chuyển tóm tắt cuộc trò chuyện và nhu cầu của khách vào CRM để nhân viên tiếp tục tư vấn.",
    items: [
      "Thông tin khách đồng ý chia sẻ",
      "Tóm tắt nội dung cần hỗ trợ",
      "Phân công và nhắc nhân viên gọi lại"
    ],
    cost: "Theo số kênh và phần mềm cần kết nối. Phí sử dụng nền tảng được ghi riêng."
  }]
]);
