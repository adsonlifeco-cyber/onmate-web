import {loadContent} from '../../tools/content.mjs';

const coverDescriptions = {
  'chi-so': 'Chuyên viên xem các chỉ số chiến dịch Google Ads trên máy tính',
  'ngan-sach': 'Hai đồng nghiệp đối chiếu ngân sách với biểu đồ tăng trưởng',
  seo: 'Kết quả tìm kiếm sản phẩm gốm trên Google',
  'ai-agent': 'Nhân viên kiểm tra các bước của quy trình tự động hóa trên màn hình',
  website: 'So sánh trang bán đồ nội thất trên điện thoại và máy tính',
  ga4: 'Bảng phân tích sự kiện và phễu chuyển đổi trên màn hình máy tính',
  content: 'Sắp đặt sản phẩm trước máy ảnh trong buổi chụp nội dung',
  kenh: 'Chủ cửa hàng đóng gói sản phẩm bên cạnh điện thoại và máy tính'
};

const content = loadContent(undefined, {includeDrafts: process.env.CMS_INCLUDE_DRAFTS === '1'});
export const articles = content.articles.map(article => {
  if (article.image) return article;
  const key = Object.hasOwn(coverDescriptions, article.cover) ? article.cover : 'content';
  return {...article, image: '/studio/journal/' + key + '.webp', coverAlt: coverDescriptions[key]};
});
