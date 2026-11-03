// Small helpers shared by the Blog index, the article template and the Blog hero.
import { groupMeta } from './lib.mjs';
import { articles } from './data-articles.mjs';

const words = article => article.sections.flat().join(' ').split(/\s+/).filter(Boolean).length + article.excerpt.split(/\s+/).length;
export const readingMinutes = article => Math.max(2, Math.round(words(article) / 200));
export const fold = text => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'd');
export const accentOf = article => groupMeta[article.categoryId]?.accent || 'ads';
export const categories = [...new Map(articles.map(a => [a.categoryId, a.category])).entries()].map(([id, label]) => ({ id, label, count: articles.filter(a => a.categoryId === id).length }));

// Reading paths: each one chains articles in the order they are best read (and is a "situation" tile on /blog/: id = data-goal, hint = one plain-language line).
// Every article appears in at least one path.
export const paths = [
  { id: 'quang-cao', title: 'Chạy quảng cáo có kiểm soát', hint: 'Đang chạy quảng cáo, muốn biết tiền đi đâu.', accent: 'ads', steps: ['google-ads-2026-chi-so-thuc-su-can-theo-doi', 'khong-phai-cu-tang-ngan-sach-la-quang-cao-se-tang-truong', 'ga4-gtm-du-lieu-chuyen-doi-doanh-nghiep-nen-bat-dau-tu-dau'] },
  { id: 'website', title: 'Website làm việc cho bạn', hint: 'Có website nhưng khách chưa liên hệ.', accent: 'web', steps: ['website-dep-chua-du-7-diem-anh-huong-truc-tiep-den-chuyen-doi', 'ga4-gtm-du-lieu-chuyen-doi-doanh-nghiep-nen-bat-dau-tu-dau', 'seo-khong-chi-la-thu-hang-xay-tai-san-tim-kiem'] },
  { id: 'ban-hang', title: 'Bán hàng trực tuyến', hint: 'Đang chọn nơi bán: sàn hay website.', accent: 'commerce', steps: ['shopee-tiktok-shop-hay-website-dau-la-kenh-nen-uu-tien', 'website-dep-chua-du-7-diem-anh-huong-truc-tiep-den-chuyen-doi', 'content-nhieu-nhung-khong-tao-doanh-thu-van-de-o-dau'] },
  { id: 'noi-dung-ai', title: 'Nội dung và tự động hóa', hint: 'Làm nhiều nội dung, muốn thử AI.', accent: 'ai', steps: ['seo-khong-chi-la-thu-hang-xay-tai-san-tim-kiem', 'content-nhieu-nhung-khong-tao-doanh-thu-van-de-o-dau', 'ai-agent-thay-doi-quy-trinh-marketing-nhu-the-nao'] }
].map(path => ({ ...path, steps: path.steps.map(slug => articles.find(a => a.slug === slug)).filter(Boolean) })).filter(path => path.steps.length);
