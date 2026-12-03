import {esc,ico,crumbs,dateVi,pad} from './lib.mjs';
import {articles} from './data-articles.mjs';
import {readingMinutes,fold,accentOf,paths,categories} from './article-meta.mjs';
import {coverArt} from './cover-art.mjs';

const artMeta={
 'chi-so':['#8ce5ec','#e6bd83','target','ĐỌC ĐÚNG DỮ LIỆU'],
 'ngan-sach':['#f1c798','#dcaeb3','chart','HIỂU TRƯỚC KHI TĂNG'],
 seo:['#a4c4ff','#9ee0dc','search','XÂY GIÁ TRỊ DÀI HẠN'],
 'ai-agent':['#a5e2cf','#c0b3f0','spark','KẾT NỐI CÔNG VIỆC'],
 website:['#c3b5fc','#b7dcf7','browser','THIẾT KẾ CHO KẾT NỐI'],
 ga4:['#f4da9a','#a5d8c9','chart','TỪ DỮ LIỆU ĐẾN QUYẾT ĐỊNH'],
 content:['#f3b7cf','#e9cca8','mega','MỖI NỘI DUNG, MỘT MỤC TIÊU'],
 kenh:['#ecc59e','#c8db9d','bag','CHỌN KÊNH PHÙ HỢP']
};
export function journalArt(article){
 if(article.image)return `<span class="jr-art jr-art-photo"><img src="${esc(article.image)}" alt="${esc(article.coverAlt)}" loading="lazy" decoding="async"></span>`;
 const [accent,second,icon,label]=artMeta[article.cover]||artMeta.content;
 return `<span class="jr-art" aria-hidden="true" style="--ja:${accent};--ja-second:${second}"><span class="jr-art-orbit"></span><span class="jr-art-back"></span><span class="jr-art-window"><span class="jr-art-chrome"><i></i><i></i><i></i><b>ONMATE / INSIGHT</b></span>${coverArt(article.cover)}</span><span class="jr-art-gem"></span><span class="jr-art-symbol">${ico(icon)}</span><span class="jr-art-label">${label}</span></span>`;
}
const meta=article=>`<time datetime="${article.date}">${dateVi(article.date)}</time><span>${readingMinutes(article)} phút đọc</span>`;
function card(article,i){
 return `<article class="jr-card bm-card" data-slug="${article.slug}" data-category="${article.categoryId}" data-search="${esc(fold([article.title,article.excerpt,article.category,article.serviceName].join(' ')))}"><a class="jr-card-link" href="/blog/${article.slug}/" aria-labelledby="t-${article.slug}"><span class="jr-card-art">${journalArt(article)}<i class="bm-step"></i></span><span class="jr-card-body"><span class="jr-category">${esc(article.category)}</span><h3 id="t-${article.slug}">${esc(article.title)}</h3><p>${esc(article.excerpt)}</p><span class="jr-card-foot">${meta(article)}<b class="jr-read-arrow" aria-hidden="true">↗</b><b class="bm-done">${ico('check')} Đã đọc</b></span></span></a></article>`;
}
function goal(path,i){
 const icons={ads:'target',web:'browser',commerce:'bag',ai:'spark'},color={ads:'#8ce5ec',web:'#c3b5fc',commerce:'#edc29a',ai:'#a5e2cf'};
 return `<button class="jr-path bm-goal" type="button" data-goal="${path.id}" data-title="${esc(path.title)}" data-slugs="${path.steps.map(a=>a.slug).join(' ')}" aria-pressed="false" style="--jp:${color[path.accent]}"><span class="jr-path-top"><span class="jr-path-icon">${ico(icons[path.accent])}</span><span>${pad(i+1)}</span></span><b>${esc(path.title)}</b><span class="jr-path-hint">${esc(path.hint)}</span><span class="jr-path-foot"><small>${path.steps.length} bài · ${path.steps.reduce((s,a)=>s+readingMinutes(a),0)} phút</small><i aria-hidden="true">↗</i></span><span class="bm-goal-read"></span></button>`;
}
export function journalIndex(leadSection){
 if(!articles.length)return '<section class="jr-top"><div class="jr-wrap"><p class="jr-eyebrow">ONMATE JOURNAL</p><h1>Góc nhìn ONMATE</h1><p>Các bài viết mới đang được chuẩn bị.</p></div></section>';
 const featured=articles[0],picks=[articles[4],articles[3],...articles.slice(1)].filter((a,i,all)=>a&&a!==featured&&all.indexOf(a)===i).slice(0,2),range=`${Math.min(...articles.map(readingMinutes))}–${Math.max(...articles.map(readingMinutes))}`;
 return `<section class="jr-top" aria-labelledby="page-title"><div class="jr-wrap">
<div class="jr-masthead">${crumbs([['Trang chủ','/#gateway'],['Blog']])}<span>MARKETING · CÔNG NGHỆ · AI</span></div>
<div class="jr-intro"><div><p class="jr-eyebrow"><i></i>ONMATE JOURNAL</p><h1 id="page-title">Marketing, dữ liệu<br><em>và ứng dụng AI</em></h1></div><div class="jr-intro-note"><p>Góc nhìn về marketing, công nghệ và AI. <br>Từ những câu hỏi thực tế đến gợi ý cho bước tiếp theo.</p><a href="#articles">Khám phá ${articles.length} bài viết <span aria-hidden="true">↘</span></a></div></div>
<div class="jr-feature-grid"><a class="jr-feature" href="/blog/${featured.slug}/" aria-labelledby="featured-title"><span class="jr-feature-image">${journalArt(featured)}<span class="jr-feature-tag"><i></i>BÀI MỚI NHẤT</span></span><span class="jr-feature-copy"><span class="jr-category">${esc(featured.category)}</span><h2 id="featured-title">${esc(featured.title)}</h2><p>${esc(featured.excerpt)}</p><span class="jr-feature-foot">${meta(featured)}<b>Đọc bài viết <span aria-hidden="true">↗</span></b></span></span></a>
<aside class="jr-picks" aria-labelledby="picks-title"><div class="jr-picks-head"><h2 id="picks-title">Gợi ý cho bạn</h2><span>02 GÓC NHÌN</span></div>${picks.map(a=>`<a class="jr-pick" href="/blog/${a.slug}/"><span class="jr-pick-art">${journalArt(a)}</span><span class="jr-pick-copy"><span class="jr-category">${esc(a.category)}</span><h3>${esc(a.title)}</h3><span class="jr-pick-meta">${readingMinutes(a)} phút đọc <b aria-hidden="true">↗</b></span></span></a>`).join('')}<a class="jr-index-link" href="#reading-paths"><span>Chưa biết bắt đầu từ đâu?<b>Chọn một lộ trình đọc.</b></span>${ico('arrow')}</a></aside></div>
</div></section>
<section class="jr-paths" id="reading-paths" aria-labelledby="paths-title"><div class="jr-wrap"><div class="jr-section-head"><div><p class="jr-eyebrow"><i></i>ĐỌC THEO NHU CẦU</p><h2 id="paths-title">Bạn đang cần giải quyết <em>việc gì?</em></h2></div><p>Chọn một tình huống để biết nên đọc bài nào trước. Mỗi bài chỉ ${range} phút.</p></div><div class="jr-path-grid" id="blog-goals" role="group" aria-label="Chọn tình huống của bạn">${paths.map(goal).join('')}</div></div></section>
<section class="jr-library" id="articles" aria-labelledby="list-title"><div class="jr-wrap"><div class="jr-library-head" id="danh-sach"><div><p class="jr-eyebrow"><i></i>THƯ VIỆN GÓC NHÌN</p><h2 id="list-title">Tất cả bài viết</h2><p id="blog-result-count" role="status" aria-live="polite">${articles.length} bài · mới nhất trước</p></div><div class="jr-search-wrap"><div class="bm-search" role="search">${ico('search')}<label class="sr-only" for="article-search">Tìm bài viết</label><input id="article-search" type="search" placeholder="Tìm điều bạn đang quan tâm…" autocomplete="off" spellcheck="false"><kbd aria-hidden="true">/</kbd><button id="blog-x" type="button" hidden aria-label="Xóa từ khóa">×</button></div><p class="jr-search-hints">Thử: ${['GA4','SEO','AI Agent','Ngân sách'].map(w=>`<button class="bm-kw" type="button" data-q="${w}">${w}</button>`).join('')}</p></div></div>
<div class="jr-filter-bar"><div class="jr-categories" role="group" aria-label="Lọc theo chủ đề"><button type="button" data-category-filter="" aria-pressed="true">Tất cả <span>${articles.length}</span></button>${categories.map(c=>`<button type="button" data-category-filter="${c.id}" aria-pressed="false">${esc(c.label)} <span>${c.count}</span></button>`).join('')}</div><button id="blog-clear" type="button" hidden>Xóa lọc <span aria-hidden="true">×</span></button></div>
<div class="jr-grid" id="blog-grid">${articles.map(card).join('')}</div><div class="jr-empty" id="blog-empty" hidden>${ico('search')}<h3>Chưa có bài viết phù hợp</h3><p>Thử từ khóa ngắn hơn hoặc xóa bộ lọc để xem tất cả bài viết.</p><button type="button" id="blog-reset">Xóa bộ lọc</button></div></div></section>
${leadSection('','blog',{kicker:'Chưa thấy đúng việc của bạn?',title:'Kể ngắn tình huống, <em>biết nên bắt đầu từ đâu.</em>',lead:'Bài viết chỉ là điểm khởi đầu. Phạm vi cụ thể cần dữ liệu của chính doanh nghiệp bạn.'})}`;
}
