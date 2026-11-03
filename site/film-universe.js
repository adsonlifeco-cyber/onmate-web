// The shared sample "universe" of the film player: one made-up shop, one month of made-up figures, used by every video so the numbers
// agree from video to video (the order a customer places in the Zalo video is the same order that shows up in the CRM and in GA4).
// Everything here is sample data: the brand, the people, the phone numbers (0901 234 5xx), the prices and the figures. Nothing is a
// real result; every screen that shows these numbers carries the "Dựng lại · dữ liệu mẫu" badge. Pure data, no DOM: it loads in Node too.
//
//   import {BRAND, PRODUCTS, CUSTOMERS, CHANNELS, totals, rowsByChannel, calc, fmt} from './film-universe.js';
//
// Identities:  cost = clicks × cpc · ctr = clicks ÷ impressions · cpa = cost ÷ orders · roas = revenue ÷ cost · the total of the channels is
// the total of the shop. `check` (below) proves these on load in the tests; keep any new table derived from these rows, never typed in.
import {nf} from './film-kit.js';

/* ---------- the shops ---------- */
export const BRAND = {
  name: 'Nhà Thơm (mẫu)', short: 'Nhà Thơm', ini: 'NT', domain: 'nhathom.example', page: p => 'nhathom.example' + (p ? '/' + p : ''),
  tagline: 'Nến thơm thiên nhiên', phone: '0900 000 000', phoneNote: 'số mẫu', email: 'xinchao@nhathom.example', city: 'TP. Hồ Chí Minh',
  ga: {property: 'Nhà Thơm (mẫu) - web', id: 'G-0000000000'}, ads: {account: 'Nhà Thơm (mẫu)', id: '123-456-7890'}
};
// the second shop, for services a candle shop does not fit (corporate website, strategy). Not in use until the client approves it.
export const BRAND_B2B = {
  name: 'Cơ khí An Phát (mẫu)', short: 'An Phát', ini: 'AP', domain: 'anphat.example', page: p => 'anphat.example' + (p ? '/' + p : ''),
  tagline: 'Gia công cơ khí theo bản vẽ', phone: '0900 000 001', phoneNote: 'số mẫu', email: 'lienhe@anphat.example', city: 'Bình Dương', pending: true
};

/* ---------- products (prices are illustrations) ---------- */
export const PRODUCTS = [
  {id: 'nhai', name: 'Nến thơm hoa nhài 200g', slug: 'nen-hoa-nhai', price: 285000, hue: 24, cat: 'Nến thơm', scent: 'Hoa nhài', burn: '40 giờ'},
  {id: 'dan-huong', name: 'Nến thơm gỗ đàn hương 200g', slug: 'nen-go-dan-huong', price: 320000, hue: 58, cat: 'Nến thơm', scent: 'Gỗ đàn hương', burn: '40 giờ'},
  {id: 'tra-trang', name: 'Nến thơm trà trắng 200g', slug: 'nen-tra-trang', price: 295000, hue: 92, cat: 'Nến thơm', scent: 'Trà trắng', burn: '40 giờ'},
  {id: 'qua-tang', name: 'Bộ quà tặng nến thơm', slug: 'bo-qua-tang', price: 285000, hue: 14, cat: 'Quà tặng', scent: 'Chọn hương', burn: '25 giờ'},
  {id: 'cam-ngot', name: 'Nến thơm cam ngọt 100g', slug: 'nen-cam-ngot', price: 165000, hue: 34, cat: 'Nến thơm', scent: 'Cam ngọt', burn: '20 giờ'},
  {id: 'oai-huong', name: 'Nến thơm oải hương 100g', slug: 'nen-oai-huong', price: 165000, hue: 270, cat: 'Nến thơm', scent: 'Oải hương', burn: '20 giờ'},
  {id: 'tinh-dau', name: 'Tinh dầu thơm phòng 30ml', slug: 'tinh-dau-30ml', price: 125000, hue: 150, cat: 'Tinh dầu', scent: 'Chọn hương', burn: ''},
  {id: 'phu-kien', name: 'Bộ phụ kiện thắp nến', slug: 'phu-kien-thap-nen', price: 95000, hue: 200, cat: 'Phụ kiện', scent: '', burn: ''}
];
export const product = id => PRODUCTS.find(p => p.id === id);

/* ---------- customers (people and numbers are made up; 0901 234 5xx is not a real range of anyone) ---------- */
export const CUSTOMERS = [
  {id: 'c01', name: 'Lan Anh', phone: '0901 234 501', zalo: 'Lan Anh', city: 'TP. Hồ Chí Minh', first: 'zads', note: 'Hỏi nến hương nhài làm quà tặng'},
  {id: 'c02', name: 'Minh Châu', phone: '0901 234 512', zalo: 'Châu Minh', city: 'Hà Nội', first: 'gsearch', note: 'Quan tâm bộ quà tặng'},
  {id: 'c03', name: 'Quốc Bảo', phone: '0901 234 523', zalo: 'Bảo Q.', city: 'Đà Nẵng', first: 'meta', note: 'Mua cho phòng làm việc'},
  {id: 'c04', name: 'Thu Hà', phone: '0901 234 534', zalo: 'Hà Thu', city: 'TP. Hồ Chí Minh', first: 'tiktok', note: 'Xem video thắp nến'},
  {id: 'c05', name: 'Gia Hân', phone: '0901 234 545', zalo: 'Hân Hân', city: 'Cần Thơ', first: 'gshop', note: 'Hỏi giao hàng'},
  {id: 'c06', name: 'Đức Thịnh', phone: '0901 234 556', zalo: 'Thịnh Đức', city: 'Hải Phòng', first: 'seo', note: 'Đọc bài chọn nến thơm'},
  {id: 'c07', name: 'Bảo Ngọc', phone: '0901 234 567', zalo: 'Ngọc B.', city: 'TP. Hồ Chí Minh', first: 'gpmax', note: 'Đặt hai hộp quà'},
  {id: 'c08', name: 'Hoàng Nam', phone: '0901 234 578', zalo: 'Nam Hoàng', city: 'Hà Nội', first: 'yt', note: 'Xem video quảng cáo, hỏi hương gỗ'},
  {id: 'c09', name: 'Phương Thảo', phone: '0901 234 589', zalo: 'Thảo P.', city: 'Huế', first: 'direct', returning: true, note: 'Khách quay lại'},
  {id: 'c10', name: 'Tuấn Kiệt', phone: '0901 234 590', zalo: 'Kiệt Tuấn', city: 'Bình Dương', first: 'gdemand', note: 'Hỏi bảng giá sỉ nhỏ'},
  {id: 'c11', name: 'Mai Linh', phone: '0901 234 503', zalo: 'Linh Mai', city: 'TP. Hồ Chí Minh', first: 'meta', note: 'Hỏi nến oải hương'},
  {id: 'c12', name: 'Việt Hùng', phone: '0901 234 514', zalo: 'Hùng V.', city: 'Đồng Nai', first: 'gsearch', note: 'Gọi hotline, hỏi tặng đối tác'}
];
export const customer = id => CUSTOMERS.find(c => c.id === id);

/* ---------- the month: September 2026 (the calendar of the sample figures) ---------- */
export const PERIOD = {year: 2026, month: 9, days: 30, label: 'Tháng 9/2026', prev: 'Tháng 8/2026'};
const WEEKDAY = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
export const dayOf = i => new Date(Date.UTC(PERIOD.year, PERIOD.month - 1, i + 1)); // i = 0..29
export const weekday = i => WEEKDAY[dayOf(i).getUTCDay()];
export const isoDate = i => dayOf(i).toISOString().slice(0, 10);
export const dmy = i => { const d = dayOf(i); return `${String(d.getUTCDate()).padStart(2, '0')}/${String(d.getUTCMonth() + 1).padStart(2, '0')}/${d.getUTCFullYear()}`; };
export const dm = i => dmy(i).slice(0, 5);

/* ---------- channels: where the visitors come from ----------
   budget = sample daily spend (đ), cpc = typical cost per click, ctr = click-through rate, cr = share of clicks that become an order (paid
   channels); organic channels have no cost and a fixed number of visits a day.                                                             */
export const CHANNELS = [
  {id: 'gsearch', name: 'Google Search', group: 'Google Ads', campaign: 'NT_Search_Nến thơm', utm: ['google', 'cpc'], paid: true, budget: 420000, cpc: 3000, ctr: .062, cr: .034, color: '#4285f4'},
  {id: 'gpmax', name: 'Performance Max', group: 'Google Ads', campaign: 'NT_PMax_Tất cả sản phẩm', utm: ['google', 'cpc'], paid: true, budget: 360000, cpc: 2200, ctr: .018, cr: .029, color: '#34a853'},
  {id: 'gshop', name: 'Google Shopping', group: 'Google Ads', campaign: 'NT_Shopping_Nến thơm', utm: ['google', 'cpc'], paid: true, budget: 240000, cpc: 2500, ctr: .011, cr: .038, color: '#fbbc05'},
  {id: 'gdemand', name: 'Demand Gen', group: 'Google Ads', campaign: 'NT_DemandGen_Quà tặng', utm: ['google', 'cpc'], paid: true, budget: 150000, cpc: 1800, ctr: .009, cr: .012, color: '#ea4335'},
  {id: 'yt', name: 'YouTube', group: 'Google Ads', campaign: 'NT_Video_Thắp nến', utm: ['youtube', 'video'], paid: true, budget: 120000, cpc: 1200, ctr: .007, cr: .008, color: '#ff0000'},
  {id: 'meta', name: 'Facebook · Instagram', group: 'Meta Ads', campaign: 'NT_Meta_Bộ sưu tập', utm: ['facebook', 'paid_social'], paid: true, budget: 380000, cpc: 2600, ctr: .014, cr: .021, color: '#1877f2'},
  {id: 'tiktok', name: 'TikTok', group: 'TikTok Ads', campaign: 'NT_TikTok_Video ngắn', utm: ['tiktok', 'paid_social'], paid: true, budget: 200000, cpc: 1900, ctr: .012, cr: .014, color: '#111111'},
  {id: 'zalo', name: 'Zalo OA', group: 'Zalo', campaign: 'NT_Zalo_Nhắn tin', utm: ['zalo', 'oa'], paid: false, visits: 34, cr: .09, color: '#0068ff'},
  {id: 'seo', name: 'Tìm kiếm tự nhiên', group: 'SEO', campaign: '(organic)', utm: ['google', 'organic'], paid: false, visits: 58, cr: .022, color: '#0b8043'},
  {id: 'direct', name: 'Trực tiếp', group: 'Khác', campaign: '(direct)', utm: ['(direct)', '(none)'], paid: false, visits: 41, cr: .027, color: '#7d8795'},
  {id: 'zads', name: 'Zalo Ads', group: 'Zalo', campaign: 'NT_ZaloAds_Nhắn tin', utm: ['zalo', 'paid_social'], paid: true, budget: 150000, cpc: 2100, ctr: .010, cr: .03, color: '#0068ff'}
];
export const channel = id => CHANNELS.find(c => c.id === id);

/* ---------- a seeded random source, so every build and every video draws the same month ---------- */
const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const wave = i => 1 + .12 * Math.sin(i / 30 * Math.PI * 2 * 2.1) + (/^(T7|CN)$/.test(weekday(i)) ? .1 : 0); // a weekly rhythm
const round100 = n => Math.max(100, Math.round(n / 100) * 100);

/* ---------- one row per channel per day ---------- */
const buildRows = () => {
  const rows = [];
  CHANNELS.forEach((ch, ci) => {
    const r = rng(7919 * (ci + 3));
    for (let i = 0; i < PERIOD.days; i++) {
      const w = wave(i) * (.9 + r() * .2);
      let impr = 0, clicks, cpc = 0, cost = 0;
      if (ch.paid) {
        cpc = round100(ch.cpc * (.92 + r() * .16));
        clicks = Math.max(1, Math.round(ch.budget * w * (.95 + r() * .1) / cpc)); // whole clicks, so cost = clicks × cpc exactly
        cost = clicks * cpc;
        impr = Math.max(clicks, Math.round(clicks / (ch.ctr * (.9 + r() * .2))));
      } else clicks = Math.max(1, Math.round(ch.visits * w * (.85 + r() * .3)));
      const orders = Math.min(clicks, Math.round(clicks * ch.cr * (.7 + r() * .6)));
      rows.push({day: i, channel: ch.id, impr, clicks, cpc, cost, orders, revenue: 0});
    }
  });
  return rows;
};
export const ROWS = buildRows();

/* ---------- orders: the rows above say how many; this says who bought what (revenue = the sum of the baskets) ---------- */
const BASKETS = [['nhai'], ['dan-huong'], ['tra-trang'], ['qua-tang'], ['nhai', 'phu-kien'], ['qua-tang', 'qua-tang'], ['cam-ngot', 'oai-huong'], ['tra-trang', 'tinh-dau'], ['dan-huong', 'phu-kien'], ['oai-huong']];
const buildOrders = () => {
  const r = rng(424242), out = [];
  for (const row of ROWS) {
    for (let k = 0; k < row.orders; k++) {
      const basket = BASKETS[Math.floor(r() * BASKETS.length)], lines = basket.map(id => ({id, qty: 1, price: product(id).price}));
      const value = lines.reduce((a, l) => a + l.price * l.qty, 0);
      out.push({no: 0, day: row.day, channel: row.channel, customer: null, lines, value});
      row.revenue += value;
    }
  }
  out.sort((a, b) => a.day - b.day || a.channel.localeCompare(b.channel)).forEach((o, i) => { o.no = 'NT' + String(2601 + i).padStart(5, '0'); });
  // only the made-up customers have a name; every other order is an anonymous shopper. Each named customer bought on the channel they
  // first came from (the CRM and Zalo videos follow them); a returning customer has a second, later order.
  CUSTOMERS.forEach((c, i) => {
    const mine = out.filter(o => o.channel === c.first && !o.customer);
    if (!mine.length) return;
    mine[(i * 5 + 2) % mine.length].customer = c.id;
    if (c.returning) { const later = mine.filter(o => !o.customer && o.day > out.find(x => x.customer === c.id).day); if (later.length) later[(i * 3) % later.length].customer = c.id; }
  });
  return out;
};
export const ORDERS = buildOrders();

/* ---------- totals ---------- */
const sum = (rows, k) => rows.reduce((a, r) => a + r[k], 0);
export const calc = {
  cost: (clicks, cpc) => clicks * cpc,
  ctr: (clicks, impr) => impr ? clicks / impr : 0,
  cpc: (cost, clicks) => clicks ? cost / clicks : 0,
  cr: (orders, clicks) => clicks ? orders / clicks : 0,
  cpa: (cost, orders) => orders ? cost / orders : 0,
  roas: (revenue, cost) => cost ? revenue / cost : 0,
  aov: (revenue, orders) => orders ? revenue / orders : 0,
  share: (a, b) => b ? a / b : 0
};
const fold = rows => { const t = {impr: sum(rows, 'impr'), clicks: sum(rows, 'clicks'), cost: sum(rows, 'cost'), orders: sum(rows, 'orders'), revenue: sum(rows, 'revenue')}; return {...t, ctr: calc.ctr(t.clicks, t.impr), cpc: calc.cpc(t.cost, t.clicks), cr: calc.cr(t.orders, t.clicks), cpa: calc.cpa(t.cost, t.orders), roas: calc.roas(t.revenue, t.cost), aov: calc.aov(t.revenue, t.orders)}; };
export const rowsByChannel = id => ROWS.filter(r => r.channel === id);
export const rowsByDay = i => ROWS.filter(r => r.day === i);
export const channelTotals = id => fold(rowsByChannel(id));
export const dayTotals = i => fold(rowsByDay(i));
export const totals = (ids = CHANNELS.map(c => c.id)) => fold(ROWS.filter(r => ids.includes(r.channel)));
export const paidTotals = () => totals(CHANNELS.filter(c => c.paid).map(c => c.id));
export const groupTotals = group => totals(CHANNELS.filter(c => c.group === group).map(c => c.id));
export const groups = () => [...new Set(CHANNELS.map(c => c.group))];
// split(channelId, [['Nhóm A', .5, 1.3], ['Nhóm B', .3, .8], ['Nhóm C', .2, 1]]) -> one row per part; the parts add up to the channel exactly
// (the last takes the remainder). share = share of impressions, clicks and spend; the optional third number tilts the share of orders and
// revenue (1.3 = converts better than its spend, .8 = worse), so the parts do not all show the same ROAS.
export const split = (id, parts) => {
  const t = channelTotals(id), used = {}, tilt = parts.reduce((a, p) => a + p[1] * (p[2] ?? 1), 0);
  return parts.map(([name, share, k = 1], i) => {
    const r = {name, share}, last = i === parts.length - 1;
    for (const key of ['impr', 'clicks', 'cost', 'orders', 'revenue']) {
      const sh = key === 'orders' || key === 'revenue' ? share * k / tilt : share;
      const unit = key === 'revenue' ? 1000 : key === 'cost' ? 100 : 1; // money keeps the round endings of the real rows
      r[key] = last ? t[key] - (used[key] || 0) : Math.round(t[key] * sh / unit) * unit;
      used[key] = (used[key] || 0) + r[key];
    }
    return {...r, ctr: calc.ctr(r.clicks, r.impr), cpc: calc.cpc(r.cost, r.clicks), cr: calc.cr(r.orders, r.clicks), cpa: calc.cpa(r.cost, r.orders), roas: calc.roas(r.revenue, r.cost)};
  });
};
// totals of a window of days (a..b inclusive, 0-based) for some channels, e.g. the last 7 days: rangeTotals(23, 29)
export const rangeTotals = (a, b, ids = CHANNELS.map(c => c.id)) => fold(ROWS.filter(r => r.day >= a && r.day <= b && ids.includes(r.channel)));
// the funnel behind any totals (a channel, a window, the whole shop): every step is derived from clicks and orders, so it always narrows
// and always ends at the orders that really exist. Used by the Pixel / GA4 / checkout screens.
export const funnelOf = t => {
  const purchase = t.orders, checkout = Math.round(purchase * 1.9), cart = Math.round(purchase * 3.6), view = Math.round(t.clicks * .52);
  return {sessions: t.clicks, pageviews: Math.round(t.clicks * 1.9), view, cart: Math.max(cart, checkout), checkout, purchase};
};
export const series = (id, key) => rowsByChannel(id).map(r => r[key]); // 30 numbers, for a chart
export const daily = key => Array.from({length: PERIOD.days}, (_, i) => dayTotals(i)[key]);

/* ---------- search terms, with fixed anchors (the three match types of the Google Ads video use exactly these rows) ---------- */
export const KEYWORDS = [
  {kw: 'nến thơm thiên nhiên', match: 'Đối sánh chính xác', impr: 1840, clicks: 96, cpc: 3200},
  {kw: 'nến thơm thiên nhiên', match: 'Đối sánh cụm từ', impr: 5210, clicks: 164, cpc: 2800},
  {kw: 'nến thơm thiên nhiên', match: 'Đối sánh rộng', impr: 12400, clicks: 231, cpc: 2400},
  {kw: 'nến thơm quà tặng', match: 'Đối sánh cụm từ', impr: 3120, clicks: 88, cpc: 3400},
  {kw: 'mua nến thơm online', match: 'Đối sánh cụm từ', impr: 2760, clicks: 71, cpc: 3100},
  {kw: 'nến hương nhài', match: 'Đối sánh chính xác', impr: 940, clicks: 52, cpc: 2700}
].map(k => ({...k, cost: calc.cost(k.clicks, k.cpc), ctr: calc.ctr(k.clicks, k.impr)}));

/* ---------- ChatGPT Ads: too new to sit inside the shop's month, so its sample report (the numbers printed on the service page) stays apart ---------- */
export const GPT_SAMPLE = {impr: 42000, clicks: 510, cpc: 8800, leads: 38, spendLag: '7–8 giờ', convLag: '24–48 giờ', campaign: 'NT_ChatGPT_Quà tân gia', budget: 300000, utm: ['chatgpt', 'cpc']};

/* ---------- YouTube Ads: the sample week printed on the service page (views by format add up to the views; retention in thousands of viewers per second) ---------- */
export const YT_SAMPLE = {views: 42000, freq: 2.4, clicks: 380, conv: 26, leads: 12, campaign: 'NT_Video_Thắp nến', budget: 120000, utm: ['youtube', 'video'], byFormat: [['In-stream', 24200], ['Shorts', 11400], ['In-feed', 6400]], retention: [[0, 42], [5, 29], [10, 24], [15, 20], [20, 17], [25, 15], [30, 14]], skipAt: 5};

/* ---------- Performance Marketing: what each platform claims against what the CRM confirms ----------
   CLAIM = how many times the platform's own report counts an order the CRM counts once (the same buyer is credited by Google, Meta and TikTok
   at once, view-through windows differ). The factors are illustrations; the CRM figure is always the real one of the month above. */
export const CLAIM = {gsearch: 1.2, gpmax: 1.3, gshop: 1.15, gdemand: 2.1, yt: 2.6, meta: 1.6, tiktok: 1.9, zads: 1.25};
export const claimed = id => Math.round(channelTotals(id).orders * (CLAIM[id] || 1));
// the four roles a channel can play; plan = the share of next month's budget in the sample plan (an example, every business differs)
export const ROLES = [
  {id: 'capture', name: 'Đón nhu cầu', ch: ['gsearch', 'gshop', 'gpmax'], plan: .4},
  {id: 'create', name: 'Tạo nhu cầu', ch: ['meta', 'tiktok', 'yt', 'gdemand'], plan: .3},
  {id: 'follow', name: 'Tiếp nối', ch: ['zads'], plan: .2},
  {id: 'test', name: 'Thử nghiệm', ch: [], plan: .1}
];
export const roleTotals = r => totals(r.ch);
export const PLAN_BUDGET = 60e6; // next month's sample budget (đ)
// the sample A/B test of the service page: one change only (an opening video), the cost of a lead in each arm (đ)
export const AB_TEST = {a: {name: 'Giữ nguyên cách chạy', tag: 'Nhóm đối chứng', cpl: 180000}, b: {name: 'Thêm video mở đầu', tag: 'Một biến duy nhất', cpl: 152000}, split: 50, weeks: 4};
// the status a salesperson gives each sample customer in the CRM list (id -> status); the first channel of the customer is its source
export const LEAD_STATUS = {c01: 'fit', c02: 'fit', c03: 'talk', c04: 'new', c05: 'talk', c06: 'fit', c07: 'fit', c08: 'new', c09: 'fit', c10: 'bad', c11: 'talk', c12: 'fit'};

/* ---------- Remarketing: the audiences and the sample week printed on the service page ---------- */
export const RT_SAMPLE = {
  audiences: [
    {name: 'Xem sản phẩm · 30 ngày', src: 'Website', size: 12400, days: 30},
    {name: 'Bỏ giỏ · 14 ngày', src: 'Website', size: 640, days: 14},
    {name: 'Xem video “Mở hộp quà” · 60 ngày', src: 'Video', size: 5100, days: 60},
    {name: 'Khách đã mua · 180 ngày', src: 'Danh sách', size: 1900, days: 180, exclude: true}
  ],
  upload: {file: 'khach-da-mua.csv', rows: 1900, match: .62},
  windows: [['1–7 ngày', 'Nhắc lại món vừa xem'], ['8–30 ngày', 'Lý do chọn, đánh giá'], ['31–90 ngày', 'Ưu đãi hoặc món mới']],
  freq: [1.2, 1.4, 1.7, 2.1, 2.8, 3.6, 4.4], conv: [9, 10, 9, 9, 6, 4, 3], threshold: 3, days: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'],
  funnel: {pool: 8400, back: 620, done: 74, fit: 31, freq: 3.2}
};

/* ---------- Conversion optimisation: one lead form week (the numbers of the service page; rates come from the counts) ---------- */
export const CRO_SAMPLE = {
  visits: 1000, started: 310, errors: 96, done: 142, fit: 58, bounce: 380,
  device: [['Điện thoại', 680, 80], ['Máy tính', 250, 49], ['Máy tính bảng', 70, 13]], // [name, visits, forms sent]
  source: [['Remarketing', 150, 31], ['Tìm kiếm', 480, 78], ['Mạng xã hội', 220, 22], ['Video', 150, 11]], // [name, visits, forms sent]
  ab: {a: {name: 'Form hiện tại', fields: 7, visits: 1000, sent: 31, fit: 13}, b: {name: 'Form ngắn', fields: 4, visits: 1000, sent: 40, fit: 16}},
  fee: 30000
};

/* ---------- Social media: the Fanpage and the TikTok channel of the made-up shop (illustrations; the identities are checked) ----------
   Messages of the month: 96 came in, 91 were answered, 5 wait. Engagement by week adds up to the month, messages by kind of post add up to 96. */
export const SM_SAMPLE = {
  page: {name: 'Nhà Thơm', cat: 'Cửa hàng nến thơm', hours: '9:00 – 21:00', area: 'TP. Hồ Chí Minh (mẫu)', site: 'nhathom.example', greet: 'Chào bạn! Nhà Thơm có thể giúp gì cho bạn?'},
  team: [
    {id: 'h', name: 'Chị Hạnh', role: 'Quản trị', can: 'Mọi việc, thêm bớt người', twofa: true},
    {id: 'l', name: 'Anh Long', role: 'Biên tập', can: 'Soạn bài, hẹn giờ, trả lời', twofa: true},
    {id: 'c', name: 'Chăm sóc 1', role: 'Hộp thư', can: 'Chỉ trả lời tin nhắn', twofa: false},
    {id: 'p', name: 'Đối tác ONMATE', role: 'Có thời hạn', can: 'Soạn, hẹn giờ · không xóa Trang', twofa: true, until: '30/11'}
  ],
  inbox: [
    {who: 'c01', ago: '2 phút', text: 'Nến hoa nhài 200g còn hàng không ạ? Mình muốn tặng sếp.', tag: 'Hỏi sản phẩm'},
    {who: 'c03', ago: '15 phút', text: 'Mình đặt hôm qua chưa thấy giao hàng.', tag: 'Khiếu nại'},
    {who: 'c04', ago: '1 giờ', text: 'Cảm ơn shop, nến thơm lắm!', tag: 'Khen'},
    {who: 'c11', ago: '2 giờ', text: 'Bên mình có xuất hóa đơn không ạ?', tag: 'Hỏi đáp'},
    {who: 'c09', ago: '3 giờ', text: 'Cho mình xin báo giá 20 hộp quà.', tag: 'Báo giá'}
  ],
  reply: 'Chào Lan Anh! Mùi hoa nhài còn hàng ạ. Hộp quà rất hợp để tặng, bên mình ghi thiệp tay giúp bạn.',
  month: {
    msgs: 96, replied: 91, waiting: 5, posts: [21, 24], reach: 9800, reachPrev: 8600, engage: 640, engagePrev: 587, ask: 38, askPrev: 32,
    weeks: [142, 151, 168, 179], kinds: [['Hỏi đáp', 36], ['Người thật', 27], ['Sản phẩm', 21], ['Theo dịp', 12]],
    msgs30: [4, 4, 2, 3, 4, 4, 2, 4, 3, 3, 4, 3, 2, 3, 4, 3, 4, 3, 2, 4, 3, 3, 4, 3, 3, 4, 2, 3, 3, 3],
    replies30: [4, 4, 2, 3, 4, 4, 2, 4, 3, 3, 4, 3, 2, 3, 4, 3, 4, 3, 2, 4, 3, 3, 4, 3, 3, 4, 2, 1, 1, 2]
  },
  pillars: ['Sản phẩm', 'Hướng dẫn', 'Người thật', 'Ưu đãi'],
  // the week of posts: status idea | writing | review | planned
  posts: [
    {title: 'Mẹo đốt nến lần đầu', pillar: 'Hướng dẫn', owner: 'l', status: 'idea'},
    {title: 'Bộ quà Trung thu', pillar: 'Ưu đãi', owner: 'l', status: 'writing', when: null},
    {title: 'Hậu trường xưởng', pillar: 'Người thật', owner: 'h', status: 'review'},
    {title: 'Bạn đốt nến lúc nào?', pillar: 'Người thật', owner: 'l', status: 'review'},
    {title: 'Nến gỗ đàn hương cho góc làm việc', pillar: 'Sản phẩm', owner: 'l', status: 'planned', when: 'T3 · 19:00'},
    {title: 'Cách cắt bấc nến', pillar: 'Hướng dẫn', owner: 'l', status: 'planned', when: 'T5 · 19:00'}
  ],
  tt: {
    hooks: [['Mở bằng lời chào', .38], ['Mở bằng câu hỏi', .64], ['Mở bằng cảnh rót sáp', .71]], // share still watching after second 3
    beats: [['Mở', 'Cận cảnh ngọn nến'], ['Giữa', 'Một mẹo, một cảnh'], ['Người thật', 'Thợ làm nến nói ngắn'], ['Kết', 'Một lời mời']],
    series: {name: 'Một phút làm nến', eps: [['Tập 1', 'Nến sáp đậu nành khác gì nến thường?'], ['Tập 2', 'Đốt nến lần đầu thế nào?'], ['Tập 3', 'Cắt bấc bao nhiêu là đủ?'], ['Tập 4', 'Một ngày trong xưởng']]},
    questions: [['Nến sáp đậu nành khác gì nến thường?', 14], ['Đốt nến lần đầu bao lâu thì tắt?', 9], ['Cắt bấc dài bao nhiêu?', 7], ['Giữ nến thế nào cho lâu hết?', 5], ['Hộp quà gồm những gì?', 5]], // [question, how many customers asked]
    views: '12,4 N', likes: '318', comments: '96', saves: '402', maker: 'Thanh Vy',
    check: [['Nhạc nằm trong thư viện cho tài khoản doanh nghiệp', true], ['Người xuất hiện đã đồng ý', true], ['Không nêu công dụng chưa kiểm chứng', true], ['Phụ đề đủ, đúng chính tả', true], ['Có một lời mời cuối video', false]]
  },
  // the content plan of a four-week window (30/11 – 27/12/2026, Monday to Sunday): 24 posts. A post is [title, pillar, main post of the week?].
  // pillars of the plan: Hữu ích 9 · Bán hàng 6 · Người thật 5 · Theo dịp 4 (counted from the weeks, see check()).
  plan: {
    start: [2026, 11, 30], pillars: ['Hữu ích', 'Bán hàng', 'Người thật', 'Theo dịp'], orders: 14, ordersPrev: 11, brief: 18, briefPrev: 12, onTimePrev: 22, postsPrev: 20,
    goals: [['Được biết đến', 'Hữu ích, theo dịp', 'Người xem bài'], ['Tin nhắn hỏi mua', 'Hỏi đáp, sản phẩm', 'Tin nhắn hỏi mua'], ['Giữ khách cũ', 'Người thật, cảm ơn', 'Khách quay lại']],
    weeks: [
      {theme: 'Mở nhận đặt bộ quà', days: [[['Mẹo đốt nến lần đầu', 'Hữu ích']], [['Ra mắt bộ quà cuối năm', 'Bán hàng', 1]], [['Rót sáp ở xưởng', 'Người thật']], [['Cách cắt bấc nến', 'Hữu ích']], [['Bộ quà bốn mùi', 'Bán hàng']], [['Khách kể chuyện', 'Người thật']], []]},
      {theme: 'Chọn mùi, ngày đôi 12/12', days: [[['Hỏi đáp: chọn mùi', 'Hữu ích']], [['Nến cho góc làm việc', 'Hữu ích']], [['Cách cất nến', 'Hữu ích']], [['Một ngày ở xưởng', 'Người thật']], [['Combo quà tặng', 'Bán hàng']], [['Ngày đôi 12/12', 'Theo dịp', 1]], []]},
      {theme: 'Quà tặng và nhắc hạn', days: [[['Mẹo gói quà', 'Hữu ích']], [['Chọn mùi cho phòng ngủ', 'Hữu ích']], [['Nhắc hạn ưu đãi', 'Theo dịp', 1]], [['Khách gửi ảnh', 'Người thật']], [['Nến cho phòng khách', 'Bán hàng']], [['Dùng lại cốc nến', 'Hữu ích']], [['Bộ quà cho đồng nghiệp', 'Bán hàng']]]},
      {theme: 'Quà Giáng sinh', days: [[['Đốt nến an toàn', 'Hữu ích']], [['Quà Giáng sinh', 'Theo dịp', 1]], [['Hộp quà cuối cùng', 'Bán hàng']], [['Đêm Giáng sinh', 'Theo dịp']], [], [['Nhìn lại năm', 'Người thật']], []]}
    ],
    // the peak: posts per week from the first "warm-up" week to the last week of the plan, then the milestones
    peak: {weeks: ['2/11', '9/11', '16/11', '23/11', '30/11', '7/12', '14/12', '21/12'], posts: [3, 4, 4, 5, 6, 6, 7, 5], open: '1/12',
      phases: [['Làm nóng', 'Từ 2/11'], ['Mở bán', '1/12'], ['Nhắc hạn', '7–16/12'], ['Cảm ơn', 'Cuối tháng']],
      steps: [['15/11', 'Chốt bộ quà và ảnh', 'l', 'Xong'], ['22/11', 'Xong bài tháng 12 đã duyệt', 'h', 'Đang làm'], ['1/12', 'Mở nhận đặt bộ quà', 'c', 'Sắp tới'], ['12/12', 'Ngày đôi · nhắc ưu đãi', 'h', 'Sắp tới']]},
    // the board of approval: columns of cards [title, detail, owner id]
    board: [['Brief', [['Mẹo đốt nến lần đầu', 'Hạn brief: 5/11', 'h'], ['Hỏi đáp: chọn mùi', 'Hạn brief: 6/11', 'l']]], ['Đang soạn', [['Rót sáp ở xưởng', 'Video · hạn 8/11', 'h'], ['Combo quà tặng', 'Ảnh · hạn 9/11', 'c']]], ['Chờ duyệt', [['Ra mắt bộ quà cuối năm', 'Chị Hạnh · hạn 17:00', 'h'], ['Khách kể chuyện', 'Chị Hạnh · hạn 18/11', 'l']]], ['Đã hẹn giờ', [['Cách cất nến', 'T5 · 19:00', 'c']]]],
    // the brief of one post: six lines
    brief1: {title: 'Mẹo đốt nến lần đầu', goal: 'Tăng tin nhắn hỏi chọn mùi trong tuần 2 của tháng', pillar: 'Hữu ích', format: 'Ảnh vuông 1:1, mỗi ảnh một ý', points: ['Lần đầu đốt đủ một giờ', 'Cắt bấc còn khoảng 5 mm', 'Tránh nơi có gió lùa'], cta: 'Nhắn tin để chọn mùi hợp phòng', who: 'Soạn: Chăm sóc 1', approver: 'Chị Hạnh', due: '15/11, 17:00', score: 82, scoreFixed: 88},
    // end of month: [pillar, posts, "tin nhắn hỏi mua" the posts brought]; the sums are the month figures (24 posts, 38 asks)
    report: {next: [10, 6, 5, 3], pillars: [['Hữu ích', 9, 19], ['Bán hàng', 6, 9], ['Người thật', 5, 7], ['Theo dịp', 4, 3]], top: [['Hỏi đáp: chọn mùi', 'Hữu ích', 7], ['Cách cắt bấc nến', 'Hữu ích', 5], ['Combo quà tặng', 'Bán hàng', 4], ['Khách kể chuyện', 'Người thật', 4]]}
  },
  // design: the minimum identity, the frames, the templates and the check before delivery
  design: {
    colors: [['Chính', '#C42F69'], ['Phụ', '#E8793B'], ['Nền', '#F6EFE6'], ['Chữ', '#1B2433'], ['Nhấn', '#1F9D63']],
    say: 'Ấm, gần gũi, nói như nhắn tin với khách quen.', avoid: 'Giật tít, hứa kết quả, viết hoa cả câu.',
    frames: [['Bài vuông', '1:1', '1080 px', 1, 1], ['Bài dọc', '4:5', '1080 × 1350', 4, 5], ['Video / Stories', '9:16', '1080 × 1920', 9, 16], ['Ảnh bìa', '16:9', '1920 × 1080', 16, 9]],
    templates: [['Giới thiệu sản phẩm', '1:1', 11, 'Sản phẩm'], ['Mẹo ngắn', '4:5', 8, 'Mẹo'], ['Khách kể chuyện', '4:5', 5, 'Mẹo'], ['Ưu đãi theo dịp', '1:1', 4, 'Theo dịp']], // [name, frame, used this month, group]
    groups: [['Tất cả', 8], ['Sản phẩm', 3], ['Mẹo', 3], ['Theo dịp', 2]],
    slides: [['Tiêu đề', '4 bước đốt nến lần đầu'], ['Cắt bấc', 'Cắt bấc còn khoảng 5 mm'], ['Thắp lửa', 'Để cháy đều một giờ'], ['Mời nhắn tin', 'Nhắn để chọn mùi hợp phòng']],
    check: [['Đúng khung, đúng vùng an toàn', 'Xem thử trên điện thoại', 'Đạt'], ['Chữ đọc được, đủ tương phản', 'Không chìm vào nền', 'Đạt'], ['Ảnh đủ nét, có quyền dùng', 'Ảnh stock ghi nguồn', 'Sửa'], ['Thông tin đúng bản gốc', 'Giá, hạn, địa chỉ', 'Lỗi']],
    report: {delivered: 36, fromKit: 28, onTime: 33, rounds: '1,4', engage: 520, keep: 3}
  },
  // Reels: eight ideas, a 30-second script, the share of viewers still watching every 3 seconds, a profile grid
  reels: {
    ideas: [['Hướng dẫn', [['Thắp nến lần đầu', 'Ba bước', 24], ['Cất nến đúng cách', 'Mẹo', 58], ['Cắt bấc đúng cách', 'Cận cảnh', 92]]], ['Hậu trường', [['Rót sáp', 'Cận cảnh', 340], ['Đóng gói hộp quà', 'Từng bước', 212]]], ['Trước – sau', [['Phòng trước, sau khi thắp', 'So sánh', 150], ['Cốc nến mới, cốc nến đã dùng', 'So sánh', 34]]], ['So sánh', [['Sáp đậu nành và sáp thường', 'Hai cốc cạnh nhau', 196]]]],
    script: {title: 'Đốt nến lần đầu: ba bước', len: 30, beats: [['Mở', 0, 3, 'Cận cảnh bấc nến', 'Bấc nến cắt bao nhiêu?'], ['Bước 1', 3, 12, 'Cắt bấc còn 5 mm', 'Bước 1: cắt bấc còn 5 mm'], ['Bước 2', 12, 24, 'Thắp và để cháy đều', 'Bước 2: để cháy đủ một giờ'], ['Kết', 24, 30, 'Mời nhắn tin', 'Nhắn để chọn mùi hợp phòng']], voice: 28},
    retain: [100, 78, 64, 55, 49, 44, 40, 36, 33, 30, 28], watchAvg: 15, watchAvgPrev: 13, finish: 28, finishPrev: 24, worst: 3,
    zones: [['Tên kênh, nút theo dõi', 'top'], ['Mô tả, nút bấm', 'bottom'], ['Nút thích, bình luận', 'right']],
    spec: [['Tỷ lệ', '9:16'], ['Độ phân giải', '1080 × 1920'], ['Độ dài', '15 – 30 giây']],
    before: [['Ba giây đầu có hình rõ và một câu mở', true], ['Phụ đề cho toàn bộ lời nói', true], ['Nhạc nền nhỏ hơn giọng đọc', true], ['Chữ cuối video đang gần mép', false], ['Có lời mời ở cuối: nhắn tin hoặc xem sản phẩm', true]],
    covers: [['Bước 1', 24], ['Cắt bấc', 58], ['Thắp nến', 92]]
  },
  // short video: one shoot cut for three places. The scene library, the three cuts, a four-week trial and one week of figures per place
  // (views 18.200 = 8.100 + 6.200 + 3.900, saves 240, messages 19, share who watched to the end 31% over all views).
  short: {
    tabs: [['Tất cả', 24], ['Rót sáp', 6], ['Đóng gói', 8], ['Khách', 10]],
    clips: [['Rót sáp gần', 'Rót sáp', '4K', 8, 340], ['Thắp bấc', 'Hướng dẫn', '4K', 5, 24], ['Gói hộp quà', 'Đóng gói', '4K', 12, 212], ['Nến trên bàn', 'Góc làm việc', 'HD', 6, 196],
      ['Khách mở hộp', 'Người thật', 'HD', 9, 34], ['Cận cảnh mặt nến', 'Sản phẩm', '4K', 4, 60], ['Kệ nến xưởng', 'Hậu trường', 'HD', 10, 150], ['Cắt bấc', 'Hướng dẫn', 'HD', 5, 58]],
    places: [
      {id: 'tt', name: 'TikTok', len: '0:28', field: 'Mô tả', text: 'Đốt nến lần đầu: ba bước. #nenthom #meovat', cover: 'Bước 1', cuts: ['Bỏ dấu của nơi khác', 'Chữ trong vùng an toàn', 'Mô tả và thẻ riêng'], views: 8100, finish: 27, saves: 100, msgs: 5},
      {id: 'rl', name: 'Reels', len: '0:28', field: 'Chú thích', text: 'Đốt nến lần đầu: ba bước. Nhắn Nhà Thơm để chọn mùi hợp phòng bạn.', cover: 'Thắp nến', cuts: ['Bỏ dấu của nơi khác', 'Chữ lùi khỏi nút bấm', 'Chú thích có lời mời'], views: 6200, finish: 36, saves: 90, msgs: 9},
      {id: 'ys', name: 'YouTube Shorts', len: '0:15', field: 'Tiêu đề', text: 'Đốt nến lần đầu: ba bước', cover: 'Cắt bấc', cuts: ['Bỏ dấu của nơi khác', 'Cắt còn ý chính', 'Tiêu đề riêng'], views: 3900, finish: 31, saves: 50, msgs: 5}
    ],
    // the trial: two places, two videos a week, four weeks
    trial: {weeks: ['Tuần 1', 'Tuần 2', 'Tuần 3', 'Tuần 4'], videos: 2, tt: {views: [1200, 2300, 3100, 3900], msgs: [1, 2, 3, 4]}, rl: {views: [900, 1800, 2600, 3400], msgs: [1, 3, 5, 7]}},
    // the steps of the shooting month: [week, what]
    month: [['Tuần 1', 'Chốt 8 ý tưởng'], ['Tuần 2', 'Một buổi quay'], ['Tuần 3', 'Dựng, phụ đề'], ['Tuần 4', 'Đăng, trả lời']],
    lines: [['Bấc nến cắt bao nhiêu?', '0:00'], ['Bước 1: cắt bấc còn 5 mm', '0:03'], ['Bước 2: thắp và để cháy đều', '0:12'], ['Nhắn Nhà Thơm để chọn mùi', '0:24']]
  },
  // community management: reply templates, the sorting rules, comments, the rota, the auto reply and one week of the report.
  // The week is the last full week of the month (days 22-28 of msgs30 / replies30), the week before is days 15-21.
  care: {
    tabs: [['Tất cả', 14], ['Sản phẩm', 5], ['Giao hàng', 4], ['Khiếu nại', 3], ['Khác', 2]],
    // [name, text, owner id, group]
    replies: [
      ['Hỏi còn hàng', 'Chào bạn, mẫu này còn hàng ạ. Bạn cho bên mình xin địa chỉ để tính phí giao nhé.', 'c', 'Sản phẩm'],
      ['Hỏi giá hộp quà', 'Bên mình gửi bảng giá hộp quà ở dưới. Từ 10 hộp có giá riêng, bạn nhắn số lượng nhé.', 'l', 'Sản phẩm'],
      ['Giao hàng chậm', 'Bên mình xin lỗi vì để bạn chờ. Bạn gửi mã đơn, bên mình kiểm tra và báo lại trong hôm nay.', 'h', 'Khiếu nại'],
      ['Hỏi xuất hóa đơn', 'Bên mình có xuất hóa đơn. Bạn gửi tên công ty và mã số thuế giúp nhé.', 'c', 'Giao hàng'],
      ['Cảm ơn khen', 'Cảm ơn bạn đã tin chọn ạ! Nếu tiện, bạn gửi giúp bên mình một tấm ảnh nến trong phòng nhé.', 'c', 'Khác']
    ],
    // [type, recognised by, owner id, deadline, level]; ruleOf: which rule each inbox tag falls under
    rules: [['Khiếu nại', 'Có chữ "chưa nhận", "hỏng", "đổi trả"', 'h', '30 phút', 'Gấp'], ['Hỏi sản phẩm', 'Hỏi giá, còn hàng, hóa đơn, báo giá', 'l', '1 giờ', 'Cao'], ['Góp ý', 'Khen, cảm ơn, đề nghị', 'c', 'Trong ngày', 'Thường'], ['Rác', 'Chào mời, đường dẫn lạ', 'c', 'Ẩn hoặc bỏ qua', 'Bỏ qua']],
    ruleOf: {'Khiếu nại': 0, 'Hỏi sản phẩm': 1, 'Báo giá': 1, 'Hỏi đáp': 1, 'Khen': 2},
    // comments under a post: [customer id, text, ago, kind, level]
    comments: [['c05', 'Đặt hôm qua chưa thấy giao, shop im lặng.', '15 phút', 'Khiếu nại', 'Gấp'], ['c10', 'Nến cháy lệch một bên, hơi thất vọng.', '2 giờ', 'Chê sản phẩm', 'Cao'], ['c07', 'Hộp bị móp góc, có đổi được không?', '5 giờ', 'Đổi trả', 'Cao']],
    apology: 'Bên mình xin lỗi bạn. Mình nhắn riêng để kiểm tra mã đơn và báo lại ngay trong hôm nay ạ.',
    steps: [['Đọc kỹ', 'Đối chiếu với đơn hàng'], ['Xin lỗi', 'Trả lời công khai, ngắn'], ['Chuyển tin riêng', 'Hỏi mã đơn trong tin nhắn'], ['Giải quyết', 'Chị Hạnh · trong 2 giờ'], ['Ghi lại', 'Nguyên nhân vào sổ']],
    // the rota: three shifts a day, people by id; Chị Hạnh is the stand-by of every shift
    rota: {slots: ['9:00 – 13:00', '13:00 – 17:00', '17:00 – 21:00'], people: {c1: 'Chăm sóc 1', c2: 'Chăm sóc 2', l: 'Anh Long', h: 'Chị Hạnh'}, days: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'],
      grid: [['c1', 'c2', 'l'], ['c1', 'c2', 'l'], ['c1', 'c2', 'l'], ['c1', 'c2', 'l'], ['c1', 'c2', 'l'], ['c2', 'c1', 'l'], ['l', 'c1', 'c2']], today: 3},
    away: {ask: 'Shop ơi cho mình hỏi nến quà tặng', at: '22:40', text: 'Cảm ơn bạn đã nhắn. Shop làm việc 9:00 – 21:00. Bạn để lại số điện thoại, bên mình gọi lại trong giờ làm việc.', buttons: ['Để lại số', 'Xem sản phẩm']},
    week: {days: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'], perDay: [3, 4, 3, 3, 4, 2, 3], answered: [3, 4, 3, 3, 4, 2, 1], inbox: 22, inboxPrev: 23, answeredAll: 20, first: 18, firstPrev: 24, waiting: 2,
      questions: [['Còn hàng không', 7], ['Giá hộp quà', 5], ['Giao bao lâu', 4], ['Xuất hóa đơn', 2]]}
  },
  // the posting calendar: rhythm, hours, queue, the month of December 2026 (Tuesday 1st), checks, spare posts, month report
  sched: {
    rhythm: [['Fanpage', '3 bài mỗi tuần', 'Ưu tiên bài hữu ích'], ['Video ngắn', '2 video mỗi tuần', 'Quay theo lô'], ['Stories', 'Khi có việc hay', 'Hậu trường'], ['Zalo OA', '1 tin mỗi tuần', 'Chỉ khi có ích cho khách']],
    hours: {cols: [6, 9, 12, 15, 18, 20, 22], days: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'],
      heat: [[15, 40, 60, 35, 70, 55, 25], [15, 45, 80, 40, 65, 60, 25], [10, 40, 60, 35, 60, 70, 30], [10, 45, 60, 40, 95, 70, 35], [15, 40, 65, 45, 70, 80, 40], [20, 50, 55, 45, 70, 85, 45], [20, 45, 60, 50, 65, 70, 40]],
      try: [['T3', '12:00', 'Mẹo, hỏi đáp'], ['T5', '19:00', 'Sản phẩm mới'], ['T7', '20:00', 'Video hậu trường']]},
    // [title, format, channel, when, owner id, status]
    queue: [['Mẹo đốt nến lần đầu', 'Một ảnh · 1:1', 'Fanpage', 'T3 · 12:00', 'h', 'Đã hẹn giờ'], ['Video rót sáp ở xưởng', 'Video dọc · 0:28', 'Video dọc', 'T5 · 19:00', 'l', 'Chờ duyệt'], ['Bộ quà mùa cuối năm', 'Album · 4 ảnh', 'Fanpage', 'T7 · 20:00', 'h', 'Đã hẹn giờ'],
      ['Nến cho góc làm việc', 'Một ảnh · 4:5', 'Fanpage', 'T2 · 12:00', 'l', 'Bản nháp'], ['Khách kể chuyện', 'Bài chữ + ảnh', 'Stories', 'T4 · 20:30', 'h', 'Đã hẹn giờ']],
    queueTabs: [['Đã hẹn giờ', 12], ['Bản nháp', 4], ['Đã đăng', 28]],
    // December 2026: [day, time, title, kind, status]; kind post | vid | story | zalo; status s scheduled | d draft
    month: [[1, '12:00', 'Mẹo đốt nến', 'post', 's'], [2, '19:00', 'Video rót sáp', 'vid', 's'], [3, '19:00', 'Bộ quà mới', 'post', 's'], [4, '10:00', 'Tin Zalo: bộ quà', 'zalo', 's'], [5, '20:30', 'Hậu trường', 'story', 's'],
      [8, '12:00', 'Cách cất nến', 'post', 's'], [9, '19:00', 'Video khách kể', 'vid', 's'], [10, '19:00', 'Hỏi đáp mùi nến', 'post', 's'], [11, '10:00', 'Tin Zalo: mùi mới', 'zalo', 's'], [12, '20:30', 'Hậu trường', 'story', 's'],
      [15, '12:00', 'Góc làm việc', 'post', 'd'], [16, '19:00', 'Video thắp nến', 'vid', 's'], [17, '19:00', 'Ưu đãi giữa tháng', 'post', 's'], [18, '10:00', 'Tin Zalo: nhắc hạn', 'zalo', 's'], [19, '20:30', 'Hậu trường', 'story', 's'],
      [22, '12:00', 'Mẹo gói quà', 'post', 's'], [23, '19:00', 'Video quà tặng', 'vid', 's'], [24, '19:00', 'Quà Giáng sinh', 'post', 's'], [25, '10:00', 'Tin Zalo: cảm ơn', 'zalo', 's'], [26, '20:30', 'Hậu trường', 'story', 's'],
      [29, '12:00', 'Nhìn lại năm', 'post', 'd'], [30, '19:00', 'Video tổng kết', 'vid', 'd'], [31, '19:00', 'Chúc năm mới', 'post', 'd']],
    // the same month before the calendar: posts when someone remembered [day, title, kind]
    before: [[1, 'Mẹo đốt nến', 'post'], [5, 'Bộ quà mới', 'post'], [5, 'Video rót sáp', 'vid'], [6, 'Hậu trường', 'story'], [6, 'Ưu đãi', 'post'], [20, 'Cách cất nến', 'post'], [20, 'Video khách kể', 'vid'], [27, 'Quà Giáng sinh', 'post']],
    spare: [['Cách cất nến', 'Một ảnh · 1:1'], ['Hậu trường xưởng', 'Video dọc · 0:20'], ['Cảm ơn khách', 'Một ảnh · 4:5']],
    // 24 posts were due: 21 on time, 2 replaced by a spare post, 1 late; the asks by slot add up to the 38 asks of the month
    report: {due: 24, onTime: 21, spare: 2, late: 1, askPosts: 9, asks: 38, slots: [['T3 · 12:00', 12], ['T5 · 19:00', 15], ['T7 · 20:00', 5], ['Khung khác', 6]], good: 2}
  },
  // building a channel from zero (Xây dựng kênh Social Media): the channels left half-done, the channel map, the choice of channels, the one-line positioning, the profile,
  // the four pillars, the first stock of 12 posts, how the channels link, readiness, the first 30 days and the three first numbers (the numbers are the ones of `month`)
  build: {
    old: [['Facebook', 'Trang', 'Bài gần nhất cách đây 4 tháng', 'Còn 7 tin nhắn chưa trả lời'], ['Instagram', 'Hồ sơ', 'Chưa có mô tả', '12 bài, chưa gắn liên kết'], ['TikTok', 'Kênh video', '3 video cũ', 'Chưa ai quản lý'], ['Zalo OA', 'Official Account', 'Chưa gắn website', 'Chưa ai trả lời']],
    map: [['Khách là ai', 'Người làm văn phòng, 25–38 tuổi', 'Hay tặng quà đồng nghiệp'], ['Kênh chính', 'Trang: tin nhắn hỏi mua', 'Video dọc: hướng dẫn thắp nến'], ['Giọng điệu', 'Ấm, gần gũi, không giật tít'], ['Trụ cột', 'Hữu ích · Người thật', 'Sản phẩm · Theo dịp'], ['Nhịp đăng', '3 bài mỗi tuần', '2 video mỗi tuần'], ['Đo bằng', 'Tin nhắn hỏi mua', 'Đơn từ tin nhắn'], ['Nguồn nội dung', 'Xưởng, khách, sản phẩm mới'], ['Người làm', 'Soạn: Chăm sóc 1', 'Duyệt: chị Hạnh']],
    pick: [['Fanpage', 'Khách hỏi và mua qua tin nhắn', 'Người trả lời', 'Kênh chính'], ['Video ngắn', 'Sản phẩm dễ quay, dễ giải thích', 'Quay, dựng', 'Kênh thứ hai'], ['Zalo OA', 'Khách quen, chăm sóc sau mua', 'Nội dung ngắn', 'Để sau'], ['Nhóm cộng đồng', 'Có người cùng sở thích', 'Người điều hành', 'Để sau']],
    position: {vague: ['Bán nến thơm chất lượng', 'Đăng mọi thứ', 'Không rõ khách là ai'], clear: ['Nến thơm thủ công cho góc làm việc', 'Mỗi bài thuộc một trụ cột', 'Biết khách là người làm văn phòng']},
    // the Page's profile: 5 of 6 fields done, the link to the website is attached later; the figures of the phone are the ones of the page's mock
    profile: {bio: 'Nến thơm thủ công · Giao toàn quốc', cta: 'Nhắn tin để chọn mùi hợp phòng', posts: 128, followers: 12400, following: 86,
      fields: [['Tên Trang', 'Nhà Thơm', true], ['Ảnh đại diện', 'Logo vuông, đã tải lên', true], ['Ảnh bìa', 'Ảnh xưởng, đã tải lên', true], ['Giới thiệu', 'Nến thơm thủ công · Giao toàn quốc', true], ['Giờ làm việc', '9:00 – 21:00', true], ['Liên kết website', 'Chưa gắn', false]]},
    pillars: [['Sản phẩm', 'Mùi, chất liệu, cách dùng, bộ quà.', 'Bán hàng'], ['Hướng dẫn', 'Chọn nến, đốt an toàn, cất giữ.', 'Hữu ích'], ['Người thật', 'Hậu trường xưởng, khách dùng thật.', 'Tin cậy'], ['Ưu đãi, sự kiện', 'Dịp lễ, hạn ưu đãi, mở bán.', 'Hành động']],
    // 12 first posts: [pillar index, title], three of each pillar
    stock: [[0, 'Hộp quà mùa cuối năm'], [0, 'Nến hoa nhài 200g'], [0, 'Mùi gỗ ấm cho góc làm việc'], [1, 'Đốt nến lần đầu'], [1, 'Cách cất nến'], [1, 'Chọn mùi hợp phòng'], [2, 'Hậu trường rót sáp'], [2, 'Khách kể chuyện'], [2, 'Cảm ơn khách'], [3, 'Mở bán bộ quà'], [3, 'Hạn đặt quà cuối năm'], [3, 'Giờ mở cửa dịp lễ']],
    links: {hub: 'Website Nhà Thơm', nodes: [['Fanpage', ['Tin nhắn', 'Bài sản phẩm']], ['Video ngắn', ['Hậu trường', 'Hướng dẫn']], ['Zalo OA', ['Khách quen']]]},
    ready: [['Tên, ảnh đại diện, ảnh bìa thống nhất', true], ['Giới thiệu nói rõ bán gì cho ai', true], ['12 bài đầu đã có ảnh và lời', true], ['Lịch 3 bài tuần đầu đã hẹn giờ', true], ['Đường dẫn website chưa gắn', false], ['Người trả lời tin nhắn đã được giao', true]],
    // the first 30 days: [task, first week, last week] on weeks 1–4
    days30: [['Hồ sơ, bộ nhận diện', 1, 1], ['Chụp, quay kho nội dung', 1, 2], ['Đăng đều theo lịch', 3, 4], ['Đọc số, chỉnh', 4, 4]],
    nums: {topPosts: 3, comments: 86, askPosts: 4}
  },
  // the group overview (Chăm sóc Fanpage & Social Media): the three situations of the page, the ten services of the page in four groups of work
  // (number = the SOCIAL0x of the page), a month in which the Page was posted to irregularly (1 = a post that day, 28 days from a Monday)
  group: {
    gaps: [1, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0],
    gapNote: {posts: 7, longest: 8},
    sit: [['Kênh đăng thất thường', 'Quản trị Fanpage · Lịch đăng nội dung'], ['Có bài nhưng chưa thể hiện giá trị', 'Chiến lược chủ đề · viết · thiết kế'], ['Cần nội dung video', 'Reels · Short Video']],
    stages: [
      ['Nền và kế hoạch', [['10', 'Xây dựng kênh Social Media', 'Vai trò kênh, nhận diện, chủ đề, lộ trình.'], ['04', 'Content Plan', 'Lịch theo nhóm chủ đề, mục tiêu, nguồn lực.'], ['09', 'Lịch đăng nội dung', 'Giờ đăng, người duyệt, trạng thái sản xuất.']]],
      ['Nội dung', [['02', 'Facebook Content', 'Chủ đề, bài viết, hình ảnh cho Facebook.'], ['03', 'TikTok Content', 'Ý tưởng, kịch bản, định dạng cho TikTok.'], ['05', 'Thiết kế Social Media', 'Hình ảnh nhất quán, đúng định dạng từng kênh.']]],
      ['Video', [['06', 'Reels', 'Video dọc ngắn, hành động tiếp theo rõ.'], ['07', 'Short Video', 'Kịch bản từ câu hỏi thật của khách.']]],
      ['Vận hành', [['01', 'Quản trị Fanpage', 'Lịch đăng, nội dung, phân luồng phản hồi.'], ['08', 'Community Management', 'Nguyên tắc tương tác, phân loại câu hỏi.']]]
    ]
  }
};

/* ---------- SEO: the website of the made-up brand as Search Console, Google Sheets and the Google results page show it (illustrations; the identities are checked) ----------
   The figures mirror the service pages SEO tổng thể / Từ khóa / Technical / Content / Local (three sample months, one sample month of the plan). They explain how to read the screens, they are not
   results and promise no ranking. The chart series only give the shape of the lines. */
export const SEO_SAMPLE = {
  site: 'nhathom.example',
  // Search Console, performance of the last 3 months: queries are [query, clicks, impressions, ctr, position]; ctr = clicks ÷ impressions
  perf: {
    clicks: 12400, impr: 318000, ctr: '3,9%', pos: '14,2',
    dates: ['6 thg 7', '20 thg 7', '3 thg 8', '17 thg 8', '31 thg 8', '14 thg 9', '28 thg 9', '5 thg 10'],
    series: {clicks: [112, 119, 125, 120, 132, 138, 134, 145, 141, 150, 139, 153, 160, 158], impr: [2900, 3050, 3200, 3100, 3350, 3450, 3400, 3600, 3550, 3700, 3600, 3800, 3900, 3850]},
    queries: [
      ['nến thơm quà tặng', 2180, 41300, '5,3%', '6,8'],
      ['nhà thơm', 1940, 3100, '62,6%', '1,1'],
      ['nến thơm cho phòng ngủ', 1120, 36800, '3,0%', '9,4'],
      ['cách chọn nến thơm', 960, 28400, '3,4%', '8,1'],
      ['tinh dầu oải hương', 740, 31900, '2,3%', '12,6'],
      ['quà tân gia', 530, 22700, '2,3%', '14,3']]
  },
  // Search Console, "Lập chỉ mục trang": pages indexed / not indexed, and the reasons [reason, source, pages]
  index: {
    ok: 214, no: 38, total: 252, dates: ['6 thg 7', '3 thg 8', '31 thg 8', '28 thg 9'], okSeries: [196, 203, 209, 214], noSeries: [31, 34, 36, 38],
    reasons: [
      ['Bị loại trừ bởi thẻ "noindex"', 'Trang web', 12],
      ['Trang có chuyển hướng', 'Trang web', 9],
      ['Đã phát hiện – hiện chưa được lập chỉ mục', 'Google', 7],
      ['Đã thu thập dữ liệu – hiện chưa được lập chỉ mục', 'Google', 5],
      ['Trang trùng lặp, người dùng chưa chọn trang chuẩn', 'Trang web', 3],
      ['Không tìm thấy (404)', 'Trang web', 2]]
  },
  // Search Console, "Liên kết": [page or site or text, count]
  links: {
    pages: [['/nen-thom', 214], ['/cach-chon-nen-thom', 172], ['/', 148], ['/qua-tang', 96]],
    sites: [['blog-nhacua.example', 112], ['quatang-xinh.example', 74], ['tintuc-doisong.example', 41], ['diendan-nhacua.example', 18]],
    anchors: [['nến thơm', 188], ['nhà thơm', 131], ['cách chọn nến thơm', 64], ['xem tại đây', 29]],
    inner: [['/', 1840], ['/nen-thom', 960], ['/qua-tang', 410], ['/cua-hang', 95]]
  },
  // the keyword map of the plan: [keyword, intent, landing page (null = none yet), state]
  map: [
    ['nến thơm quà tặng', 'Mua', '/qua-tang', 'Đã có trang'],
    ['cách chọn nến thơm cho phòng ngủ', 'Tìm hiểu', '/cach-chon-nen-thom', 'Cần viết lại'],
    ['nến thơm tân gia', 'Mua', null, 'Chưa có trang'],
    ['nến sáp đậu nành là gì', 'Tìm hiểu', null, 'Chưa có trang'],
    ['cửa hàng nến thơm quận 3', 'Tìm cửa hàng', '/cua-hang', 'Đã có trang'],
    ['nến thơm giá bao nhiêu', 'So sánh', '/nen-thom', 'Cần viết lại']],
  // the Google results page: one search, a product row and two results; and one result before / after the title and description are rewritten
  serp: {
    query: 'mua nến thơm quà tặng', count: 'Khoảng 860.000 kết quả (0,35 giây)',
    products: [['Nến thơm nắp gỗ 200 g', '189.000 ₫', 'nhathom.example', '4,8', 126], ['Tinh dầu oải hương 30 ml', '129.000 ₫', 'nhathom.example', '4,7', 88], ['Khuếch tán que gỗ 150 ml', '239.000 ₫', 'quatang-xinh.example', '4,4', 53]],
    rival: {name: 'Quà Tặng Xinh (mẫu)', url: 'https://quatang-xinh.example', title: 'Hộp quà nến thơm & tinh dầu theo dịp', rate: '4,4', n: 53, price: 'từ 249.000 ₫', stock: 'Còn hàng', desc: 'Hộp quà tân gia, sinh nhật, cảm ơn khách hàng. Có thiệp viết tay.'},
    before: {name: 'Nhà Thơm (mẫu)', url: 'https://nhathom.example › san-pham', title: 'Nến thơm', desc: 'Nến thơm đẹp. Xem thêm sản phẩm khác của cửa hàng chúng tôi, nhiều mẫu mã, giá hợp lý, giao hàng toàn quốc, liên hệ ngay để được tư vấn.'},
    after: {name: 'Nhà Thơm (mẫu)', url: 'https://nhathom.example › nen-thom-nap-go', title: 'Nến thơm quà tặng nắp gỗ 200 g, 6 mùi hương | Nhà Thơm (mẫu)', rate: '4,8', n: 126, price: '189.000 ₫', stock: 'Còn hàng', desc: 'Nến sáp đậu nành cháy sạch, 6 mùi hương dịu cho phòng ngủ và phòng khách. Gói quà miễn phí, giao nội thành trong ngày.'},
    other: {name: 'Tin Tức Đời Sống (mẫu)', url: 'https://tintuc-doisong.example › qua-tan-gia', title: 'Gợi ý quà tân gia: nên chọn gì cho gia chủ?', desc: 'Tổng hợp quà tân gia theo ngân sách, kèm lưu ý khi chọn nến thơm và tinh dầu cho phòng khách.'}
  },
  // the Google results page for a place search: three places [name, rating, reviews, kind, hours, open, ours], two web results
  local: {
    query: 'cửa hàng nến thơm quận 3', count: 'Khoảng 41.000 kết quả (0,29 giây)',
    places: [
      ['Nhà Thơm (mẫu)', '4,8', 126, 'Cửa hàng quà tặng · Quận 3', 'Mở cửa · Đóng lúc 21:00', true, true],
      ['Góc Hương Nhỏ (mẫu)', '4,5', 74, 'Cửa hàng nến thơm · Quận 1', 'Mở cửa · Đóng lúc 20:30', true, false],
      ['Tiệm Quà Xinh (mẫu)', '4,3', 41, 'Cửa hàng quà tặng · Phú Nhuận', 'Đóng cửa · Mở lúc 09:00', false, false]],
    web: [
      {name: 'Cửa Hàng Thơm (mẫu)', url: 'https://cuahangthom.example', title: 'Danh sách cửa hàng nến thơm tại TP.HCM', desc: '20 thg 8, 2026 — Tổng hợp cửa hàng, giờ mở cửa và địa chỉ theo quận. Cập nhật theo thông tin cửa hàng cung cấp.'},
      {name: 'Nhà Thơm (mẫu)', url: 'https://nhathom.example › cua-hang', title: 'Cửa hàng Nhà Thơm (mẫu) – Quận 3, TP.HCM', desc: 'Địa chỉ, giờ mở cửa và cách đi. Ghé xem và thử mùi hương trực tiếp.'}]
  },
  // the three layers of one sample month: from the results page to a request for advice
  month: {
    tiers: [
      ['Hiển thị', 42000, 'Số lần trang xuất hiện trong kết quả.', 'Search Console', 'Trang có hiển thị', 96],
      ['Lượt nhấp', 1510, 'Khách mở trang từ kết quả.', 'Search Console', 'Tỷ lệ nhấp', '3,6%'],
      ['Yêu cầu tư vấn', 46, 'Theo đo lường biểu mẫu và cuộc gọi.', 'Biểu mẫu, cuộc gọi', 'Trang tạo yêu cầu', 11]],
    // the work picked for the next month: [keyword of the map, work, who, state, tone]
    next: [['cách chọn nến thơm cho phòng ngủ', 'Viết lại bài', 'ONMATE', 'Bản nháp', 'info'], ['nến thơm tân gia', 'Làm trang mới', 'Cả hai', 'Chưa bắt đầu', 'muted'], ['nến thơm giá bao nhiêu', 'Viết lại trang', 'ONMATE', 'Chờ duyệt', 'warn']]
  },
  // the six parts of SEO: [no, name, the question it answers, where it is read, what the video shows]
  parts: [
    ['01', 'Từ khóa', 'Khách gõ cụm nào, và cụm đó nên về trang nào?', 'Search Console · Keyword Planner'],
    ['02', 'Kỹ thuật', 'Google có thu thập và lập chỉ mục được trang quan trọng không?', 'Search Console · Lập chỉ mục'],
    ['03', 'Nội dung', 'Bài có trả lời đúng câu khách hỏi, bằng thông tin gốc không?', 'Brief · báo cáo hiệu suất'],
    ['04', 'Trên trang', 'Tiêu đề, mô tả có khiến khách muốn bấm vào không?', 'Kết quả Google · tỷ lệ nhấp'],
    ['05', 'Địa phương', 'Khách quanh đây có thấy cửa hàng, giờ mở cửa, đánh giá?', 'Hồ sơ doanh nghiệp · Bản đồ'],
    ['06', 'Liên kết', 'Nơi nào thật sự nhắc đến website?', 'Search Console · Liên kết']],
  // the order of the six parts for four situations: 0 = làm trước, 1 = làm tiếp, 2 = làm sau
  order: {
    cols: ['Website mới', 'Ít liên hệ', 'Nhiều địa chỉ', 'Gần nơi bán'],
    rows: [['Từ khóa', [0, 1, 1, 2]], ['Kỹ thuật', [1, 2, 0, 2]], ['Nội dung', [1, 0, 2, 2]], ['Trên trang', [2, 0, 1, 1]], ['Địa phương', [2, 2, 2, 0]], ['Liên kết', [2, 2, 2, 2]]],
    labels: ['Làm trước', 'Làm tiếp', 'Làm sau']
  },
  // the 12 weeks of the plan: [task, who, first week (0-based), weeks, state]; the vertical line is "today" (week 3.4)
  road: {
    weeks: 12, today: 3.4,
    groups: [
      ['Rà soát, nền tảng', 'ok', [['Rà kỹ thuật, lập chỉ mục', 'ONMATE', 0, 2, 'ok'], ['Danh sách việc xếp thứ tự', 'ONMATE', 1, 2, 'ok']]],
      ['Trang, nội dung', 'warn', [['Tiêu đề, cấu trúc trang', 'ONMATE', 2, 3, 'warn'], ['Bài và trang ưu tiên', 'Cả hai', 3, 5, 'n']]],
      ['Liên kết, mở rộng', 'n', [['Hồ sơ doanh nghiệp, đánh giá', 'Doanh nghiệp', 6, 3, 'n'], ['Nơi nhắc đến tự nhiên', 'Cả hai', 8, 4, 'n']]],
      ['Đọc, điều chỉnh', 'n', [['Báo cáo hằng tháng', 'ONMATE', 3, 1, 'n'], ['Họp chọn việc kế tiếp', 'Cả hai', 7, 1, 'n'], ['Họp rà lại thứ tự việc', 'Cả hai', 11, 1, 'n']]]
    ]
  },
  // who does what: [task, ONMATE does, the business does, when] and the resources [resource, person, what for, time]
  roles: {
    rows: [
      ['Rà soát, xếp thứ tự việc', 'Làm và báo cáo', 'Cấp quyền xem', 'Tuần 1–2'],
      ['Sửa trang, tiêu đề', 'Đề xuất, hướng dẫn', 'Duyệt, sửa website', 'Tuần 3–6'],
      ['Thông tin gốc sản phẩm', 'Hỏi, ghi lại', 'Xác nhận', 'Tuần 2'],
      ['Nội dung mới', 'Khung, bản nháp', 'Duyệt, bổ sung', 'Mỗi tháng'],
      ['Đọc báo cáo, chọn việc', 'Giải thích số liệu', 'Quyết định', 'Mỗi tháng']],
    resources: [
      ['Người duyệt nội dung', 'Chị Hạnh', 'Xác nhận thông tin, duyệt bài', 'Vài giờ mỗi tuần'],
      ['Quyền sửa website', 'Anh Long', 'Sửa tiêu đề, kỹ thuật', 'Theo từng việc'],
      ['Quyền xem Search Console', 'Anh Long', 'Đọc truy vấn, lỗi, chỉ mục', 'Cấp một lần'],
      ['Họp hằng tháng', 'Cả hai bên', 'Đọc báo cáo, chọn việc tiếp', '45 phút mỗi tháng']]
  },
  // SEO từ khóa: what is typed, grouped by intent, the figures behind them and the page each group goes to
  kw: {
    // the suggestions Google shows under the search box while "nến thơm" is typed
    suggest: {typed: 'nến thơm', list: ['nến thơm quà tặng', 'nến thơm cho phòng ngủ', 'nến thơm tân gia', 'nến thơm giá bao nhiêu', 'nến thơm nắp gỗ', 'nến thơm quận 3']},
    // the four intents: [intent, who the customer is, the kind of page, keywords]; the intents of the keywords of the map must match
    board: [
      ['Tìm hiểu', 'Khách muốn biết thêm', 'Bài hướng dẫn', ['cách chọn nến thơm cho phòng ngủ', 'nến sáp đậu nành là gì', 'cách bảo quản nến thơm']],
      ['So sánh', 'Khách đang cân nhắc', 'Bài so sánh', ['nến thơm giá bao nhiêu', 'nến sáp đậu nành hay sáp ong']],
      ['Mua', 'Khách sẵn sàng mua', 'Trang sản phẩm', ['nến thơm quà tặng', 'nến thơm tân gia', 'mua nến thơm nắp gỗ']],
      ['Tìm cửa hàng', 'Khách muốn tới nơi', 'Trang cửa hàng', ['cửa hàng nến thơm quận 3', 'nến thơm gần đây']]],
    // the results page of one "Tìm hiểu" keyword: the answer box, four related questions and our guide
    serp: {
      query: 'cách chọn nến thơm cho phòng ngủ', count: 'Khoảng 214.000 kết quả (0,42 giây)',
      snippet: {name: 'Hương Nhà (mẫu)', url: 'https://huongnha.example › chon-nen-thom', title: 'Cách chọn nến thơm cho phòng ngủ: 5 bước dễ làm', lead: 'Chọn nến theo thứ tự sau:',
        steps: ['Chọn mùi hương dịu, không quá nồng', 'Ưu tiên nến sáp đậu nành, ít khói', 'Chọn cỡ nến vừa với diện tích phòng', 'Đặt nến trên mặt phẳng, xa rèm và giấy']},
      ask: ['Nên chọn nến thơm mùi gì cho phòng ngủ?', 'Nến thơm đốt được bao lâu?', 'Nến sáp đậu nành khác gì sáp ong?', 'Nên đặt nến thơm ở đâu trong phòng?'],
      ours: {name: 'Nhà Thơm (mẫu)', url: 'https://nhathom.example › cach-chon-nen-thom', title: 'Cách chọn nến thơm cho phòng ngủ: mùi, cỡ nến, cách đặt', desc: 'Hướng dẫn chọn mùi hương, kích cỡ và cách đặt nến cho phòng ngủ, kèm bảng gợi ý theo diện tích phòng.'}
    },
    // Keyword Planner, ideas around "nến thơm": [keyword, monthly searches (a range), change in 3 months, competition (of ads)]
    planner: [
      ['nến thơm quà tặng', '1 N – 10 N', '+18%', 'Trung bình'],
      ['nến thơm cho phòng ngủ', '1 N – 10 N', '+9%', 'Thấp'],
      ['cách chọn nến thơm', '100 – 1 N', '+4%', 'Thấp'],
      ['tinh dầu oải hương', '1 N – 10 N', '0%', 'Trung bình'],
      ['quà tân gia', '1 N – 10 N', '+22%', 'Cao'],
      ['nến thơm tphcm', '100 – 1 N', '+6%', 'Trung bình']],
    // the same tool, longer phrases of three to six words
    long: [
      ['nến thơm tân gia cho căn hộ nhỏ', '10 – 100', '+14%', 'Thấp'],
      ['nến thơm không khói cho phòng ngủ', '100 – 1 N', '+8%', 'Thấp'],
      ['nến sáp đậu nành có an toàn không', '10 – 100', '+5%', 'Thấp'],
      ['quà sinh nhật mẹ nến thơm', '10 – 100', '+11%', 'Thấp'],
      ['nến thơm nắp gỗ 200 g giá', '10 – 100', '+3%', 'Trung bình'],
      ['cách bảo quản nến thơm', '100 – 1 N', '+2%', 'Thấp']],
    // where the phrases come from: [source, what it tells, what to watch, when to use it]
    sources: [
      ['Search Console', 'Cụm khách đã gõ và thấy website', 'Chỉ có cụm website đã xuất hiện', 'Bước đầu, mỗi tháng'],
      ['Keyword Planner', 'Dải lượt tìm hằng tháng', 'Là ước tính, theo dải', 'Chọn cụm mới'],
      ['Gợi ý khi gõ', 'Cách khách diễn đạt', 'Không có số lượt tìm', 'Tìm cụm dài'],
      ['Tin nhắn, đánh giá', 'Câu khách hỏi bằng lời của họ', 'Số mẫu nhỏ', 'Viết tiêu đề, câu hỏi'],
      ['Trang cùng ngành', 'Chủ đề người khác đang phủ', 'Chỉ để tham khảo, không sao chép', 'Tìm chỗ còn thiếu']],
    // the topic groups: [group, phrases, page, main intent, state]; 41 phrases in all
    groups: [
      ['Quà tặng', 14, '/qua-tang', 'Mua', 'Đã có trang'],
      ['Phòng ngủ', 9, '/cach-chon-nen-thom', 'Tìm hiểu', 'Cần viết lại'],
      ['Cách dùng', 7, '/cach-dung-nen', 'Tìm hiểu', 'Chưa có trang'],
      ['Nguyên liệu', 6, '/nguyen-lieu-sap', 'Tìm hiểu', 'Chưa có trang'],
      ['Cửa hàng', 5, '/cua-hang', 'Tìm cửa hàng', 'Đã có trang']],
    // Search Console, the Pages tab of the performance report: [page, clicks, impressions, ctr, position]
    pages: [
      ['/nen-thom', 3420, 78600, '4,4%', '7,9'],
      ['/cach-chon-nen-thom', 2150, 61200, '3,5%', '8,6'],
      ['/', 2060, 9800, '21,0%', '3,2'],
      ['/qua-tang', 1180, 44100, '2,7%', '11,8'],
      ['/tinh-dau-oai-huong', 760, 33600, '2,3%', '12,2'],
      ['/cua-hang', 410, 2900, '14,1%', '4,7']],
    // the queries behind one page (the second page of the list): [query, clicks, impressions, ctr, position, intent]
    pageQ: [
      ['cách chọn nến thơm', 860, 24100, '3,6%', '7,1', 'Tìm hiểu'],
      ['nến thơm cho phòng ngủ', 540, 15800, '3,4%', '9,0', 'Tìm hiểu'],
      ['nến thơm giá bao nhiêu', 330, 9700, '3,4%', '11,2', 'So sánh'],
      ['mua nến thơm quà tặng', 190, 6400, '3,0%', '13,5', 'Mua'],
      ['đốt nến thơm bao lâu', 140, 4900, '2,9%', '10,3', 'Tìm hiểu']],
    // three pages that do not fit what customers look for: [problem, the figures, what to check, the work]
    fix: [
      ['Hiển thị nhiều, ít người nhấp', '/tinh-dau-oai-huong · 33.600 hiển thị · 760 nhấp (2,3%)', 'Đọc tiêu đề, mô tả bên cạnh điều khách đang tìm.', 'Viết lại tiêu đề, mô tả cho đúng ý khách.'],
      ['Loại trang chưa khớp ý định', '"nến thơm giá bao nhiêu" · So sánh · đang về /nen-thom', 'Xem các kết quả đầu là bài hay trang bán hàng.', 'Làm bài so sánh; trang sản phẩm chỉ nối tới.'],
      ['Một cụm, hai trang cùng hiện', '"nến thơm quà tặng" · /qua-tang và /nen-thom', 'Chọn trang hợp ý định Mua hơn làm trang chính.', 'Trang còn lại nối link nội bộ về trang chính.']]
  },
  // Technical SEO: what Search Console, the crawl, PageSpeed and the Rich Results Test show for the same website
  tech: {
    inspect: {url: 'https://nhathom.example/qua-tang-tet', state: 'URL không có trên Google', why: 'Bị loại trừ bởi thẻ “noindex”', rows: [
      ['Sơ đồ trang web', 'Chưa thấy trong sơ đồ nào'], ['Trang giới thiệu', 'Không có'], ['Lần thu thập dữ liệu gần nhất', '28 thg 9, 2026, 09:12'],
      ['Thu thập dữ liệu bởi', 'Googlebot điện thoại thông minh'], ['Cho phép thu thập dữ liệu?', 'Có'], ['Cho phép lập chỉ mục?', 'Không: thẻ “noindex” trong thẻ meta “robots”']]},
    robots: ['# Cho bot đọc phần công khai', 'User-agent: *', 'Disallow: /gio-hang', 'Disallow: /thanh-toan', 'Disallow: /tim-kiem?', 'Allow: /', '', 'Sitemap: https://nhathom.example/sitemap.xml'],
    sitemaps: [['/sitemap.xml', '12 thg 5, 2026', '5 thg 10, 2026', 'Thành công', 252], ['/sitemap-san-pham.xml', '12 thg 5, 2026', '5 thg 10, 2026', 'Thành công', 168], ['/sitemap-bai-viet.xml', '7 thg 10, 2026', '7 thg 10, 2026', 'Thành công', 84]],
    crawl: {total: 252, bad: 19, ok: 233, tabs: [['Tất cả', 252], ['Lỗi 404', 2], ['Trùng tiêu đề', 3], ['Tiêu đề ngắn', 6], ['Chuyển hướng', 8]], rows: [
      ['/nen-thom', 200, 'Nến thơm nắp gỗ 200 g – Quà tặng', 'Có', ''], ['/qua-tang', 200, 'Quà tặng', 'Có', 'Tiêu đề ngắn'], ['/nen-thom?mau=den', 200, 'Nến thơm nắp gỗ 200 g – Quà tặng', 'Có', 'Trùng tiêu đề'],
      ['/tinh-dau-cu', 404, '—', '—', 'Lỗi 404'], ['/tai-khoan', 200, 'Tài khoản', 'noindex', ''], ['/cach-chon-nen-thom', 200, 'Cách chọn nến thơm cho phòng ngủ', 'Có', '']]},
    noindex: {total: 12, rows: [['/tai-khoan', '5 thg 10, 2026', 'Có chủ ý'], ['/dat-hang-thanh-cong', '5 thg 10, 2026', 'Có chủ ý'], ['/so-sanh-san-pham', '4 thg 10, 2026', 'Có chủ ý'], ['/cam-on', '4 thg 10, 2026', 'Có chủ ý'], ['/qua-tang-tet', '28 thg 9, 2026', 'Sót, cần mở']]},
    source: {url: '/nen-thom?mau=den', lines: ['<!DOCTYPE html>', '<html lang="vi">', '<head>', '  <meta charset="utf-8">', '  <title>Nến thơm nắp gỗ 200 g – Quà tặng</title>',
      '  <meta name="description" content="Nến sáp đậu nành cháy sạch, 6 mùi hương dịu cho phòng ngủ.">', '  <meta name="robots" content="index, follow">', '  <link rel="canonical" href="https://nhathom.example/nen-thom">',
      '  <meta property="og:title" content="Nến thơm nắp gỗ 200 g">', '</head>']},
    redirect: [['/nen-thom-nap-go', '/nen-thom/nap-go-200g', 'Vĩnh viễn (301)', 'Đã chạy'], ['/qua-tang-tan-gia', '/qua-tang', 'Vĩnh viễn (301)', 'Đã chạy'], ['/khuyen-mai-tet', '/qua-tang-tet', 'Tạm thời (302)', 'Cần xem'],
      ['/san-pham?id=24', '/nen-thom/nap-go-200g', 'Vĩnh viễn (301)', 'Chưa chạy'], ['/blog/cach-chon-nen', '/cach-chon-nen-thom', 'Vĩnh viễn (301)', 'Đã chạy'], ['/lien-he.html', '/lien-he', 'Vĩnh viễn (301)', 'Đã chạy']],
    speed: {url: 'https://nhathom.example/nen-thom',
      before: {score: 58, a11y: 86, bp: 92, seo: 100, lcp: '4,6 s', inp: '310 ms', cls: '0,18', ok: false, m: [['First Contentful Paint', '2,8 s'], ['Largest Contentful Paint', '5,1 s'], ['Total Blocking Time', '420 ms'], ['Cumulative Layout Shift', '0,18'], ['Speed Index', '4,7 s']]},
      after: {score: 91, a11y: 96, bp: 96, seo: 100, lcp: '2,1 s', inp: '160 ms', cls: '0,04', ok: true, m: [['First Contentful Paint', '1,1 s'], ['Largest Contentful Paint', '2,0 s'], ['Total Blocking Time', '90 ms'], ['Cumulative Layout Shift', '0,03'], ['Speed Index', '1,9 s']]},
      opp: [['Giảm kích thước ảnh và dùng định dạng WebP', 'Tiết kiệm khoảng 2,1 s'], ['Hoãn tải ảnh nằm dưới màn hình đầu', 'Tiết kiệm khoảng 0,9 s'], ['Dành chỗ cố định cho ảnh và banner', 'Giảm xô lệch bố cục']]},
    net: {rows: [['nen-nap-go.jpg', 'jpeg', '2,4 MB', '1,9 s', [8, 52]], ['banner-tet.png', 'png', '1,6 MB', '1,5 s', [10, 40]], ['app.js', 'script', '86 kB', '0,4 s', [4, 14]], ['font-chu.woff2', 'font', '41 kB', '0,2 s', [6, 10]], ['style.css', 'stylesheet', '22 kB', '0,2 s', [2, 8]], ['logo.svg', 'svg+xml', '3 kB', '0,1 s', [3, 4]]],
      after: {'nen-nap-go.jpg': ['nen-nap-go.webp', 'webp', '142 kB', '0,3 s', [8, 12]], 'banner-tet.png': ['banner-tet.webp', 'webp', '96 kB', '0,3 s', [10, 10]]},
      foot: ['24 yêu cầu · 4,3 MB đã truyền · Tải xong: 5,3 s', '24 yêu cầu · 0,5 MB đã truyền · Tải xong: 2,1 s']},
    schema: {url: 'https://nhathom.example/nen-thom', items: [['Đoạn thông tin sản phẩm', '1 mục hợp lệ'], ['Đường dẫn breadcrumb', '1 mục hợp lệ']], code: ['{', '  "@context": "https://schema.org",', '  "@type": "Product",', '  "name": "Nến thơm nắp gỗ 200 g",', '  "image": "https://nhathom.example/anh/nen-nap-go.jpg",', '  "offers": {', '    "@type": "Offer",', '    "price": "189000",', '    "priceCurrency": "VND",', '    "availability": "https://schema.org/InStock"', '  }', '}']},
    watch: [['Số trang đã lập chỉ mục', 'Hằng tuần', 'Giảm quá 10% trong một tuần', 'ONMATE'], ['Sơ đồ trang web', 'Hằng tuần', 'Trạng thái không còn Thành công', 'ONMATE'], ['Tệp robots.txt', 'Hằng ngày', 'Nội dung thay đổi', 'Bạn và ONMATE'], ['Core Web Vitals', 'Hằng tháng', 'Có nhóm trang chuyển sang Kém', 'ONMATE'], ['Trang lỗi 404', 'Hằng tuần', 'Có trang mới trả mã 404', 'ONMATE']],
    log: [['06/10', 'Đổi /khuyen-mai-tet từ 302 sang 301', 'Chạy lại bản đồ chuyển hướng, mở thử ba địa chỉ cũ.'], ['06/10', 'Nén ảnh nến và banner sang WebP', 'Đo lại PageSpeed Insights trên điện thoại.'], ['07/10', 'Bỏ thẻ noindex ở /qua-tang-tet', 'Kiểm tra URL, rồi bấm yêu cầu lập chỉ mục.'], ['07/10', 'Thêm sitemap-bai-viet.xml', 'Xem trạng thái Thành công sau vài ngày.']]
  },
  // Content SEO: the questions customers ask, the brief, the editor, the AI draft read by a person, the check before publishing, the priority, the calendar and the old articles
  content: {
    // Google, the search of a customer: one answer box from another shop, the related questions
    serp: {
      query: 'nến thơm đốt được bao lâu', count: 'Khoảng 342.000 kết quả (0,38 giây)',
      snippet: {name: 'Hương Nhà (mẫu)', url: 'https://huongnha.example › nen-dot-bao-lau', title: 'Nến thơm đốt được bao lâu? Cách đốt để nến cháy đều',
        text: 'Một cây nến sáp đậu nành 200 g thường cháy được khoảng 40–50 giờ nếu mỗi lần đốt 2–3 giờ và cắt bấc trước khi đốt.'},
      ask: [['Nên đốt nến thơm bao lâu mỗi lần?', 'Thường 2–3 giờ, đủ để sáp tan đều tới mép nến.'], ['Có nên đốt nến khi ngủ không?', 'Nên tắt nến trước khi ngủ.'],
        ['Nến sáp đậu nành khác gì nến sáp ong?', 'Hai loại sáp khác nhau về nguồn gốc và cách cháy.'], ['Nến thơm nào dễ ngủ?', 'Nhiều người chọn mùi dịu như oải hương.']]
    },
    // Search Console, queries written as a question: [query, clicks, impressions, ctr, position, page shown now, does the page answer]
    asks: [
      ['nến thơm đốt được bao lâu', 96, 5200, '1,8%', '11,4', '/cach-chon-nen-thom', 'Chưa có bài'],
      ['cách cắt bấc nến', 74, 4100, '1,8%', '9,8', '/huong-dan/cach-dot-nen', 'Có, còn thiếu'],
      ['có nên đốt nến khi ngủ không', 52, 6900, '0,8%', '13,1', '/cach-chon-nen-thom', 'Chưa có bài'],
      ['nến thơm an toàn khi nuôi mèo', 31, 3300, '0,9%', '16,2', '/nen-thom', 'Chưa có bài'],
      ['nên chọn nến thơm mùi gì cho phòng ngủ', 188, 9400, '2,0%', '8,9', '/huong-dan/chon-mui-huong', 'Đã có']],
    // the sheet of customer questions: [question, where it was heard, is there an article, what to do]
    questions: [
      ['Nến thơm đốt được bao lâu?', 'Tin nhắn khách (24 lần)', 'Chưa có bài', 'Viết bài mới'],
      ['Cách cắt bấc nến cho đúng', 'Search Console', 'Có, còn thiếu', 'Bổ sung ảnh và các bước'],
      ['Nến thơm có an toàn khi nuôi mèo?', 'Mọi người cũng hỏi', 'Chưa có bài', 'Nhờ người am hiểu xác nhận rồi viết'],
      ['Nên chọn nến thơm mùi gì cho phòng ngủ?', 'Search Console', 'Đã có', 'Giữ, xem lại sau 3 tháng'],
      ['Có nên đốt nến khi ngủ không?', 'Search Console', 'Chưa có bài', 'Viết bài mới']],
    // the brief of the first article
    brief: {
      title: 'Nến thơm đốt được bao lâu?',
      rows: [['Từ khóa chính', 'nến thơm đốt được bao lâu'], ['Ý định người tìm', 'Tìm hiểu: muốn biết để chọn cỡ nến'], ['Người đọc', 'Người mới mua nến thơm lần đầu'], ['Trang đích cần dẫn tới', '/nen-thom · Nến thơm nắp gỗ 200 g']],
      h2: ['Một cây nến 200 g cháy được bao lâu', 'Điều gì làm nến cháy nhanh hơn', 'Mỗi lần nên đốt bao lâu', 'Chọn cỡ nến theo nhu cầu'],
      ask: ['Đốt liên tục được mấy giờ?', 'Cắt bấc có làm nến cháy lâu hơn không?'],
      who: ['Biên tập', 'Chủ cửa hàng'], review: '12/10', post: '13/10'
    },
    // the editor of the website: the article as it is written, and the SEO frame (the lengths are counted in code)
    editor: {
      url: 'nhathom.example/quan-tri/bai-viet/moi', h1: 'Nến thơm đốt được bao lâu?',
      lead: 'Một cây nến thơm nắp gỗ 200 g cháy khoảng 40 giờ theo thông số của nhà sản xuất. Thời gian thật còn tùy cách đốt và nơi đặt nến.',
      h2: 'Một cây nến 200 g cháy được bao lâu', alt: 'Nến thơm nắp gỗ 200 g đang cháy trên bàn gỗ',
      seo: {title: 'Nến thơm đốt được bao lâu? Thời gian cháy theo cỡ nến', desc: 'Nến thơm 200 g cháy khoảng 40 giờ. Xem cách đốt đúng, mỗi lần đốt bao lâu và cách chọn cỡ nến hợp nhu cầu.',
        slug: '/huong-dan/nen-thom-dot-bao-lau', img: 'nen-nap-go.webp'}
    },
    // the draft written with an AI tool, read by a person: [part, the sentence in the draft, the sentence after the fix, the note of the reader, the work]
    draft: {
      name: 'Bản nháp: Nến thơm đốt được bao lâu?',
      parts: [
        ['Mở bài', 'Nến thơm nắp gỗ 200 g đốt được khoảng 120 giờ.', 'Nến thơm nắp gỗ 200 g đốt được khoảng 40 giờ theo thông số nhà sản xuất.', 'Thời gian cháy sai so với thông số thật', 'Sửa theo thông số thật'],
        ['Hướng dẫn', 'Hãy cắt bấc nến và đốt đều đặn để nến cháy tốt hơn.', 'Trước mỗi lần đốt, cắt bấc còn khoảng 5 mm; mỗi lần đốt 2–3 giờ để sáp tan đều mặt nến.', 'Câu giống nhiều bài khác', 'Viết lại bằng kinh nghiệm dùng thật'],
        ['An toàn', 'Ai dùng nến thơm cũng an toàn.', 'Đặt nến trên mặt phẳng, xa rèm và tầm tay trẻ nhỏ; không để nến cháy khi vắng người.', 'Khẳng định chưa có nguồn', 'Thêm nguồn đáng tin hoặc bỏ câu'],
        ['Kết bài', 'Chọn cỡ nến theo thời gian bạn thường đốt mỗi ngày.', null, '', '']]
    },
    // the sheet read before publishing: [item, the question, the result, who]
    check: [
      ['Trả lời đúng câu hỏi', 'Đoạn đầu có trả lời thẳng câu hỏi không?', 'Đạt', 'Biên tập'],
      ['Thông tin gốc', 'Có thông số, ảnh thật của cửa hàng chưa?', 'Cần bổ sung', 'Người am hiểu'],
      ['Số liệu và cam kết', 'Số liệu, lời hứa đã có nguồn hoặc được xác nhận chưa?', 'Chờ xác nhận', 'Chủ cửa hàng'],
      ['Người viết, người duyệt', 'Đã ghi tên người viết và người duyệt chưa?', 'Đạt', 'Biên tập']],
    // which topic to write first: [phrase, near the products, wish to buy, is there a page, the order]
    prio: [
      ['nến thơm tân gia', 'Cao', 'Cao', 'Chưa có', 'Làm trước'],
      ['nến thơm quà tặng', 'Cao', 'Cao', 'Có', 'Làm trước'],
      ['cách chọn nến thơm', 'Vừa', 'Thấp', 'Có', 'Làm tiếp'],
      ['nến sáp đậu nành là gì', 'Vừa', 'Thấp', 'Chưa có', 'Làm tiếp'],
      ['nến thơm có hại không', 'Thấp', 'Thấp', 'Chưa có', 'Làm sau']],
    // the calendar of October 2026 (it starts on a Thursday): [day, title, state, writer, reviewer, review by]
    cal: {
      month: 'Tháng 10, 2026', first: 3, days: 31, today: 9,
      posts: [
        [1, 'Khuếch tán que gỗ dùng thế nào', 'Đã đăng', 'Biên tập', 'Chủ cửa hàng', '30/09'],
        [13, 'Nến thơm đốt được bao lâu?', 'Đang duyệt', 'Biên tập', 'Chủ cửa hàng', '12/10'],
        [20, 'Cách cắt bấc nến cho đúng', 'Đang viết', 'Biên tập', 'Chủ cửa hàng', '19/10'],
        [27, 'Nến thơm an toàn khi nuôi mèo', 'Chờ người am hiểu', 'Biên tập', 'Người am hiểu', '26/10']]
    },
    // the old articles: [page, clicks, impressions, ctr, position, what the figures say, the work, state, date done, the GA4 line [sessions, key events, rate, the note]]
    old: [
      ['/huong-dan/cach-dot-nen', 962, 9200, '10,5%', '5,2', 'Nhấp tốt, thiếu bước cắt bấc', 'Bổ sung ảnh và các bước cắt bấc', 'Đã làm', '09/10', [931, 31, '3,3%', 'Thêm liên kết tới nến nắp gỗ']],
      ['/huong-dan/chon-mui-huong', 610, 14800, '4,1%', '9,7', 'Nhiều hiển thị, ít nhấp', 'Viết lại tiêu đề, thêm bảng so sánh mùi', 'Đang làm', '', [589, 84, '14,3%', 'Đang tốt, giữ cách dẫn']],
      ['/huong-dan/bao-quan-nen', 88, 1150, '7,7%', '7,4', 'Ổn, ít lượt', 'Giữ nguyên, xem lại sau 3 tháng', 'Không cần', '', [85, 3, '3,5%', 'Thêm lời mời xem nến']],
      ['/tin-tuc/khai-truong-2021', 1, 40, '2,5%', '31,0', 'Rất ít lượt hiển thị', 'Gộp vào trang giới thiệu hoặc gỡ', 'Chờ chủ cửa hàng', '', [1, 0, '0%', 'Không còn phù hợp']]]
  },
  // Local SEO: the shop as a customer finds it, on Google Maps, in the business profile and on the store page of the website (the figures mirror the service page Local SEO)
  place: {
    shop: {name: 'Nhà Thơm (mẫu)', kind: 'Cửa hàng nến thơm', addr: '123 Đường Mẫu, Quận 3, TP.HCM', phone: '028 0000 0000', site: 'nhathom.example', rating: '4,8', n: 126},
    // opening hours in real life: [day, opens, closes]; on Google the Sunday still says "Đóng cửa"; one special day
    hours: [['Thứ hai', '08:30', '20:30'], ['Thứ ba', '08:30', '20:30'], ['Thứ tư', '08:30', '20:30'], ['Thứ năm', '08:30', '20:30'], ['Thứ sáu', '08:30', '20:30'], ['Thứ bảy', '09:00', '21:00'], ['Chủ nhật', '09:00', '18:00']],
    special: ['01/01', 'Tết Dương lịch', 'Đóng cửa'],
    // Google Maps on a Sunday morning, the search "nến thơm gần đây": [name, rating, reviews, kind and distance, status line, open, ours]
    maps: {
      query: 'nến thơm gần đây', when: 'Chủ nhật, 10:30', chips: ['Đang mở cửa', 'Đánh giá cao', 'Có giao hàng'],
      places: [
        ['Nhà Thơm (mẫu)', '4,8', 126, 'Cửa hàng nến thơm · 0,8 km', 'Đóng cửa · Mở lại 08:30 thứ Hai', false, true],
        ['Hương Nhà Xưa (mẫu)', '4,4', 86, 'Quà tặng · 1,3 km', 'Mở cửa · Đóng lúc 21:00', true, false],
        ['Nến & Hoa Lẻ (mẫu)', '4,7', 41, 'Cửa hàng nến · 2,1 km', 'Mở cửa · Đóng lúc 18:00', true, false]]
    },
    // the profile: how complete it is, what is still to add, and the facts shown on Google
    profile: {
      done: 78, todo: ['Thêm mô tả cửa hàng', 'Thêm ảnh bên trong cửa hàng', 'Thêm câu hỏi thường gặp'],
      rows: [['Địa chỉ', '123 Đường Mẫu, Quận 3, TP.HCM'], ['Điện thoại', '028 0000 0000'], ['Giờ mở cửa', 'Thứ hai – Thứ bảy mở cửa · Chủ nhật đóng cửa'], ['Website', 'nhathom.example'], ['Danh mục chính', 'Cửa hàng nến thơm']]
    },
    // the sheet that puts the profile next to the real shop: [item, on Google, in real life, result]
    check: [
      ['Tên', 'Nhà Thơm (mẫu)', 'Nhà Thơm (mẫu)', 'Khớp'],
      ['Điện thoại', '028 0000 0000', '028 0000 0000', 'Khớp'],
      ['Giờ Chủ nhật', 'Đóng cửa', '09:00 – 18:00', 'Cần sửa'],
      ['Danh mục', 'Cửa hàng nến thơm', 'Nến thơm, quà tặng', 'Nên thêm'],
      ['Mô tả', '(trống)', 'Đã có bản mô tả', 'Chưa điền']],
    // the categories and the description (up to 750 characters)
    cat: {main: 'Cửa hàng nến thơm', extra: 'Cửa hàng quà tặng', max: 750,
      desc: 'Nhà Thơm (mẫu) bán nến thơm sáp đậu nành, tinh dầu và khuếch tán que gỗ. Cửa hàng ở Quận 3, mở cả Chủ nhật; bạn có thể ghé thử mùi hương và nhờ nhân viên tư vấn chọn quà.'},
    // the same facts on four places: [place, name, address, phone, result]; the first row is the master
    nap: [
      ['Hồ sơ Google', 'Nhà Thơm (mẫu)', '123 Đường Mẫu, Quận 3', '028 0000 0000', 'Chuẩn'],
      ['Website', 'Nha Thom Candle', '123 Đ. Mẫu, Q.3', '028 0000 0000', 'Khác tên'],
      ['Trang mạng xã hội', 'Nhà Thơm (mẫu)', '123 Đường Mẫu, Quận 3', '090 000 0000', 'Số cũ'],
      ['Trang danh bạ', 'Nhà Thơm (mẫu)', '12 Đường Mẫu, Quận 3', '028 0000 0000', 'Sai số nhà']],
    // the reviews: [name, stars, when, text, the reply of the owner (null = not answered yet), the reply typed in the video]
    reviews: [
      ['Minh Anh', 5, 'Hôm qua', 'Nến thơm dịu, đốt trong phòng ngủ rất dễ chịu. Giao nhanh, gói quà đẹp.', 'Cảm ơn bạn Minh Anh đã tin chọn Nhà Thơm! Chúc bạn có những buổi tối thật thư giãn.', null],
      ['Quốc Bảo', 4, '3 ngày trước', 'Mùi thơm vừa phải, cửa hàng dễ tìm. Mong có thêm mùi gỗ.', null, 'Cảm ơn bạn Quốc Bảo! Nhà Thơm sẽ ghi nhận mong muốn thêm nhóm mùi gỗ.'],
      ['Thu Hà', 2, '1 tuần trước', 'Hộp quà bị móp góc khi nhận.', null, 'Nhà Thơm xin lỗi vì hộp quà bị móp góc. Bạn nhắn cửa hàng qua số 028 0000 0000 để chúng tôi xem xét hỗ trợ.']],
    // how customers are invited to review: the link, the message and the rules of the shop
    invite: {
      link: 'g.page/r/nha-thom-mau/review',
      msg: 'Cảm ơn bạn đã ghé Nhà Thơm (mẫu). Nếu muốn chia sẻ trải nghiệm, bạn có thể để lại đánh giá tại: g.page/r/nha-thom-mau/review',
      rules: ['Mời mọi khách mua hàng, không chỉ khách hài lòng', 'Không tặng quà hay giảm giá để đổi lấy đánh giá', 'Trả lời cả đánh giá chưa tốt, ngắn và lịch sự']
    },
    // the store page of the website
    store: {url: 'nhathom.example/cua-hang', how: 'Từ ngã tư Mẫu đi thẳng 200 m, cửa hàng ở bên phải, đối diện hiệu thuốc.', park: 'Có chỗ gửi xe máy trước cửa hàng', photos: ['Mặt tiền', 'Bên trong', 'Quầy quà tặng']},
    // the photo plan: [kind, now, needed, note]
    photos: [['Mặt tiền', 1, 2, 'Thêm ảnh ban đêm'], ['Bên trong cửa hàng', 2, 5, 'Thiếu'], ['Sản phẩm nổi bật', 8, 8, 'Đủ'], ['Nhân viên và quầy tư vấn', 0, 2, 'Chưa có']],
    // the performance of the profile, the last 28 days in four weeks (ending 9/9, 16/9, 23/9, 30/9)
    perf: {
      weeks: ['9/9', '16/9', '23/9', '30/9'], views: [980, 1060, 1120, 1220], directions: [46, 50, 55, 63], calls: [21, 23, 26, 28], web: [78, 85, 93, 106],
      find: [['Tìm “nến thơm quận 3”', 2716, '62%'], ['Tìm tên cửa hàng', 1226, '28%'], ['Xem trên Google Maps', 438, '10%']]
    },
    // the position of the shop for "nến thơm", measured from 25 points around it (rows from north to south); the shop stands in the middle
    grid: {term: 'nến thơm', step: 0.5, ranks: [[1, 1, 2, 3, 5], [1, 1, 2, 4, 7], [2, 1, 1, 3, 6], [3, 2, 2, 4, 9], [5, 4, 3, 6, 12]]}
  },
  // SEO audit: the proposals that arrived in no order, the scope, the topics shown by two pages, the titles and descriptions, the categories left out of the menu, the list of issues,
  // the order of work, the second opinions and the re-check. Weeks, not dates: week 1 is the week of 28/09, so the technical fixes of the log fall in weeks 1 and 2.
  audit: {
    // the ideas, in the order they arrived: [who, the idea]
    mess: [
      ['Anh Long', 'Đổi hết tiêu đề sản phẩm cho dài hơn'], ['Chị Hạnh', 'Viết thêm 20 bài blog cho kịp mùa Tết'], ['Chăm sóc 1', 'Nén ảnh nặng ở trang nến thơm'],
      ['Anh Long', 'Mua gói 500 liên kết cho nhanh'], ['Chị Hạnh', 'Thêm từ khóa vào chân trang'], ['Chăm sóc 1', 'Sửa các trang báo lỗi 404'],
      ['Anh Long', 'Làm lại toàn bộ website'], ['Chị Hạnh', 'Đăng bài mỗi ngày']],
    // what is checked: [what, the source, how far, who gives access, state]
    scope: [
      ['Website', 'Quét toàn bộ trang công khai', '252 trang', 'ONMATE', 'Sẵn sàng'], ['Search Console', 'Quyền xem', '3 tháng gần nhất', 'Anh Long', 'Đã cấp'],
      ['Google Analytics', 'Quyền xem', 'Phiên theo trang', 'Chị Hạnh', 'Đã cấp'], ['Tốc độ trang', 'PageSpeed Insights', '3 loại trang', 'ONMATE', 'Sẵn sàng'],
      ['Hai website cùng ngành', 'Chỉ để tham khảo', 'Chủ đề, cấu trúc', 'ONMATE', 'Chờ danh sách']],
    // one search shown by two pages of the shop: [the search, the page that shows, the other page, what to do, the work]
    topics: [
      ['nến thơm quà tặng', '/qua-tang', '/nen-thom', 'Giữ /qua-tang làm trang chính', 'Chọn trang chính'],
      ['nến thơm cho phòng ngủ', '/cach-chon-nen-thom', '/huong-dan/chon-mui-huong', 'Nối bài thứ hai về bài đầu', 'Nối link'],
      ['cách đốt nến thơm', '/huong-dan/cach-dot-nen', '/nen-thom/go-tuyet-tung', 'Trang sản phẩm chỉ dẫn tới bài hướng dẫn', 'Nối link'],
      ['nến sáp đậu nành', '/tin-tuc/nen-sap-dau-nanh', '/huong-dan/nen-sap-dau-nanh-la-gi', 'Gộp hai bài thành một', 'Gộp bài']],
    // the titles and descriptions: [the problem, pages, an example, what to do, level]
    titles: [
      ['Trùng tiêu đề', 3, '/nen-thom?mau=den', 'Đặt canonical về /nen-thom', 'Cao'], ['Tiêu đề quá ngắn', 6, '/qua-tang', 'Viết tiêu đề có tên sản phẩm và dịp dùng', 'Vừa'],
      ['Thiếu mô tả', 11, '/cua-hang', 'Viết mô tả riêng cho từng trang', 'Vừa'], ['Mô tả trùng nhau', 4, '/tinh-dau-oai-huong', 'Viết mô tả theo từng sản phẩm', 'Thấp'],
      ['Tiêu đề dài, bị cắt', 5, '/nen-thom/go-tuyet-tung', 'Rút gọn để không bị cắt', 'Thấp']],
    // the categories and the links that lead to them: [category, address, internal links, is it in the menu]; the first three are the figures of the links report
    cats: [
      ['Nến thơm', '/nen-thom', 960, 'Có'], ['Quà tặng', '/qua-tang', 410, 'Có'], ['Cửa hàng', '/cua-hang', 95, 'Có'],
      ['Khuếch tán', '/khuech-tan', 7, 'Không'], ['Combo tân gia', '/combo-tan-gia', 3, 'Không'], ['Phụ kiện', '/phu-kien', 5, 'Không']],
    // the issues: five groups and three levels (both add up to 48), the first rows of the list [code, the issue, group, pages, level, who, state]
    groups: [['Thu thập và lập chỉ mục', 12], ['Nội dung', 14], ['Liên kết nội bộ', 9], ['Tiêu đề, mô tả', 8], ['Trải nghiệm trang', 5]],
    levels: [['Cao', 9], ['Vừa', 21], ['Thấp', 18]],
    issues: [
      ['A-01', 'Trang /qua-tang-tet bị chặn lập chỉ mục', 'Thu thập và lập chỉ mục', 1, 'Cao', 'ONMATE', 'Đã sửa'],
      ['A-02', 'Ảnh sản phẩm 2,4 MB làm chậm trang', 'Trải nghiệm trang', 12, 'Cao', 'ONMATE', 'Đã sửa'],
      ['A-03', 'Hai trang cùng hiện cho “nến thơm quà tặng”', 'Nội dung', 2, 'Cao', 'Chị Hạnh', 'Đang làm'],
      ['A-04', 'Danh mục “Combo tân gia” không có link trong menu', 'Liên kết nội bộ', 3, 'Cao', 'ONMATE', 'Đang làm'],
      ['A-05', 'Trang lọc màu trùng tiêu đề', 'Tiêu đề, mô tả', 3, 'Vừa', 'ONMATE', 'Đang làm'],
      ['A-06', 'Chuyển hướng tạm thời (302) ở trang khuyến mãi', 'Thu thập và lập chỉ mục', 1, 'Vừa', 'ONMATE', 'Đã sửa'],
      ['A-07', 'Bài cũ chưa trả lời câu khách hỏi', 'Nội dung', 4, 'Vừa', 'Biên tập', 'Chờ duyệt'],
      ['A-08', 'Thiếu mô tả ở 11 trang', 'Tiêu đề, mô tả', 11, 'Vừa', 'ONMATE', 'Chưa làm']],
    // the order of work: [the work, the effect, the effort, who]
    todo: [
      ['Sửa trang bị chặn lập chỉ mục', 'Cao', 'Ít', 'ONMATE'], ['Nén ảnh nặng', 'Cao', 'Ít', 'ONMATE'], ['Nối “Combo tân gia” vào menu', 'Cao', 'Ít', 'ONMATE'],
      ['Gộp trang trùng chủ đề', 'Cao', 'Nhiều', 'Chị Hạnh'], ['Viết bài trả lời câu khách hỏi', 'Cao', 'Nhiều', 'Biên tập'],
      ['Viết mô tả trang còn thiếu', 'Thấp', 'Ít', 'ONMATE'], ['Làm lại toàn bộ website', 'Thấp', 'Nhiều', 'Anh Long']],
    // the second opinion on each proposal: [the proposal, who, the opinion, why]
    second: [
      ['Nén ảnh nặng ở trang nến thơm', 'Chăm sóc 1', 'Nên làm', 'Ảnh 2,4 MB làm trang tải chậm trên điện thoại'],
      ['Sửa các trang báo lỗi 404', 'Chăm sóc 1', 'Nên làm', 'Có 2 trang 404 vẫn được liên kết tới'],
      ['Đổi hết tiêu đề cho dài hơn', 'Anh Long', 'Chưa cần', 'Chỉ 6 trang có tiêu đề ngắn, sửa các trang này trước'],
      ['Viết thêm 20 bài blog', 'Chị Hạnh', 'Chưa cần', 'Viết trước các bài trả lời câu khách đã hỏi'],
      ['Đăng bài mỗi ngày', 'Chị Hạnh', 'Chưa cần', 'Số bài không quyết định, bài có ích mới quan trọng'],
      ['Làm lại toàn bộ website', 'Anh Long', 'Chưa cần', 'Các lỗi đang có sửa được trên website hiện tại'],
      ['Mua gói 500 liên kết', 'Anh Long', 'Không nên', 'Mua bán liên kết trái hướng dẫn của Google'],
      ['Thêm từ khóa vào chân trang', 'Chị Hạnh', 'Không nên', 'Không giúp khách đọc dễ hơn']],
    // the re-check in week 8 of 12: [group, issues, fixed, checked again]; 48 issues, 31 fixed, 26 checked again
    recheck: {week: 8, of: 12, rows: [['Thu thập và lập chỉ mục', 12, 9, 8], ['Nội dung', 14, 8, 6], ['Liên kết nội bộ', 9, 6, 5], ['Tiêu đề, mô tả', 8, 5, 4], ['Trải nghiệm trang', 5, 3, 3]]},
    // the speed of the three kinds of page, mobile, in the lab: [kind, address, score, largest content, the main cause]; the product page is the page measured in the technical video
    speed: [['Trang chủ', '/', 74, '3,4 s', 'Banner Tết 1,6 MB'], ['Trang sản phẩm', '/nen-thom', 58, '5,1 s', 'Ảnh nến 2,4 MB'], ['Bài viết', '/cach-chon-nen-thom', 88, '2,3 s', 'Không có điểm nặng']]
  },
  // Entity SEO: how the brand is written and described in different places (the made-up shop; the figures are illustrations)
  entity: {
    // the results page for the brand name, before and after the facts are put in line: [name, address, title, description]
    serp: {
      query: 'nhà thơm', count: 'Khoảng 1.240.000 kết quả (0,31 giây)',
      before: [
        ['Nhà Thơm (mẫu)', 'https://nhathom.example', 'Nhà Thơm – Nến thơm, quà tặng handmade', 'Cửa hàng nến thơm và quà tặng handmade tại Quận 3, TP.HCM. Bắt đầu từ năm 2022.'],
        ['Facebook · Nhà Thơm (mẫu)', 'https://www.facebook.com › nhathom.mau', 'Nhà Thơm (mẫu) | Facebook', 'Nến và hương liệu handmade. Cửa hàng từ năm 2021.'],
        ['Tin Tức Xanh (mẫu)', 'https://tintuc-xanh.example › nha-thom', 'Nha Thom ra mắt bộ sưu tập nến mùa thu', 'Cửa hàng Nha Thom vừa giới thiệu bộ sưu tập nến thơm mới cho mùa thu.']],
      after: [
        ['Nhà Thơm (mẫu)', 'https://nhathom.example', 'Nhà Thơm – Nến thơm, quà tặng handmade', 'Cửa hàng nến thơm và quà tặng handmade tại Quận 3, TP.HCM. Bắt đầu từ năm 2022.'],
        ['Facebook · Nhà Thơm (mẫu)', 'https://www.facebook.com › nhathom.mau', 'Nhà Thơm (mẫu) | Facebook', 'Nến thơm và quà tặng handmade tại Quận 3, TP.HCM. Từ năm 2022.'],
        ['Tin Tức Xanh (mẫu)', 'https://tintuc-xanh.example › nha-thom', 'Nhà Thơm ra mắt bộ sưu tập nến mùa thu', 'Cửa hàng Nhà Thơm vừa giới thiệu bộ sưu tập nến thơm mới cho mùa thu.']],
      panel: {name: 'Nhà Thơm (mẫu)', kind: 'Cửa hàng nến thơm', desc: 'Cửa hàng nến thơm và quà tặng handmade tại Quận 3, TP.HCM.', rows: [['Địa chỉ', '123 Đường Mẫu, Quận 3, TP.HCM'], ['Điện thoại', '028 0000 0000'], ['Bắt đầu', '2022']]}
    },
    // the map of the brand: three groups of places and what each says about the brand [group, [place, state, note]]
    map: [
      ['Website của cửa hàng', [['Giới thiệu, liên hệ', 'ok', 'Đúng và đủ'], ['Dữ liệu tổ chức', 'warn', 'Thiếu liên kết xã hội']]],
      ['Hồ sơ của cửa hàng', [['Mạng xã hội', 'warn', 'Mô tả khác'], ['Hồ sơ bản đồ', 'ok', 'Đúng và đủ']]],
      ['Nơi người khác nhắc', [['Bài báo, thư mục', 'warn', 'Tên viết khác'], ['Diễn đàn, blog', 'ok', 'Đúng tên']]]],
    // the ways the name is written on the web: [the writing, times found, where, the work]; 48 mentions in all
    names: [
      ['Nhà Thơm', 41, 'Hầu hết các nơi', 'Giữ làm tên chuẩn'], ['NHÀ THƠM', 3, 'Biển hiệu, banner', 'Chấp nhận, chữ hoa'],
      ['Nha Thom', 2, 'Bài báo, thư mục', 'Nhờ sửa dấu'], ['Nhà Thơm Candle', 1, 'Diễn đàn', 'Nhờ sửa nếu gắn link'], ['Nhà Thơm – Nến Quận 1', 1, 'Trang tổng hợp', 'Kiểm tra có đúng cửa hàng không']],
    // the mentions: 48 in all, 19 with a link, 3 to look at; the first rows [the website, how the name is written, is there a link, the work]
    mentions: {total: 48, withLink: 19, review: 3, rows: [
      ['songdep.example', 'Nhà Thơm', 'Có', 'Giữ nguyên'], ['goinha.example', 'Nhà Thơm', 'Có', 'Giữ nguyên'], ['diendan-nhacua.example', 'Nhà Thơm Candle', 'Không', 'Cảm ơn, nhờ gắn link'],
      ['tintuc-xanh.example', 'Nha Thom', 'Có', 'Nhờ sửa tên'], ['review-doisong.example', 'Nhà Thơm – Nến Quận 1', 'Không', 'Kiểm tra']]},
    // the same facts in four places: [the fact, the standard, website, social page, map profile, press]; "Khớp" = same as the standard
    cross: [
      ['Tên viết', 'Nhà Thơm', 'Khớp', 'Khớp', 'Khớp', 'Nha Thom'], ['Mô tả ngắn', 'Nến thơm, quà tặng handmade', 'Khớp', 'Nến và hương liệu', 'Khớp', 'Khớp'],
      ['Năm bắt đầu', '2022', 'Khớp', '2021', 'Khớp', 'Khớp'], ['Logo', 'Logo 2024', 'Khớp', 'Khớp', 'Khớp', 'Logo cũ']],
    // an article that writes the name wrong, and the request to the editor
    page: {
      url: 'tintuc-xanh.example/nha-thom-ra-mat-bo-suu-tap', site: 'Tin Tức Xanh (mẫu)', title: 'Nha Thom ra mắt bộ sưu tập nến mùa thu',
      text: ['Cửa hàng Nha Thom vừa giới thiệu bộ sưu tập nến thơm mới cho mùa thu, gồm sáu mùi hương dịu.', 'Theo đại diện cửa hàng, bộ sưu tập dùng sáp đậu nành và bấc cotton.'],
      wrong: 'Nha Thom', right: 'Nhà Thơm',
      ask: 'Chào anh chị, bài “Nha Thom ra mắt bộ sưu tập nến mùa thu” viết tên cửa hàng là “Nha Thom”. Tên đúng là “Nhà Thơm”. Nhờ anh chị sửa giúp. Cảm ơn!'},
    // the standard facts of the brand: [the fact, the standard, who confirms]
    facts: [
      ['Tên chính thức', 'Nhà Thơm (mẫu)', 'Chủ cửa hàng'], ['Tên gọi tắt', 'Nhà Thơm', 'Chủ cửa hàng'], ['Mô tả một câu', 'Cửa hàng nến thơm và quà tặng handmade tại Quận 3, TP.HCM.', 'Chủ cửa hàng'],
      ['Năm bắt đầu', '2022', 'Chủ cửa hàng'], ['Địa chỉ', '123 Đường Mẫu, Quận 3, TP.HCM', 'Chủ cửa hàng'], ['Điện thoại', '028 0000 0000', 'Chủ cửa hàng'],
      ['Logo', 'logo-nha-thom-2024.svg', 'Chủ cửa hàng'], ['Liên kết chính thức', 'Website, Facebook, hồ sơ bản đồ', 'ONMATE']],
    // the places to put in line: [the place, the work, who, state]
    sync: [
      ['Trang mạng xã hội', 'Sửa mô tả và năm bắt đầu', 'Chăm sóc 1', 'Đã đổi'], ['Website', 'Thêm liên kết xã hội vào dữ liệu tổ chức', 'ONMATE', 'Đã đổi'],
      ['Bài báo Tin Tức Xanh', 'Gửi yêu cầu sửa tên', 'ONMATE', 'Đã gửi'], ['Diễn đàn Nhà Cửa', 'Cảm ơn và nhờ sửa tên', 'Chăm sóc 1', 'Đang làm'],
      ['Hồ sơ bản đồ', 'Giữ nguyên', 'ONMATE', 'Không cần'], ['Trang tổng hợp “Nến Quận 1”', 'Kiểm tra có đúng cửa hàng không', 'ONMATE', 'Đang xem']],
    // the structured data about the organisation (JSON-LD)
    schema: ['{', '  "@context": "https://schema.org",', '  "@type": "Organization",', '  "name": "Nhà Thơm",', '  "url": "https://nhathom.example",', '  "logo": "https://nhathom.example/anh/logo-nha-thom-2024.svg",',
      '  "foundingDate": "2022",', '  "sameAs": [', '    "https://www.facebook.com/nhathom.mau",', '    "https://maps.google.com/?cid=000000"', '  ]', '}'],
    // an AI tool asked about the shop: the answer before and after, and the pages it names
    ai: {
      q: 'Nhà Thơm là cửa hàng gì?',
      before: 'Nhà Thơm là cửa hàng nến thơm và hương liệu handmade. Một số nguồn ghi cửa hàng bắt đầu từ năm 2021, nguồn khác ghi năm 2022. Một bài báo viết tên là “Nha Thom”.',
      after: 'Nhà Thơm là cửa hàng nến thơm và quà tặng handmade tại Quận 3, TP.HCM, bắt đầu từ năm 2022.',
      sources: ['nhathom.example › gioi-thieu', 'facebook.com › nhathom.mau', 'tintuc-xanh.example › nha-thom']},
    // the check to repeat: [the group, items, same as the standard, confirmed again]; 24 items, 20 same, 12 confirmed
    watch: [['Website', 8, 8, 6], ['Mạng xã hội', 6, 5, 3], ['Hồ sơ bản đồ', 5, 5, 3], ['Bài báo và thư mục', 5, 2, 0]]
  },
  // Keyword research: customer words, the five sources, the merge (412 → 286 → 120), the groups, the reading of the results, the order, the season, the gap and a new product
  kr: {
    // what customers wrote: [the sentence, where it was heard]
    seeds: [
      ['Mình cần nến thơm tặng bạn mới dọn nhà, nên chọn mùi gì?', 'Tin nhắn Zalo'], ['Mình mới dùng nến lần đầu, đốt sao cho đúng vậy shop?', 'Tin nhắn fanpage'], ['Mùi gỗ tuyết tùng có nặng không, mình hay bị đau đầu', 'Đánh giá sản phẩm'],
      ['Có nến nào để phòng ngủ nhỏ không?', 'Tin nhắn Zalo'], ['Quà sinh nhật mẹ khoảng 300 nghìn mua gì được?', 'Tin nhắn fanpage'], ['Sáp đậu nành với sáp ong khác nhau chỗ nào?', 'Bình luận bài đăng']],
    // what the owner guessed customers type, before any data: the phrases written from the head
    guess: ['nến thơm cao cấp', 'nến thơm luxury', 'candle handmade', 'nến thơm sang trọng', 'nến thơm hương gỗ'],
    // from a customer sentence to a phrase: [the words in the sentence, the phrase written down]; same order as the seeds
    keys: [['mới dọn nhà', 'nến thơm tân gia'], ['đốt được bao lâu', 'nến thơm cháy được bao lâu'], ['tuyết tùng', 'nến mùi gỗ tuyết tùng'], ['phòng ngủ nhỏ', 'nến thơm cho phòng ngủ nhỏ'], ['Quà sinh nhật mẹ', 'quà sinh nhật cho mẹ'], ['Sáp đậu nành với sáp ong', 'nến sáp đậu nành hay sáp ong']],
    // the five sources and how many phrases each gave: 412 in all
    sources: [['Câu khách hỏi', 96], ['Search Console', 118], ['Gợi ý ô tìm kiếm', 104], ['Trang cùng ngành', 64], ['Đánh giá sản phẩm', 30]],
    // the merge: 412 collected, 286 after the same phrases are put together, 120 kept
    funnel: [['Đã thu thập', 412], ['Sau khi gộp cùng nghĩa', 286], ['Giữ lại để làm', 120]],
    // the same phrase written in several ways: [the phrase kept, the other ways, number of ways]
    merge: [
      ['nến thơm quà tặng', ['nen thom qua tang', 'quà tặng nến thơm', 'nến thơm làm quà'], 4], ['nến thơm cho phòng ngủ', ['nến thơm phòng ngủ', 'nến phòng ngủ thơm'], 3],
      ['cách đốt nến thơm', ['đốt nến thơm đúng cách', 'cách thắp nến thơm'], 3], ['nến sáp đậu nành', ['nến soy', 'nến sáp soy'], 3]],
    // the six groups: [the group, phrases kept, of which on the keyword map, the page]; 120 kept, 41 on the map
    groups: [
      ['Quà tặng', 38, 14, '/qua-tang'], ['Phòng ngủ', 24, 9, '/cach-chon-nen-thom'], ['Cách dùng', 20, 7, '/cach-dung-nen'],
      ['Nguyên liệu', 14, 6, '/nguyen-lieu-sap'], ['Cửa hàng', 12, 5, '/cua-hang'], ['Mùa lễ', 12, 0, 'Chưa có trang']],
    // one phrase of each group, in the order of the groups
    eg: ['nến thơm tân gia', 'nến thơm cho phòng ngủ', 'cách đốt nến thơm', 'nến sáp đậu nành', 'nến thơm tphcm', 'nến thơm tết'],
    // reading the results of one search: [the result, what it is, the kind of page it tells]
    intent: {
      query: 'nến thơm tân gia', count: 'Khoảng 428.000 kết quả (0,36 giây)',
      rows: [['Tin Tức Đời Sống (mẫu)', 'https://tintuc-doisong.example › qua-tan-gia', 'Gợi ý quà tân gia: nên chọn gì cho gia chủ?', 'Bài gợi ý', 'Tìm hiểu'],
        ['Quà Tặng Xinh (mẫu)', 'https://quatang-xinh.example › tan-gia', 'Hộp quà nến thơm tân gia, có thiệp viết tay', 'Trang danh mục', 'Mua'],
        ['Hương Nhà (mẫu)', 'https://huongnha.example › chon-nen-thom', 'Chọn nến thơm cho nhà mới: mùi nào hợp từng phòng', 'Bài hướng dẫn', 'Tìm hiểu']],
      descs: ['Nên chọn nến thơm loại nào cho gia chủ: mùi dịu, dễ hợp nhiều phòng, kèm vài cách đặt nến khi tặng.', 'Hộp quà gồm nến thơm và thiệp viết tay, có nhiều cỡ để chọn cho nhà mới.', 'Mỗi phòng một mùi: phòng khách, phòng ngủ, bếp, và cách thử mùi trước khi mua.'],
      verdict: 'Kết quả lẫn bài và trang bán: làm một bài gợi ý, kèm trang quà tân gia'},
    // the priority: [the phrase, searches a month (a range), near the products, a page now, the work]
    prio: [
      ['nến thơm tân gia', '1 N – 10 N', 'Cao', 'Chưa có', 'Làm trang quà tân gia'], ['nến thơm quà tặng', '1 N – 10 N', 'Cao', 'Có', 'Giữ, cập nhật'],
      ['nến thơm cho phòng ngủ', '1 N – 10 N', 'Cao', 'Cần viết lại', 'Viết lại bài'], ['cách chọn nến thơm', '100 – 1 N', 'Vừa', 'Có', 'Giữ'], ['nến thơm tphcm', '100 – 1 N', 'Vừa', 'Có', 'Làm trang cửa hàng rõ hơn']],
    // the season: the relative interest in "quà tặng nến thơm" over 12 months (100 = the highest month), the peak, the date to publish before
    season: {term: 'quà tặng nến thơm', months: ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12'], values: [38, 35, 40, 42, 48, 45, 44, 52, 58, 63, 81, 100], peak: 'T12', publish: '20/10'},
    // what other shops cover: [the topic, Nhà Thơm, chamnha.example, songdep.example, the work]
    gap: [
      ['Cách chọn nến theo diện tích phòng', 'Chưa có', 'Có', 'Có', 'Viết bài'], ['Nến cho người nuôi mèo', 'Chưa có', 'Chưa có', 'Có', 'Viết, nhờ người am hiểu xác nhận'],
      ['Quà tân gia theo ngân sách', 'Có', 'Có', 'Có', 'Giữ, bổ sung bảng'], ['Cách bảo quản nến', 'Có', 'Chưa có', 'Chưa có', 'Giữ']],
    // a new product: the candle of beeswax; 18 phrases in all: [the phrase, intent, the page]
    launch: {product: 'Nến sáp ong', count: 18, rows: [['nến sáp ong là gì', 'Tìm hiểu', 'Bài hướng dẫn'], ['nến sáp ong và sáp đậu nành', 'So sánh', 'Bài so sánh'], ['mua nến sáp ong', 'Mua', 'Trang sản phẩm'], ['nến sáp ong có mùi gì', 'Tìm hiểu', 'Trang sản phẩm, phần hỏi đáp']]},
    // three months later, the Search Console line of a few phrases: [the phrase, impressions then, now, clicks then, now, position then, now]
    trend: [
      ['nến thơm tân gia', 1200, 3400, 22, 71, '18,4', '11,2'], ['nến thơm cho phòng ngủ', 9800, 12600, 290, 410, '10,3', '8,9'], ['cách chọn nến thơm', 7400, 8100, 250, 276, '8,6', '8,1']]
  },
  // Onpage SEO: one product page, its title and description, the headings, the address, the images, the links, the description, the duplicates and the click rate before and after
  po: {
    page: {url: 'nhathom.example/nen-thom/nap-go-200g', name: 'Nến thơm nắp gỗ 200 g', price: '189.000 ₫', notes: [
      [1, 'Tiêu đề trang', 'Có tên sản phẩm, cỡ nến và tên cửa hàng', 'ok'], [2, 'Tiêu đề H1', 'Một H1, khớp với tên sản phẩm', 'ok'], [3, 'Ảnh sản phẩm', '4 ảnh, 2 ảnh chưa có mô tả alt', 'warn'],
      [4, 'Mô tả sản phẩm', 'Có thông số, chưa có cách dùng', 'warn'], [5, 'Đánh giá', '4,8 sao từ 126 đánh giá thật', 'ok'], [6, 'Liên kết nội bộ', 'Chưa dẫn tới bài hướng dẫn', 'warn']]},
    // the heading outline of an article: [level, text, the remark]
    heads: {url: '/cach-chon-nen-thom', before: [['H1', 'Cách chọn nến thơm', ''], ['H1', 'Nến sáp đậu nành', 'Có hai H1'], ['H3', 'Mùi hương', 'Nhảy từ H1 xuống H3'], ['H2', 'Kích cỡ', '']],
      after: [['H1', 'Cách chọn nến thơm cho phòng ngủ', ''], ['H2', 'Chọn mùi hương', ''], ['H2', 'Chọn nến sáp đậu nành hay sáp ong', ''], ['H2', 'Chọn kích cỡ theo diện tích phòng', '']]},
    // the address: the old one with an id, the new one that says what the page is, the type of redirect
    url: {old: 'nhathom.example/san-pham?id=24', next: 'nhathom.example/nen-thom/nap-go-200g', how: 'Vĩnh viễn (301)'},
    // the images: 210 in all, 38 to fix; the first rows [file, size, the alt text now, the work]
    images: {total: 210, fix: 38, rows: [['nen-nap-go.jpg', '2,4 MB', 'Chưa có', 'Nén thành WebP, thêm alt'], ['banner-tet.png', '1,6 MB', 'Chưa có', 'Nén thành WebP, thêm alt'], ['go-tuyet-tung-1.jpg', '420 kB', 'Nến', 'Viết alt cụ thể'], ['oai-huong-2.jpg', '380 kB', 'Chưa có', 'Thêm alt'], ['cua-hang-mat-tien.jpg', '310 kB', 'Mặt tiền cửa hàng Nhà Thơm', 'Giữ']]},
    // the link added inside an article: the sentence, the words that become the link, the page they lead to
    link: {article: '/huong-dan/cach-dot-nen', sentence: 'Với nến thơm nắp gỗ 200 g, mỗi lần đốt khoảng 2–3 giờ để sáp tan đều mặt nến.', words: 'nến thơm nắp gỗ 200 g', to: '/nen-thom/nap-go-200g'},
    // the description of the product, before and after
    desc: {
      before: 'Nến thơm đẹp, mùi dễ chịu, phù hợp làm quà tặng.',
      after: [['Dung tích', '200 g'], ['Chất liệu', 'Sáp đậu nành, bấc cotton'], ['Thời gian cháy', 'Khoảng 40 giờ theo thông số nhà sản xuất'], ['Mùi hương', '6 mùi, dịu'], ['Cách dùng', 'Cắt bấc còn 5 mm, mỗi lần đốt 2–3 giờ'], ['Lưu ý', 'Đặt trên mặt phẳng, xa rèm và tầm tay trẻ nhỏ']]},
    // the pages with the same title: [the address, the title, canonical now]
    dup: [['/nen-thom', 'Nến thơm nắp gỗ 200 g – Quà tặng', 'Chính nó'], ['/nen-thom?mau=den', 'Nến thơm nắp gỗ 200 g – Quà tặng', '/nen-thom'], ['/nen-thom?mau=trang', 'Nến thơm nắp gỗ 200 g – Quà tặng', 'Chưa có']],
    // the title and the description rewritten for the page that is shown a lot and clicked little (the figures of the Pages tab)
    ctr: {url: '/tinh-dau-oai-huong', title: 'Tinh dầu oải hương 30 ml: mùi dịu cho phòng ngủ | Nhà Thơm (mẫu)', desc: 'Tinh dầu oải hương 30 ml, mùi dịu, dùng với đèn xông hoặc que khuếch tán. Có hướng dẫn cách dùng và lưu ý an toàn.', old: 'Tinh dầu oải hương'},
    // four weeks before and after: [the page, impressions, clicks before, impressions, clicks after]
    after: [['/tinh-dau-oai-huong', 11200, 258, 11600, 360], ['/qua-tang', 14700, 397, 15100, 483], ['/nen-thom/nap-go-200g', 9800, 333, 10300, 402]],
    // the title typed in the page settings, the address shown under it and the description shown in the result (60 characters of title)
    title: {old: 'Nến thơm', next: 'Nến thơm quà tặng nắp gỗ 200 g, 6 mùi hương | Nhà Thơm (mẫu)', path: 'nhathom.example › nen-thom › nap-go-200g', desc: 'Nến sáp đậu nành cháy sạch, 6 mùi hương dịu cho phòng ngủ và phòng khách. Gói quà miễn phí, giao nội thành trong ngày.'},
    // the alt text of the main picture, and a keyword-stuffed one to avoid
    alt: {file: 'nen-nap-go-200g.jpg', size: '180 kB', text: 'Nến nắp gỗ 200 g mùi lavender đặt trên bàn đầu giường', bad: 'nến thơm, nến thơm giá rẻ, nến thơm tphcm'},
    // the other redirects already in the list: [old, new]
    moved: [['nhathom.example/san-pham?id=31', 'nhathom.example/nen-thom/hop-thiec-100g'], ['nhathom.example/san-pham?id=12', 'nhathom.example/qua-tang/hop-qua-3-nen']]
  },
  // Offpage SEO: the offers in the inbox, the places that can mention the shop, the guide worth linking to, the alerts, the message to an editor, the pipeline, the reply, the article, the forum,
  // the rel values, the quality of the sites and the traffic from the mentions (the figures are illustrations)
  of: {
    // the inbox: [from, subject, the first line, time, kind]
    inbox: [
      ['Seo Nhanh (mẫu)', 'Gói 500 backlink giá rẻ cho nhathom.example', 'Chúng tôi đặt link về website của bạn trong 3 ngày…', '08:12', 'Mời mua link'],
      ['Biên tập Sống Đẹp (mẫu)', 'Hỏi về nến thơm cho bài quà tân gia', 'Chào shop, mình đang viết bài gợi ý quà tân gia và muốn hỏi…', '07:40', 'Thư thật'],
      ['Link Chợ (mẫu)', 'Trao đổi link hai chiều?', 'Mình có 40 website, đặt link cho nhau để tăng điểm…', 'Hôm qua', 'Mời trao đổi link'],
      ['Khách hàng', 'Đơn nến thơm nắp gỗ', 'Shop ơi cho mình hỏi đơn đã giao chưa ạ…', 'Hôm qua', 'Khách'],
      ['Điểm Link (mẫu)', 'Ưu đãi tháng 10: mua 100 link tặng 20', 'Đặt link trên các trang tin lớn, giá ưu đãi cuối tháng…', 'Thứ ba', 'Mời mua link']],
    // where the shop can be mentioned: [the kind of place, an example, why it fits, the work, state]
    sources: [
      ['Báo, tạp chí đời sống', 'tintuc-doisong.example', 'Viết về quà tân gia', 'Gửi bảng chọn nến theo phòng', 'Đang gửi'], ['Blog nhà cửa', 'blog-nhacua.example', 'Đã nhắc tới cửa hàng', 'Cảm ơn, gửi bài mới', 'Đã liên hệ'],
      ['Diễn đàn nhà cửa', 'diendan-nhacua.example', 'Người hỏi về nến thơm', 'Trả lời, nói rõ là người của cửa hàng', 'Đang làm'], ['Nhà cung cấp', 'sapdaunanh.example', 'Nguồn sáp của cửa hàng', 'Xin được giới thiệu trong trang đối tác', 'Chưa gửi'],
      ['Thư mục địa phương', 'danhba-quan3.example', 'Cửa hàng ở Quận 3', 'Điền đúng tên, địa chỉ, điện thoại', 'Chưa gửi']],
    // the guide worth linking to
    asset: {url: 'nhathom.example/cach-chon-nen-thom', title: 'Chọn nến thơm theo diện tích phòng', lead: 'Bảng gợi ý cỡ nến, mùi hương và cách đặt, viết từ kinh nghiệm bán hàng thực tế.',
      rows: [['Phòng ngủ dưới 15 m²', 'Nến 100–200 g', 'Mùi dịu: oải hương, tuyết tùng'], ['Phòng khách 20–30 m²', 'Nến 200–300 g', 'Mùi ấm: gỗ, vani'], ['Phòng làm việc', 'Nến 100–200 g', 'Mùi nhẹ: chanh, trà xanh']]},
    // the weekly mail of alerts for the name: [the site, the headline, was it noticed before]
    alerts: [
      ['songdep.example', 'Gợi ý quà tân gia: nến thơm Nhà Thơm', 'Đã biết'], ['tintuc-xanh.example', 'Nha Thom ra mắt bộ sưu tập nến mùa thu', 'Đã biết'],
      ['review-doisong.example', 'Nhà Thơm – Nến Quận 1 có tốt không?', 'Mới'], ['blog-quatang.example', '10 quà tặng handmade nên thử', 'Mới'], ['diendan-nhacua.example', 'Hỏi: nến thơm Nhà Thơm dùng thế nào?', 'Mới']],
    // the message to an editor
    pitch: {to: 'bientap@tintuc-doisong.example', subject: 'Bảng chọn nến theo diện tích phòng, có thể dùng cho bài quà tân gia',
      body: ['Chào chị,', 'Em là Hạnh ở Nhà Thơm. Em đọc bài “Gợi ý quà tân gia: nên chọn gì cho gia chủ?” của chị và thấy phần nến thơm chưa có hướng dẫn chọn theo diện tích phòng.', 'Bên em có bảng gợi ý cỡ nến và mùi hương theo từng phòng, viết từ kinh nghiệm bán hàng. Chị có thể dùng tự do và không cần nhắc tên cửa hàng nếu không phù hợp. Em gửi đường dẫn bên dưới ạ.', 'Cảm ơn chị!']},
    // the pipeline: nine places; the columns add up to 9 (5 were sent, 2 replied, 1 was posted)
    pipeline: [
      ['Chuẩn bị', ['Thư mục Quận 3', 'Nhà cung cấp sáp', 'Blog nến thủ công', 'Cửa hàng bạn bè']], ['Đã gửi', ['Diễn đàn Nhà Cửa', 'Blog Nhà Cửa', 'Tạp chí Gia Đình']],
      ['Có trả lời', ['Tin Tức Đời Sống']], ['Đã đăng', ['Sống Đẹp']]],
    // the answer of the editor
    reply: {from: 'Biên tập Tin Tức Đời Sống (mẫu)', text: ['Cảm ơn bạn, bảng chọn nến rất hữu ích.', 'Mình sẽ thêm vào bài quà tân gia và dẫn đường link về trang của bạn.']},
    // the article of the partner: the sentence and the link
    guest: {url: 'tintuc-doisong.example/qua-tan-gia', site: 'Tin Tức Đời Sống (mẫu)', title: 'Gợi ý quà tân gia: nên chọn gì cho gia chủ?',
      text: ['Nến thơm là món quà tân gia dễ chọn, nhưng nên chọn cỡ nến và mùi hương theo từng phòng.', 'Bảng gợi ý của Nhà Thơm là một cách tham khảo nhanh.']},
    // the question in the forum and the honest answer
    forum: {site: 'Diễn đàn Nhà Cửa (mẫu)', q: 'Nến thơm nào hợp phòng ngủ nhỏ?', asker: 'minhanh_92', answer: 'Mình làm ở Nhà Thơm. Phòng dưới 15 m² mình thường gợi ý nến 100–200 g, mùi dịu như oải hương. Nên đốt 2–3 giờ mỗi lần và tắt nến trước khi ngủ.', note: 'Nói rõ mình là người của cửa hàng'},
    // the rel values
    rel: ['<!-- link tự nhiên, không cần thêm gì -->', '<a href="https://nhathom.example/cach-chon-nen-thom">bảng chọn nến</a>', '', '<!-- link quảng cáo hoặc có trả phí -->', '<a href="https://nhathom.example" rel="sponsored">Nhà Thơm</a>', '', '<!-- link do người dùng đăng, như diễn đàn -->', '<a href="https://nhathom.example" rel="ugc">Nhà Thơm</a>'],
    // the quality of the sites that link: [the site, the kind, what is seen, the opinion]
    quality: [
      ['blog-nhacua.example', 'Blog nhà cửa', 'Bài viết thật, link đúng chủ đề', 'Tự nhiên'], ['tintuc-doisong.example', 'Báo đời sống', 'Nhắc cửa hàng trong bài hướng dẫn', 'Tự nhiên'],
      ['diendan-nhacua.example', 'Diễn đàn', 'Người dùng đăng link, một số bài giống nhau', 'Cần xem'], ['danh-ba-vo-danh.example', 'Danh bạ', 'Hàng trăm link, không có nội dung', 'Đáng ngờ'], ['trao-doi-lk.example', 'Trao đổi link', 'Trang chỉ có danh sách link', 'Đáng ngờ']],
    // the visits that come from the mentions in one month, by week: 1.840 visits, 214 from new links, 38 orders
    traffic: {weeks: ['Tuần 1', 'Tuần 2', 'Tuần 3', 'Tuần 4'], visits: [380, 420, 480, 560], fromNew: 214, orders: 38, refs: [['blog-nhacua.example', 96], ['songdep.example', 78], ['diendan-nhacua.example', 40]]}
  },
  // Backlinks: the links report of the sample website, the sheets that sort the links, the letter, the answers, the file to disavow and the monthly count (mirrors the service page Backlink; the figures are illustrations)
  bk: {
    // external links 171 = 149 with words + 22 on a picture; internal links 3.305
    total: 171, picture: 22, internal: 3305,
    // the sites that link most: [site, links, kind, work]
    sites: [['blog-nhacua.example', 48, 'Blog nội thất', 'Giữ nguyên'], ['quatang-xinh.example', 31, 'Blog quà tặng', 'Giữ nguyên'], ['tintuc-doisong.example', 17, 'Báo điện tử', 'Gửi lời cảm ơn'],
      ['banner-quangcao.example', 14, 'Quảng cáo trả phí', 'Nhờ gắn sponsored'], ['lienketre.example', 9, 'Trang bán liên kết', 'Xem xét kỹ']],
    // the words of the links: [kind, example, links, opinion]
    anchors: [['Tên thương hiệu', 'nhà thơm', 62, 'Tự nhiên'], ['Tên trang hoặc bài', 'cách chọn nến thơm', 31, 'Tự nhiên'], ['Địa chỉ trần', 'nhathom.example', 24, 'Bình thường'], ['Chung chung', 'xem tại đây', 14, 'Ít thông tin'], ['Cụm lặp lại', 'nến thơm giá rẻ nhất', 18, 'Cần xem lại']],
    // content worth a link: [what, why, who may care, state]
    content: [['Hướng dẫn chọn nến thơm', 'Có bảng so sánh mùi', 'Blog nội thất', 'Đã có'], ['Khảo sát thói quen thắp nến', 'Số liệu riêng từ 300 phản hồi', 'Báo, blog', 'Đang làm'],
      ['Công cụ chọn nến theo phòng', 'Dùng được ngay', 'Diễn đàn trang trí', 'Ý tưởng'], ['Khuyến mãi tháng 10', 'Chỉ có quảng cáo', 'Không có ai', 'Bỏ']],
    // the reading of one site that links: the checks and the verdict
    visit: {site: 'blog-nhacua.example', title: 'Cách làm phòng ngủ nhỏ thơm và ấm hơn', link: 'cách chọn nến thơm', to: 'nhathom.example/cach-chon-nen-thom', checks: ['Là blog có bài viết thật', 'Chủ đề liên quan: nhà cửa, nến thơm', 'Liên kết nằm trong bài, không nằm trong danh sách', 'Chữ liên kết nói đúng trang đích'], verdict: 'Giữ nguyên'},
    // the form of a site that runs paid banners
    ask: {site: 'banner-quangcao.example', name: 'Thảo, Nhà Thơm (mẫu)', mail: 'ban@nhathom.example', topic: 'Về các liên kết trỏ tới nhathom.example',
      text: 'Chào anh chị, em là Thảo ở Nhà Thơm. Trang của anh chị có 14 liên kết trỏ về nhathom.example trong mục tài trợ. Nhờ anh chị thêm rel="sponsored" cho các liên kết này. Em cảm ơn ạ.'},
    // the answers in the mailbox: [from, subject, the first line, time, what it means]
    mails: [
      ['Minh Châu', 'Re: Gợi ý bài: tiệm nến nhỏ ở Quận 3', 'Chào Thảo, chị đã đọc, cho chị xin thêm vài ảnh quy trình rót nến…', '09:12', 'Đồng ý'],
      ['Xưởng sáp Đông Nam', 'Re: Cập nhật trang nhà cung cấp', 'Bên mình đã thêm Nhà Thơm vào danh sách nơi bán, em xem giúp…', '05 thg 10', 'Đã thêm'],
      ['Blog Nội Thất', 'Re: Bài hướng dẫn chọn nến thơm', 'Cảm ơn bạn, bên mình sẽ cân nhắc khi cập nhật bài tháng sau.', '03 thg 10', 'Cân nhắc'],
      ['Mail Delivery Subsystem', 'Không gửi được thư tới info@blognoithat.example', 'Địa chỉ không tồn tại hoặc không nhận thư…', '28 thg 9', 'Thư dội lại'],
      ['Diễn đàn Trang Trí', 'Re: Đề nghị đặt liên kết', 'Quy định của diễn đàn không cho phép đặt liên kết ngoài bài.', '25 thg 9', 'Không đặt được']],
    // the links to look at again: [site, what is seen, links, the way to deal with it]
    risky: [['lienketre.example', 'Trang bán liên kết', 9, 'Nhờ gỡ'], ['thu-cong-spam.example', 'Bình luận tự động', 7, 'Theo dõi'], ['mangluoi-bai.example', 'Nhiều site cùng mẫu', 5, 'Liên hệ chủ trang'],
      ['banner-quangcao.example', 'Quảng cáo chưa đánh dấu', 14, 'Nhờ gắn sponsored'], ['hoidap.example', 'Câu trả lời thật', 6, 'Giữ nguyên']],
    // the file to disavow: the lines and the notes on three of them
    disavow: ['# Tệp từ chối liên kết (mẫu), lập ngày 05/10/2026', '# Đã liên hệ chủ trang ngày 12/09, chưa gỡ', 'domain:lienketre.example', '# Đã liên hệ ngày 12/09, không phản hồi', 'domain:mangluoi-bai.example', '# Một trang lẻ', 'https://thu-cong-spam.example/binh-luan/4821'],
    notes: ['“domain:” từ chối mọi liên kết từ cả website đó', 'Ghi ngày đã liên hệ trước khi đưa vào tệp', 'Một địa chỉ riêng khi chỉ trang đó có vấn đề'],
    // the count of each month: [month, new, lost, total, note]; July starts from 144
    months: [['Tháng 7', 9, 2, 151, 'Ổn định'], ['Tháng 8', 14, 3, 162, 'Có bài báo'], ['Tháng 9', 11, 5, 168, 'Mất 5, xem lại'], ['Tháng 10 (đến 05/10)', 3, 0, 171, 'Đang theo dõi']], start: 144,
    // the log of the new links of September: [date, the site, the page that is linked, the check]
    log: [['03/09', 'tapchigiadinh.example', '/cach-chon-nen-thom', 'Còn hoạt động'], ['12/09', 'sanphamthom.example', '/qua-tang', 'Còn hoạt động'], ['18/09', 'diendantrangtri.example', '/nen-thom', 'Đã bị gỡ'], ['25/09', 'blognoithat.example', '/cach-chon-nen-thom', 'Cần xem lại']]
  },
  // The website itself: the content map, the pages written for one need, the old addresses that move to the new ones, the links between pages, the form and the log of requests (mirrors the service page SEO Website; the figures are illustrations)
  ow: {
    // the content map: [page, role, address, state]
    pages: [['Trang chủ', 'Giới thiệu, dẫn vào dịch vụ', '/', 'Đủ nội dung'], ['Quà tặng doanh nghiệp', 'Dịch vụ chính', '/qua-tang-doanh-nghiep', 'Đủ nội dung'], ['Workshop làm nến', 'Dịch vụ thứ hai', '/workshop', 'Còn thiếu ý'],
      ['Dịch vụ', 'Trùng ý với hai trang trên', '/dich-vu', 'Nên gộp'], ['Về chúng tôi', 'Giới thiệu cửa hàng', '/ve-chung-toi', 'Đủ nội dung'], ['Liên hệ', 'Nhận yêu cầu tư vấn', '/lien-he', 'Đủ nội dung']],
    // Search Console, the pages that showed for one search in the last 3 months: [page, clicks, impressions, ctr, position]
    split: {query: 'quà tặng cho doanh nghiệp', rows: [['/qua-tang-cong-ty', 142, 3300, '4,3%', '9,8'], ['/qua-tang-doanh-nghiep', 118, 2700, '4,4%', '10,6'], ['/', 21, 1900, '1,1%', '14,7'], ['/dich-vu', 9, 1400, '0,6%', '17,2']]},
    // two pages for the same need: [page, the search idea, the page with the same idea, the way]
    dupes: [['/qua-tang-doanh-nghiep', 'quà tặng cho doanh nghiệp', '/qua-tang-cong-ty', 'Gộp vào một trang'], ['/workshop', 'học làm nến thơm', 'Không có', 'Giữ nguyên'], ['/nen-thom-tet', 'nến thơm làm quà Tết', '/qua-tang-tet', 'Phân vai riêng'], ['/dich-vu', 'các dịch vụ của cửa hàng', 'Không có', 'Làm trang tổng hợp']],
    // the old addresses that move to the new ones: [from, to, kind, test]
    redirects: [['/qua-tang-cong-ty', '/qua-tang-doanh-nghiep', '301', 'Đang chạy'], ['/Nen_Thom/Qua Tang', '/qua-tang-nen-thom', '301', 'Đang chạy'], ['/san-pham?id=4821&cat=7&sort=2', '/nen-thom/nen-nap-go-lavender', '301', 'Đang chạy']],
    // the links between pages: 9 pages in three levels; "Hộp quà tân gia" has no link to it until the line from "Quà tặng" is added
    graph: {nodes: ['Trang chủ', 'Nến thơm', 'Tinh dầu', 'Quà tặng', 'Nến nắp gỗ 200 g', 'Nến sáp ong', 'Oải hương 30 ml', 'Cách chọn nến thơm', 'Hộp quà tân gia'],
      edges: [[0, 1], [0, 2], [0, 3], [1, 4], [1, 5], [2, 6], [1, 7], [3, 7]], fix: [3, 8]},
    // the words of a link in the text: the bad one and the good one
    link: {before: 'tại đây', after: 'hộp quà tân gia', to: '/hop-qua-tan-gia', text: ['Nhà Thơm có thiệp và hộp gói sẵn cho nhà mới, xem ', '.']},
    // the page about the shop
    about: {lead: 'Nhà Thơm (mẫu) là cửa hàng nến thơm và quà tặng tại Quận 3, TP.HCM.', facts: [['Tên đầy đủ', 'Cửa hàng Nhà Thơm (mẫu)'], ['Địa chỉ', '123 Đường Mẫu, Quận 3, TP.HCM'], ['Điện thoại', '028 0000 0000 (số mẫu)'], ['Email', 'xinchao@nhathom.example']], places: ['Google Maps', 'Zalo', 'Facebook', 'YouTube']},
    // the phone: the checks of one page
    phone: {checks: [['Chữ đọc được không cần phóng to', 'Có'], ['Nút bấm đủ lớn cho ngón tay', 'Có'], ['Trang không cuộn ngang', 'Có'], ['Nút gọi luôn trong tầm với', 'Có']], tags: ['Từ 20 hộp', 'Có thiệp', 'Khắc tên']},
    // the contact form
    form: {name: 'Nguyễn Văn An', phone: '0900 000 000', need: 'Quà tặng doanh nghiệp, khoảng 50 hộp', ok: 'Nhà Thơm (mẫu) sẽ gọi lại trong giờ làm việc.'},
    // the log of requests: [date, from, the need, state]
    log: [['03/10', 'Trang quà tặng doanh nghiệp', '50 hộp, dịp Tết', 'Đã gọi lại'], ['04/10', 'Trang liên hệ', 'Hỏi về workshop', 'Đã trả lời'], ['05/10', 'Gọi từ điện thoại', 'Hỏi mẫu thử', 'Cần gọi lại'], ['05/10', 'Trang liên hệ', 'Thiếu số điện thoại', 'Chưa liên lạc được']],
    // the report of each month: [month, the main services with a page that has visits (of 2), pairs of pages for one need, pages nobody links to, requests]
    months: [['Tháng 8', 1, 4, 3, 9], ['Tháng 9', 2, 3, 1, 12], ['Tháng 10 (đến 05/10)', 2, 2, 0, 4]]
  },
  // the online shop (SEO thương mại điện tử): one candle followed from the category to the shelf that is empty; every price is 185.000₫, as on the product page
  ec: {
    // Search Console, "Pages": why pages are not on Google [reason, pages]; the second one is what the video opens with
    index: {on: 64, rows: [['Trang thay thế có thẻ chuẩn thích hợp', 112], ['Trang trùng lặp, Google chọn trang chuẩn khác', 38], ['Đã thu thập – hiện chưa được lập chỉ mục', 21], ['Không tìm thấy (404)', 6]],
      urls: ['/nen-thom?mui=go&sap-xep=gia-tang', '/nen-thom?sap-xep=gia-giam', '/nen-thom?mui=hoa-nhai&trang=2', '/nen-thom/nen-nap-go?sap-xep=ten']},
    // the tree of categories [category, products, address, state]; "Nến nắp gỗ" sits inside "Nến thơm"
    tree: [['Nến thơm', 14, '/nen-thom', 'Đã có mô tả'], ['Nến thơm › Nến nắp gỗ', 6, '/nen-thom/nen-nap-go', 'Đã có mô tả'], ['Quà tặng', 9, '/qua-tang', 'Thiếu mô tả'], ['Hàng khác', 2, '/hang-khac', 'Nên gộp']],
    // the addresses of the shop [now, remark, proposed, what to do]
    urls: [['/san-pham?id=4821&cat=7&sort=2', 'Nhiều tham số, khó đọc', '/nen-thom/nen-nap-go-lavender', 'Chuyển hướng 301'], ['/Nen_Thom/Qua Tang', 'Chữ hoa, gạch dưới, dấu cách', '/qua-tang-nen-thom', 'Chuyển hướng 301'],
      ['/blog/2022/10/05/post-17', 'Chỉ có số, không nói nội dung', '/blog/cach-chon-nen-thom', 'Cân nhắc đổi'], ['/nen-thom-ngu-ngon', 'Rõ ràng, dễ đọc', '/nen-thom-ngu-ngon', 'Giữ nguyên']],
    // the page of a category: the words that introduce it, the products, the links to the pages around it
    cat: {intro: 'Nến sáp đậu nành cháy sạch, có 6 mùi hương dịu. Chọn nến nắp gỗ 200 g cho phòng ngủ, nến hộp thiếc cho bàn làm việc, hoặc hộp quà có sẵn thiệp.',
      products: [['Nến nắp gỗ 200 g', 185000], ['Nến hộp thiếc 100 g', 120000], ['Hộp quà 3 nến', 390000]], related: ['Quà tặng', 'Tinh dầu', 'Cách chọn nến thơm']},
    // the filters of the category (each of the 14 candles has one scent and one price band) and the list after the scent Gỗ tuyết tùng is chosen, the price going up
    facets: {scent: [['Gỗ tuyết tùng', 3], ['Hoa nhài', 3], ['Cam bergamot', 2], ['Oải hương', 3], ['Vani', 2], ['Trà trắng', 1]], price: [['Dưới 150.000₫', 5], ['Từ 150.000₫', 9]]},
    filtered: {url0: 'nhathom.example/nen-thom', url1: 'nhathom.example/nen-thom?mui=go&sap-xep=gia-tang', list: [['Nến hộp thiếc 100 g', 120000], ['Nến nắp gỗ 200 g', 185000], ['Nến nắp gỗ 300 g', 245000]]},
    // what is done with each kind of address that the filters make [kind, example, does a customer need it, what is done]
    rules: [['Lọc theo mùi hương', '/nen-thom?mui=go', 'Có', 'Trỏ về danh mục'], ['Sắp xếp theo giá', '/nen-thom?sap-xep=gia-tang', 'Có', 'Trỏ về danh mục'], ['Chuyển trang', '/nen-thom?trang=2', 'Có', 'Giữ, tự trỏ'],
      ['Mã theo dõi', '/nen-thom?utm_source=zalo', 'Không', 'Bỏ khỏi liên kết'], ['Lọc có người tìm riêng', '/nen-thom/nen-oai-huong', 'Có', 'Làm trang riêng']],
    // the product the video follows
    product: {name: 'Nến thơm sáp đậu nành nắp gỗ 200 g', short: 'Nến nắp gỗ 200 g', price: 185000, path: '/nen-thom/nen-nap-go-200g', rating: '4,8', reviews: 24,
      desc: 'Sáp đậu nành, bấc cotton, cháy đều khoảng 40 giờ. Hương gỗ tuyết tùng dịu, hợp phòng ngủ.', scents: ['Gỗ tuyết tùng', 'Hoa nhài', 'Cam bergamot'],
      info: [['Khối lượng', '200 g'], ['Thành phần', 'Sáp đậu nành, bấc cotton'], ['Giao hàng', 'Nội thành TP.HCM 1–2 ngày làm việc'], ['Đổi trả', 'Trong 7 ngày nếu hộp còn nguyên']],
      quote: ['Thơm dịu, cháy đều, mình thắp trong phòng ngủ.', 'Lan, khách hàng (mẫu)']},
    // the data of the product in the code of the page: the price in it was 189000 and is set to the price the page shows
    schema: {name: 'Nến thơm nắp gỗ 200 g', image: 'https://nhathom.example/anh/nen-nap-go.jpg', desc: 'Nến sáp đậu nành, 6 mùi hương', was: '189000', price: '185000', rating: '4.8', count: '24'},
    // the tester of the data: the fields it read, and the two it only suggests
    rich: {fields: [['Tên', 'Nến thơm nắp gỗ 200 g'], ['Giá', '185000 VND'], ['Tình trạng', 'Còn hàng (InStock)'], ['Đánh giá', '4,8 sao · 24 lượt']], hints: ['Thông tin giao hàng', 'Chính sách đổi trả']},
    // the page of Google for the search: the cards of the shopping block [name, price, shop, rating, reviews] and the result of the shop
    serp: {query: 'mua nến thơm quà tặng', count: 'Khoảng 860.000 kết quả (0,35 giây)', cards: [['Nến thơm nắp gỗ 200 g', '185.000 ₫', 'nhathom.example', '4,8', 24], ['Tinh dầu oải hương 30 ml', '129.000 ₫', 'nhathom.example', '4,7', 88], ['Khuếch tán que gỗ 150 ml', '239.000 ₫', 'quatang-xinh.example', '4,4', 53]],
      url: 'https://nhathom.example › nen-thom › nen-nap-go-200g', title: 'Nến thơm nắp gỗ 200 g – Quà tặng | Nhà Thơm (mẫu)', desc: 'Sáp đậu nành, bấc cotton, 6 mùi hương dịu. Giao nội thành TP.HCM 1–2 ngày làm việc.'},
    // when the product is out of stock: the message, the email the customer leaves, the products that suit, and the way each case is handled [product, state, remark, what is done]
    oos: {msg: 'Mẻ nến mới đang được rót. Để lại email, Nhà Thơm báo khi sản phẩm có hàng trở lại.', email: 'email@nhathom.example', ok: 'Đã ghi nhận. Nhà Thơm sẽ báo khi sản phẩm có hàng trở lại.',
      like: [['Nến hộp thiếc 100 g', 120000], ['Hộp quà 3 nến', 390000], ['Nến nắp gỗ 300 g', 245000]],
      cases: [['Nến nắp gỗ 200 g', 'Tạm hết hàng', 'Hàng về dự kiến 20/10 (mẫu)', 'Giữ trang'], ['Nến sáp ong 80 g', 'Ngừng bán', 'Thay bằng Nến hộp thiếc 100 g', 'Chuyển hướng 301'],
        ['Nến Tết 2025', 'Ngừng bán', 'Không có mẫu thay', 'Trang báo không còn'], ['Tinh dầu oải hương 30 ml', 'Tạm hết hàng', 'Hàng về dự kiến 28/10 (mẫu)', 'Giữ trang']]}
  },
  // the group page SEO (overview video): three situations [what the business sees, where to start] and the thirteen services in the five groups of work [no, name, one line]
  group: {
    sit: [['Chưa biết website vướng ở đâu', 'SEO Audit · Technical SEO'], ['Khách tìm mà trang nói chưa rõ', 'SEO Onpage · Content SEO'], ['Cửa hàng muốn hiện trên bản đồ', 'Local SEO']],
    stages: [
      ['Bắt đầu', [['01', 'SEO Audit', 'Rà soát website, xếp việc ưu tiên.'], ['02', 'SEO tổng thể', 'Kỹ thuật, nội dung, liên kết, đo lường.']]],
      ['Kỹ thuật và trên trang', [['03', 'Technical SEO', 'Thu thập, lập chỉ mục, tốc độ.'], ['04', 'SEO Onpage', 'Tiêu đề, thẻ, nội dung, liên kết nội bộ.'], ['05', 'SEO Website', 'Làm SEO cho website doanh nghiệp.']]],
      ['Từ khóa và nội dung', [['06', 'Keyword Research', 'Nghiên cứu cụm từ khách thật sự tìm.'], ['07', 'SEO từ khóa', 'Từ khóa theo ý định, gắn đúng trang.'], ['08', 'Content SEO', 'Nội dung hữu ích trả lời đúng câu hỏi.']]],
      ['Uy tín và thương hiệu', [['09', 'SEO Offpage', 'Uy tín và nhắc đến từ bên ngoài.'], ['10', 'Backlink', 'Liên kết đến trang một cách tự nhiên.'], ['11', 'Entity SEO', 'Thương hiệu được hiểu nhất quán.']]],
      ['Theo mô hình kinh doanh', [['12', 'Local SEO', 'Hồ sơ doanh nghiệp, bản đồ, đánh giá.'], ['13', 'SEO thương mại điện tử', 'Danh mục, sản phẩm, bộ lọc.']]]
    ]
  }
  // @seo-more
};

/* ---------- Dữ liệu & Phân tích: the measurement of the made-up shop (illustrations). The base figures mirror scripts/data-atlas/data.mjs (the test of the universe compares them), so a video and the
   service page of the same tool print the same numbers; the keys below the base belong to one video each. They explain how to read the screens, they are not results. ---------- */
export const DA_SAMPLE = {
  range: '08/09 – 05/10/2026', week: '29/09 – 05/10/2026', prop: 'Nhà Thơm (mẫu) – GA4', mid: 'G-XXXXXXXXXX', gtm: 'GTM-XXXXXXX', ads: '123-456-7890',
  ga: {users: 7420, newUsers: 5980, sessions: 8900, engaged: 5340, orders: 188, leads: 236, crmLeads: 256},
  // [name, events, users, key event?]
  events: [['page_view', 31200, 7280, 0], ['user_engagement', 14800, 4650, 0], ['scroll', 9870, 4120, 0], ['session_start', 8900, 7420, 0], ['view_item', 6480, 3560, 0], ['first_visit', 5980, 5980, 0],
    ['add_to_cart', 1380, 740, 0], ['click', 1020, 610, 0], ['begin_checkout', 520, 330, 0], ['purchase', 188, 179, 1], ['click_contact', 640, 520, 0], ['generate_lead', 236, 224, 1]],
  funnel: [['Người dùng', 7420], ['view_item', 3560], ['add_to_cart', 740], ['begin_checkout', 330], ['purchase', 179]],
  devices: [['Điện thoại', 5210, 103], ['Máy tính', 2050, 72], ['Máy tính bảng', 160, 4]],
  // [source / medium, default channel group, sessions, orders]
  sources: [['google / organic', 'Organic Search', 3120, 62], ['(direct) / (none)', 'Direct', 1980, 41], ['google / cpc', 'Paid Search', 1640, 33], ['instagram / social', 'Organic Social', 560, 10],
    ['facebook / social', 'Organic Social', 480, 9], ['zalo / social', 'Organic Social', 270, 5], ['blogtamnha.example / referral', 'Referral', 330, 8], ['baochidep.example / referral', 'Referral', 210, 4],
    ['newsletter / email', 'Email', 310, 16]],
  days: ['29/09', '30/09', '01/10', '02/10', '03/10', '04/10', '05/10'],
  product: {id: 'NT-001', name: 'Nến thơm Gỗ đàn hương 180 g', price: 189000},
  // the video of Google Analytics 4
  ga4: {
    ask: ['Có bao nhiêu khách đã đặt hàng?', 'Có bao nhiêu khách để lại số điện thoại?', 'Khách đến từ kênh nào?'],
    seen: ['page_view', 'user_engagement', 'scroll', 'session_start', 'first_visit'],
    // the plan of what to measure: [the question of the shop, the event, when it is recorded, the parameters it carries]
    plan: [['Khách có xem sản phẩm?', 'view_item', 'Khi trang sản phẩm mở', 'item_id, item_name'], ['Khách có bỏ vào giỏ?', 'add_to_cart', 'Khi bấm Thêm vào giỏ', 'item_id, value'],
      ['Khách có để lại thông tin?', 'generate_lead', 'Khi biểu mẫu gửi xong', 'form_id'], ['Khách có đặt hàng?', 'purchase', 'Khi đơn hoàn tất', 'transaction_id, value'],
      ['Khách có bấm gọi, Zalo?', 'click_contact', 'Khi bấm nút liên hệ', 'contact_type']],
    create: {name: 'form_thank_you', conds: [['event_name', 'bằng', 'page_view'], ['page_location', 'chứa', '/cam-on']]},
    dims: [['Nguồn khách', 'Sự kiện', 'lead_source', 'Khách đến từ kênh nào'], ['Loại liên hệ', 'Sự kiện', 'contact_type', 'Gọi, Zalo hay email']],
    dim: {name: 'Mã biểu mẫu', scope: 'Sự kiện', desc: 'Biểu mẫu nào được gửi', param: 'form_id'},
    keys: [['purchase', 1], ['generate_lead', 1], ['click_contact', 0], ['begin_checkout', 0], ['add_to_cart', 0]],
    count: [['Một lần cho mỗi sự kiện', 'Mỗi lần biểu mẫu gửi xong được tính một lần.'], ['Một lần cho mỗi phiên', 'Một phiên chỉ tính một lần, dù gửi nhiều biểu mẫu.']],
    debug: {device: 'Pixel 7', stream: [['09:12:33', 'add_to_cart'], ['09:12:19', 'view_item'], ['09:12:05', 'scroll'], ['09:11:58', 'page_view'], ['09:11:58', 'session_start']],
      params: [['currency', 'VND'], ['value', '189000'], ['item_id', 'NT-001'], ['item_name', 'Nến thơm Gỗ đàn hương 180 g'], ['debug_mode', '1']]},
    // the sources before the names of the campaigns were agreed (15/09 – 21/09/2026): [source / medium, sessions, orders]
    utmBad: {range: '15/09 – 21/09/2026', rows: [['facebook / social', 96, 4], ['Facebook / Social', 31, 1], ['fb / cpc', 14, 0], ['FB / paid_social', 9, 0], ['(not set) / (not set)', 6, 0]]}
  },
  // the video of Google Tag Manager: the container GTM-XXXXXXX of the shop; the form "Tư vấn quà tặng" is the new thing to measure
  tm: {
    ws: 'Không gian 12 · bản nháp',
    ask: ['Muốn đo biểu mẫu tư vấn quà tặng', 'Muốn biết khách bấm gọi hay Zalo', 'Mỗi lần thêm mã lại nhờ đội web'],
    // tags: [name, type, trigger, last edited]
    tags: [['Google tag – G-XXXXXXXXXX', 'Google tag', 'Khởi tạo – Mọi trang', '28/09'], ['GA4 – view_item', 'Sự kiện GA4', 'CE – view_item', '28/09'], ['GA4 – add_to_cart', 'Sự kiện GA4', 'CE – add_to_cart', '30/09'],
      ['GA4 – purchase', 'Sự kiện GA4', 'CE – purchase', '02/10'], ['Ads – Mua hàng', 'Chuyển đổi Google Ads', 'CE – purchase', '02/10'], ['Ads – Khách liên hệ', 'Chuyển đổi Google Ads', 'Trang cảm ơn – /cam-on', '30/09']],
    // triggers: [name, type, tags that use it]
    trigs: [['Khởi tạo – Mọi trang', 'Khởi tạo', 1], ['CE – view_item', 'Sự kiện tùy chỉnh', 1], ['CE – add_to_cart', 'Sự kiện tùy chỉnh', 1], ['CE – purchase', 'Sự kiện tùy chỉnh', 2], ['Trang cảm ơn – /cam-on', 'Lượt xem trang', 1]],
    // the new tag and the new trigger the video builds
    tag: {name: 'GA4 – generate_lead', type: 'Google Analytics: Sự kiện GA4', mid: 'G-XXXXXXXXXX', event: 'generate_lead', trigger: 'CE – lead_submitted'},
    trigTypes: [['Trang', [['Lượt xem trang', ''], ['DOM sẵn sàng', ''], ['Cửa sổ đã tải', '']]], ['Nhấp chuột', [['Chỉ liên kết', ''], ['Tất cả phần tử', '']]],
      ['Tương tác người dùng', [['Gửi biểu mẫu', 'Có thể kích hoạt cả khi biểu mẫu báo lỗi'], ['Độ sâu cuộn', ''], ['Hiển thị phần tử', '']]], ['Khác', [['Sự kiện tùy chỉnh', 'Khớp tên sự kiện do website gửi'], ['Bộ hẹn giờ', '']]]],
    trig: {name: 'CE – lead_submitted', type: 'Sự kiện tùy chỉnh', event: 'lead_submitted', cond: ['Page Hostname', 'bằng', 'nhathom.example']},
    // built-in variables [name, on?]: the video switches Page Path on
    builtin: [['Page URL', 1], ['Page Hostname', 1], ['Page Path', 0], ['Referrer', 0], ['Click URL', 1], ['Click Text', 0], ['Form ID', 0], ['Scroll Depth Threshold', 0]],
    // variables of the shop: [name, type, last edited]
    vars: [['Const – Mã đo lường GA4', 'Hằng số', '28/09'], ['DL – transaction_id', 'Biến lớp dữ liệu', '02/10'], ['JS – gộp tên sản phẩm', 'JavaScript tùy chỉnh', '30/09'], ['Tra cứu – Tên form', 'Bảng tra cứu', '30/09'], ['DL – value', 'Biến lớp dữ liệu', '02/10'], ['DL – currency', 'Biến lớp dữ liệu', '02/10']],
    varNew: {name: 'DL – form_id', type: 'Biến lớp dữ liệu', param: 'form_id', ver: 'Phiên bản 2', def: '(không có)'},
    // the page the customer sees after the form, and what the page pushes into the data layer
    dl: {url: 'nhathom.example/qua-tan-gia', form: 'Tư vấn quà tặng', name: 'Lan (mẫu)', phone: '0901 234 501', thanks: ['Cảm ơn bạn đã để lại thông tin', 'Nhà Thơm (mẫu) sẽ liên hệ trong ngày làm việc kế tiếp.'],
      event: 'lead_submitted', formId: 'tu-van-qua-tang', source: 'google / cpc'},
    // Tag Assistant: the site it connects to, the messages of the session, and why the tag of Ads did not fire [condition, value now, right?]
    prev: {site: 'https://nhathom.example/', msgs: ['Container Loaded', 'Window Loaded', 'lead_submitted'], firedBy: 'CE – lead_submitted', notWhy: 'Điều kiện của trình kích hoạt chưa đúng',
      why: [['Page Hostname bằng nhathom.example', 'nhathom.example', 1], ['Page Path chứa /cam-on', '/qua-tan-gia', 0]]},
    // sending the changes: the version before and after, and what changed [name, type, change]
    submit: {name: 'Thêm generate_lead, sửa thẻ Ads', desc: 'Đã thử bằng Xem trước ngày 05/10/2026: biểu mẫu tư vấn quà tặng, cả hai thẻ chạy đúng.', env: 'Live (website)', from: 13, to: 14, was: ['02/10/2026', 'Sửa điều kiện purchase'], when: '05/10/2026',
      changes: [['GA4 – generate_lead', 'Thẻ', 'Đã thêm'], ['CE – lead_submitted', 'Trình kích hoạt', 'Đã thêm'], ['DL – form_id', 'Biến', 'Đã thêm'], ['Ads – Khách liên hệ', 'Thẻ', 'Đã sửa']]}
  },
  // the video of conversion tracking (Google Ads): the actions of the account, the tag of a purchase, the thank-you page, the checks, the count, the value, GA4 and the three sources
  cv: {
    // [name, source, kind, status, conversions of the week 29/09 – 05/10/2026]; the primary ones feed the column "Chuyển đổi", all of them feed "Tất cả chuyển đổi"
    acts: [['Mua hàng (Website)', 'Website', 'Chính', 'Đang ghi nhận', 9], ['Gửi form tư vấn', 'Website', 'Chính', 'Đang ghi nhận', 14], ['Gọi từ quảng cáo', 'Cuộc gọi', 'Chính', 'Đang ghi nhận', 8],
      ['Thêm vào giỏ', 'Website', 'Phụ', 'Đang ghi nhận', 41], ['Xem sản phẩm', 'Website', 'Phụ', 'Đang ghi nhận', 24], ['Đăng ký nhận tin', 'Website', 'Phụ', 'Không có hoạt động gần đây', 0]],
    kpi: {primary: 31, all: 96},
    ask: ['Google Ads báo 9 đơn, sổ đơn chỉ có 8', 'Không rõ lượt nào do quảng cáo', 'Form và cuộc gọi tính sao?'],
    // the choice of the goal of a new action [name, line]
    goals: [['Mua hàng', 'Khách hoàn tất đơn trên website.'], ['Khách hàng tiềm năng', 'Khách gửi biểu mẫu hoặc để lại liên hệ.'], ['Cuộc gọi', 'Khách gọi từ quảng cáo hoặc từ số trên website.'], ['Thêm vào giỏ hàng', 'Bước giữa của hành trình mua.']],
    newName: 'Mua hàng (Website)',
    setup: {aw: 'AW-123456789', label: 'AbCdEfGhIjK'},
    // the tag of Tag Manager that sends the purchase to Google Ads (it is the tag "Ads – Mua hàng" of the Tag Manager video)
    tag: {name: 'Ads – Mua hàng', type: 'Theo dõi lượt chuyển đổi trong Google Ads', value: '{{DL – value}}', currency: '{{DL – currency}}', tid: '{{DL – transaction_id}}', trigger: 'CE – purchase'},
    thanks: {url: 'nhathom.example/cam-on', title: 'Cảm ơn bạn đã đặt hàng', order: 'NT-20261005-009', status: 'Thanh toán thành công', items: [['Nến thơm Gỗ đàn hương 180 g × 1', 189000], ['Tinh dầu Sả chanh 10 ml × 1', 112000]], path: '/cam-on'},
    // Tag Assistant on the thank-you page: the messages, the tags that fired [name, trigger] and the one that did not
    prev: {msgs: ['Container Loaded', 'Window Loaded', 'purchase'], fired: [['GA4 – purchase', 'CE – purchase'], ['Ads – Mua hàng', 'CE – purchase']], not: ['GA4 – add_to_cart', 'CE – add_to_cart']},
    count: [['Mỗi lần', 'Mỗi lượt mua đều tính. Hợp với mua hàng.'], ['Một lần', 'Chỉ tính một lần cho mỗi lượt nhấp quảng cáo. Hợp với form liên hệ.']],
    // the value of the form: the same amount for every lead, written by the shop (a sample)
    value: {name: 'Gửi form tư vấn', modes: ['Giá trị khác nhau cho mỗi lượt', 'Cùng một giá trị cho mọi lượt', 'Không dùng giá trị'], amount: 50000, cur: 'Đồng Việt Nam (VND)', note: 'Marketing ước lượng, xem lại hằng quý', rows: [['Mua hàng (Website)', 9, 2506000], ['Gửi form tư vấn', 14, 700000], ['Gọi từ quảng cáo', 8, 240000]]},
    // importing from GA4: only the key events of the property are listed [event, key event?]
    imp: {link: 'Nhà Thơm (mẫu) – GA4', list: ['purchase', 'generate_lead']},
    // the same purchase from two sources: the second one is set to secondary [name, source, kind]
    dup: [['Mua hàng (Website)', 'Website', 'Chính'], ['Mua hàng (GA4)', 'Google Analytics (GA4)', 'Chính'], ['Gửi form tư vấn', 'Website', 'Chính']],
    // the three sources of the same week, and the days: Google Ads counts by the day of the click, the order book by the day of the order
    srcs: [['Google Ads', 9, 2506000], ['Google Analytics (GA4)', 8, 2240000], ['Sổ đơn của shop', 8, 2240000]],
    gap: {ads: [1, 2, 1, 1, 2, 1, 1], book: [1, 2, 1, 0, 2, 1, 1], click: '02/10', order: '06/10'}
  },
  // the video of server-side tracking: the tagging server of the shop, what the browser sends to it, what is kept back, the choice of the customer, two weeks side by side and the log
  sv: {
    host: 'metrics.nhathom.example', ws: 'Máy chủ · không gian 4 · bản nháp', run: 'nhathom-sgtm', region: 'asia-southeast1', page: 'nhathom.example/nen-thom/go-dan-huong',
    ask: ['Mọi thẻ gửi thẳng từ trình duyệt', 'Chưa rõ trường nào đi tới nền tảng nào', 'Khách từ chối rồi, dữ liệu còn đi không?'],
    flow: {checks: ['Lọc trường', 'Kiểm tra đồng ý'], to: 'GA4, Google Ads'},
    // the server container: clients [name, type, priority]; tags [name, type, trigger]
    clients: [['GA4 – nhathom', 'GA4 (web)', '0'], ['Measurement Protocol', 'GA4 (máy chủ)', '0']],
    tags: [['GA4 – mọi sự kiện', 'Sự kiện GA4', 'Mọi sự kiện GA4'], ['Ads – Mua hàng', 'Chuyển đổi Ads', 'Sự kiện purchase'], ['Ghi nhật ký – bị chặn', 'Ghi nhật ký', 'Thiếu đồng ý']],
    msgs: ['page_view', 'view_item', 'purchase'],
    // what the browser sent with purchase [field, value]: the order of the thank-you page of the conversion video; the first five of the 14 fields
    req: [['event_name', 'purchase'], ['transaction_id', 'NT-20261005-009'], ['value', '301000'], ['page_location', 'https://nhathom.example/cam-on'], ['ip_override', '203.0.113.7 (mẫu)']],
    // fields that came in, fields that go to the tag of Ads, fields kept back for that tag
    fields: {in: 14, ads: 12, drop: 2},
    excl: {type: 'Loại trừ tham số', params: 'ip_override, user_agent', tag: 'Ads – Mua hàng', rest: 'Vẫn nhận đủ'},
    // the box of choices of the customer [label, on at first]; pick = what the customer chooses; state = what the server reads [type, state, tag that needs it]
    consent: {title: 'Lựa chọn của bạn về dữ liệu đo lường', text: 'Chúng tôi dùng dữ liệu đo lường để hiểu cách website hoạt động. Bạn chọn từng mục đích.',
      rows: [['Cần thiết cho website', 1], ['Đo lường truy cập', 0], ['Quảng cáo', 0]], pick: [1, 1, 0], btns: ['Từ chối tất cả', 'Lưu lựa chọn', 'Chấp nhận tất cả'], saved: 'Đã lưu lựa chọn của bạn'},
    state: [['analytics_storage', 'Đã cấp', 'GA4 – mọi sự kiện'], ['ad_storage', 'Từ chối', 'Ads – Mua hàng']],
    why: 'Thiếu đồng ý ad_storage',
    // the test of one page: [tag, sends to, trigger]; the two weeks side by side [event, the week before (browser), this week (through the server)]
    pilot: [['Google tag – trực tiếp', 'Trình duyệt', 'Mọi trang, trừ trang thử'], ['Google tag – qua máy chủ', 'Máy chủ', 'Một trang sản phẩm thử']],
    nums: {weeks: ['22/09 – 28/09 (trình duyệt)', '29/09 – 05/10 (qua máy chủ)'], rows: [['page_view', 412, 405], ['view_item', 396, 391], ['add_to_cart', 58, 57], ['purchase', 5, 4]]},
    owner: 'Chủ shop (mẫu)', trial: 'Vài ngày (tham khảo)',
    // the domain of the server: the DNS record
    dns: ['CNAME', 'metrics', 'Lấy từ màn hình ánh xạ'],
    // the log [time, level, text]; the events kept back, one number per day of the week
    log: [['05/10 14:02', 'INFO', 'GA4 – mọi sự kiện: gửi purchase'], ['05/10 14:02', 'INFO', 'Ads – Mua hàng: gửi purchase'], ['05/10 14:05', 'WARN', 'Ads – Mua hàng: bị chặn, thiếu đồng ý']],
    blocked: [58, 61, 49, 52, 118, 70, 64]
  },
  // the video of Ads Tracking: one rule for the name of a campaign, the three parameters of a link, the sheet that builds links, the link of Google Ads with GA4, clicks against sessions, the orders each platform claims
  ad: {
    ask: ['Một chiến dịch Meta có ba cách viết tên', 'Hai nền tảng báo hai con số đơn khác nhau', 'Không rõ tuần này kênh nào ra đơn'],
    // GA4, the week before the names were agreed: [campaign, sessions, orders]
    before: {range: '22/09 – 28/09/2026', rows: [['Tìm kiếm - Nến thơm', 205, 4], ['Tìm kiếm - Quà tặng', 149, 3], ['Nến thơm FB tháng 10', 218, 5], ['nen_thom_fb_t10', 61, 1], ['Nen_Thom_FB_thang10', 44, 1], ['(not set)', 27, 0]]},
    // the rule of the name [part, example, rule]; the three names that follow it
    rule: [['Nền tảng', 'google', 'Chữ thường'], ['Loại', 'search', 'Chữ thường'], ['Sản phẩm', 'nen-thom', 'Gạch ngang thay dấu cách'], ['Tháng', '2610', 'Năm rồi tháng']],
    names: ['google_search_nen-thom_2610', 'google_search_qua-tang_2610', 'meta_traffic_nen-thom_2610'],
    // the campaigns of Google Ads [name before, name after, clicks of the week]; the copy that is paused [name, clicks]
    camps: [['Tìm kiếm - Nến thơm', 'google_search_nen-thom_2610', 262], ['Tìm kiếm - Quà tặng', 'google_search_qua-tang_2610', 181]],
    copy: ['Tìm kiếm – Quà tặng (bản sao)', 0],
    // the three parameters of the link of the first campaign [name, value, what it answers]
    page: 'nhathom.example/nen-thom',
    utm: [['utm_source', 'google', 'Khách đến từ đâu'], ['utm_medium', 'cpc', 'Đến bằng cách nào'], ['utm_campaign', 'google_search_nen-thom_2610', 'Thuộc chiến dịch nào']],
    // Meta writes its own source and medium in the link
    meta: ['facebook', 'paid_social'],
    // the sheet that builds links [product, platform, type, month, name, link]; the third row is the one built in the video
    sheet: [['nen-thom', 'google', 'search', '2610', 'google_search_nen-thom_2610', 'https://nhathom.example/nen-thom?utm_source=google&utm_medium=cpc&utm_campaign=google_search_nen-thom_2610'],
      ['qua-tang', 'google', 'search', '2610', 'google_search_qua-tang_2610', 'https://nhathom.example/qua-tang?utm_source=google&utm_medium=cpc&utm_campaign=google_search_qua-tang_2610'],
      ['nen-thom', 'meta', 'traffic', '2610', 'meta_traffic_nen-thom_2610', 'https://nhathom.example/nen-thom?utm_source=facebook&utm_medium=paid_social&utm_campaign=meta_traffic_nen-thom_2610']],
    // the link opened once to test it: the realtime report [source / medium, campaign, users]
    live: ['facebook / paid_social', 'meta_traffic_nen-thom_2610', 1],
    // the link of Google Ads with GA4: the account, who linked it, the two switches
    link: {acc: 'Nhà Thơm (mẫu) · 123-456-7890', by: 'Chủ shop (mẫu)', sw: ['Quảng cáo cá nhân hóa', 'Gắn thẻ tự động']},
    // the week by campaign [campaign, clicks in Google Ads, sessions in GA4, purchases in GA4]; purchases Google Ads counts; clicks and sessions by day
    recon: {rows: [['google_search_nen-thom_2610', 262, 232, 5], ['google_search_qua-tang_2610', 181, 158, 3]], adsBuy: 9, clicks: [58, 66, 60, 52, 72, 70, 65], sessions: [52, 58, 54, 46, 56, 64, 60]},
    // the paid sources of GA4 for the week [source / medium, sessions, orders]
    paid: [['google / cpc', 390, 8], ['facebook / paid_social', 441, 11]],
    // the orders each platform claims [platform, orders, how it counts]; the orders of the book that came from ads
    claim: [['Google Ads', 9, 'Theo ngày nhấp'], ['Meta Ads (mẫu)', 14, 'Theo cửa sổ Meta']], real: 19,
    // five of the 19 orders [order, Google Ads claims it, Meta claims it]
    ledger: [['NT-20260929-004', 1, 0], ['NT-20260930-007', 1, 1], ['NT-20261001-003', 0, 1], ['NT-20261002-006', 1, 1], ['NT-20261004-002', 1, 0]]
  },
  // the video of Looker Studio: the weekly report "Báo cáo tuần – Nhà Thơm (mẫu)" (the week 29/09 – 05/10/2026: 47 orders, 2.180 sessions, 59 form leads; the 28 days to 05/10/2026 for the channels)
  ls: {
    name: 'Báo cáo tuần – Nhà Thơm (mẫu)',
    ask: ['Mười hai biểu đồ, chưa rõ trả lời câu hỏi nào', 'Nguồn dữ liệu chưa rõ ai giữ', 'Ai có đường liên kết cũng mở được'],
    crowd: ['Phiên', 'Người dùng', 'Đơn hàng', 'Doanh thu', 'Thiết bị', 'Trình duyệt', 'Quốc gia', 'Trang đích', 'Sự kiện', 'Tỷ lệ thoát', 'Thời gian', 'Giỏ hàng'],
    week: {orders: 47, sessions: 2180, leads: 59}, perDay: [5, 7, 6, 8, 9, 7, 5], q: 'Tuần này bán được bao nhiêu đơn?',
    // [name, connector, owner]; the cards of "Thêm dữ liệu" [icon, connector, line]; the two ways to read a source [title, line]
    src: [['GA4 · Nhà Thơm (mẫu)', 'Google Analytics', 'Chủ shop (mẫu)'], ['Đơn hàng tuần', 'Google Sheets', 'Kế toán (mẫu)'], ['Chi phí quảng cáo', 'Google Ads', 'Người chạy QC (mẫu)']],
    conn: [['chart', 'Google Analytics', 'Thuộc tính GA4 của shop'], ['list', 'Google Sheets', 'Bảng tính đơn hàng'], ['flag', 'Google Ads', 'Chi phí và lượt nhấp']],
    creds: [['Thông tin xác thực của chủ sở hữu', 'Người xem thấy số theo quyền của chủ sở hữu'], ['Thông tin xác thực của người xem', 'Mỗi người xem thấy số theo quyền của chính họ']],
    // the kinds of chart in the menu [icon, name]; what the table is asked: the question, the dimension, the metric
    types: [['list', 'Bảng'], ['target', 'Thẻ điểm'], ['trend', 'Biểu đồ đường'], ['chart', 'Biểu đồ cột'], ['dash', 'Biểu đồ tròn']],
    pick: {q: 'Kênh nào mang về nhiều đơn?', dim: 'Nhóm kênh mặc định', metric: 'Phiên'},
    // the 28 days by default channel group [channel, sessions, orders]: the same 8.900 sessions and 188 orders as the sources above
    chan: [['Organic Search', 3120, 62], ['Direct', 1980, 41], ['Paid Search', 1640, 33], ['Organic Social', 1310, 24], ['Referral', 540, 12], ['Email', 310, 16]],
    // the control of the dates: before and after the week is chosen
    date: {label: 'Phạm vi ngày', from: '08/09/2026 – 05/10/2026', to: '29/09/2026 – 05/10/2026', menu: ['Hôm qua', '7 ngày qua', 'Tùy chỉnh']},
    pages: [['Tổng quan', 'Tuần này ổn không?'], ['Khách đến từ đâu', 'Kênh nào mang đơn?'], ['Đơn hàng', 'Đơn nào chưa khớp?'], ['Chi tiết sản phẩm', 'Sản phẩm nào được xem nhiều?']],
    // the dialog of sharing: the people [name, role], the one added, the general access [state, line]
    share: {people: [['Chủ shop (mẫu)', 'Chủ sở hữu'], ['Người chạy QC (mẫu)', 'Người chỉnh sửa']], add: ['ketoan@nhathom.example', 'Kế toán (mẫu)', 'Người xem'], access: [['Bị hạn chế', 'Chỉ người được thêm mới mở được'], ['Bất kỳ ai có đường liên kết', 'Ai nhận được liên kết cũng xem được']]},
    blend: {left: ['GA4 · Nhà Thơm (mẫu)', 'transaction_id · Đơn hàng'], right: ['Đơn hàng tuần (Sheets)', 'Mã đơn · Trạng thái'], type: 'Kết hợp ngoài bên trái', cond: 'transaction_id = Mã đơn', metric: 'Số đơn (đếm mã không lặp)',
      rows: [['NT-20261005-009', 'Có', 'Có', 'Khớp'], ['NT-20261005-010', 'Có', 'Có', 'Khớp'], ['NT-20261005-011', 'Có', 'Không', 'Thiếu ở Sheets']], before: [188, 190], after: [188, 0]}
  },
  // The weekly board of the Dashboard video (kit "dbv"): the week 29/09 - 05/10/2026 as the order system, GA4 (47 orders, 59 leads, 2.180 sessions as in "ls") and the CRM count it.
  db: {
    name: 'Bảng tuần – Nhà Thơm (mẫu)', week: 'Tuần 29/09 – 05/10',
    // the board nobody can read [label, value]: two tiles say "Đơn hàng", two say "Lead"; the notes of the owner
    crowd: [['Doanh thu', '14.280.000₫'], ['Đơn hàng', '51'], ['Đơn hàng', '47'], ['Phiên', '2.180'], ['Lead', '64'], ['Lead', '59'], ['Chi phí QC', '1.080.000₫'], ['Giá trị đơn', '280.000₫']],
    ask: ['Hai số đơn hàng, chưa biết số nào đúng', 'Chưa ai nhận số nào là của mình', 'Không ghi số cập nhật lúc nào'],
    // the five numbers of the board [label, value, line under it]
    kpi: [['Doanh thu', '14.280.000₫', 'Tuần trước 13.160.000₫'], ['Đơn hàng', '51', 'Tuần trước 47'], ['Phiên', '2.180', ''], ['Lead form', '64', ''], ['Chi phí QC', '1.080.000₫', 'Tuần trước 1.080.000₫']],
    // the dictionary [metric, how it is counted, source] and what is left out
    dict: [['Doanh thu', 'Tổng giá trị đơn đã xác nhận', 'Hệ thống đơn hàng'], ['Đơn hàng', 'Số đơn đã xác nhận', 'Hệ thống đơn hàng'], ['Phiên', 'Số lượt truy cập website', 'GA4'], ['Lead form', 'Số khách để lại thông tin', 'CRM'], ['Chi phí QC', 'Tiền đã tiêu cho quảng cáo', 'Google Ads']],
    excl: 'Đơn hàng không tính đơn đã hủy. GA4 cùng tuần ghi 47 đơn, chỉ dùng xem xu hướng.',
    perDay: [6, 7, 8, 9, 10, 6, 5], order: [['Dòng 1', 'Số tuần này'], ['Dòng 2', 'Đơn theo ngày'], ['Trang khác', 'Chi tiết theo kênh']],
    // who keeps each number [metric, keeper, stand-in] and the form that asks about a number that differs
    owners: [['Doanh thu', 'Chủ shop (mẫu)', 'Kế toán (mẫu)'], ['Đơn hàng', 'Kế toán (mẫu)', 'Chủ shop (mẫu)'], ['Phiên', 'Người chạy QC (mẫu)', 'Chủ shop (mẫu)'], ['Lead form', 'Chủ shop (mẫu)', 'Người chạy QC (mẫu)'], ['Chi phí QC', 'Người chạy QC (mẫu)', 'Chủ shop (mẫu)']],
    askForm: [['Chỉ số', 'Đơn hàng'], ['Số lệch', 'Hệ thống 51 · GA4 47'], ['Hỏi người giữ', 'Kế toán (mẫu)'], ['Hạn trả lời', 'Trước họp 06/10']],
    // the page of every role [role, question, [tile label, value] x3, line under the tiles]
    views: [['Chủ shop', 'Tuần này ổn không?', [['Doanh thu', '14.280.000₫'], ['Đơn hàng', '51'], ['Lead form', '64']], ''],
      ['Quảng cáo', 'Tiền quảng cáo đã đi đâu?', [['Chi phí QC', '1.080.000₫'], ['Phiên có trả phí', '418'], ['Đơn từ Paid Search', '9']], 'Trang này không có doanh thu của shop'],
      ['Kế toán', 'Đơn thanh toán thế nào?', [['Trả trước', '29'], ['Thu hộ (COD)', '22'], ['Đơn hàng', '51']], '29 + 22 bằng đúng số đơn ở trang Chủ shop']],
    // the board against its source [metric, on the board, at the source, result]
    check: [['Đơn hàng', '51', '51', 'Khớp'], ['Doanh thu', '14.280.000₫', '14.280.000₫', 'Khớp'], ['Lead form', '64', '59 (GA4)', 'Lệch 5']],
    // the time every source was updated [source, when, state] (one is two days old); the board when it is late, and the log of the week
    fresh: [['Hệ thống đơn hàng', '05/10 17:30', 'Mới'], ['GA4', '05/10 08:00', 'Mới'], ['CRM', '05/10 17:00', 'Mới'], ['Google Ads', '03/10 09:10', 'Cũ 2 ngày']],
    late: {source: 'Google Ads', since: '03/10 09:10', cost: '620.000₫', log: [['03/10', 'Google Ads', 'Nhắn người chạy QC'], ['04/10', 'Google Ads', 'Đã cập nhật'], ['05/10', 'Không có', 'Không cần xử lý']]},
    // the alert rules [metric, when, receiver], the mail and the custom insight of GA4
    rules: [['Đơn hàng trong ngày', 'Chưa có đơn sau 12 giờ', 'Kế toán (mẫu)'], ['Chi phí QC trong ngày', 'Vượt mức đã đặt', 'Người chạy QC (mẫu)'], ['Lead form', 'Không có lead trong ngày', 'Chủ shop (mẫu)']],
    mail: [['Tiêu đề', '[Cảnh báo] Hôm nay chưa có đơn'], ['Nội dung', 'Tính đến 12:00 chưa có đơn. Mở giỏ hàng và trang thanh toán xem có báo lỗi không.'], ['Người xử lý', 'Kế toán (mẫu) · báo lại trước 14:00']],
    insight: {name: 'Đơn hàng giảm', metric: 'Sự kiện purchase', cond: 'Giảm so với cùng kỳ', every: 'Hằng ngày', to: 'ketoan@nhathom.example'}
  },
  // The ads report of the Ads Reporting video (kit "rpv"): the same week as "db" (the cost 1.080.000 ₫ is the ad cost of the weekly board). Google Ads and Meta count the week under different names; the figures are numbers so the tests add them up.
  rp: {
    name: 'Báo cáo quảng cáo – Nhà Thơm (mẫu)', week: 'Tuần 29/09 – 05/10', range: '29/09 – 05/10/2026',
    // the report nobody can read [label, value, platform] and the notes of the owner
    crowd: [['Chi phí', '640.000₫', 'Google Ads'], ['Số tiền đã chi tiêu', '440.000₫', 'Meta'], ['Chuyển đổi', '24', 'Google Ads'], ['Kết quả', '19', 'Meta'], ['Lượt nhấp', '410', 'Google Ads'], ['Lượt nhấp vào liên kết', '395', 'Meta']],
    ask: ['Chuyển đổi và Kết quả có phải một thứ không?', 'Không ghi khoảng ngày', 'Chưa rõ hai nền tảng cộng được không'],
    // the dictionary [name in the report, Google Ads calls it, Meta calls it] and what the conversion is taken from
    dict: [['Chi phí', 'Chi phí', 'Số tiền đã chi tiêu'], ['Lượt nhấp', 'Lượt nhấp', 'Lượt nhấp vào liên kết'], ['Chuyển đổi (quảng cáo)', 'Chuyển đổi', 'Kết quả']],
    dictMore: [['Lấy từ Google Ads', 'Cột Chuyển đổi, hành động Mua hàng'], ['Lấy từ Meta', 'Cột Kết quả, mục tiêu Mua hàng'], ['Người giữ', 'Chủ shop (mẫu)']],
    // the campaign lists of the two platforms [campaign, cost, clicks, conversions]
    google: {cols: ['Chiến dịch', 'Chi phí', 'Lượt nhấp', 'Chuyển đổi'], rows: [['Tìm kiếm – Nến thơm', 380000, 240, 15], ['Tìm kiếm – Quà tặng', 260000, 170, 9]]},
    meta: {cols: ['Chiến dịch', 'Số tiền đã chi tiêu', 'Lượt nhấp vào liên kết', 'Kết quả'], rows: [['Mua hàng – Nến thơm', 300000, 260, 13], ['Mua hàng – Quà tặng', 140000, 135, 6]]},
    // the two platforms side by side [name in the report, Google Ads, Meta] and the conditions that must be the same [condition, Google Ads, Meta, used in the report]
    side: [['Chi phí', 640000, 440000], ['Lượt nhấp', 410, 395], ['Chuyển đổi (quảng cáo)', 24, 19]],
    zone: [['Múi giờ', 'GMT+7', 'GMT−8', 'GMT+7'], ['Đơn vị tiền', 'VND', 'VND', 'VND'], ['Khoảng ngày', '29/09 – 05/10', '29/09 – 05/10', '29/09 – 05/10']],
    // the sum of the two platforms against the report [metric, sum, in the report, result]
    check: [['Chi phí', '1.080.000₫', '1.080.000₫', 'Khớp'], ['Lượt nhấp', '805', '805', 'Khớp'], ['Chuyển đổi', '43', '41', 'Lệch 2']],
    // the line that opens the report
    head: {q: 'Quảng cáo tuần này tiêu bao nhiêu, mang về gì?', range: '29/09 – 05/10/2026', src: 'Google Ads, Meta', pulled: '06/10, 08:00', keeper: 'Chủ shop (mẫu)', tiles: [['Chi phí', '1.080.000₫'], ['Lượt nhấp', '805'], ['Chuyển đổi', '43']]},
    // cost beside the results [platform, cost, conversions]; the cost of every day (nghìn ₫); the four weeks [week, cost, conversions] and the week before for the small lines
    cost: [['Google Ads', 640000, 24], ['Meta', 440000, 19]],
    gDay: [88, 92, 95, 90, 101, 94, 80], mDay: [60, 62, 64, 61, 70, 66, 57],
    weeks: [['08/09 – 14/09', 1020000, 37], ['15/09 – 21/09', 960000, 36], ['22/09 – 28/09', 1080000, 40], ['29/09 – 05/10', 1080000, 43]],
    prev: {cost: 1080000, clicks: 770, conv: 40},
    // when each report is read and by whom; the change log and the line added to it
    cal: [['Báo cáo tuần', 'Thứ Hai, 09:00', 'Chủ shop (mẫu)'], ['Báo cáo tháng', 'Ngày 1 mỗi tháng', 'Chủ shop, Kế toán (mẫu)'], ['Báo cáo chiến dịch', 'Sau khi chiến dịch kết thúc', 'Người chạy QC (mẫu)']],
    decide: 'Sau mỗi lần xem, ghi lại một quyết định hoặc “chưa cần đổi”.',
    log: [['02/10', 'Tăng ngân sách ngày Google Ads', 'Chi phí Google Ads', 'Người chạy QC (mẫu)'], ['03/10', 'Tắt một quảng cáo Meta', 'Lượt nhấp Meta', 'Người chạy QC (mẫu)']],
    addLog: ['04/10', 'Đổi cách đếm chuyển đổi', 'Chuyển đổi (quảng cáo)', 'Chủ shop (mẫu)']
  },
  // The automatic weekly reports of the "Báo cáo tự động" video (kit "bav"): the board of "db" is sent every Tuesday after a check of the sources. The run of 4 weeks (3 reports x 4 weeks = 12 sends, 11 pass the check, 10 are sent) is made up.
  au: {
    name: 'Bảng tuần – Nhà Thơm (mẫu)', week: 'Tuần 29/09 – 05/10',
    // the inbox when the reports are sent by hand [sender, subject, time]; the notes of the owner
    hand: [['Quản trị (mẫu)', 'Bảng tuần 29/09 – 05/10', '11:40'], ['Quản trị (mẫu)', 'Bảng tuần (bản mới, xin lỗi số cũ)', '30 thg 9'], ['Chủ shop (mẫu)', 'Báo cáo tuần này nhé', '24 thg 9'], ['Quản trị (mẫu)', 'Bảng tuần 08/09 – 14/09', '16 thg 9']],
    ask: ['Tuần nào cũng gửi một giờ khác', 'Có tuần quên, có tuần gửi bản cũ', 'Chưa ai kiểm số trước khi gửi'],
    // the schedule [report, when, keeper, stand-in] and the dialog of Looker Studio [field, value]
    sched: [['Bảng tuần', 'Thứ Ba 08:00', 'Quản trị (mẫu)', 'Chủ shop (mẫu)'], ['Báo cáo quảng cáo', 'Thứ Ba 08:30', 'Người chạy QC (mẫu)', 'Quản trị (mẫu)'], ['Lead cần gọi lại', 'Thứ Ba 09:00', 'Quản trị (mẫu)', 'Người chạy QC (mẫu)']],
    dlg: [['Tên lịch', 'Bảng tuần – gửi sáng Thứ Ba'], ['Người nhận', 'Nhóm email Họp tuần'], ['Trang', 'Tất cả các trang'], ['Bắt đầu', '06/10/2026 · 08:00'], ['Lặp lại', 'Hằng tuần · Tùy chỉnh']],
    zone: 'Giờ theo máy người tạo lịch (GMT+7)',
    // the fixed frame of the weekly board [part, content, taken from]
    tpl: [['1. Tuần này ổn không?', '3 chỉ số chính', 'Từ điển chỉ số'], ['2. So với kỳ trước', 'Mũi tên lên, xuống', 'Cùng khoảng ngày'], ['3. Điều cần quyết', 'Một câu, một người', 'Họp tuần']],
    // the mail the receiver sees: the subject, who sends, when, the three tiles [label, value, the week before], the line at the end
    mail: {subject: '[Báo cáo tuần] Bảng tuần · 29/09 – 05/10', from: 'Báo cáo tự động (mẫu)', when: '06/10, 08:00', tiles: [['Doanh thu', '14.280.000₫', 'Tuần trước 13.160.000₫'], ['Đơn hàng', '51', 'Tuần trước 47'], ['Chi phí QC', '1.080.000₫', 'Tuần trước 1.080.000₫']], foot: 'Số tới hết 05/10. Nguồn: hệ thống đơn hàng, GA4.'},
    // the three checks before the send [check, result, if it fails]; result tones ok / warn
    check: [['Nguồn có số tới 05/10', 'Đạt', 'Hoãn gửi'], ['Kỳ đúng 29/09 – 05/10', 'Đạt', 'Sửa kỳ, chạy lại'], ['Số đơn gần đơn hàng thật', 'Có ghi chú', 'Ghi chú vào thư']],
    // the run of the functions on 29/09 (the check goes first, the last send fails) [function, start, state]
    run: [['kiemTraNguon', '29/09 07:45', 'Đã hoàn tất'], ['guiBangTuan', '29/09 08:00', 'Đã hoàn tất'], ['guiBaoCaoQC', '29/09 08:30', 'Đã hoàn tất'], ['guiLead', '29/09 09:00', 'Không thành công']],
    // the period 22/09 - 28/09: the day every source has numbers to [source, until, state]; the held report; the three ways to deal with a late source
    fresh: {period: '22/09 – 28/09', end: '28/09', rows: [['Hệ thống đơn hàng', '28/09', 'Đủ'], ['GA4', '28/09', 'Đủ'], ['Google Ads', '27/09', 'Thiếu một ngày'], ['CRM', '28/09', 'Đủ']]},
    hold: {note: 'Chưa đủ kỳ: Google Ads mới có số tới 27/09', tiles: [['Doanh thu', '13.160.000₫'], ['Đơn hàng', '47'], ['Chi phí QC', 'Chưa đủ kỳ']], wait: [['Thử lại lúc', '10:00 (mẫu)'], ['Báo cho', 'Chạy QC (mẫu)']]},
    // the people who get the reports [who, which reports, role, quarterly check]; the person changed at the check of the quarter
    rec: [['Chủ shop (mẫu)', 'Bảng tuần, Báo cáo QC', 'Chủ sở hữu', 'Khớp'], ['Quản trị (mẫu)', 'Bảng tuần, Lead cần gọi', 'Người xem', 'Khớp'], ['Kế toán (mẫu)', 'Bảng tuần', 'Người xem', 'Đã đổi người'], ['Người chạy QC (mẫu)', 'Báo cáo quảng cáo', 'Người chỉnh sửa', 'Khớp']],
    recNew: 'Kế toán mới (mẫu)',
    // the archive folder [file, when, owner, size]: the name carries the period; the send log [send, state, note, tone]; the four weeks [reports, weeks, passed the check, sent]
    arc: [['bang-tuan_29.09-05.10.pdf', '06/10/2026', 'tôi', '212 KB'], ['bang-tuan_22.09-28.09.pdf', '29/09/2026', 'tôi', '208 KB'], ['bang-tuan_15.09-21.09.pdf', '22/09/2026', 'tôi', '205 KB']],
    log: [['Bảng tuần · gửi 06/10', 'Đã gửi', 'Có ghi chú đơn GA4', 'ok'], ['Báo cáo QC · gửi 29/09', 'Hoãn', 'Google Ads về muộn', 'warn'], ['Lead · gửi 29/09', 'Lỗi gửi', 'Một địa chỉ bị trả lại', 'bad']],
    runs: {reports: 3, weeks: 4, passed: 11, sent: 10}
  },
  // The data integration of the "Nối dữ liệu" video (kit "itv"): the form of the website writes a row into the sheet "nhathom-form-lead", one step each hour fixes the phone and removes the duplicates, the CRM gets the rest. The week 29/09 - 05/10 of the weekly board "db": 70 rows read = 64 sent to the CRM (the 64 lead forms of the board) + 2 duplicates + 1 test + 2 without phone + 1 waiting. Phones are masked.
  it: {
    sheet: 'nhathom-form-lead', week: 'Tuần 29/09 – 05/10',
    // the CRM when the rows are copied by hand [name, phone, source, how it got there] and the notes of the owner
    hand: [['Nguyễn Thị Lan', '0901***234', 'Form website', 'Chép tay'], ['nguyễn t. lan', '0901 *** 234', 'form', 'Chép tay'], ['Phạm Quang Huy', '0987***651', 'Form website', 'Chép tay'], ['Đỗ Thu Hà', '—', 'Form website', 'Chép tay']],
    ask: ['Chép tay từng dòng từ bảng tính sang CRM', 'Có khách vào CRM hai lần', 'Có khách không có số điện thoại'],
    // the mapping [column of the sheet, field of the CRM, type]; row 4 before and after [field, in the sheet, in the CRM]; the rest of the card of the new customer
    map: [['Họ và tên', 'Họ tên', 'Văn bản'], ['Số điện thoại', 'Số điện thoại', 'Số điện thoại'], ['Nhu cầu', 'Nhu cầu', 'Danh sách chọn'], ['Nguồn', 'Nguồn khách', 'Danh sách chọn']],
    row4: [['Họ tên', 'nguyễn thị lan', 'Nguyễn Thị Lan'], ['Số điện thoại', '0901 *** 234', '0901***234'], ['Nguồn khách', 'form', 'Form website']],
    card: [['Nhu cầu', 'Nến thơm, quà tặng'], ['Ghi chú', 'Nhập từ nhathom-form-lead, dòng 4']],
    // the keys tried [key, remark, decision, tone]; how a phone is typed, the common form and the rule [typed, common, rule]
    keys: [['Họ tên', 'Hai người có thể trùng tên', 'Không dùng', 'warn'], ['Số điện thoại chuẩn hóa', 'Gần như mỗi người một số', 'Dùng', 'ok'], ['Email', 'Nhiều khách không điền', 'Dự phòng', 'info']],
    phone: [['0901 *** 234', '0901***234', 'Bỏ khoảng trắng'], ['+84 901 *** 234', '0901***234', 'Đổi +84 thành 0'], ['84901***234', '0901***234', 'Đổi 84 thành 0']],
    // the shop orders against GA4 by the order code: the three numbers and three codes [code, in the shop, in GA4]
    join: {tiles: [['Đơn trong cửa hàng', 51], ['Khớp với GA4', 47], ['Chưa khớp', 4]], rows: [['NT-20260930-007', 'Có', 'Có'], ['NT-20260929-004', 'Có', 'Chưa có'], ['NT-20261004-002', 'Có', 'Chưa có']]},
    // the rows of the sheet that share a phone [row, name, phone, sent at, state, tone] and the rule that decides
    dup: [[4, 'Nguyễn Thị Lan', '0901***234', '29/09 09:12', 'Giữ', 'ok'], [7, 'Nguyễn T. Lan', '0901***234', '29/09 09:15', 'Trùng', 'warn'], [8, 'Phạm Quang Huy', '0987***651', '29/09 10:02', 'Sang CRM', 'ok']],
    rule: [['Nhận ra trùng khi', 'Cùng số điện thoại đã chuẩn hóa'], ['Giữ bản', 'Gửi đến trước'], ['Bản đến sau', 'Đánh dấu Trùng, không xóa'], ['Ca nghi vấn', 'Cùng số, tên khác hẳn: chờ người duyệt'], ['Người duyệt', 'Chủ shop (mẫu)']],
    // the flow drawn on a slide: the title, the three boxes [name, line, when it runs], the two jobs of the middle one, the line for an error, the keeper
    flow: {title: 'Luồng khách từ form tới CRM · bản nháp', nodes: [['Bảng tính', 'nhathom-form-lead', 'Khi khách gửi form'], ['Bước xử lý', 'Chạy mỗi giờ', '08:00 – 21:00'], ['CRM', 'Tạo khách hàng mới', 'Sau mỗi lần chạy']], jobs: ['Chuẩn hóa số', 'Loại trùng'], onErr: 'Khi lỗi: giữ dòng lại, ghi nhật ký', keeper: 'Người giữ: Chủ shop (mẫu)'},
    // a made-up example of 06/10 (not an event of the sample week): the columns of the last run and of this run [column, last run, this run, tone] and the flow that stops [label, value]
    schema: {date: '06/10', cols: [['Số điện thoại', 'Có', 'Đổi tên thành SĐT', 'warn'], ['Họ và tên', 'Có', 'Có', 'ok'], ['Ghi chú', 'Không', 'Cột mới', 'warn']], stop: [['Trạng thái', 'Tạm dừng'], ['Lý do', 'Không thấy cột Số điện thoại'], ['Dòng đang chờ', '3 dòng, giữ nguyên trong bảng tính'], ['Báo cho', 'Chủ shop (mẫu)']]},
    // the log of the week [day, read, sent, not sent] and the rows that did not go [day, row, reason, what happened]
    days: [['29/09', 8, 7, 1], ['30/09', 11, 10, 1], ['01/10', 9, 9, 0], ['02/10', 12, 11, 1], ['03/10', 10, 9, 1], ['04/10', 11, 10, 1], ['05/10', 9, 8, 1]],
    err: [['29/09', 7, 'Trùng số điện thoại', 'Đã gộp'], ['30/09', 15, 'Thiếu số điện thoại', 'Trả cho người nhập'], ['02/10', 36, 'Dòng thử (TEST)', 'Bỏ'], ['03/10', 47, 'Trùng số điện thoại', 'Đã gộp'], ['04/10', 58, 'Thiếu số điện thoại', 'Trả cho người nhập'], ['05/10', 69, 'Nghi trùng', 'Chờ người duyệt']],
    total: {read: 70, sent: 64, dup: 2, test: 1, nophone: 2, wait: 1}
  },
  // The CRM of the "CRM" video (kit "khv"): the customers of the week 29/09 - 05/10 are the 64 lead forms of the weekly board "db", held in five stages and shared between four people. Phones are masked, no e-mail is shown (an e-mail is only a spare key).
  cm: {
    name: 'CRM Nhà Thơm (mẫu)', week: 'Tuần 29/09 – 05/10',
    // the owner's notes, and the same customer in three places [place, name as written there, what it says]
    ask: ['Khách nhắn Zalo, để form, gọi điện: ba nơi', 'Không biết ai đang theo khách nào', 'Khách hỏi giá rồi im, không ai nhắc'],
    scatter: [['Zalo', 'Lan Nguyễn', 'Chị cho em hỏi nến thơm làm quà'], ['Bảng tính form', 'Nguyễn Thị Lan', '0901***234 · nến thơm, quà tặng'], ['Sổ tay', 'Chị Lan nến', 'gọi lại thứ Tư']],
    // the fields on the first day [name, type, required, kept]
    fields: [['Họ tên', 'Văn bản', 1, 1], ['Số điện thoại', 'Số điện thoại', 1, 1], ['Nguồn khách', 'Danh sách chọn', 1, 1], ['Nhu cầu', 'Danh sách chọn', 0, 1], ['Người phụ trách', 'Người dùng', 1, 1], ['Giai đoạn', 'Danh sách chọn', 0, 1], ['Bước tiếp theo', 'Ngày và ghi chú', 0, 1],
      ['Ngày sinh', 'Ngày', 0, 0], ['Facebook', 'Liên kết', 0, 0], ['Công ty', 'Văn bản', 0, 0], ['Chức vụ', 'Văn bản', 0, 0], ['Địa chỉ nhà', 'Văn bản', 0, 0], ['Sở thích', 'Văn bản', 0, 0], ['Số fax', 'Số điện thoại', 0, 0], ['Trang cá nhân', 'Liên kết', 0, 0]],
    // the new field "Nguồn khách": a list with its values
    source: {name: 'Nguồn khách', type: 'Danh sách chọn', values: ['Form website', 'Zalo', 'Điện thoại', 'Cửa hàng', 'Giới thiệu']},
    // the five stages [name, customers this week, tone] and the board with a few cards [stage, [[name, source, owner, due]]]
    stages: [['Mới', 9, 'info'], ['Đã liên hệ', 21, 'info'], ['Báo giá', 17, 'warn'], ['Chốt', 11, 'ok'], ['Mất', 6, 'bad']],
    board: [['Mới', [['Võ Thanh Trúc', 'Form website', 'Tư vấn B (mẫu)', '06/10'], ['Hoàng Minh Tuấn', 'Form website', 'Tư vấn B (mẫu)', '05/10'], ['Đặng Khánh Linh', 'Form website', 'Tư vấn A (mẫu)', '06/10']]],
      ['Đã liên hệ', [['Trần Mai Anh', 'Form website', 'Tư vấn A (mẫu)', '04/10'], ['Lê Hữu Phước', 'Form website', 'Thu ngân (mẫu)', '02/10']]],
      ['Báo giá', [['Nguyễn Thị Lan', 'Form website', 'Tư vấn A (mẫu)', '06/10'], ['Phạm Quang Huy', 'Form website', 'Tư vấn B (mẫu)', '06/10']]],
      ['Chốt', [['Lê Bảo Ngọc', 'Form website', 'Chủ shop (mẫu)', '—']]],
      ['Mất', [['Bùi Gia Hân', 'Form website', 'Tư vấn A (mẫu)', '—']]]],
    // when a customer may move on [from, to, the condition, what must be filled in]
    moves: [['Mới', 'Đã liên hệ', 'Đã gọi hoặc nhắn lần đầu', 'Giờ liên hệ'], ['Đã liên hệ', 'Báo giá', 'Đã gửi báo giá cho khách', 'File báo giá'], ['Báo giá', 'Chốt', 'Khách xác nhận đặt', 'Giá trị đơn'], ['Bất kỳ', 'Mất', 'Khách dừng hoặc chọn nơi khác', 'Lý do mất']],
    // who takes which customer [need, owner, stand-in] and the line for a customer nobody took
    owners: [['Nến thơm, quà tặng', 'Tư vấn A (mẫu)', 'Tư vấn B (mẫu)'], ['Workshop làm nến', 'Tư vấn B (mẫu)', 'Tư vấn A (mẫu)'], ['Quà tặng doanh nghiệp', 'Chủ shop (mẫu)', 'Tư vấn A (mẫu)'], ['Mua tại cửa hàng', 'Thu ngân (mẫu)', 'Chủ shop (mẫu)']],
    remind: 'Quá 30 phút chưa ai nhận: nhắc Chủ shop (mẫu)',
    // the record of one customer: the fields and the timeline [when, what]
    card: {name: 'Nguyễn Thị Lan', phone: '0901***234', email: 'Chưa có', fields: [['Nguồn khách', 'Form website'], ['Nhu cầu', 'Nến thơm, quà tặng'], ['Người phụ trách', 'Tư vấn A (mẫu)'], ['Giai đoạn', 'Báo giá'], ['Bước tiếp theo', 'Gọi hỏi quyết định · 06/10']],
      line: [['29/09 09:12', 'Khách gửi form trên website'], ['29/09 09:20', 'Giao cho Tư vấn A (mẫu)'], ['29/09 09:41', 'Gọi lần đầu, khách cần tư vấn quà tặng'], ['29/09 11:05', 'Gửi báo giá, chuyển sang Báo giá']]},
    // the open tasks [due, customer, what to do, who, state, tone]; four of them are late
    tasks: [['06/10', 'Nguyễn Thị Lan', 'Gọi hỏi quyết định báo giá', 'Tư vấn A (mẫu)', 'Hôm nay', 'info'], ['06/10', 'Phạm Quang Huy', 'Gửi lại mẫu quà tặng', 'Tư vấn B (mẫu)', 'Hôm nay', 'info'], ['05/10', 'Võ Thanh Trúc', 'Gọi lần đầu', 'Tư vấn B (mẫu)', 'Quá hạn', 'bad'], ['04/10', 'Trần Mai Anh', 'Gửi báo giá', 'Tư vấn A (mẫu)', 'Quá hạn', 'bad'], ['03/10', 'Hoàng Minh Tuấn', 'Nhắn lại về workshop', 'Tư vấn B (mẫu)', 'Quá hạn', 'bad'], ['02/10', 'Lê Hữu Phước', 'Gọi xác nhận lịch', 'Thu ngân (mẫu)', 'Quá hạn', 'bad']],
    // customers found twice in the whole list, old record first [name, phone, [[name as written, source, created]]]
    dup: [['Phạm Quang Huy', '0987***651', [['Huy Phạm', 'Zalo', '14/08'], ['Phạm Quang Huy', 'Form website', '29/09']]], ['Trần Mai Anh', '0933***018', [['Mai Anh Trần', 'Cửa hàng', '22/08'], ['Trần Mai Anh', 'Form website', '30/09']]], ['Võ Thanh Trúc', '0912***470', [['Trúc Võ', 'Zalo', '05/09'], ['Võ Thanh Trúc', 'Form website', '01/10']]]],
    // the merge of the first pair [field, old record, new record, kept] and who approves
    merge: {rows: [['Họ tên', 'Huy Phạm', 'Phạm Quang Huy', 'Phạm Quang Huy'], ['Số điện thoại', '0987***651', '0987***651', '0987***651'], ['Nguồn khách', 'Zalo', 'Form website', 'Zalo (đến trước)'], ['Ghi chú', 'Hỏi mẫu quà tặng', 'Nhu cầu: quà tặng', 'Giữ cả hai ghi chú'], ['Người phụ trách', 'Tư vấn B (mẫu)', 'Tư vấn B (mẫu)', 'Tư vấn B (mẫu)']], by: 'Chủ shop (mẫu)', keep: 'Lịch sử của cả hai bản được giữ lại'},
    // the ways in [name, state, remark, tone] and the test customer
    connect: [['Form website', 'Đã nối', '64 khách tuần này', 'ok'], ['Bảng tính nhathom-form-lead', 'Đã nối', 'Cập nhật mỗi giờ', 'ok'], ['Zalo OA', 'Đang thử', 'Mới có khách mẫu', 'warn'], ['Cuộc gọi đến', 'Chưa nối', 'Ghi tay vào CRM', 'muted']],
    test: 'Khách mẫu (xóa sau khi thử)',
    // the report of the week: the care measures [what, done, of], the late tasks, the load of each person, the reasons for a lost customer
    care: [['Có người phụ trách trong ngày', 60, 64], ['Có bước tiếp theo', 55, 64]], late: 4,
    load: [['Tư vấn A (mẫu)', 27], ['Tư vấn B (mẫu)', 23], ['Chủ shop (mẫu)', 8], ['Thu ngân (mẫu)', 6]],
    lost: [['Giá cao hơn dự kiến', 2], ['Chưa cần nữa', 2], ['Không liên lạc được', 1], ['Chọn nơi khác', 1]]
  },
  // The behaviour analysis of the "Phân tích hành vi khách hàng" video (kit "bhv"): the funnel of the base figures split by device and by new / returning visitors, the paths after a step, and the tests that follow. The sums equal DA_SAMPLE.funnel / devices / ga.
  bh: {
    ask: ['7.420 người vào, 179 mua', 'Khách rời ở đâu? Chưa ai biết', 'Mỗi người một ý để sửa'],
    opinions: [['Chủ shop (mẫu)', 'Đổi màu nút mua'], ['Người chạy QC (mẫu)', 'Đổi ảnh bìa'], ['Kế toán (mẫu)', 'Giảm giá thêm']],
    // the five steps [event, name for the owner]
    steps: [['Người dùng', 'Vào website'], ['view_item', 'Xem sản phẩm'], ['add_to_cart', 'Thêm vào giỏ'], ['begin_checkout', 'Bắt đầu thanh toán'], ['purchase', 'Mua hàng']],
    // by device [name, users, view_item, add_to_cart, begin_checkout, purchase]
    dev: [['Điện thoại', 5210, 2410, 410, 170, 103], ['Máy tính', 2050, 1050, 310, 150, 72], ['Máy tính bảng', 160, 100, 20, 10, 4]],
    // new and returning visitors [name, users, purchases]
    seg: [['Khách mới', 5980, 118], ['Khách quay lại', 1440, 61]],
    // where people go after a step [step, people, [[next, people]]]
    path: [['view_item', 3560, [['add_to_cart', 740], ['scroll', 1430], ['click_contact', 320], ['Thoát', 1070]]], ['add_to_cart', 740, [['begin_checkout', 330], ['view_item', 190], ['Thoát', 220]]], ['begin_checkout', 330, [['purchase', 179], ['Thoát', 151]]]],
    // what we see and what we guess [kind, text]
    see: [['Quan sát', 'Bước view_item sang add_to_cart có ít người đi tiếp nhất.'], ['Quan sát', 'Trên điện thoại, thêm vào giỏ thấp hơn trên máy tính.'], ['Quan sát', 'Khách quay lại mua nhiều hơn khách mới.'], ['Giả thuyết', 'Nút Thêm vào giỏ nằm dưới màn hình đầu trên điện thoại.'], ['Giả thuyết', 'Phí giao hiện ra muộn nên khách dừng ở bước thanh toán.'], ['Giả thuyết', 'Khách mới chưa đủ thông tin để tin cửa hàng.']],
    // the hypotheses [no, hypothesis, what we see, how to test, what would prove it wrong, who]
    hypo: [['H1', 'Nút Thêm vào giỏ nằm dưới màn hình đầu trên điện thoại', 'Thêm vào giỏ: điện thoại thấp hơn máy tính', 'Đưa nút lên sát giá, chỉ trên điện thoại', 'Tỉ lệ thêm vào giỏ trên điện thoại không đổi', 'Người chạy QC (mẫu)'], ['H2', 'Phí giao hiện ra muộn', 'Nhiều người dừng sau khi bắt đầu thanh toán', 'Hiện phí giao ngay dưới giá', 'Tỉ lệ hoàn tất thanh toán không đổi', 'Chủ shop (mẫu)'], ['H3', 'Khách mới chưa đủ thông tin để tin', 'Khách mới mua ít hơn khách quay lại', 'Thêm mục đổi trả và hỏi đáp dưới giá', 'Khách mới vẫn thoát ở trang sản phẩm', 'Quản trị (mẫu)']],
    // the plan over six weeks [week label…] and the rounds [name, hypothesis, [[from week, weeks, tone, text]]]
    weeks: ['06/10', '13/10', '20/10', '27/10', '03/11', '10/11'],
    rounds: [['Vòng 1 · Nút Thêm vào giỏ', 'H1', [[0, 2, 'info', 'Chạy thử'], [2, 1, 'warn', 'Đọc kết quả']]], ['Vòng 2 · Phí giao hiện sớm', 'H2', [[2, 2, 'info', 'Chạy thử'], [4, 1, 'warn', 'Đọc kết quả']]], ['Vòng 3 · Hỏi đáp dưới giá', 'H3', [[3, 2, 'info', 'Chạy thử'], [5, 1, 'warn', 'Đọc kết quả']]]],
    // the card of the first test [what, text]
    card: [['Giả thuyết', 'Nút Thêm vào giỏ nằm dưới màn hình đầu trên điện thoại'], ['Thay đổi', 'Đưa nút lên sát giá, chỉ trên điện thoại'], ['Đo bằng', 'Tỉ lệ thêm vào giỏ trên điện thoại'], ['Chạy', '06/10 – 20/10'], ['Chia khách', 'Một nửa thấy bản cũ, một nửa thấy bản mới'], ['Coi là sai nếu', 'Tỉ lệ thêm vào giỏ không đổi'], ['Người giữ', 'Người chạy QC (mẫu)']],
    // the log of the rounds [round, change, what we saw, state, tone]
    log: [['Vòng 0', 'Đổi màu nút mua', 'Không thấy khác biệt', 'Bỏ', 'muted'], ['Vòng 1', 'Nút lên sát giá', 'Đang chạy, chưa có kết quả', 'Đang chạy', 'info'], ['Vòng 2', 'Phí giao hiện sớm', 'Chưa bắt đầu', 'Chờ', 'muted']]
  },
  // The overview of the group (kit "dov"): the three situations [what the owner says, the services that answer], what each one shows, and the twelve services in four groups of work (number = order of the group page).
  ov: {
    sit: [['Hai nơi báo hai số đơn', 'Google Analytics 4 · Conversion Tracking'], ['Báo cáo tuần làm tay, gửi muộn', 'Dashboard · Báo cáo tự động'], ['Khách để lại số, chưa ai gọi lại', 'CRM · Data Integration']],
    // 1. the same week told by two places [place, orders]; 2. the weekly report [week, state, tone]; 3. customers waiting for a call [name, phone]
    two: [['Cửa hàng', 51], ['GA4', 47]],
    late: [['15/09 – 21/09', 'Gửi đúng hạn', 'ok'], ['22/09 – 28/09', 'Gửi muộn một ngày', 'warn'], ['29/09 – 05/10', 'Chưa ai gửi', 'bad']],
    call: [['Nguyễn Thị Lan', '0901***234'], ['Phạm Quang Huy', '0987***651'], ['Võ Thanh Trúc', '0912***470']],
    stages: [
      ['Đo lường trên website', [['01', 'Google Analytics 4', 'Chọn sự kiện cần đo và đọc báo cáo.'], ['02', 'Google Tag Manager', 'Quản lý thẻ đo ở một nơi, có bản nháp.'], ['03', 'Server-side Tracking', 'Kiểm soát dữ liệu gửi sang nền tảng quảng cáo.']]],
      ['Đo quảng cáo và đọc số cho đúng', [['04', 'Conversion Tracking', 'Số chuyển đổi khớp với đơn và form thật.'], ['05', 'Ads Tracking', 'Đặt tên chiến dịch thống nhất để biết khách đến từ đâu.'], ['06', 'Ads Reporting', 'Đọc số Google Ads và Meta cùng một thước.']]],
      ['Bảng số và báo cáo', [['07', 'Looker Studio', 'Báo cáo có cấu trúc, đọc từ trên xuống.'], ['08', 'Dashboard', 'Mỗi chỉ số một định nghĩa, một người giữ.'], ['09', 'Báo cáo tự động', 'Báo cáo tuần tự gửi đúng hạn, có người nhận.']]],
      ['Dữ liệu khách hàng', [['10', 'CRM', 'Mỗi khách một hồ sơ, có người phụ trách.'], ['11', 'Data Integration', 'Nối dữ liệu các nơi, loại trùng theo quy tắc.'], ['12', 'Phân tích hành vi khách hàng', 'Khách dừng ở bước nào, thử sửa gì trước.']]]
    ]
  },
  // @da-more
};

/* ---------- formats: 1.234.567 ₫ · 3,49% · 12/09/2026 · 0901 234 501 ---------- */
/* ---------- Website & Landing Page: the pages of the made-up shop and the numbers behind the videos of the group (illustrations; the identities are checked) ----------
   The figures mirror scripts/web-atlas (landing page, corporate site, shop, WordPress, custom build ...): one sample campaign, one sample period. They explain how to read the screens, they are not results. */
export const pc1 = (a, b) => (Math.round(a / b * 1000) / 10).toFixed(1).replace('.', ',') + '%';
export const dot3 = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
export const WEB_SAMPLE = {
  // the landing page of the campaign "Nến thơm quà tân gia": Google ad -> nhathom.example/qua-tan-gia
  lp: {
    page: 'nhathom.example/qua-tan-gia', thanksUrl: 'nhathom.example/qua-tan-gia/cam-on',
    ad: {name: 'Nhà Thơm (mẫu)', url: 'nhathom.example/qua-tan-gia', title: 'Nến thơm quà tân gia | Gói quà miễn phí | Nhà Thơm (mẫu)', desc: 'Hộp 3 nến sáp đậu nành, thiệp viết tay, giao trong ngày nội thành. Nhận tư vấn chọn hộp quà.'},
    kicker: 'Quà tân gia · ưu đãi tháng 10 (mẫu)', h1: 'Nến thơm làm quà tân gia, gói quà miễn phí', sub: 'Hộp 3 nến sáp đậu nành, thiệp viết tay, giao trong ngày nội thành.',
    cta: 'Nhận tư vấn chọn hộp quà', cta2: 'Xem 6 mùi hương', fine: 'Ưu đãi gói quà áp dụng cho đơn từ 2 hộp, đến hết 31/10 (mẫu).',
    menu: ['Sản phẩm', 'Nến thơm', 'Tinh dầu', 'Quà tặng', 'Workshop', 'Blog', 'Về chúng tôi', 'Liên hệ'], slide: 'Bộ sưu tập thu đông',
    // the promise of each ad group against the title of the page it leads to: [group, promise, title, state]
    match: [['Quà tân gia', 'Gói quà miễn phí', 'Nến thơm làm quà tân gia', 'Khớp'], ['Quà tặng doanh nghiệp', 'Khắc tên, từ 20 hộp', 'Quà tặng nến thơm cho doanh nghiệp', 'Khớp'],
      ['Nến thơm phòng ngủ', 'Mùi dịu cho phòng ngủ', 'Bộ sưu tập thu đông (trang chủ)', 'Lệch'], ['Workshop làm nến', 'Học làm nến thứ Bảy', 'Workshop làm nến (chưa có lịch)', 'Thiếu lịch']],
    fixTitle: 'Nến thơm phòng ngủ, mùi dịu',
    wire: [['Tiêu đề khớp quảng cáo', 'Cùng câu chữ, ảnh đúng món, một nút chính'], ['Ba lợi ích', 'Nói bằng việc khách được, không liệt kê tính năng'], ['Bằng chứng', 'Đánh giá có nguồn, ảnh thật, chính sách đổi trả'],
      ['Một form', 'Họ tên, số điện thoại, một câu về nhu cầu'], ['Nút lặp lại và điều kiện', 'Cuối trang có lại nút chính và điều kiện ưu đãi']],
    benefits: [['box', 'Gói quà miễn phí', 'Hộp, ruy băng và thiệp viết tay.'], ['truck', 'Giao trong ngày nội thành', 'Đặt trước 15:00 (mẫu).'], ['repeat', 'Đổi mùi trong 7 ngày', 'Nếu mùi chưa hợp người nhận.']],
    rating: {avg: '4,8', n: 126, bars: [82, 14, 3, 1, 0]},
    reviews: [['Minh Anh, Quận 7', 'Hộp quà gọn, thiệp viết tay đẹp. Người nhận rất thích mùi oải hương.', '12/09/2026 · đánh giá trên Google (mẫu)'],
      ['Thu Trang, Thủ Đức', 'Giao đúng hẹn, nến cháy đều. Đổi mùi cho mẹ cũng dễ.', '28/09/2026 · tin nhắn Zalo, đã xin phép đăng (mẫu)']],
    proofSrc: 'Mỗi đánh giá ghi nguồn và ngày. Đánh giá trích từ tin nhắn có sự đồng ý của khách.',
    terms: [['box', 'Gói quà', 'Miễn phí cho đơn từ 2 hộp, đến hết 31/10 (mẫu)'], ['repeat', 'Đổi trả', 'Đổi mùi trong 7 ngày nếu chưa dùng, còn nguyên hộp'], ['truck', 'Giao hàng', 'Nội thành trong ngày nếu đặt trước 15:00 (mẫu)']],
    form: {title: 'Để lại số điện thoại, Nhà Thơm gọi tư vấn chọn hộp', name: 'Nguyễn Văn An', phone: '0900 000 000', partial: '0900 000', err: 'Số điện thoại cần 10 chữ số.', btn: 'Nhận tư vấn', busy: 'Đang gửi…', done: 'Đã nhận yêu cầu'},
    thanks: {h: 'Đã nhận yêu cầu của bạn', p: 'Nhà Thơm (mẫu) sẽ gọi lại trong giờ làm việc để tư vấn chọn hộp quà.',
      steps: [['Nhân viên gọi lại', 'Hỏi dịp tặng, người nhận và số hộp.'], ['Gửi gợi ý hộp quà', 'Qua Zalo hoặc email, kèm ảnh thật.'], ['Chốt đơn', 'Bạn xem lại điều kiện rồi mới thanh toán.']], call: 'Cần gấp? Gọi 0900 000 000 (số mẫu)'},
    // the tag assistant: the events of the page, the last one is the lead
    events: ['Container Loaded', 'Page View', 'DOM Ready', 'Window Loaded', 'form_start', 'generate_lead'],
    tags: {fired: [['GA4 – sự kiện generate_lead', 'Thẻ Google Analytics: Sự kiện GA4']], idle: [['GA4 – cấu hình', 'Đã kích hoạt ở sự kiện 1'], ['Quảng cáo – chuyển đổi lead', 'Điều kiện chưa khớp ở sự kiện này']]},
    // the funnel of the campaign: [step, count, share of the step before, how it is measured]
    funnel: [['Vào trang', 1842, 'Analytics: phiên'], ['Bắt đầu điền form', 612, 'form_start'], ['Bấm gửi', 188, 'form_submit'], ['Gửi thành công', 126, 'generate_lead'], ['Đã liên hệ được', 118, 'Trạng thái trong danh sách khách'],
      ['Ra đơn', 31, 'Đơn hàng ghi nhận trong cửa hàng']].map(([s, n, how], i, a) => [s, dot3(n), i ? pc1(n, a[i - 1][1]) : '—', how]),
    counts: {visit: 1842, start: 612, submit: 188, lead: 126, reached: 118, order: 31},
    // the landing-page report of Analytics: [page, sessions, engaged share, key events]
    ga: [['/qua-tan-gia', '1.842', '71,3%', 126], ['/qua-tang-doanh-nghiep', '960', '64,2%', 58], ['/', '2.410', '58,7%', 41], ['/workshop', '530', '66,0%', 19], ['/nen-thom', '1.320', '61,8%', 37]],
    crm: [['05/10', 'Nguyễn Văn An', 'google / cpc', 'Hà Trang', 'Mới'], ['04/10', 'Trần Thu Hà', 'google / cpc', 'Hà Trang', 'Đã gọi'], ['04/10', 'Lê Quốc Bảo', 'zalo / ads', 'Minh Khoa', 'Đã gợi ý'],
      ['03/10', 'Phạm Mai', '(trực tiếp)', 'Minh Khoa', 'Hẹn gọi lại'], ['02/10', 'Đỗ Thanh', 'google / cpc', 'Hà Trang', 'Không gọi được']],
    notice: {from: 'Form Nhà Thơm', subject: 'Khách mới: quà tân gia · 0900 000 xxx (mẫu)', rows: [['Nhu cầu', 'Quà tân gia, khoảng 3 hộp'], ['Nguồn', 'google / cpc · chiến dịch qua-tan-gia']]},
    // the A/B test of the headline: both versions, the day it stands at, the day it is read
    ab: {name: 'Thử nghiệm: tiêu đề của /qua-tan-gia', day: 9, days: 14, a: {t: 'Nến thơm làm quà tân gia, gói quà miễn phí', s: 1204, l: 79}, b: {t: 'Hộp 3 nến thơm và thiệp viết tay cho nhà mới', s: 1188, l: 91}},
    // the days of the test: [day, A leads, A sessions, B leads, B sessions, how to read it]
    read: [['Ngày 3', 31, 534, 41, 513, 'Còn ít dữ liệu'], ['Ngày 6', 55, 873, 62, 861, 'Chênh lệch thu hẹp'], ['Ngày 9', 79, 1204, 91, 1188, 'Chưa đến hạn']]
  },
  // the company site of the made-up firm (candles and scents for businesses): the service page "Website doanh nghiệp" -> the pages, the tree, the menu, one service, one project, the proof, the contact, the report
  corp: {
    url: 'nhathom.example', nav: ['Trang chủ', 'Dịch vụ', 'Dự án', 'Về chúng tôi', 'Liên hệ'],
    // the old home page: a long menu, a welcome slide, old news, no address
    old: {menu: ['Giới thiệu', 'Sản phẩm', 'Khuyến mãi', 'Tin tức', 'Tuyển dụng', 'Hỏi đáp', 'Liên hệ'], slide: 'Chào mừng đến với Nhà Thơm', sub: 'Nơi mang hương thơm đến mọi nhà',
      news: [['18/06/2024', 'Nhà Thơm tham gia hội chợ quà tặng (mẫu)'], ['02/03/2024', 'Cách bảo quản nến thơm đúng cách (mẫu)'], ['20/12/2023', 'Khuyến mãi cuối năm (mẫu)']],
      asks: ['Công ty này làm gì?', 'Có phải công ty thật không?', 'Gọi cho ai, ở đâu?']},
    // the page list: [page, what the visitor asks, main content, writer, keep?]
    pages: [['Trang chủ', 'Công ty này làm gì?', 'Lời hứa, ba dịch vụ, khách hàng', 'Chủ cửa hàng', 'Giữ'], ['Quà tặng doanh nghiệp', 'Họ làm quà cho công ty thế nào?', 'Ai dùng, nhận gì, quy trình', 'Minh Khoa', 'Giữ'],
      ['Dự án', 'Đã làm cho ai, ra sao?', 'Ba dự án có ảnh và lời khách', 'Hà Trang', 'Giữ'], ['Về chúng tôi', 'Công ty này có thật không?', 'Câu chuyện, đội ngũ', 'Chủ cửa hàng', 'Giữ'],
      ['Liên hệ', 'Làm sao để gặp họ?', 'Form, điện thoại, Zalo, địa chỉ', 'Hà Trang', 'Giữ'], ['Tin tức (trang cũ)', 'Chưa rõ ai cần đọc', 'Bài đăng thỉnh thoảng', 'Chưa có', 'Xem lại']],
    legalAdd: 'Câu chuyện, đội ngũ, pháp lý', merge: 'Gộp vào Dự án',
    // the page tree: [name, path, children]
    tree: {root: ['Trang chủ', '/'], cols: [['Dịch vụ', '/dich-vu', ['Quà tặng doanh nghiệp', 'Workshop làm nến', 'Hương thơm cho không gian']], ['Dự án', '/du-an', ['Quà tri ân Sao Mai', 'Workshop Lục Bình', 'Hương thơm sảnh khách sạn']],
      ['Về chúng tôi', '/ve-chung-toi', ['Câu chuyện', 'Đội ngũ']], ['Liên hệ', '/lien-he', ['Gửi yêu cầu', 'Cảm ơn']]], foot: ['Chính sách bảo mật', 'Điều khoản']},
    home: {k: 'Quà tặng và hương thơm cho doanh nghiệp', h: 'Quà tặng nến thơm cho đội nhóm và đối tác', p: 'Hộp nến sáp đậu nành khắc tên công ty, lớp làm nến cho đội nhóm và hương thơm cho văn phòng, cửa hàng.',
      btn: 'Nhận tư vấn cho doanh nghiệp', btn2: 'Xem ba dịch vụ', strip: 'Một số khách hàng (tên mẫu)', clients: ['Sao Mai', 'Lục Bình', 'An Phát', 'Hoa Sen']},
    services: [['box', 'Quà tặng doanh nghiệp', 'Hộp nến khắc tên công ty, giao theo lô.'], ['people', 'Workshop làm nến', 'Lớp làm nến cho đội nhóm, tại văn phòng hoặc xưởng.'], ['home', 'Hương thơm cho không gian', 'Nến và tinh dầu cho sảnh, phòng họp, cửa hàng.']],
    sub: [['box', 'Quà tặng doanh nghiệp', 'Hộp nến khắc tên công ty'], ['people', 'Workshop làm nến', 'Cho đội nhóm'], ['home', 'Hương thơm cho không gian', 'Văn phòng, cửa hàng']],
    phoneMenu: ['Dịch vụ', 'Dự án', 'Về chúng tôi', 'Liên hệ'],
    service: {path: 'nhathom.example/dich-vu/qua-tang-doanh-nghiep', crumb: ['Trang chủ', 'Dịch vụ', 'Quà tặng doanh nghiệp'], h: 'Quà tặng nến thơm cho doanh nghiệp', p: 'Hộp nến sáp đậu nành khắc tên công ty, giao theo lô cho nhân viên và đối tác.',
      who: ['Phòng nhân sự tặng nhân viên dịp cuối năm', 'Bộ phận kinh doanh tặng đối tác, khách hàng', 'Ban tổ chức sự kiện cần quà cho khách mời'], get: ['Hộp nến và thiệp in tên công ty', 'Bản in thử để duyệt trước khi làm cả lô', 'Giao một địa chỉ hoặc nhiều chi nhánh'],
      steps: [['Trao đổi nhu cầu', 'Số lượng, dịp tặng.'], ['Chọn mẫu, khắc tên', 'Duyệt bản in thử.'], ['Sản xuất, kiểm tra', 'Kiểm từng hộp.'], ['Giao theo lịch', 'Một hoặc nhiều nơi.']],
      ask: ['Cần báo giá cho đơn của công ty?', 'Gửi số lượng và dịp tặng, Nhà Thơm phản hồi trong giờ làm việc.'], btn: 'Nhận báo giá', chips: ['Nhân sự', 'Kinh doanh', 'Sự kiện']},
    project: {path: 'nhathom.example/du-an/qua-tri-an-sao-mai', crumb: ['Trang chủ', 'Dự án', 'Quà tri ân Sao Mai'], h: 'Quà tri ân 120 nhân viên cho công ty Sao Mai (mẫu)',
      meta: [['Khách hàng', 'Công ty Sao Mai (tên mẫu)'], ['Dịch vụ', 'Quà tặng doanh nghiệp'], ['Thời gian', 'Tháng 9/2026'], ['Số lượng', '120 hộp (số mẫu)']],
      did: ['Khắc tên công ty trên 120 hộp và thiệp, duyệt bản in thử.', 'Giao thành hai đợt cho văn phòng Quận 1 và Thủ Đức.', 'Gửi ảnh từng đợt để người phụ trách kiểm đếm.'],
      quote: 'Hộp đến đủ số lượng, tên khắc đúng. Bên mình chỉ cần kiểm đếm.', who: 'Chị Lan, phòng nhân sự Sao Mai (tên mẫu) · đã đồng ý cho đăng, 30/09/2026'},
    about: {path: 'nhathom.example/ve-chung-toi', crumb: ['Trang chủ', 'Về chúng tôi'], h: 'Xưởng nến nhỏ ở TP. HCM, làm nến cho doanh nghiệp', p: 'Nhà Thơm bắt đầu từ một bếp nấu sáp. Hôm nay xưởng nhận đơn quà tặng, lớp làm nến và hương thơm cho không gian của doanh nghiệp.',
      facts: [['2019', 'Thành lập (số mẫu)'], ['12', 'Thành viên (số mẫu)'], ['40', 'Doanh nghiệp đã phục vụ (số mẫu)']],
      team: [['H', 'Hà Trang (tên mẫu)', 'Chăm sóc khách hàng'], ['K', 'Minh Khoa (tên mẫu)', 'Phụ trách đơn doanh nghiệp'], ['L', 'Lan Hương (tên mẫu)', 'Pha hương, kiểm tra chất lượng']],
      legal: ['Công ty TNHH Nhà Thơm (mẫu)', 'Mã số thuế 0000000000 (số mẫu) · 123 Đường Mẫu, Quận 1, TP. HCM (địa chỉ mẫu)']},
    contact: {path: 'nhathom.example/lien-he', crumb: ['Trang chủ', 'Liên hệ'], h: 'Gửi yêu cầu cho Nhà Thơm', name: 'Nguyễn Văn An', phone: '0900 000 000', interest: 'Quà tặng doanh nghiệp', done: 'Đã nhận yêu cầu, Nhà Thơm sẽ gọi lại trong giờ làm việc (mẫu).',
      info: [['phone', '0900 000 000 (số mẫu)', 'Thứ Hai đến thứ Bảy, 8:30 đến 17:30 (mẫu)'], ['chat', 'Zalo Nhà Thơm (mẫu)', 'Nhắn tin để gửi ảnh mẫu'], ['mail', 'lienhe@nhathom.example', 'Phản hồi trong giờ làm việc'], ['pin', '123 Đường Mẫu, Quận 1, TP. HCM (địa chỉ mẫu)', '']]},
    // the pages report of Analytics: [path, views, engaged time, key events]; the views add up to the total, the key events (generate_lead) to 96
    ga: {total: 7060, users: 4870, time: '52 giây', key: 96, rows: [['/', 3180, '0 ph 38 s', 8], ['/dich-vu/qua-tang-doanh-nghiep', 1420, '1 ph 12 s', 24], ['/dich-vu/workshop-lam-nen', 640, '0 ph 55 s', 9],
      ['/du-an/qua-tri-an-sao-mai', 410, '1 ph 48 s', 7], ['/ve-chung-toi', 520, '0 ph 41 s', 2], ['/lien-he', 890, '1 ph 05 s', 46]]},
    editor: {url: 'nhathom.example/wp-admin/post.php?post=24&action=edit', status: 'Đã xuất bản', path: '/dich-vu/qua-tang-doanh-nghiep', lock: 'Bố cục và phông chữ chỉ quản trị viên được sửa', revs: 6,
      blocks: [['Tiêu đề', 'Quà tặng nến thơm cho doanh nghiệp'], ['Đoạn văn', 'Hộp nến sáp đậu nành khắc tên công ty, giao theo lô cho nhân viên và đối tác.'], ['Hình ảnh', 'Hộp nến và thiệp in tên công ty (ảnh tại xưởng)'], ['Nút', 'Nhận báo giá']],
      newTitle: 'Quà tặng nến thơm cho doanh nghiệp, giao theo lô',
      history: [['05/10 14:05', 'Hà Trang', 'Sửa tiêu đề'], ['03/10 09:20', 'Minh Khoa', 'Thêm bước giao hàng'], ['28/09 16:40', 'ONMATE', 'Dựng trang']]}
  },
  // the online shop (Website bán hàng): the figures equal the ones of scripts/web-atlas/*-shop.mjs; money is in dong, the screens print it with dot3 + "₫"
  shop: {
    url: 'nhathom.example/cua-hang', nav: ['Nến thơm', 'Tinh dầu', 'Quà tặng', 'Phụ kiện'], fee: 25000, id: 'DH-20931',
    // the old order page: it asks for an account first, shows the fee only at the last step and does not say how to pay
    old: {url: 'nhathom.example/dat-hang', steps: ['Tài khoản', 'Giao hàng', 'Thanh toán', 'Xác nhận'], h: 'Tạo tài khoản để tiếp tục', fields: ['Email', 'Mật khẩu', 'Nhập lại mật khẩu'], btn: 'Tạo tài khoản và tiếp tục',
      sum: [['Nến Gỗ đàn hương · 180 g × 1', '189.000₫'], ['Phí giao hàng', 'Tính ở bước 4'], ['Thanh toán', 'Chọn ở bước 3']],
      asks: ['Phí giao bao nhiêu?', 'Sao phải tạo tài khoản mới mua được?', 'Trả tiền bằng cách nào?']},
    // the category: facets [group, [[name, count]]]; items [name, price, hue, sold out?] (the one above 200.000₫ leaves with the filter)
    cat: {url: 'nhathom.example/cua-hang/nen-thom', crumb: ['Trang chủ', 'Cửa hàng', 'Nến thơm'], h: 'Nến thơm', total: 21, sort: 'Sắp xếp: Bán chạy',
      facets: [['Mùi hương', [['Gỗ', 8], ['Hoa', 6], ['Trái cây', 4], ['Trà', 3]]], ['Khoảng giá', [['Dưới 200.000₫', 17], ['Trên 200.000₫', 4]]]], stockOnly: 'Còn hàng', chip: 'Giá dưới 200.000₫ ×', clear: 'Xóa bộ lọc',
      items: [['Nến Gỗ đàn hương', 189000, 34, false], ['Nến Hoa nhài', 189000, 350, false], ['Bộ 3 nến mini', 349000, 18, false], ['Nến Cam quế', 179000, 28, false], ['Nến Trà xanh', 169000, 110, true], ['Nến Gỗ tuyết tùng', 189000, 150, false]],
      out: 'Hết hàng', notify: 'Báo khi có hàng'},
    // the product: variants [size, price, stock]; the 300 g one is sold out
    product: {url: 'nhathom.example/cua-hang/nen-go-dan-huong', crumb: ['Trang chủ', 'Nến thơm', 'Nến Gỗ đàn hương'], h: 'Nến thơm sáp đậu nành · Gỗ đàn hương', code: 'NT-001', hue: 34,
      vars: [['100 g', 119000, 20], ['180 g', 189000, 14], ['300 g', 259000, 0]], pick: 1, btn: 'Thêm vào giỏ', added: 'Đã thêm vào giỏ', ship: 'Giao nội thành 1–2 ngày · phí giao 25.000₫', ret: 'Đổi trả trong 7 ngày nếu sản phẩm lỗi', phoneStock: 'Còn hàng · giao 1–2 ngày'},
    // the cart: lines [name, size, quantity, unit price, hue]; the customer presses + on the line "plus"
    cart: {url: 'nhathom.example/gio-hang', crumb: ['Trang chủ', 'Giỏ hàng'], h: 'Giỏ hàng của bạn', count: 2, plus: 1, code: 'Nhập mã', guest: 'Mua không cần tạo tài khoản',
      lines: [['Nến Gỗ đàn hương', '180 g', 1, 189000, 34], ['Nến Cam quế', '180 g', 1, 179000, 28]]},
    // the checkout: the phone number is typed one digit short, the message appears, the last digit is added and the message goes
    checkout: {url: 'nhathom.example/thanh-toan', crumb: ['Trang chủ', 'Giỏ hàng', 'Thanh toán'], h: 'Thông tin giao hàng', name: 'Nguyễn Văn An', phone: '0912 345 67', phoneFix: '8', phoneErr: 'Số điện thoại cần đủ 10 chữ số, ví dụ 0912 345 678.',
      address: '45 Đường Mẫu, Quận 3, TP. HCM (địa chỉ mẫu)', payH: 'Cách thanh toán', pay: [['Thanh toán khi nhận hàng', 'Trả tiền mặt cho người giao'], ['Chuyển khoản hoặc ví điện tử', 'Chuyển sang cổng thanh toán, có mã đơn']], picked: 1,
      btn: 'Đặt hàng', note: 'Chỉ hỏi điều cần để giao hàng.'},
    fail: {url: 'nhathom.example/thanh-toan/ket-qua', h: 'Thanh toán chưa hoàn tất', p: ['Giao dịch bị ngân hàng từ chối. ', 'Tài khoản của bạn chưa bị trừ tiền.', ' Đơn DH-20931 đang được giữ trong 30 phút.'],
      btns: ['Thử thanh toán lại', 'Chọn thanh toán khi nhận hàng'], call: '0900 000 000 (số mẫu)', done: 'Đã chuyển sang thanh toán khi nhận hàng. Đơn DH-20931 vẫn được giữ.'},
    done: {url: 'nhathom.example/don-hang/DH-20931', h: 'Cảm ơn bạn, đơn hàng đã được ghi nhận', mail: 'an***@example.com', eta: 'Dự kiến giao 08–09/10/2026', pay: 'Thanh toán khi nhận hàng', addr: '45 Đường Mẫu, Quận 3 (địa chỉ mẫu)', track: 'Tra cứu đơn bằng mã đơn và số điện thoại'},
    mail: {url: 'mail.example.com/hop-thu-den', box: 'Hộp thư đến', from: 'Nhà Thơm (mẫu) <donhang@nhathom.example>', subject: 'Nhà Thơm (mẫu) – Xác nhận đơn hàng DH-20931', at: '06/10 10:42', hello: 'Chào bạn An, Nhà Thơm đã nhận đơn của bạn.',
      help: 'Cần đổi hoặc hủy đơn, trả lời email này hoặc gọi 0900 000 000 (số mẫu).'},
    legal: {url: 'nhathom.example/cua-hang', cols: [['Chính sách', ['Giao hàng', 'Đổi trả và hoàn tiền', 'Thanh toán', 'Bảo mật thông tin', 'Điều khoản sử dụng']], ['Hỗ trợ', ['Tra cứu đơn hàng', 'Câu hỏi thường gặp', '0900 000 000 (số mẫu)', 'xinchao@nhathom.example']]],
      firm: ['Công ty TNHH Nhà Thơm (mẫu)', 'Mã số thuế 0000000000 (số mẫu)', '123 Đường Mẫu, Quận 1, TP. HCM (địa chỉ mẫu)', 'Người chịu trách nhiệm: Chủ cửa hàng (tên mẫu)'], badge: ['Đã thông báo với Bộ Công Thương (hình mẫu)', 'Bấm vào hình để xem thông tin trên online.gov.vn']},
    policy: {url: 'nhathom.example/chinh-sach-doi-tra', crumb: ['Trang chủ', 'Chính sách đổi trả'], h: 'Chính sách đổi trả và hoàn tiền', upd: 'Cập nhật lần cuối 01/10/2026 (mẫu)',
      secs: [['Khi nào được đổi trả', ['Trong 7 ngày kể từ ngày nhận hàng.', 'Sản phẩm lỗi, vỡ hoặc giao sai mẫu.', 'Còn nguyên bao bì, chưa đốt hoặc sử dụng.']], ['Cách đổi trả', 'Gửi mã đơn và ảnh sản phẩm qua email hoặc Zalo. Nhà Thơm trả lời trong giờ làm việc và hướng dẫn gửi lại.'],
        ['Ai chịu phí vận chuyển', 'Nhà Thơm chịu phí khi lỗi do cửa hàng. Đổi vì không hợp mùi hương thì khách chịu phí gửi về.']]},
    // the back office: the tabs add up to 215 = 188 orders + 27 failed payments; orders [id, customer, payment, tone, delivery, tone, total]
    admin: {url: 'nhathom.example/wp-admin/admin.php?page=don-hang', tabs: [['Tất cả', 215], ['Đang xử lý', 14], ['Đang giao', 18], ['Hoàn tất', 147], ['Hoàn/hủy', 9], ['Lỗi thanh toán', 27]],
      orders: [['DH-20931', 'Nguyễn Văn An', 'Thu khi giao', 'o', 'Đã xác nhận', 'o', 572000], ['DH-20930', 'Trần Thu Hà', 'Đã thanh toán', 'g', 'Đang giao', 'b', 189000], ['DH-20929', 'Lê Quốc Bảo', 'Lỗi thanh toán', 'r', 'Chưa giao', '', 349000],
        ['DH-20928', 'Phạm Mai Anh', 'Đã thanh toán', 'g', 'Đã giao', 'g', 358000], ['DH-20927', 'Võ Minh Tâm', 'Đã hoàn tiền', 'o', 'Đã hủy', 'r', 189000]],
      detail: {phone: '0912 345 678 (số mẫu)', addr: '45 Đường Mẫu, Quận 3 (địa chỉ mẫu)', from: 'Đã xác nhận', to: 'Đang đóng gói', btn: 'Cập nhật và gửi email cho khách', sent: 'Đã gửi email cho khách',
        log: [['06/10 15:20', 'Hà Trang chuyển sang Đang đóng gói'], ['06/10 11:05', 'Hà Trang gọi xác nhận, khách đồng ý'], ['06/10 10:42', 'Khách đặt hàng trên website']]},
      stockUrl: 'nhathom.example/wp-admin/admin.php?page=kho-hang', threshold: 5,
      // stock [code, product, in stock, customers waiting for it]
      stock: [['NT-001', 'Nến Gỗ đàn hương 180 g', 14, 0], ['NT-002', 'Nến Hoa nhài 180 g', 22, 0], ['NT-003', 'Nến Trà xanh 180 g', 0, 3], ['NT-004', 'Nến Cam quế 180 g', 4, 0], ['NT-005', 'Nến Gỗ tuyết tùng 180 g', 9, 0]]},
    // the purchase funnel of Analytics (28 days): [step, event, count]; the devices: [name, started, bought]
    ga: {funnel: [['Xem sản phẩm', 'view_item', 5200], ['Thêm vào giỏ', 'add_to_cart', 640], ['Bắt đầu thanh toán', 'begin_checkout', 310], ['Nhập cách thanh toán', 'add_payment_info', 221], ['Mua hàng', 'purchase', 188]],
      dev: [['Điện thoại', 224, 121], ['Máy tính', 86, 67]]}
  },
  // the WordPress admin of the made-up site (service WordPress): the figures equal scripts/web-atlas/apps-wp*.mjs; 30 days to 07/10/2026, dates dd/mm/yyyy
  wp: {
    site: 'Nhà Thơm (mẫu)', me: 'Lan Anh', nav: ['Bảng tin', 'Bài viết', 'Media', 'Trang', 'Giao diện', 'Plugin', 'Thành viên', 'Công cụ', 'Cài đặt'],
    // the dashboard before the work: old PHP, two plugins waiting, one shared login; the three questions of the owner
    old: {url: 'nhathom.example/wp-admin/index.php', health: ['Cần cải thiện', 'Bản PHP đang dùng đã hết hỗ trợ bảo mật', 'Có 2 plugin cần cập nhật'], glance: [['14', 'trang'], ['9', 'bài viết']], theme: 'Giao diện 2022 (cũ)',
      act: [['Hôm nay, 9:12', 'Quà tặng doanh nghiệp'], ['Hôm qua, 16:40', 'Workshop làm nến'], ['04/10, 15:20', 'Liên hệ']], user: 'admin',
      asks: ['Cập nhật có làm hỏng website không?', 'Ai vừa sửa trang này?', 'Hỏng thì khôi phục từ đâu?']},
    // global styles: the palette [name, colour, use], the fonts, the preview and the contrast of the button before (Cam mật) and after (Nâu đậm)
    style: {url: 'nhathom.example/wp-admin/site-editor.php?path=%2Fwp_global_styles', h: 'Kiểu', sub: 'Áp dụng cho toàn trang web',
      pal: [['Nâu đậm', '#8a4b12', 'Nút, liên kết'], ['Nâu than', '#3d2a17', 'Chữ chính'], ['Kem', '#fffdf9', 'Nền trang'], ['Cam mật', '#b0722a', 'Đường viền, nhấn'], ['Xanh lá', '#6f8f5f', 'Nhãn còn hàng']], pick: 0, from: 3,
      fonts: [['Tiêu đề', 'Cambria'], ['Nội dung', 'Arial']], pv: {h: 'Nến thơm làm thủ công', p: 'Mùi hương nhẹ, đốt đều và sạch. Chọn dung tích hợp với phòng của bạn.', btn: 'Xem sản phẩm'},
      ratio: [['Chữ trên nền', '13,4 : 1', 'Đạt'], ['Chữ nút trên nền nút', '3,9 : 1', 'Chỉ đạt cho chữ lớn', '6,8 : 1', 'Đạt']]},
    // the block editor: the page of the corporate gifts; two edits (a phrase typed, 5 days -> 7 days), the last block is locked; the page has 5 revisions and gets the 6th
    editor: {url: 'nhathom.example/wp-admin/post.php?post=42&action=edit', h: 'Quà tặng doanh nghiệp từ nến thơm thủ công', page: 'Quà tặng doanh nghiệp', path: '/dich-vu/qua-tang-doanh-nghiep', status: 'Đã xuất bản', revs: 5, who: 'Hà Trang',
      p1: 'Hộp quà gồm ba nến và thiệp viết tay', typed: ', in tên công ty theo yêu cầu', p2: ['Đặt trước ít nhất ', '5', '7', ' ngày.'], btn: 'Nhận tư vấn cho doanh nghiệp', lock: 'Khối nút bị khóa: chỉ quản trị viên được di chuyển hoặc xóa', saved: 'Đã cập nhật trang.'},
    // the revisions of the same page: [number, who, when]; 5 -> 6 is the edit of the editor; a diff paragraph is [[text, mark]] (mark '' | 'del' | 'ins')
    revs: {url: 'nhathom.example/wp-admin/revision.php?revision=118', h: 'So sánh các bản sửa', page: 'Quà tặng doanh nghiệp', from: 5, to: 6,
      list: [[1, 'Lan Anh', '28/09/2026 10:05'], [2, 'Lan Anh', '30/09/2026 14:30'], [3, 'Hà Trang', '02/10/2026 09:12'], [4, 'Hà Trang', '03/10/2026 16:45'], [5, 'Lan Anh', '04/10/2026 15:20'], [6, 'Hà Trang', '06/10/2026 09:48']],
      title: 'Quà tặng doanh nghiệp từ nến thơm thủ công',
      left: [[['Hộp quà gồm ba nến và thiệp viết tay.', '']], [['Đặt trước ít nhất ', ''], ['5', 'del'], [' ngày.', '']]],
      right: [[['Hộp quà gồm ba nến và thiệp viết tay', ''], [', in tên công ty theo yêu cầu', 'ins'], ['.', '']], [['Đặt trước ít nhất ', ''], ['7', 'ins'], [' ngày.', '']]],
      btn: 'Khôi phục bản sửa 5', done: 'Đã khôi phục bản sửa 5.'},
    // the installed plugins: [name, what it does, version, active, new version]; 8 = 6 active + 2 inactive, 2 wait for an update
    plugins: [['Biểu mẫu liên hệ', 'Tạo biểu mẫu và gửi thư báo khi có khách điền.', '5.9.2', 1, ''], ['Sao lưu tự động', 'Sao lưu theo lịch, lưu ra nơi khác.', '3.4.1', 1, '3.5.0'], ['Tối ưu ảnh', 'Nén ảnh khi tải lên, chuyển sang định dạng nhẹ hơn.', '2.8.0', 1, ''],
      ['Bảo mật và tường lửa', 'Giới hạn đăng nhập sai, quét phần mềm độc hại.', '7.1.4', 1, '7.2.0'], ['Bộ nhớ đệm trang', 'Lưu bản dựng sẵn của trang để tải nhanh hơn.', '1.6.3', 1, ''], ['Công cụ SEO cơ bản', 'Tiêu đề, mô tả và sơ đồ trang cho công cụ tìm kiếm.', '4.2.0', 1, ''],
      ['Slider ảnh cũ', 'Trình chiếu ảnh. Không còn trang nào dùng.', '1.2.0', 0, ''], ['Popup khuyến mãi (cũ)', 'Cửa sổ ưu đãi hiện khi vào trang. Đã ngừng dùng.', '2.0.1', 0, '']],
    plug: {url: 'nhathom.example/wp-admin/plugins.php', h: 'Plugin', add: 'Thêm plugin mới', drop: 6, gone: 'Plugin đã được xóa: Slider ảnh cũ.', upd: 'Có phiên bản mới. Xem chi tiết hoặc cập nhật ngay.'},
    // the update screen: [plugin, now, new, main change]
    updates: {url: 'nhathom.example/wp-admin/update-core.php', h: 'Cập nhật WordPress', last: 'Kiểm tra lần cuối 07/10/2026 08:12', core: 'Bạn đang dùng phiên bản WordPress mới nhất. Bản cập nhật nhỏ về bảo mật được cài tự động.',
      backup: 'Bản sao lưu 07/10/2026 02:00 đã có, lưu ở Google Drive (mẫu)', list: [['Sao lưu tự động', '3.4.1', '3.5.0', 'Cảnh báo khi nơi lưu gần đầy'], ['Bảo mật và tường lửa', '7.1.4', '7.2.0', 'Cập nhật luật chặn']],
      btn: 'Cập nhật plugin', busy: 'Đang cập nhật…', done: 'Đã cập nhật', all: 'Chọn tất cả', safe: 'Cập nhật sau khi đã có bản sao lưu'},
    // the users: [login, name, role, two-step (1 on, 0 off, -1 not needed)]; the tabs add up to 5; the roles explained
    users: {url: 'nhathom.example/wp-admin/users.php', h: 'Thành viên', add: 'Thêm thành viên mới', two: 'Xác thực 2 bước',
      tabs: [['Tất cả', 5], ['Quản trị viên', 1], ['Biên tập viên', 1], ['Tác giả', 1], ['Cộng tác viên', 1], ['Người đăng ký', 1]],
      rows: [['quantri.nhathom', 'Lan Anh', 'Quản trị viên', 1], ['hatrang', 'Hà Trang', 'Biên tập viên', 1], ['minhchau', 'Minh Châu', 'Tác giả', 0], ['thuhuong', 'Thu Hương', 'Cộng tác viên', 0], ['khach.dangky', 'Quốc Bảo', 'Người đăng ký', -1]],
      roles: {'Quản trị viên': 'Cài plugin, đổi giao diện, quản lý thành viên', 'Biên tập viên': 'Đăng và sửa mọi bài, kể cả bài của người khác', 'Cộng tác viên': 'Viết bài, chờ duyệt mới được đăng'}},
    // the login log of the security plugin: 41 + 128 events, 9 locked addresses (IP from the documentation ranges); the rows: [when, login, IP, result, tone]
    login: {url: 'nhathom.example/wp-admin/admin.php?page=nhat-ky-dang-nhap', h: 'Nhật ký đăng nhập', sub: '30 ngày · Bảo mật', kpi: [['Đăng nhập thành công', 41], ['Đăng nhập sai', 128], ['IP bị khóa', 9]], rule: 'Khóa 30 phút sau 5 lần sai liên tiếp',
      rows: [['07/10 02:14', 'hatrang', '203.0.113.24', 'Thành công', 'g'], ['07/10 01:59', 'admin', '198.51.100.7', 'Bị khóa 30 phút', 'r'], ['07/10 01:58', 'admin', '198.51.100.7', 'Sai mật khẩu × 5', 'o'], ['06/10 17:40', 'minhchau', '203.0.113.58', 'Thành công', 'g'], ['06/10 08:31', 'thuhuong', '203.0.113.91', 'Thành công', 'g']]},
    // the media library: [file, size in pixels, weight, alt text]; the first photo is a phone photo: 6,4 MB -> 1.600 × 1.200, 142 KB, with an alt text typed
    media: {url: 'nhathom.example/wp-admin/upload.php?mode=list', h: 'Thư viện media', add: 'Thêm tệp mới', btn: 'Tối ưu ảnh đã chọn',
      rows: [['IMG_4821.jpg', '4.032 × 3.024', '6,4 MB', ''], ['nen-go-dan-huong-180g.webp', '1.200 × 1.200', '148 KB', 'Nến thơm gỗ đàn hương trong hũ thủy tinh'], ['nen-cam-que-180g.webp', '1.200 × 1.200', '152 KB', 'Nến thơm cam quế trong hũ thủy tinh'], ['workshop-lam-nen-01.webp', '1.600 × 1.067', '210 KB', 'Lớp làm nến thủ công tại xưởng']],
      after: ['IMG_4821.webp', '1.600 × 1.200', '142 KB', 'Hộp quà ba nến thơm và thiệp viết tay'], missing: 'Thiếu', done: 'Đã tối ưu 1 ảnh: 6,4 MB còn 142 KB.'},
    // the backups: the plan, the saved copies [when, content, size], the copy taken by hand, the last restore test
    backup: {url: 'nhathom.example/wp-admin/admin.php?page=sao-luu', h: 'Sao lưu', sub: 'Lịch và bản đã lưu', dest: 'Google Drive (mẫu)',
      plan: [['Lịch', 'Cơ sở dữ liệu hằng ngày lúc 02:00 · tệp hằng tuần, Chủ nhật 02:30 · giữ 14 bản'], ['Nơi lưu', 'Google Drive của cửa hàng (mẫu): nằm ngoài máy chủ website']],
      rows: [['07/10/2026 02:00', 'Cơ sở dữ liệu', '38 MB'], ['06/10/2026 02:00', 'Cơ sở dữ liệu', '38 MB'], ['05/10/2026 02:00', 'Cơ sở dữ liệu', '37 MB'], ['04/10/2026 02:30', 'Tệp và cơ sở dữ liệu', '1,2 GB']],
      now: ['07/10/2026 09:15', 'Cơ sở dữ liệu', '38 MB'], btn: 'Sao lưu ngay', busy: 'Đang sao lưu…', test: 'Lần thử khôi phục gần nhất: 30/09/2026 trên bản thử · Đạt, trang chủ và biểu mẫu chạy bình thường.'},
    // the staging copy: the two sites, the changes made on the copy, the four checks before pushing
    stage: {url: 'nhathom.example/wp-admin/admin.php?page=ban-thu', h: 'Bản thử', sub: 'Thử cập nhật trước khi áp vào website chính', live: ['Website chính', 'nhathom.example', 'Đang chạy'], copy: ['Bản thử', 'staging.nhathom.example', 'Chặn công cụ tìm kiếm'],
      changes: [['Plugin cập nhật', '2', 'Sao lưu tự động, Bảo mật và tường lửa'], ['Giao diện', '0', 'Không đổi'], ['Trang sửa', '1', 'Quà tặng doanh nghiệp']],
      checks: ['Trang chủ mở bình thường', 'Biểu mẫu liên hệ gửi được thư', 'Đặt hàng thử thành công', 'Ảnh sản phẩm hiện đủ'], btn: 'Đẩy lên website chính', hint: 'Bấm được khi đã tích đủ cả bốn mục.', done: 'Đã đẩy lên website chính.'},
    // the uptime monitor (an outside service): 30 days from 07/09 to 06/10, 7 + 2 = 9 minutes down; strip = [day index, tone] (all other days are fine)
    up: {url: 'giamsat.example/dashboard', brand: 'Giám sát', h: 'nhathom.example', sub: 'HTTPS · kiểm tra mỗi 5 phút', nav: [['dash', 'Tổng quan'], ['warn', 'Sự cố'], ['link', 'Trang trạng thái'], ['bell', 'Thông báo'], ['gear', 'Cài đặt']],
      kpi: [['Hoạt động', '99,98%'], ['Phản hồi trung bình', '420 ms'], ['Sự cố', '2'], ['Chứng chỉ SSL còn', '61 ngày']], days: 30, from: '07/09', to: '06/10', strip: [[17, 'y'], [25, 'r']],
      inc: [['02/10 03:12', 7, '503 · lỗi máy chủ', 'Đã xử lý'], ['24/09 14:05', 2, 'Quá thời gian chờ', 'Đã xử lý']], alert: 'Báo qua email và Zalo cho Hà Trang và đơn vị bảo trì khi 2 lần kiểm tra liên tiếp thất bại (mẫu).'}
  },
  // the dealer portal "Cổng đặt hàng đại lý" of the made-up shop (service Website theo yêu cầu): the figures equal scripts/web-atlas/apps-cu*.mjs
  // 42 stories = 16 + 14 + 12 and 9 left for later; 5 roles / 23 users (14 + 4 + 2 + 2 + 1); import 412 = 395 + 17 (9 + 5 + 3); sync 312 = 305 + 4 + 3; tests 86 = 71 + 6 + 9; acceptance 30 = 26 + 4
  cu: {
    // the old way: one shared document that everybody edits, and the three questions nobody can answer from it
    old: {url: 'tailieu.nhathom.example/yeu-cau-cong-dai-ly', h: 'Yêu cầu cổng đại lý, bản 7', meta: 'Sửa lần cuối 02/10/2026 · 5 người cùng sửa',
      lines: [['Đại lý đặt hàng trên mạng cho nhanh, đỡ gọi điện.', ''], ['Xem được đơn cũ, anh Tuấn nói “xem hết cho tiện”.', 'a'], ['Đơn mới thì chị Lan hoặc ai rảnh duyệt.', 'b'], ['Thủ kho cập nhật tồn kho, chưa rõ lúc nào.', ''], ['Làm xong thì báo nhau qua Zalo nhóm.', 'c']],
      asks: ['Đại lý có xem được đơn của đại lý khác không?', 'Ai là người duyệt đơn?', 'Ai nói là xong?']},
    // 1. requirements: the backlog of round 1 and the story CDL-102 with its conditions
    req: {url: 'quanly.nhathom.example/yeu-cau?dot=1', brand: 'Quản lý yêu cầu', logo: 'Q', prop: 'Cổng đại lý (mẫu)', nav: [['list', 'Yêu cầu'], ['flag', 'Bảng đợt'], ['chart', 'Báo cáo'], ['people', 'Thành viên'], ['gear', 'Cài đặt']],
      h: 'Yêu cầu', sub: 'Đợt 1: Đặt hàng và duyệt đơn', stories: [16, 14, 12], later: 9,
      kpi: [['Câu chuyện đợt 1', 16], ['Đã duyệt', 13], ['Chờ duyệt', 2], ['Để đợt sau', 1]],
      cols: ['Mã', 'Câu chuyện', 'Ưu tiên', 'Điều kiện'], pick: 1,
      rows: [['CDL-101', 'Đặt đơn từ danh mục giá sỉ', 'Phải có', '5/5'], ['CDL-102', 'Đặt lại đơn cũ bằng một lần bấm', 'Phải có', '4/4'], ['CDL-103', 'Duyệt hoặc từ chối đơn trong vùng', 'Phải có', '6/6'], ['CDL-104', 'Xem công nợ hiện tại', 'Nên có', '3/5'], ['CDL-105', 'Tải bảng giá dạng PDF', 'Có thể', 'Chưa viết']],
      story: {h: 'CDL-102 · Đặt lại đơn cũ', as: [['Là ', 0], ['đại lý', 1], [', tôi muốn ', 0], ['đặt lại một đơn cũ chỉ bằng một lần bấm', 1], [', để ', 0], ['không phải chọn lại từng sản phẩm mỗi tháng', 1], ['.', 0]],
        okHead: 'Điều kiện chấp nhận', ok: ['Bấm Đặt lại ở một đơn cũ, giỏ đơn có đủ các dòng của đơn đó.', 'Sản phẩm đã ngừng bán không vào giỏ, hệ thống báo tên sản phẩm bị bỏ.', 'Giá trong giỏ là giá sỉ hiện hành, không phải giá của đơn cũ.', 'Đại lý chỉ đặt lại được đơn của chính mình.'],
        noHead: 'Ngoài phạm vi', no: ['Đặt lại đơn của đại lý khác.', 'Tự động đặt hàng định kỳ (đợt sau).'],
        meta: [['Trạng thái', 'Đã duyệt'], ['Người viết', 'Hà Trang'], ['Người duyệt', 'Lan Anh']]},
      scope: 'Phạm vi đã chốt: 42 câu chuyện, ba đợt. 9 việc để đợt sau.'},
    // 2. roles: five cards, then who may do what (the server checks the same table on every request)
    roles: {url: 'daily.nhathom.example/quan-tri/vai-tro', brand: 'Cổng đại lý', logo: 'N', prop: 'Quản trị', nav: [['box', 'Đơn hàng'], ['people', 'Đại lý'], ['tag', 'Sản phẩm'], ['shield', 'Vai trò'], ['list', 'Nhật ký'], ['link', 'Tích hợp'], ['chart', 'Báo cáo']],
      h: 'Vai trò', sub: '5 vai trò · 23 người dùng', tabs: ['Vai trò', 'Quyền theo vai trò'], see: 'Xem được',
      list: [['store', 'Đại lý', 14, 'Đặt đơn, xem đơn và công nợ của chính mình.', 'Của mình'], ['person', 'Kinh doanh', 4, 'Duyệt hoặc từ chối đơn, xem đại lý trong vùng.', 'Theo vùng'], ['box', 'Thủ kho', 2, 'Soạn hàng, giao hàng, cập nhật tồn kho.', 'Theo kho'],
        ['receipt', 'Kế toán', 2, 'Xuất hóa đơn, đối chiếu thanh toán.', 'Tất cả'], ['shield', 'Quản trị', 1, 'Quản lý người dùng và cấu hình.', 'Tất cả']],
      perm: {h: 'Quyền theo vai trò', sub: 'Máy chủ kiểm tra từng yêu cầu', cols: ['Chức năng', 'Đại lý', 'Kinh doanh', 'Thủ kho', 'Kế toán', 'Quản trị'], pick: 1,
        rows: [['Xem đơn hàng', 'Mình', 'Vùng', 'Kho', 'Tất cả', 'Tất cả'], ['Duyệt đơn', '—', 'Vùng', '—', '—', '—'], ['Cập nhật tồn kho', '—', '—', 'Kho', '—', 'Có'], ['Xuất hóa đơn', '—', '—', '—', 'Có', '—'], ['Quản lý người dùng', '—', '—', '—', '—', 'Có']],
        note: '“—” là không có quyền. Mình: chỉ bản ghi của chính họ. Vùng: đại lý trong vùng phụ trách. Kho: đúng kho được giao.'}},
    // 3. a dealer opens an order of another dealer: the page says no and the network panel shows the server said no first
    deny: {url: 'daily.nhathom.example/don-hang/DH-2048', brand: 'Cổng đại lý', logo: 'N', prop: 'Hương Sen', nav: [['cart', 'Đặt hàng'], ['box', 'Đơn của tôi'], ['card', 'Công nợ']], active: 'Đơn của tôi', h: 'Đơn hàng DH-2048',
      t: 'Bạn không có quyền xem đơn này', m: 'Đơn thuộc về tài khoản khác. Nếu cần xem, hãy liên hệ nhân viên kinh doanh phụ trách.', btn: 'Về đơn của tôi',
      net: ['Mạng', 'Yêu cầu', 'Trạng thái'], reqs: [['GET /api/v1/orders/DH-2048', '403 Từ chối', 1], ['GET /api/v1/orders', '200 OK', 0]],
      body: ['{ "error": "forbidden",', '  "message": "Bạn không có quyền xem đơn này" }'], log: 'Mỗi lần bị từ chối được ghi vào nhật ký truy cập.'},
    // 4. the main flow as a swimlane: [lane, column, step, kind ('' | 'dc' decision)]; the arrow of a step goes right or down to the next one
    lane: {url: 'so-do.nhathom.example/luong/dat-hang', brand: 'Sơ đồ luồng', logo: 'S', prop: 'Cổng đại lý (mẫu)', h: 'Từ đặt đơn tới thanh toán', sub: 'Luồng chính · 4 vai trò',
      lanes: ['Đại lý', 'Kinh doanh', 'Thủ kho', 'Kế toán'], cols: 5, back: 'Từ chối: về Nháp', states: ['Nháp', 'Chờ duyệt', 'Đã duyệt', 'Đang soạn', 'Đã giao', 'Đã thanh toán'],
      steps: [[0, 0, 'Tạo đơn nháp', ''], [0, 1, 'Gửi đơn', ''], [1, 1, 'Duyệt đơn?', 'dc'], [1, 2, 'Đã duyệt', ''], [2, 2, 'Soạn hàng', ''], [2, 3, 'Giao hàng', ''], [3, 3, 'Xuất hóa đơn', ''], [3, 4, 'Đối chiếu', '']]},
    // 5. the clickable prototype of "send the order": three screens and the branch for an error; the sum is 24 x 110.000 + 12 x 130.000
    proto: {url: 'banmau.nhathom.example/gui-don', brand: 'Sơ đồ luồng', logo: 'S', prop: 'Cổng đại lý (mẫu)', h: 'Bản mẫu: gửi đơn', sub: 'Bấm được · 3 màn hình, 1 nhánh lỗi',
      screens: [{t: '1 · Giỏ đơn', lines: [['Nến gỗ đàn hương 180 g × 24', '2.640.000 ₫'], ['Nến hoa nhài 180 g × 12', '1.560.000 ₫'], ['Tạm tính', '4.200.000 ₫']], btn: 'Gửi đơn'},
        {t: '2 · Xác nhận', lines: [['Giao tới', 'Hương Sen · Q.3'], ['Hạn mức còn', '18.000.000 ₫']], btn: 'Xác nhận'},
        {t: '3 · Đơn đã gửi', ok: 'Đơn DH-2051', lines: [['Trạng thái', 'Chờ duyệt']], btn: 'Theo dõi đơn'}],
      arrows: ['Bấm “Gửi đơn”', 'Còn hạn mức'], err: {t: 'Nhánh lỗi: vượt hạn mức', m: 'Báo rõ số tiền vượt, giữ đơn ở Nháp và gợi ý liên hệ nhân viên phụ trách.'}, unit: [110000, 130000], qty: [24, 12]},
    // 6. data: five tables and four relations; a column ending in _id points at the table of the same name
    erd: {url: 'dulieu.nhathom.example/quan-he', brand: 'Quản trị dữ liệu', logo: 'D', prop: 'Cổng đại lý (mẫu)', nav: [['list', 'Bảng'], ['link', 'Quan hệ'], ['download', 'Nhập tệp'], ['shield', 'Chất lượng'], ['gear', 'Cài đặt']], active: 'Quan hệ', h: 'Sơ đồ quan hệ', sub: '5 bảng · 4 quan hệ',
      tables: {dai_ly: [['id', 'uuid', 'PK'], ['ten', 'text'], ['ma_so_thue', 'text'], ['vung', 'enum'], ['han_muc', 'số']], don_hang: [['id', 'text', 'PK'], ['dai_ly_id', 'uuid', 'FK'], ['trang_thai', 'enum'], ['tong_tien', 'số']],
        dong_don: [['id', 'uuid', 'PK'], ['don_hang_id', 'text', 'FK'], ['san_pham_id', 'uuid', 'FK'], ['so_luong', 'số'], ['don_gia', 'số']], san_pham: [['id', 'uuid', 'PK'], ['ma', 'text'], ['ten', 'text'], ['gia_si', 'số'], ['ton_kho', 'số']],
        nguoi_dung: [['id', 'uuid', 'PK'], ['dai_ly_id', 'uuid', 'FK'], ['email', 'text'], ['vai_tro', 'enum']]},
      rels: [['dai_ly', 'don_hang'], ['don_hang', 'dong_don'], ['san_pham', 'dong_don'], ['dai_ly', 'nguoi_dung']], note: 'Dòng đơn nhớ đơn giá lúc đặt, nên đổi giá sỉ về sau không làm đổi đơn cũ.'},
    // 7. import of a file: map the columns, check before saving, 412 rows = 395 valid + 17 with an error (9 + 5 + 3)
    imp: {url: 'dulieu.nhathom.example/nhap/dai-ly', h: 'Nhập danh sách đại lý', sub: 'Bước 2 trên 4', steps: ['Chọn tệp', 'Ghép cột', 'Kiểm tra', 'Nhập'], file: ['dai-ly-thang-10.csv', '412 dòng · UTF-8'],
      mapH: 'Ghép cột trong tệp với trường của hệ thống', cols: ['Cột trong tệp', 'Dòng đầu', 'Trường'], map: [['Tên cửa hàng', 'Hương Sen', 'ten'], ['MST', '0312345678', 'ma_so_thue'], ['Khu vực', 'Hồ Chí Minh', 'vung'], ['Hạn mức', '20.000.000', 'han_muc'], ['Ghi chú', 'Khách cũ', '']], skip: 'Bỏ qua',
      btn: 'Kiểm tra trước khi nhập', hint: 'Chưa có gì được lưu', sub2: 'Bước 3 trên 4', total: 412, valid: 395, kpi: ['Tổng số dòng', 'Hợp lệ', 'Có lỗi'],
      errH: 'Lỗi theo loại', errs: [['Thiếu mã số thuế', 9, 'r'], ['Trùng email', 5, 'o'], ['Vùng ngoài danh sách', 3, 'o']],
      rowH: 'Dòng lỗi', rowCols: ['Dòng', 'Cột', 'Lỗi', 'Gợi ý'], rows: [['58', 'ma_so_thue', 'Để trống', 'Điền mã số thuế'], ['131', 'email', 'Trùng với dòng 27', 'Giữ một dòng'], ['307', 'vung', 'Không có trong danh sách', 'Chọn “Hồ Chí Minh”']]},
    // 8. the interface for the accounting software: try a POST on the test environment (nothing real is touched)
    api: {url: 'daily.nhathom.example/tai-lieu-api/thu-goi', brand: 'Tài liệu API', logo: 'A', prop: 'Môi trường thử', nav: [['box', 'Đơn hàng'], ['right', 'Danh sách'], ['right', 'Chi tiết đơn'], ['right', 'Tạo đơn'], ['people', 'Đại lý'], ['tag', 'Sản phẩm'], ['warn', 'Mã lỗi']], active: 'Tạo đơn',
      h: 'Tạo đơn', sub: 'Môi trường thử, không ảnh hưởng đơn thật', method: 'POST', endpoint: 'daily.nhathom.example/api/v1/orders', btn: 'Gửi', headH: 'Header', bodyH: 'Nội dung gửi', resH: 'Phản hồi',
      head: ['Authorization: Bearer ••••••••', 'Content-Type: application/json', 'Idempotency-Key: 7f3a9c1e-2051'],
      body: ['{ "dealer_id": "DL-0147",', '  "lines": [ { "sku": "NT-GD-180", "qty": 24 },', '             { "sku": "NT-HN-180", "qty": 12 } ] }'],
      res: ['201 Tạo mới', '184 ms · 96 byte'], out: ['{ "id": "DH-2051", "status": "cho_duyet" }'], tip: 'Gửi lại cùng khóa thì không tạo đơn thứ hai.'},
    // 9. the log of the sync with the accounting software: 312 sent = 305 done + 4 trying again + 3 failed; the order DH-2050 succeeds on the third try (306 + 3 + 3)
    sync: {url: 'daily.nhathom.example/quan-tri/tich-hop/dong-bo', h: 'Đồng bộ với phần mềm kế toán', sub: '24 giờ gần nhất', kpi: [['Đã gửi', 312], ['Thành công', 305], ['Đang thử lại', 4], ['Thất bại', 3]], after: [312, 306, 3, 3],
      cols: ['Giờ', 'Đơn', 'Nơi nhận', 'Kết quả', 'Lần thử'], pick: 1, retry: 'Thử lại',
      rows: [['10:42', 'DH-2051', 'Kế toán', 'Thành công', 'g', '1'], ['10:40', 'DH-2050', 'Kế toán', 'Lỗi 503', 'o', '2/3'], ['10:31', 'DH-2049', 'Kế toán', 'Thành công', 'g', '1'], ['09:58', 'DH-2044', 'Kế toán', 'Thất bại', 'r', '3/3'], ['09:41', 'DH-2043', 'Kho', 'Thành công', 'g', '1']],
      note: 'Đơn thất bại sau 3 lần thử chuyển vào hàng chờ xử lý tay, không bị mất.', done: ['Thành công', '3/3']},
    // 10. the automatic run after a change: four stages, the third fails on two cases, the fourth is skipped; 212 + 38 = 250 cases passed
    ci: {url: 'kiemthu.nhathom.example/lan-chay/318', brand: 'Kiểm thử tự động', logo: 'K', prop: 'Nhánh dot-2', h: 'Lần chạy #318', sub: 'Tệp thay đổi a41f9c2 · 4 phút trước',
      stages: [['Dựng', '1 p 12 s', 'ok'], ['Đơn vị', '212/212', 'ok'], ['Tích hợp', '38/40', 'bad'], ['Triển khai thử', 'Bỏ qua', 'skip']],
      log: ['✕ POST /orders: vượt hạn mức (TC-052)', '  mong đợi: 409   nhận được: 201', '✕ POST /orders: hết tồn kho (TC-049)', '  mong đợi: 409   nhận được: 200'],
      kpi: [['Thời gian', '3 p 41 s'], ['Ca đạt', '250'], ['Ca lỗi', '2']], note: 'Bước Tích hợp lỗi nên bản này không tự lên môi trường thử.'},
    // 11. acceptance by real users: 30 built = 26 approved + 4 need changes; one comment of a user
    uat: {url: 'quanly.nhathom.example/nghiem-thu/dot-1', brand: 'Quản lý yêu cầu', logo: 'Q', prop: 'Cổng đại lý (mẫu)', nav: [['list', 'Yêu cầu'], ['flag', 'Bảng đợt'], ['chart', 'Báo cáo'], ['people', 'Thành viên'], ['gear', 'Cài đặt']], active: 'Bảng đợt',
      h: 'Nghiệm thu đợt 1', sub: '30 chức năng đã làm', kpi: [['Đã làm', 30], ['Được duyệt', 26], ['Cần sửa', 4]], cols: ['Chức năng', 'Người xem', 'Ngày', 'Kết quả'], pick: 2,
      rows: [['Đặt đơn từ danh mục', 'Hà Trang', '04/10', 'Được duyệt', 'g'], ['Đặt lại đơn cũ', 'Hà Trang', '04/10', 'Được duyệt', 'g'], ['Duyệt đơn trong vùng', 'Minh Tuấn', '05/10', 'Cần sửa', 'o'], ['Soạn và giao hàng', 'Thanh Bình', '06/10', 'Được duyệt', 'g']],
      cm: ['Minh Tuấn', '05/10/2026 · Duyệt đơn trong vùng', 'Khi từ chối đơn cần bắt buộc ghi lý do, để đại lý biết phải sửa gì.'], todo: 'Đã tạo việc sửa cho 4 chức năng.'}
  },
  // ---- UI/UX (video 6): redesign of ordering a gift box on a phone for the made-up shop. The counts agree across the screens: 8 interviews (16 notes), 124 survey answers (102 on a phone),
  // 5 findings, card sort 14 people x 12 cards, tree test 36 people x 4 tasks, screens M01-M06, usability test 6 people x 4 tasks, 6 screens audited for accessibility ----
  ux: {
    tool: {brand: 'Xưởng thiết kế', logo: 'X', prop: 'Đặt quà tặng (mẫu)', nav: [['people', 'Phỏng vấn'], ['list', 'Khảo sát'], ['target', 'Phát hiện'], ['dash', 'Cấu trúc'], ['check', 'Kết quả']]},
    // the situation: opinions about the order page in one shared document, and three questions they cannot answer
    sit: {url: 'tailieu.nhathom.example/y-kien-giao-dien', h: 'Ý kiến sửa trang đặt hàng', meta: 'Bản 4 · 9 người góp ý · tháng 9/2026', people: 9,
      notes: [['Lan', 'Nút “Thêm vào giỏ” nên to hơn nữa.'], ['Hải', 'Đổi màu nâu sang xanh cho nổi.'], ['Trang', 'Thêm banner khuyến mãi lên đầu trang.'], ['Minh', 'Bỏ bớt ô nhập, form dài quá.'], ['Bảo', 'Chữ mô tả nhỏ, tăng cỡ chữ lên.'], ['Hà', 'Làm giống trang của đối thủ.']],
      pick: [1, 3, 5], more: '+ 3 ý kiến khác',
      asks: ['Khách thật đang vướng ở bước nào?', 'Ý kiến nào làm trước, ý kiến nào để sau?', 'Sửa xong, biết trang tốt hơn bằng cách nào?']},
    // 1. affinity board of 8 interviews: 16 notes = 7 shown + 9 more; the count of people matches the findings below
    aff: {url: 'phong-van/gom-ghi-chu', h: 'Phỏng vấn 8 người: gom ghi chú', sub: '16 ghi chú · 3 nhóm', interviews: 8, loose: ['Giao thẳng cho người nhận, đừng ghi giá.', 'P8'], loosePick: 2,
      cols: [
        {t: 'Phí giao hàng không rõ', who: 6, tone: 'y', more: 3, notes: [['Tới bước cuối mới thấy phí giao, tôi bỏ luôn.', 'P3'], ['Muốn biết tổng tiền trước khi nhập địa chỉ.', 'P5'], ['Phí giao nên nằm cạnh giá.', 'P7']]},
        {t: 'Nhập lại thông tin', who: 5, tone: 'p', more: 3, notes: [['Mua lần hai mà vẫn gõ lại địa chỉ.', 'P2'], ['Điện thoại nhỏ, gõ dài rất mệt.', 'P6']]},
        {t: 'Gửi quà cho người khác', who: 5, tone: 'b', more: 3, notes: [['Tôi muốn ghi một câu chúc trong hộp.', 'P4']]}
      ]},
    // 2a. the short survey: 51 + 33 + 27 + 13 = 124 answers, 102 of them on a phone
    sv: {url: 'khao-sat/ket-qua', h: 'Khảo sát: khó khăn khi đặt hàng', sub: '124 phản hồi · 08–15/09/2026', q: 'Điều gì làm bạn khó hoàn tất đơn trên điện thoại nhất?', total: 124, phone: 102,
      bars: [['Không rõ phí giao hàng', 51], ['Phải nhập lại địa chỉ', 33], ['Không ghi được lời nhắn', 27], ['Khác', 13]], other: ['Muốn biết giao ngày nào.', 'Không thấy nút đổi số lượng.']},
    // 2b. the findings: 5 of them, the people counts follow the notes above
    fd: {url: 'phat-hien', h: 'Phát hiện', sub: 'Từ 8 phỏng vấn và 124 khảo sát', kpi: [['Buổi phỏng vấn', 8], ['Phát hiện', 5], ['Mức Cao', 2], ['Đã có việc cần làm', '5/5']], cols: ['Mã', 'Phát hiện', 'Số người', 'Mức', 'Việc cần làm'], pick: 0,
      rows: [['F1', 'Phí giao hàng chỉ hiện ở bước cuối', 6, 'Cao', 'r', 'Đưa phí giao lên giỏ hàng'], ['F2', 'Phải nhập lại địa chỉ khi mua lần hai', 5, 'Cao', 'r', 'Lưu địa chỉ cho khách có tài khoản'], ['F3', 'Không có chỗ ghi lời nhắn cho người nhận', 5, 'Vừa', 'o', 'Thêm ô lời nhắn ở trang hộp quà'],
        ['F4', 'Chữ mô tả nhạt, khó đọc ngoài nắng', 3, 'Vừa', 'o', 'Đổi màu chữ phụ cho đủ tương phản'], ['F5', 'Không rõ đã thêm vào giỏ hay chưa', 2, 'Thấp', 'b', 'Thêm thông báo sau khi thêm']]},
    // 3. the order flow with the error branch
    flow: {url: 'luong/dat-hop-qua', h: 'Luồng đặt hộp quà trên điện thoại', sub: '6 màn hình · 2 câu hỏi rẽ nhánh', screens: 6, questions: 2,
      row1: ['Vào từ quảng cáo', 'M01 Trang hộp quà', 'M02 Chọn hộp và lời nhắn', 'M03 Giỏ hàng, thấy phí giao'],
      m04: 'M04 Địa chỉ giao', q1: 'Đã có tài khoản?', yes1: 'Chọn địa chỉ đã lưu', no1: 'Nhập địa chỉ mới', pay: 'M05 Thanh toán', q2: 'Thanh toán thành công?', yes2: 'M06 Xác nhận đơn', no2: 'Báo lỗi, thử lại', back: '↺ M05 Thanh toán'},
    // 4a. card sort (14 people, 12 cards, 6 shown) and 4b. tree test (36 people, 4 tasks)
    sort: {url: 'cau-truc/phan-nhom-the', h: 'Phân nhóm thẻ', sub: '14 người · 12 thẻ', people: 14, cards: 12, kpi: [['Người tham gia', 14], ['Thẻ', 12], ['Nhóm khách tự đặt', 4]], cols: ['Thẻ', 'Nhóm xếp nhiều nhất', 'Cùng xếp'], weak: 4, shown: 'Hiển thị 6 trong 12 thẻ',
      rows: [['Nến hoa nhài 180 g', 'Nến thơm', 'b', 13], ['Hộp quà 3 nến', 'Quà tặng', 'g', 12], ['Phí giao hàng', 'Hỗ trợ', 'o', 11], ['Chính sách đổi trả', 'Hỗ trợ', 'o', 12], ['Quà tặng doanh nghiệp', 'Quà tặng', 'g', 6], ['Câu chuyện thương hiệu', 'Về chúng tôi', 'r', 9]]},
    tree: {url: 'cau-truc/thu-cay-thong-tin', h: 'Thử cây thông tin', sub: '36 người · 4 nhiệm vụ', people: 36, weak: 3, cols: ['Nhiệm vụ', 'Tìm đúng', 'Đi thẳng', 'Trung vị'],
      kpi: [['Tìm đúng', '82%', '118/144 lượt'], ['Đi thẳng, không quay lại', '63%', '91/144 lượt'], ['Nhiệm vụ cần sửa', 1]],
      rows: [['Tìm hộp quà 3 nến', 33, 28, '9 giây'], ['Tìm phí giao hàng', 30, 19, '14 giây'], ['Tìm cách đổi trả', 34, 32, '8 giây'], ['Đặt quà cho doanh nghiệp', 21, 12, '22 giây']]},
    // 5. wireframes of the three middle screens of the flow
    wire: {url: 'khung-day/gio-dia-chi-thanh-toan', h: 'Khung dây: giỏ hàng, địa chỉ, thanh toán', sub: 'M03 · M04 · M05 · điện thoại 390 × 844', item: 'Hộp quà 3 nến', price: 390000, ship: 30000, msg: 'Chúc Lan một mùa thơm',
      spec: [['Khung', '390 × 844'], ['Lưới', '4 cột · lề 16 · khoảng cột 12'], ['Khoảng cách', '4 · 8 · 12 · 16 · 24 · 32'], ['Nút', 'Cao 48 · bo góc 8']]},
    // 6. the four states of the cart screen
    st: {url: 'he-thong/trang-thai-man-hinh', h: 'Trạng thái màn hình: Giỏ hàng', sub: 'M03 · 4 trạng thái', list: ['Đang tải', 'Trống', 'Lỗi mạng', 'Có hàng'],
      empty: {t: 'Giỏ hàng đang trống', m: 'Chọn một hộp quà để bắt đầu.', b: 'Xem hộp quà'}, err: {t: 'Chưa tải được giỏ hàng', m: 'Kiểm tra kết nối mạng rồi thử lại. Hàng bạn chọn vẫn được giữ.', b: 'Thử lại'}},
    // 7. the states of a phone field (five) and of the main button (six)
    fm: {url: 'he-thong/o-nhap-va-nut', h: 'Thành phần: Ô nhập và Nút', sub: 'Số điện thoại · 5 trạng thái · nút 6 trạng thái', btn: ['Mặc định', 'Di chuột', 'Đang bấm', 'Focus', 'Vô hiệu', 'Đang tải'], spec: 'Cao 48 · bo góc 8 · chữ 16/24 · viền focus 3 px, cách nút 2 px',
      fields: [['Trống', '', 'Ví dụ: 0901234567', 'Chỉ dùng để shipper gọi khi giao', 'empty'], ['Đang nhập', '09012', '', 'Bàn phím số tự bật trên điện thoại', 'focus'], ['Lỗi', '090123', '', 'Số điện thoại cần đủ 10 chữ số. Ví dụ: 0901234567', 'error'],
        ['Đúng', '0901234567', '', 'Đã nhận số điện thoại', 'ok'], ['Vô hiệu', 'Nguyễn Thu Mai', '', 'Lấy từ tài khoản, sửa ở trang Hồ sơ', 'off']]},
    // 8. contrast of the secondary text and of the button label, before and after; the ratios are checked by the test
    con: {url: 'tiep-can/tuong-phan', h: 'Kiểm tra tương phản màu', sub: 'WCAG 2.2 · mức AA', rule: 'Chữ thường cần từ 4,5:1 · chữ lớn và biểu tượng cần từ 3:1',
      groups: [['Chữ phụ trên nền trắng', 'Giao từ 30.000₫', ['#A89B88', '#FFFFFF', '2,72'], ['#6B5D4A', '#FFFFFF', '6,38']], ['Chữ trên nút', 'Thêm vào giỏ', ['#FFFFFF', '#B0722A', '3,97'], ['#FFFFFF', '#7A4A21', '7,42']]],
      tokens: [['màu/chữ-phụ', '#6B5D4A'], ['màu/chính', '#7A4A21'], ['bo/nút', '8'], ['chữ/thân', '16/24']]},
    // 9. the clickable prototype: six frames, five links connected, the error branch still open; one frame opened with its hotspot
    proto: {url: 'ban-mau/luong-dat-hang', h: 'Bản mẫu: luồng đặt hộp quà', sub: '6 màn hình · 5 liên kết đã nối', open: 2, connected: 'Đã nối 5/6 liên kết', err: 'Nhánh lỗi: M05 báo lỗi, ở lại M05',
      frames: [['M01', 'Trang hộp quà'], ['M02', 'Chọn hộp, lời nhắn'], ['M03', 'Giỏ hàng'], ['M04', 'Địa chỉ giao'], ['M05', 'Thanh toán'], ['M06', 'Xác nhận đơn']], links: ['Chọn hộp', 'Thêm vào giỏ', 'Tiếp tục', 'Tiếp tục', 'Đặt hàng'],
      hot: [['Khi', 'Bấm nút “Tiếp tục”'], ['Chuyển tới', 'M04 Địa chỉ giao'], ['Hiệu ứng', 'Trượt sang trái · 200 ms'], ['Quay lại', 'Vuốt từ mép trái']]},
    // 10. the usability test: 6 people x 4 tasks, 19 of 24 done (79%)
    ut: {url: 'thu-nguoi-dung/ket-qua', h: 'Thử với người dùng: bản mẫu', sub: '6 người · 4 nhiệm vụ · 12–14/09/2026', people: 6, pick: 2, kpi: [['Hoàn thành', '79%', '19/24 lượt'], ['Điểm SUS', '78', 'mức trung bình 68'], ['Vấn đề mới', 4]],
      tasks: [['T1', 'Mua hộp quà', [1, 1, 1, 1, 1, 1]], ['T2', 'Ghi lời chúc', [1, 1, 0, 1, 1, 1]], ['T3', 'Nói phí giao', [1, 0, 1, 0, 0, 1]], ['T4', 'Chuyển khoản', [1, 1, 1, 1, 1, 0]]],
      issues: [['Phí giao ở giỏ hàng bị bỏ qua', '3 người', 'r'], ['Ô lời nhắn nằm dưới màn hình đầu', '1 người', 'o'], ['Nút Chuyển khoản dễ bấm nhầm Tiền mặt', '1 người', 'o'], ['Chưa rõ nút lưu địa chỉ', '1 người', 'o']]},
    // 11. accessibility: what a screen reader would read on M01 (two of six have no name) and the audit of six screens
    ay: {url: 'tiep-can/cay-tiep-can', h: 'Cây tiếp cận: M01 Trang hộp quà', sub: 'Nội dung mà trình đọc màn hình sẽ đọc', fix: 'Gợi ý: đặt tên nút “Giỏ hàng, 1 sản phẩm” và mô tả ảnh thứ hai', cols: ['Vai trò', 'Tên truy cập'],
      rows: [['heading · cấp 1', 'Hộp quà tặng'], ['img', 'Hộp quà 3 nến màu kem, buộc nơ nâu'], ['img', ''], ['link', 'Xem chi tiết hộp quà 6 nến'], ['button', 'Thêm vào giỏ'], ['button', '']],
      audit: {h: 'Rà soát tiếp cận: 6 màn hình', sub: 'WCAG 2.2 · kiểm tra bằng công cụ và bằng tay', before: [6, 9], after: [2, 5], fixed: 8, clean: 'M05 và M06 không còn lỗi nào',
        rows: [['M01 Trang hộp quà', 2, 2, 3], ['M02 Chọn hộp, lời nhắn', 0, 1, 2], ['M03 Giỏ hàng', 0, 1, 2], ['M04 Địa chỉ giao', 0, 1, 1], ['M05 Thanh toán', 0, 0, 0], ['M06 Xác nhận đơn', 0, 0, 0]]}}
  },
  // CRO: the "Quà tặng doanh nghiệp" page of the made-up shop, a quote form on it; the numbers are the same on every screen (see the checks in test-film-universe.mjs)
  cro: {
    // a generic notebook (not a real product) and the menu of the behaviour tool
    tool: {brand: 'Sổ tối ưu', logo: 'S', prop: 'Quà tặng doanh nghiệp (mẫu)', nav: [['filter', 'Phễu'], ['eye', 'Hành vi'], ['flag', 'Giả thuyết'], ['sync', 'Thử nghiệm'], ['list', 'Biểu mẫu'], ['trend', 'Kết quả']]},
    clr: {brand: 'Clarity', logo: 'C', prop: 'Nhà Thơm (mẫu)', nav: [['dash', 'Bảng điều khiển'], ['play', 'Bản ghi'], ['eye', 'Bản đồ nhiệt'], ['gear', 'Cài đặt']]},
    // the situation: a sheet of ideas, and three questions nobody can answer
    sit: {url: 'bangtinh.nhathom.example/y-tuong-tang-lead', h: 'Ý tưởng tăng lượt gửi form', meta: 'Trang Quà tặng doanh nghiệp · 14 ngày gần nhất', visits: 24000, leads: 1208, total: 10,
      rows: [['Đổi nút sang màu cam', 'Lan', 'Cho nổi hơn'], ['Thêm video giới thiệu', 'Hải', 'Khách thích xem video'], ['Thêm đồng hồ đếm ngược', 'Trang', 'Tạo cảm giác gấp'], ['Rút form còn 3 ô', 'Minh', 'Form dài quá'], ['Thêm nhiều ảnh hộp quà', 'Vy', 'Trang đẹp hơn'], ['Viết lại tiêu đề', 'Đức', 'Chưa hấp dẫn']],
      pick: [0, 3], asks: ['Khách bỏ trang ở bước nào?', 'Ý tưởng nào làm trước?', 'Sửa xong, biết tốt hơn bằng cách nào?']},
    // 1. the funnel of the form (24.000 -> 5.520 -> 3.280 -> 1.208) and the same steps by device (phone + computer add up to each step)
    fun: {h: 'Khám phá phễu: gửi form báo giá', sub: '01–14/08/2026 · /qua-tang-doanh-nghiep', chip: ['Mọi thiết bị', 'Điện thoại và máy tính'],
      steps: [['Vào trang', 'page_view', 24000], ['Thấy form', 'form_view', 5520], ['Bắt đầu điền', 'form_start', 3280], ['Gửi thành công', 'generate_lead', 1208]], pick: 1,
      dev: [['Vào trang', 16800, 7200], ['Thấy form', 3360, 2160], ['Bắt đầu điền', 1840, 1440], ['Gửi thành công', 440, 768], ['Gặp lỗi ở form', 780, 180]], devPick: [3, 4]},
    // 2. DebugView on a real phone: the events of one try, and the parameters of three of them
    dbg: {device: 'iPhone (mẫu)', id: 'bao-gia-qua-doanh-nghiep', page: '/qua-tang-doanh-nghiep',
      stream: [['0:00', 'page_view'], ['0:06', 'scroll'], ['0:14', 'form_view'], ['0:21', 'form_start'], ['0:34', 'form_error'], ['0:41', 'form_error'], ['1:07', 'generate_lead']], picks: [3, 4, 6], key: 6,
      params: [[['form_id', 'bao-gia-qua-doanh-nghiep'], ['field_name', 'full_name'], ['page_path', '/qua-tang-doanh-nghiep']],
        [['form_id', 'bao-gia-qua-doanh-nghiep'], ['field_name', 'phone'], ['error_type', 'invalid_format'], ['page_path', '/qua-tang-doanh-nghiep']],
        [['form_id', 'bao-gia-qua-doanh-nghiep'], ['page_path', '/qua-tang-doanh-nghiep']]]},
    // 3. the click map and the scroll map of the phone (16.800 sessions)
    heat: {sub: 'Điện thoại · 14 ngày · 16.800 phiên (mẫu)', sessions: 16800, tabs: ['Bấm', 'Cuộn', 'Vùng'],
      hot: [['Số điện thoại trên đầu trang', 14.2, 0], ['Nút “Nhận báo giá”', 11.6, 0], ['Logo khách hàng, không có liên kết', 8.9, 1], ['Nút menu', 6.1, 0]],
      scroll: [['Tiêu đề, mô tả', 100, 'g'], ['Ba lợi ích', 68, 'g'], ['Khách hàng, ảnh', 41, 'o'], ['Form nhận báo giá', 20, 'r'], ['Chân trang', 12, 'r']]},
    // 4. the dashboard with the signs of behaviour (24.000 sessions) and the recordings that follow from "rage clicks"
    rec: {dash: {sub: 'Mọi thiết bị · 14 ngày · 01–14/08/2026', sessions: 24000, kpi: [['Phiên', '24.000'], ['Trang mỗi phiên', '1,8'], ['Độ sâu cuộn trung bình', '46%'], ['Thời gian hoạt động', '0:52']],
        sig: [['Bấm liên tục', 624, 'r'], ['Bấm vào chỗ không có tác dụng', 1824, 'o'], ['Quay lại nhanh', 984, 'o'], ['Cuộn quá mức', 456, 'g']]},
      sub: 'Bộ lọc: Bấm liên tục · Điện thoại · /qua-tang-doanh-nghiep', list: [['0:41', 14], ['0:52', 19], ['1:03', 11], ['0:48', 17], ['1:12', 12]], pick: 0, err: 'Dữ liệu không hợp lệ', mask: 'Clarity che nội dung nhập vào ô',
      form: [['Họ và tên', '••••••••••'], ['Số điện thoại', '••••• ••• •••']], len: 41, at: 34},
    // 5. the hypothesis card of H1 and the ranking of six hypotheses (score = mean of impact, ease and confidence)
    ice: {id: 'H1', h: 'H1 · Nút “Nhận báo giá” ở màn hình đầu', sub: 'Điện thoại · trang Quà tặng doanh nghiệp', tabs: ['Thẻ giả thuyết', 'Xếp hạng'],
      rows: [['Căn cứ', 'Chỉ 20% người xem trên điện thoại cuộn tới form. Nút “Nhận báo giá” nằm sau phần Ba lợi ích.'], ['Thay đổi', 'Thêm nút “Nhận báo giá” ngay dưới tiêu đề, bấm sẽ cuộn tới form. Chỉ áp dụng cho điện thoại.'], ['Kỳ vọng', 'Nhiều người hơn tới được form và gửi thành công.'],
        ['Chỉ số chính', 'Gửi thành công trên lượt vào trang, điện thoại.'], ['Không được giảm', 'Lead phù hợp trên 100 lượt vào; tốc độ tải trang (LCP).'], ['Cách đo', 'Chia 50/50 hai bản, chạy 14 ngày, mỗi bản ít nhất 6.460 lượt vào.']], pick: [0, 3, 4],
      items: [['H1', 8, 9, 7, 'Nút ở màn hình đầu'], ['H2', 8, 6, 8, 'Hiện phí giao ở giỏ hàng'], ['H3', 6, 9, 6, 'Ghi vì sao cần số điện thoại'], ['H4', 7, 8, 5, 'Ô chọn số hộp dự kiến'], ['H5', 7, 6, 6, 'Rút form còn 5 ô'], ['H6', 6, 7, 5, 'Nhận xét của khách doanh nghiệp']]},
    // 6. the sample size and the set-up of the A/B test: 6.460 each, 12.920 together, 1.200 visits a day on a phone, 14 days
    abs: {tabs: ['Tính cỡ mẫu', 'Thiết lập'], perDay: 1200, per: 6460, total: 12920, days: 11, plan: 14,
      calc: [['Tỷ lệ gửi hiện tại (điện thoại)', '3,8%'], ['Thay đổi nhỏ nhất đáng quan tâm', '+1,0 điểm'], ['Mức tin cậy', '95%'], ['Sức mạnh thống kê', '80%'], ['Lượt vào mỗi ngày (điện thoại)', '1.200']],
      setup: [['Tên', 'H1 · Nút “Nhận báo giá” ở màn hình đầu'], ['Trang', '/qua-tang-doanh-nghiep'], ['Đối tượng', 'Điện thoại, màn hình rộng dưới 768 px'], ['Chia lượt vào', ''], ['Mục tiêu chính', 'generate_lead (gửi thành công)'], ['Mục tiêu bảo vệ', 'Lead phù hợp trên 100 lượt vào, lấy từ CRM'], ['Thời gian', '29/08 – 11/09/2026 · 14 ngày'], ['Cỡ mẫu tối thiểu', '12.920 lượt vào (6.460 mỗi bản)']],
      a: 'Bản gốc: nút sau phần Ba lợi ích', b: 'Thêm nút dưới tiêu đề, bấm sẽ cuộn tới form', start: 'Bắt đầu thử nghiệm', toast: 'Thử nghiệm H1 đã bắt đầu ngày 29/08', pick: [2, 5]},
    // 7. the result: A 8.412 visits and 320 leads, B 8.388 and 402; the checks and the guard metrics
    res: {tabs: ['Kết quả', 'Kiểm tra'], a: {visits: 8412, leads: 320, fit: 131}, b: {visits: 8388, leads: 402, fit: 150}, ci: [0.38, 0.99, 1.6], need: 12920, days: 14,
      checks: ['Đủ 14 ngày, hai chu kỳ tuần', 'Đủ cỡ mẫu: 16.800 lượt, hơn mức 12.920 đã định', 'Chia mẫu 8.412 và 8.388, khớp 50/50'],
      guard: [['Lead phù hợp trên 100 lượt vào', '1,56', '1,79', 'Tăng', 'g'], ['Tỷ lệ phù hợp trong lead', '40,9%', '37,3%', 'Giảm nhẹ, theo dõi', 'o'], ['LCP điện thoại (p75)', '2,4 giây', '2,4 giây', 'Không đổi', 'g']],
      weeks: [['29/08 – 04/09', '3,88%', '4,92%', '+1,04'], ['05/09 – 11/09', '3,73%', '4,67%', '+0,94']]},
    // 8. the form by field: people who reach a field, stop there, and meet an error (the stops add up to 3.280 - 1.208, the errors to 960)
    form: {tabs: ['Theo từng ô', 'Trước và sau'], started: 3280, sent: 1208, errors: 960, pick: 1,
      fields: [['Họ và tên', 3280, 150, 30, '4 giây'], ['Số điện thoại', 3130, 1102, 700, '11 giây'], ['Email', 2028, 240, 190, '9 giây'], ['Công ty', 1788, 310, 0, '7 giây'], ['Số hộp dự kiến', 1478, 120, 0, '5 giây'], ['Ngày cần giao', 1358, 90, 40, '8 giây'], ['Ghi chú', 1268, 60, 0, '14 giây']],
      name: 'Nguyễn Văn An', phone: '0900 000 000', mail: 'an***@example.com', bad: 'Dữ liệu không hợp lệ', hint: 'Ví dụ: 0900 000 000 hoặc +84 900 000 000',
      before: 'Bàn phím chữ, chỉ nhận số viết liền, lỗi chung báo ở đầu form.', after: 'Bàn phím số, nhận dấu cách và +84, lỗi chỉ ra đúng ô và cách sửa.',
      fix: {errs: [960, 380], leads: [1208, 1408], fit: [487, 568], days: '01–14/08 và 15–28/08'}},
    // 9. the cart before and after: the delivery fee is shown at once (378.000 + 30.000 = 408.000)
    cart: {url: 'nhathom.example/gio-hang', item: 'Hộp quà 3 nến (mẫu) × 2', sub: 378000, ship: 30000, days: '2–3 ngày', before: 'Tính ở bước sau', note: 'Khách thấy tổng tiền ngay ở giỏ hàng, trước khi nhập địa chỉ.'},
    // 10. the quality of the leads by version (from the CRM) and the decision that closes the test
    qual: {tabs: ['Khách theo bản', 'Quyết định'], sub: '29/08 – 11/09/2026 · điện thoại · dữ liệu từ CRM', pick: 3,
      rows: [['11/09', 'Nguyễn Thu Hà', 'B', 'Công ty Ánh Dương (mẫu)', '40 hộp', 'Phù hợp'], ['11/09', 'Trần Quốc Việt', 'A', 'Cửa hàng An Phát (mẫu)', '3 hộp', 'Chưa phù hợp'], ['10/09', 'Lê Minh Châu', 'B', 'Công ty Hải Nam (mẫu)', '25 hộp', 'Phù hợp'], ['10/09', 'Phạm Gia Bảo', 'B', '—', '2 hộp', 'Chưa phù hợp'], ['09/09', 'Đặng Mỹ Linh', 'A', 'Ngân hàng Bình An (mẫu)', '120 hộp', 'Phù hợp']],
      decision: 'Áp dụng bản B cho điện thoại từ 12/09', dsub: 'Ghi ngày 12/09/2026',
      why: [['Vì sao', 'Tỷ lệ gửi tăng +0,99 điểm (khoảng +0,38 đến +1,60), đủ mẫu, cao hơn ở cả hai tuần.', 'g'], ['Cần theo dõi', 'Tỷ lệ phù hợp giảm từ 40,9% còn 37,3%. Theo dõi 4 tuần; nếu còn giảm thì thử H4.', 'o'], ['Chưa kết luận', 'Máy tính không thử nên giữ nguyên. Kết quả chỉ nói về trang này trên điện thoại.', 'n'], ['Việc tiếp', 'Thử H3 (ghi vì sao cần số điện thoại), dự kiến từ 13/10.', 'b']]},
    // 11. eight weeks of leads with the dates of the changes, and the log of the rounds
    trend: {tabs: ['Lead theo tuần', 'Nhật ký vòng'], first: 1208, now: 1573, change: '+30,2%',
      weeks: [['01–07/08', 590], ['08–14/08', 618], ['15–21/08', 689], ['22–28/08', 719], ['29/08–04/09', 705], ['05–11/09', 785], ['12–18/09', 776], ['19–25/09', 797]],
      marks: [[2, 1, 'Sửa form 15/08'], [4, 2, 'Thử A/B 29/08 – 11/09'], [6, 2, 'Áp dụng B 12/09']], mail: [5, 'Bản tin email 09/09'],
      rounds: [['Vòng 1', '960 người gặp lỗi form', 'Sửa kiểm tra số điện thoại', 'So trước/sau, mỗi bên 14 ngày', 'Lead 1.208 lên 1.408'], ['Vòng 2', 'Chỉ 20% tới form (điện thoại)', 'Thêm nút dưới tiêu đề', 'A/B 14 ngày', 'Tỷ lệ gửi 3,80% lên 4,79%'], ['Vòng 3', 'Dừng 11 giây ở ô số điện thoại', 'Ghi vì sao cần số (H3)', 'A/B dự kiến từ 13/10', 'Chưa có']]}
  },
  // the maintenance of the made-up site (service Bảo trì website): the figures equal scripts/web-atlas/apps-bt*.mjs and "wp" above; period 07/09 – 06/10/2026, today 07/10/2026, dates dd/mm
  bt: {
    // the notebook of the maintenance team (a generic tool, not a real product) and the menu of the monitoring service
    tool: {brand: 'Sổ bảo trì', logo: 'B', prop: 'Nhà Thơm (mẫu)', nav: [['dash', 'Tổng quan'], ['shield', 'Sao lưu'], ['repeat', 'Cập nhật'], ['lock', 'Bảo mật'], ['bell', 'Sự cố'], ['list', 'Báo cáo']]},
    up: {brand: 'Giám sát', logo: 'G', prop: 'Nhà Thơm (mẫu)', nav: [['dash', 'Tổng quan'], ['warn', 'Sự cố'], ['link', 'Trang trạng thái'], ['bell', 'Thông báo'], ['gear', 'Cài đặt']]},
    // the situation: the group chat of the shop on the morning the site does not open; the three messages that are pinned because nobody can answer them
    sit: {url: 'chat.zalo.me', group: 'Nhà Thơm · website', members: 4, day: 'Hôm nay',
      msgs: [['Thu Hương', '08:02', 'Chị Trang ơi, khách nhắn web vào không được từ sáng'], ['Hà Trang', '08:05', 'Mình cũng thử rồi, cứ báo lỗi. Ai đang giữ tài khoản hosting?'], ['Lan Anh', '08:11', 'Plugin báo có 2 bản cập nhật, bấm luôn được không?'], ['Minh Châu', '08:14', 'Bản sao lưu gần nhất là hôm nào, lưu ở đâu nhỉ?']],
      pick: [1, 3], asks: ['Web hỏng lúc nào, ai biết trước?', 'Cập nhật có làm hỏng web không?', 'Hỏng thì khôi phục từ bản nào?']},
    // 1. the Drive folder of the copies: 28 files = 14 databases + 14 file copies (the plan keeps 14 of each); the folder belongs to the shop and is shared with 2 people
    drive: {url: 'drive.google.com/drive/folders/nhathom.example', crumbs: ['Drive của tôi', 'Sao lưu website', 'nhathom.example'], share: 'Chia sẻ với 2 người · thư mục đứng tên Nhà Thơm (mẫu)', people: [['L', 'Lan Anh'], ['T', 'Hà Trang']],
      rows: [['sql', 'csdl-2026-10-07-0200.sql.gz', 'tôi', '7 thg 10, 2026', '38 MB'], ['sql', 'csdl-2026-10-06-0200.sql.gz', 'tôi', '6 thg 10, 2026', '38 MB'], ['sql', 'csdl-2026-10-05-0200.sql.gz', 'tôi', '5 thg 10, 2026', '37 MB'], ['zip', 'tep-2026-10-04-0230.zip', 'tôi', '4 thg 10, 2026', '1,2 GB'], ['doc', 'cach-khoi-phuc.docx', 'Hà Trang', '12 thg 8, 2026', '24 KB']],
      total: 28, db: 14, files: 14, keep: 14, note: '28 tệp: 14 bản cơ sở dữ liệu (khoảng 0,5 GB) và 14 bản tệp (khoảng 16,8 GB). Bản cũ hơn tự xóa.', pick: [0, 3]},
    // 2. the restore test of 30/09 on the staging copy: pick a copy, pick the target, the four steps (2 + 11 + 3 + 2 = 18 minutes)
    rest: {url: 'nhathom.example/wp-admin/admin.php?page=sao-luu&tab=khoi-phuc', h: 'Khôi phục', sub: 'Thực hiện 30/09/2026 10:15',
      copies: [['27/09/2026 02:30 · Tệp và cơ sở dữ liệu', '1,2 GB · Google Drive (mẫu)'], ['26/09/2026 02:00 · Cơ sở dữ liệu', '38 MB · Google Drive (mẫu)']],
      to: [['Bản thử · staging.nhathom.example', 'Website chính không bị ảnh hưởng'], ['Website chính · nhathom.example', 'Chỉ dùng khi thật sự cần, sau khi sao lưu bản hiện tại']],
      steps: [['Cơ sở dữ liệu', '38 MB', 2], ['Tệp tải lên (ảnh, tài liệu)', '1,1 GB', 11], ['Plugin và giao diện', '6 plugin, 1 giao diện', 3], ['Kiểm tra trang chủ, biểu mẫu, đặt hàng thử', 'Đạt cả ba', 2]], total: 18, btn: 'Bắt đầu khôi phục', done: 'Trang chủ, biểu mẫu và đặt hàng thử chạy bình thường trên bản thử.'},
    // 3. the updates in the notebook: two wait (the same two as in "wp"), the changelog of one of them, then the log of the month (7 = 6 passed + 1 put back)
    upd: {url: 'sobaotri.nhathom.example/cap-nhat', h: 'Cập nhật', sub: 'Kỳ 07/09 – 06/10/2026', tabs: ['Đang chờ', 'Nhật ký kỳ'],
      wait: [['Bảo mật và tường lửa', '7.1.4', '7.2.0', 'Trung bình', 'Cập nhật luật chặn'], ['Sao lưu tự động', '3.4.1', '3.5.0', 'Thấp', 'Đổi cách đặt tên tệp sao lưu']], pick: 1,
      card: {h: 'Sao lưu tự động 3.5.0', date: '30/09/2026', lines: ['Thêm cảnh báo khi nơi lưu gần đầy.', 'Sửa lỗi báo sai dung lượng còn trống của nơi lưu.', 'Đổi cách đặt tên tệp sao lưu: thêm giờ vào tên tệp.'], hot: 2, todo: 'Thử trên bản thử, rồi sửa quy tắc dọn bản cũ nếu quy tắc dựa vào tên tệp.', btn: 'Thử trên bản thử'},
      kpi: [['Thành phần đã cập nhật', '7'], ['Đạt ngay', '6'], ['Quay lại bản trước', '1'], ['Đang chờ', '2']],
      log: [['08/09', 'Lõi WordPress (bản vá bảo mật)', 'Tự động', 'Không cần', 'Đạt'], ['09/09', 'Biểu mẫu liên hệ', '5.9.1 → 5.9.2', 'Bản thử', 'Đạt'], ['11/09', 'Bảo mật và tường lửa', '7.1.3 → 7.1.4', 'Bản thử', 'Đạt'], ['15/09', 'Tối ưu ảnh', '2.7.4 → 2.8.0', 'Bản thử', 'Quay lại 2.7.4'], ['18/09', 'Bộ nhớ đệm trang', '1.6.2 → 1.6.3', 'Bản thử', 'Đạt'], ['22/09', 'Sao lưu tự động', '3.4.0 → 3.4.1', 'Bản thử', 'Đạt'], ['29/09', 'Giao diện Nhà Thơm', '2.3.0 → 2.3.1', 'Bản thử', 'Đạt']], back: 3,
      note: 'Lỗi lọt qua bản thử vì ảnh chỉ được xem trên máy tính; từ đó mục kiểm tra ảnh xem cả điện thoại. Cập nhật lại 25/09, đạt.'},
    // 4. the file scan of the security plugin (4.912 files = 2.847 + 1.380 + 312 + 373)
    scan: {url: 'nhathom.example/wp-admin/admin.php?page=bao-mat&tab=quet', h: 'Quét tệp', sub: 'Lần quét gần nhất · 07/10/2026 03:00', btn: 'Quét lại', time: '4 phút 12 giây',
      rows: [['Lõi WordPress', 2847, 'So với bản gốc của WordPress', 'Khớp'], ['Plugin', 1380, 'So với bản gốc trong kho plugin', 'Khớp'], ['Giao diện', 312, 'So với bản đã lưu lần cập nhật cuối', 'Khớp'], ['Thư mục tải lên', 373, 'Tìm tệp chạy được (.php)', 'Không có']], total: 4912, changed: 0, malware: 0,
      note: 'Kết quả đúng tại thời điểm quét, có ngày giờ; không phải lời hứa an toàn.'},
    // 5. the security of the month: the counters, the three components to deal with (levels: g low, y medium, r out of support), then the logins that were blocked (the rows of "wp".login)
    sec: {url: 'sobaotri.nhathom.example/bao-mat/2026-09', h: 'Bảo mật · kỳ 07/09 – 06/10/2026', sub: 'Số mẫu', tabs: ['Thành phần cần xử lý', 'Đăng nhập'],
      kpi: [['Đăng nhập sai bị chặn', '128'], ['Địa chỉ IP bị khóa', '9'], ['Mã độc phát hiện', '0'], ['Lỗ hổng đã biết còn mở', '2']],
      rows: [['Bảo mật và tường lửa', '7.1.4', 'Trung bình', 'y', '7.2.0', 'Cập nhật tuần này, thử trên bản thử'], ['Sao lưu tự động', '3.4.1', 'Thấp', 'g', '3.5.0', 'Cập nhật cùng đợt'], ['Slider ảnh cũ (đã tắt)', '1.2.0', 'Hết cập nhật', 'r', '—', 'Xóa hẳn khỏi máy chủ']], pick: [0, 2],
      logins: [['07/10 02:14', 'hatrang', '203.0.113.24', 'Thành công', 'g'], ['07/10 01:59', 'admin', '198.51.100.7', 'Bị khóa 30 phút', 'r'], ['07/10 01:58', 'admin', '198.51.100.7', 'Sai mật khẩu × 5', 'o'], ['06/10 17:40', 'minhchau', '203.0.113.58', 'Thành công', 'g'], ['06/10 08:31', 'thuhuong', '203.0.113.91', 'Thành công', 'g']], hit: [1, 2]},
    // 6. the monitor: five points (a page must open, a word must show, the certificate and the domain must not run out), then who is told and when
    mon: {url: 'giamsat.example/monitors', h: 'Điểm theo dõi', sub: '5 điểm · tất cả đang hoạt động', recheck: 'Khi một điểm lỗi, dịch vụ kiểm tra lại mỗi 1 phút trước khi gửi thông báo.',
      rows: [['nhathom.example', 'Mở được (mã 200)', '5 phút', 'Hoạt động'], ['nhathom.example/lien-he', 'Có chữ “Gửi yêu cầu” trên trang', '5 phút', 'Hoạt động'], ['nhathom.example/gio-hang', 'Mở được (mã 200)', '5 phút', 'Hoạt động'], ['Chứng chỉ SSL', 'Còn hạn, báo trước 30 ngày', '1 ngày', 'Còn 61 ngày'], ['Tên miền', 'Còn hạn, báo trước 60 ngày', '1 ngày', 'Hết hạn 12/2027']], pick: [1, 3],
      rules: ['Báo khi 2 lần kiểm tra liên tiếp thất bại', 'Báo người thứ hai khi 15 phút chưa ai nhận', 'Báo khi chứng chỉ SSL còn 30 ngày', 'Báo khi trang mở lại'],
      people: [['Đội bảo trì ONMATE', 'Email, tin nhắn SMS', 'Nhận đầu tiên, bấm “Đã nhận”'], ['Hà Trang (Nhà Thơm)', 'Email, Zalo (mẫu)', 'Được báo cùng lúc để biết'], ['Lan Anh (Nhà Thơm)', 'Email', 'Nhận khi quá 15 phút chưa ai nhận']]},
    // 7. the report of the uptime: three periods of 30 days (down minutes 0, 4 and 9 = 2 incidents of 7 + 2 minutes in the last one) and the three points
    upt: {url: 'giamsat.example/bao-cao', h: 'Báo cáo hoạt động', sub: 'Ba kỳ 30 ngày liền nhau', days: 30,
      periods: [['Tới 06/08', '100,00%', 'Không sự cố', 380, 0, 0], ['Tới 06/09', '99,99%', '1 sự cố · 4 phút', 395, 1, 4], ['Tới 06/10', '99,98%', '2 sự cố · 9 phút', 420, 2, 9]],
      points: [['Trang chủ', '99,98%', '420 ms'], ['Trang Liên hệ', '99,98%', '435 ms'], ['Trang Giỏ hàng', '99,98%', '510 ms']], pick: 2},
    // 8. the error log of the hosting on 02/10: a warning, a batch that starts, the memory runs out twice (256 MB), the queue is paused by hand
    log: {url: 'hosting.example/nhathom/nhat-ky-loi', brand: 'Quản lý hosting', logo: 'H', prop: 'nhathom.example', h: 'Nhật ký lỗi', sub: '/home/nhathom/logs/error_log · 02/10/2026', day: '02/10/2026', level: 'Tất cả mức', find: 'toi-uu-anh',
      nav: [['dash', 'Tổng quan'], ['list', 'Tệp'], ['box', 'Cơ sở dữ liệu'], ['warn', 'Nhật ký lỗi'], ['code', 'Phiên bản PHP'], ['shield', 'Sao lưu']],
      lines: [['03:08:55', 'w', 'PHP Warning:  Undefined array key "size" in …/plugins/toi-uu-anh/includes/queue.php on line 214'], ['03:10:02', 'i', 'toi-uu-anh: batch 214 images started (background task)'], ['03:11:40', 'f', 'PHP Fatal error:  Allowed memory size of 268435456 bytes exhausted (tried to allocate 41943040 bytes) in …/toi-uu-anh/includes/convert.php on line 87'], ['03:12:31', 'f', 'PHP Fatal error:  Allowed memory size of 268435456 bytes exhausted (tried to allocate 41943040 bytes) in …/toi-uu-anh/includes/convert.php on line 87'], ['03:19:20', 'i', 'toi-uu-anh: queue paused by admin (user: baotri)']], pick: [2, 4], limit: 256,
      note: 'Máy chủ đặt múi giờ Asia/Ho_Chi_Minh, cùng giờ với nhật ký sự cố. Lỗi 503 trên website bắt đầu lúc 03:12.'},
    // 9. the incident of 02/10 03:12 (7 minutes) as a timeline, then the response times (1 + 1 + 2 + 3 = 7; the two incidents of the period: 7 and 2 minutes)
    inc: {url: 'giamsat.example/su-co/2026-10-02', h: 'Sự cố · 02/10/2026 03:12', sub: 'Đã xử lý · kéo dài 7 phút', host: 'nhathom.example', badge: 'Lỗi 503 · 7 phút', tabs: ['Dòng thời gian', 'Thời gian xử lý'],
      steps: [['03:12', 'Kiểm tra lần 1 thất bại', 'Trang trả về lỗi 503.', 'bad'], ['03:13', 'Kiểm tra lần 2 thất bại', 'Gửi thông báo qua email và Zalo (mẫu) cho đội bảo trì và Hà Trang.', 'bad'], ['03:14', 'Người trực đã nhận', 'Đội bảo trì bấm “Đã nhận” trên thông báo.', ''], ['03:16', 'Tìm ra nguyên nhân', 'Nhật ký lỗi: plugin Tối ưu ảnh dùng hết bộ nhớ.', ''], ['03:19', 'Trang mở lại', 'Tạm dừng tác vụ nền của plugin; kiểm tra trả về mã 200.', 'ok']], pick: [1, 3],
      memo: 'Biên bản sau sự cố gửi Hà Trang lúc 09:30 cùng ngày.',
      kpi: [['Phát hiện trung bình', '1 phút'], ['Khôi phục trung bình', '4,5 phút'], ['Tổng thời gian ngừng', '9 phút'], ['Hoạt động', '99,98%']],
      seg: [['Phát hiện', 1], ['Người nhận', 1], ['Tìm nguyên nhân', 2], ['Khôi phục', 3]],
      rows: [['02/10 03:12', 'Plugin Tối ưu ảnh hết bộ nhớ', '1 phút', '7 phút'], ['24/09 14:05', 'Hosting khởi động lại dịch vụ', '1 phút', '2 phút']]},
    // 10. the monthly report as a page to read: four tiles, what was done, what the business must decide (2), what comes next month
    rep: {url: 'baocao.nhathom.example/bao-tri/2026-10', kicker: 'BÁO CÁO BẢO TRÌ · KỲ 07/09 – 06/10/2026', h: 'nhathom.example', meta: 'Gửi: Hà Trang, Nhà Thơm (mẫu) · Lập bởi: Đội bảo trì · 07/10/2026',
      tiles: [['Sao lưu', '34', '30 CSDL, 4 tệp · thử khôi phục 1 lần, đạt'], ['Cập nhật', '7', '1 phải quay lại bản trước'], ['Sự cố', '2', 'Tổng 9 phút · hoạt động 99,98%'], ['Chờ quyết định', '2', 'Nâng PHP · xóa plugin cũ']],
      done: ['Cập nhật 7 thành phần; Tối ưu ảnh quay lại 15/09 và cập nhật lại 25/09.', 'Thử khôi phục 30/09 trên bản thử: 18 phút, đạt.', 'Xử lý sự cố 02/10: tạm dừng tác vụ nền của plugin Tối ưu ảnh.'],
      decide: [['Nâng PHP lên bản còn được hỗ trợ.', 'Bản đang dùng đã hết hỗ trợ bảo mật. Cần đồng ý để nhờ hosting nâng, thử trên bản thử trước. Hạn đề xuất: 31/10/2026.'], ['Xóa plugin Slider ảnh cũ.', 'Không còn trang nào dùng và không còn được cập nhật.']],
      next: ['Cập nhật Sao lưu tự động 3.5.0 và Bảo mật và tường lửa 7.2.0 sau khi thử trên bản thử.', 'Rà các tác vụ nền để thời gian phản hồi (hiện 420 ms) không tăng tiếp.']},
    // 11. the tasks of the period on a board (5 done + 2 doing + 2 waiting for the business = 9), then six periods of three measures (the last three equal "upt" and "inc")
    task: {url: 'sobaotri.nhathom.example/bao-cao', h: 'Báo cáo', sub: '9 việc · 6 kỳ', tabs: ['Việc trong kỳ', 'Xu hướng 6 kỳ'],
      cols: [['Đã xong', 'g', [['Cập nhật 7 thành phần', '08/09 – 29/09'], ['Thử khôi phục lên bản thử', '30/09 · 18 phút, đạt'], ['Xử lý sự cố 503', '02/10 · 7 phút'], ['Rà liên kết hỏng', '03/10 · sửa 3 liên kết'], ['Thử biểu mẫu liên hệ', 'Mỗi tuần, 4 lần']]],
        ['Đang làm', 'b', [['Dời tác vụ tối ưu ảnh sang 04:30', 'Phòng lặp lại sự cố 02/10'], ['Cập nhật 2 plugin', 'Đang thử trên bản thử']]], ['Chờ doanh nghiệp', 'o', [['Nâng PHP', 'Cần đồng ý · hạn 31/10'], ['Xóa plugin Slider ảnh cũ', 'Cần đồng ý']]]], pick: [[0, 1], [1, 0], [2, 0]],
      labels: ['06/05', '06/06', '06/07', '06/08', '06/09', '06/10'],
      trend: [['Hoạt động (%)', ['99,97', '99,99', '100,00', '100,00', '99,99', '99,98'], [70, 90, 100, 100, 90, 80]], ['Thời gian phản hồi trung bình (ms)', [400, 390, 385, 380, 395, 420], [80, 78, 77, 76, 79, 84]], ['Số sự cố', [2, 1, 0, 0, 1, 2], [80, 40, 4, 4, 40, 80]]]},
    // what to have ready
    ready: [['Quyền vào website và hosting', 'Tài khoản riêng cho từng người, không dùng chung'], ['Nơi lưu đứng tên doanh nghiệp', 'Một thư mục Drive, không phụ thuộc bên bảo trì'], ['Người nhận cảnh báo', 'Có tên, có kênh liên lạc, có người dự phòng'], ['Người quyết định', 'Một người đồng ý nâng PHP, xóa plugin cũ']]
  },
  sp: {
    // the page /nen-thom of the shop on a phone, DevTools "Fast 4G": baseline 03/08/2026, work 04/08 – 28/08, re-test 31/08, today 07/10/2026 (the figures of scripts/web-atlas/apps-sp*.mjs and of the
    // PageSpeed screen "psBefore"). Weight: before 42 requests = 6.792 KB, after 21 requests = 766 KB.
    tot: {before: {n: 42, kb: 6792, html: 62, css: 310, js: 840, font: 318, img: 5200, other: 62}, after: {n: 21, kb: 766, img: 356}, imgAll: {before: 5200, after: 820}},
    // 0. the situation: the PageSpeed Insights report of the page before the work (field data, four scores, five lab numbers, three opportunities)
    sit: {url: 'pagespeed.web.dev', page: 'https://nhathom.example/nen-thom', day: '03/08/2026', verdict: 'Chưa đạt đánh giá Core Web Vitals',
      field: [['LCP', '4,6 s', 'r', [44, 29, 27]], ['INP', '310 ms', 'y', [70, 20, 10]], ['CLS', '0,18', 'y', [52, 30, 18]]],
      scores: [['Hiệu suất', 58], ['Khả năng truy cập', 86], ['Phương pháp hay nhất', 92], ['SEO', 100]],
      lab: [['First Contentful Paint', '2,8 s', 'y'], ['Largest Contentful Paint', '5,1 s', 'r'], ['Total Blocking Time', '420 ms', 'y'], ['Cumulative Layout Shift', '0,18', 'y'], ['Speed Index', '4,7 s', 'y']],
      opps: [['Giảm kích thước ảnh và dùng định dạng WebP', 'Tiết kiệm khoảng 2,1 s'], ['Hoãn tải ảnh nằm dưới màn hình đầu', 'Tiết kiệm khoảng 0,9 s'], ['Dành chỗ cố định cho ảnh và banner', 'Giảm xô lệch bố cục']],
      pick: [1, 2]},
    // 1. Chrome UX Report of the whole origin, 28 days to 02/08/2026: [metric, p75, tone, [good, middle, poor]]
    crux: {url: 'cruxvis.withgoogle.com', origin: 'https://nhathom.example', scope: 'Cả website', note: 'Dữ liệu từ người dùng Chrome thật, 28 ngày tới 02/08/2026. Số lớn là giá trị p75: ba phần tư lượt tải bằng hoặc nhanh hơn số này.',
      phone: [['LCP', '4,6 s', 'r', [44, 29, 27]], ['INP', '310 ms', 'y', [70, 20, 10]], ['CLS', '0,18', 'y', [52, 30, 18]], ['FCP', '3,1 s', 'r', [38, 32, 30]], ['TTFB', '1,4 s', 'y', [41, 35, 24]]],
      desk: [['LCP', '2,9 s', 'y', [66, 22, 12]], ['INP', '120 ms', 'g', [93, 5, 2]], ['CLS', '0,06', 'g', [84, 10, 6]], ['FCP', '1,6 s', 'g', [78, 14, 8]], ['TTFB', '0,9 s', 'y', [58, 28, 14]]],
      pick: [0, 0]},
    // 2. the network tab of DevTools: [name, type, size, time, start, wait, download, kind] on a 6 s axis; 12 of the 42 requests
    wf: {url: 'nhathom.example/nen-thom', axis: 6, throttle: 'Fast 4G', dcl: 2.1, done: 5.92, shown: 12, sel: 8, pick: [8, 1],
      rows: [['nen-thom', 'document', '62 KB', '1,35 s', 0, 1.32, .03, 'doc'], ['nha-thom.css', 'stylesheet', '118 KB', '0,82 s', 1.38, .3, .52, 'css'], ['bieu-mau.css', 'stylesheet', '41 KB', '0,48 s', 1.38, .3, .18, 'css'],
        ['main.min.js', 'script', '212 KB', '1,05 s', 1.4, .3, .75, 'js'], ['slider.min.js', 'script', '188 KB', '0,94 s', 1.4, .3, .64, 'js'], ['gtm.js?id=GTM-XXXXXXX', 'script', '96 KB', '0,66 s', 1.45, .3, .36, 'js'],
        ['sdk.js', 'script', '71 KB', '0,72 s', 1.45, .35, .37, 'js'], ['BeVietnamPro-Regular.ttf', 'font', '104 KB', '0,78 s', 2.25, .3, .48, 'font'], ['banner-nen-thom.jpg', 'jpeg', '1,84 MB', '3,70 s', 1.4, .3, 3.4, 'img'],
        ['nen-nap-go-200g.jpg', 'jpeg', '318 KB', '2,10 s', 1.5, .3, 1.8, 'img'], ['nen-ly-su-300g.jpg', 'jpeg', '296 KB', '2,30 s', 1.5, .3, 2, 'img'], ['logo-nha-thom.png', 'png', '168 KB', '1,05 s', 1.4, .3, .75, 'img']]},
    // 3. the audit of PageSpeed "resize and compress images": [file, hue of the picture, from → shown (pixels), KB of the file, KB after the work]; 5 of the 14 images
    img: {url: 'pagespeed.web.dev', page: 'https://nhathom.example/nen-thom', dev: 'Điện thoại', h: 'Thay đổi kích thước, nén và đổi định dạng ảnh', save: 4380, more: 9, total: 14, pick: [0, 1],
      rows: [['banner-nen-thom.jpg', 34, '4000×1500 → 390×146', 1840, 120], ['nen-nap-go-200g.jpg', 8, '3024×3024 → 172×172', 318, 58], ['nen-ly-su-300g.jpg', 140, '3024×3024 → 172×172', 296, 58],
        ['nen-hoa-hong.jpg', 8, '2800×2800 → 172×172', 287, 58], ['logo-nha-thom.png', 44, '3000×800 → 120×32', 168, 4]]},
    // 4. Squoosh: the original JPEG against WebP, quality 80, width 800 (the file of row 2 of the audit)
    sq: {url: 'squoosh.app', file: 'nen-nap-go-200g.jpg', from: ['3024×3024', 'JPEG', 318], size: [800, 800], q: 80, effort: 4, kb: 58, smaller: 82},
    // 5. DevTools "Coverage": [file, type, total bytes, unused bytes]; the footer counts all 23 files
    cov: {rows: [['…/plugins/slider-anh-cu/js/slider.min.js', 'JS', 188120, 188120], ['…/themes/nha-thom/js/main.min.js', 'JS', 212480, 148900], ['…/themes/nha-thom/nha-thom.css', 'CSS', 118402, 96210],
        ['…/wp-includes/js/jquery/jquery.min.js', 'JS', 89476, 55480], ['…/plugins/bieu-mau/css/bieu-mau.css', 'CSS', 41220, 39870], ['…/plugins/slider-anh-cu/css/slider.css', 'CSS', 38010, 38010]],
      unusedKb: 782, totalKb: 1150, pct: 68, files: 23, pick: [0, 4]},
    // 6. the page cache plugin, tab "Tối ưu tệp": the switches, the file that must not wait, the files that only load on the page that needs them
    opt: {url: 'nhathom.example/wp-admin/options-general.php?page=bo-nho-dem&tab=toi-uu-tep', h: 'Bộ nhớ đệm trang', sub: 'Phiên bản 1.6.3', tabs: ['Bộ nhớ đệm', 'Tối ưu tệp', 'Ảnh', 'Nâng cao'],
      css: [['Thu gọn tệp CSS', 1], ['Gộp các tệp CSS', 0, 'Để tắt: tải song song nhanh hơn'], ['Đặt CSS cho màn hình đầu thẳng trong trang', 1]],
      js: [['Thu gọn tệp JavaScript', 1], ['Hoãn tải JavaScript (defer)', 1]], keep: 'jquery.min.js',
      pages: [['bieu-mau.css, bieu-mau.js', '/lien-he', 'Bật', 'g'], ['slider-anh-cu', 'Không trang nào', 'Plugin đã tắt', '']], btn: 'Lưu thay đổi'},
    // 7. the timing of the HTML document of the page, before and after the page cache: [step, ms, kind] ("in" = inside the connection, "hot" = waiting for the server)
    tim: {before: {h: 'Trước · 03/08/2026, chưa dùng bộ nhớ đệm trang', total: '1,35 s', steps: [['Xếp hàng', 1.2], ['Bị đình trệ', 4.6], ['Tra cứu DNS', 41], ['Kết nối ban đầu', 96], ['SSL', 71, 'in'], ['Đã gửi yêu cầu', .4], ['Đang chờ phản hồi từ máy chủ (TTFB)', 1180, 'hot'], ['Tải nội dung xuống', 28]]},
      after: {h: 'Sau · 31/08/2026, có bản dựng sẵn', total: '312 ms', steps: [['Xếp hàng', 1.1], ['Bị đình trệ', 3.8], ['Tra cứu DNS', 38], ['Kết nối ban đầu', 92], ['SSL', 64, 'in'], ['Đã gửi yêu cầu', .3], ['Đang chờ phản hồi từ máy chủ (TTFB)', 168, 'hot'], ['Tải nội dung xuống', 9]]},
      axis: 1400},
    // 8. the audit "reduce the impact of third-party code": [name, KB, ms that block the main thread, ms after the work]; the sum is 380 ms before and 80 ms after
    tp: {url: 'pagespeed.web.dev', page: 'https://nhathom.example/nen-thom', dev: 'Điện thoại', h: 'Giảm tác động của mã bên thứ ba', sum: 380, after: 80, tbt: [420, 90], pick: [1, 0],
      rows: [['Google Tag Manager', '96 KB', 140, 50], ['Zalo', '71 KB', 110, 0], ['Facebook', '58 KB', 90, 10], ['Google Analytics', '52 KB', 40, 20], ['Google Fonts', '318 KB', 0, 0]],
      note: 'Mã bên thứ ba là mã của nơi khác, nhúng vào website: đo, quảng cáo, chat, phông chữ.', fix: 'Khung chat Zalo nạp sau khi khách cuộn, chạm hoặc sau 8 giây.'},
    // 9. a video on the product page: the player of YouTube against a picture that loads the player on click
    fac: {url: 'nhathom.example/nen-thom/nen-nap-go-200g', title: 'Cách đốt nến an toàn',
      before: {h: 'Trước · khung YouTube tải ngay', mb: 'khoảng 0,6 MB', n: 14, kb: 600, note: 'tải ngay khi mở trang, dù khách không bấm xem'},
      after: {h: 'Sau · ảnh xem trước, tải trình phát khi bấm', mb: '18 KB', n: 1, kb: 18, len: '1:12', note: 'trình phát chỉ tải khi khách bấm nút xem'}},
    // 10. Chrome UX Report history: LCP p75 on phones, one point a week from 18/04/2026 (25 points); the work ran 04/08 – 31/08
    trend: {url: 'cruxvis.withgoogle.com', start: '18/04/2026', good: 2.5, poor: 4, now: '2,1 s', scope: 'điện thoại · p75 theo tuần · cả website', marks: ['04/08/2026', '31/08/2026'], months: ['Tháng 4', 'Tháng 5', 'Tháng 6', 'Tháng 7', 'Tháng 8', 'Tháng 9', 'Tháng 10'],
      weeks: [4.4, 4.5, 4.6, 4.5, 4.7, 4.6, 4.5, 4.6, 4.7, 4.6, 4.5, 4.6, 4.7, 4.6, 4.6, 4.6, 4.5, 4.2, 3.8, 3.4, 3.0, 2.7, 2.4, 2.2, 2.1], labels: ['04/08 bắt đầu sửa', '31/08 sửa xong']},
    // 11. the weekly check of five pages against the budget, in the notebook of the team (a generic tool): [page, score, LCP, TBT, CLS, KB, status]
    runs: {url: 'sotocdo.nhathom.example/kiem-tra', brand: 'Sổ tốc độ', logo: 'T', prop: 'Nhà Thơm (mẫu)', nav: [['dash', 'Tổng quan'], ['list', 'Các trang'], ['trend', 'Ngân sách'], ['calendar', 'Lịch kiểm tra'], ['chart', 'Báo cáo']], active: 'Lịch kiểm tra',
      h: 'Kiểm tra hằng tuần', sub: '06/10/2026 08:00 · Điện thoại', prev: '29/09/2026', budget: {lcp: 2.5, tbt: 200, cls: .1, kb: 1000}, pick: [4, 1],
      rows: [['Trang chủ', 90, 2.2, 110, .03, 842], ['Danh mục nến', 91, 2.0, 90, .03, 766], ['Trang sản phẩm', 88, 2.3, 140, .04, 940], ['Giỏ hàng', 93, 1.7, 70, .02, 610], ['Liên hệ', 76, 2.6, 310, .02, 1180]],
      field: '2,1 s', note: 'Liên hệ: bản đồ nhúng thêm ngày 05/10 (khoảng 0,5 MB và một tệp JavaScript lớn). Đề xuất: hiện ảnh bản đồ, chỉ tải bản đồ thật khi khách bấm.'},
    // what to have ready
    ready: [['Quyền xem số liệu thật', 'Search Console của website, để đọc dữ liệu Chrome thật'], ['Quyền sửa website và hosting', 'Kèm bản sao lưu và bản thử để sửa trước'], ['Ảnh gốc', 'Bản chưa nén từ máy ảnh, để làm lại đúng cỡ'], ['Danh sách mã nhúng', 'Chat, đo lường, quảng cáo: mã nào còn cần, mã nào bỏ']]
  },
  ig: {
    // week 29/09 – 05/10/2026 (Tuesday to Monday) of "Nhà Thơm (mẫu)", go-live 21/09/2026, today 07/10/2026 (the figures of scripts/web-atlas/apps-int*.mjs).
    // forms 64 = 61 at once + 3 after a retry = 58 new customers + 6 merged; GA4 generate_lead 59; gateway 23 paid + 4 failed + 1 refund (events 28 + 1 repeated = 29);
    // orders to the sales software 31 = 29 at once + 2 after the outage 02/10 14:05 – 14:40; stock back every 15 minutes = 672 times
    wk: {forms: 64, retriedForms: 3, fresh: 58, merged: 6, ga: 59, paid: 23, failed: 4, refunds: 1, events: 29, orders: 31, retried: 2, stock: 672, own: [['Hà Trang', 29, 5], ['Minh Khoa', 29, 1]]},
    // 0. situation: the weekly check by hand, [connection, sent, received, note, tone]
    sit: {url: 'doisoat.nhathom.example/tuan', brand: 'Sổ đối soát', logo: 'Đ', prop: 'Nhà Thơm (mẫu)', nav: [['dash', 'Tuần này'], ['list', 'Các kết nối'], ['trend', 'Lịch sử'], ['gear', 'Cài đặt']], active: 'Tuần này',
      h: 'Đối soát tuần 29/09–05/10', sub: 'Chép tay từ 5 màn hình · 07/10/2026 08:15',
      rows: [['Biểu mẫu → CRM', 64, 64, '58 khách mới, 6 gộp vào khách cũ', 'ok'], ['Website → Google Analytics', 64, 59, 'Thiếu 5 lượt, chưa rõ vì sao', 'warn'], ['Cổng thanh toán → Website', 23, 23, '22 đơn đã trả tiền, 1 đã hoàn', 'ok'],
        ['Website → Phần mềm bán hàng', 31, 31, '2 đơn gửi lại sau sự cố 02/10', 'ok'], ['Phần mềm bán hàng → Website', 672, 672, 'Tồn kho cập nhật mỗi 15 phút', 'ok']],
      pick: [1, 3], note: 'Mỗi kết nối có hai con số ở hai màn hình khác nhau. Lệch thì chưa ai biết lỗi nằm ở bước nào.'},
    // 1. the form builder of the site: [label, type, required, rule]
    form: {url: 'nhathom.example/wp-admin/admin.php?page=bieu-mau&id=2', h: 'Biểu mẫu: Nhận tư vấn quà tặng', sub: 'Đang bật · 64 lượt gửi trong tuần', tabs: ['Trường', 'Sau khi gửi', 'Chống thư rác'],
      rows: [['Họ và tên', 'Văn bản', 'Có', 'Từ 2 ký tự'], ['Số điện thoại', 'Số điện thoại', 'Có', '10 chữ số, bắt đầu bằng 0'], ['Email', 'Email', 'Không', 'Đúng dạng email'], ['Nhu cầu', 'Danh sách chọn', 'Có', '4 lựa chọn có sẵn'],
        ['Ghi chú', 'Đoạn văn', 'Không', 'Tối đa 500 ký tự'], ['Đồng ý liên hệ', 'Hộp chọn', 'Có', 'Phải chọn mới gửi được'], ['Nguồn khách', 'Ô ẩn', 'Tự điền', 'Lấy từ địa chỉ trang (utm)']],
      note: 'Ô bẫy chống thư rác đang bật. Form chỉ gửi khi mọi quy tắc trên đạt, và máy chủ kiểm tra lại một lần nữa.', pick: [1, 5]},
    // 2. the same form on the page: wrong phone first, then the thank-you message
    site: {url: 'nhathom.example/qua-tan-gia#lien-he', h: 'Nhận tư vấn quà tân gia', name: 'Nguyễn Văn An', phone: ['0900 000', '0900 000 000'], need: 'Quà tân gia', consent: 'Tôi đồng ý để Nhà Thơm liên hệ lại về yêu cầu này.',
      err: 'Số điện thoại cần đủ 10 chữ số, ví dụ 0900 000 000 (số mẫu).', btn: 'Gửi yêu cầu', done: {h: 'Đã nhận yêu cầu của bạn', t: 'Nhà Thơm sẽ gọi lại trong giờ làm việc (8:30 đến 17:30).', code: 'NT-1005-0912'}},
    // 3. DevTools network: what the browser sends when the form is submitted (the key of the CRM is not in it)
    net: {url: 'nhathom.example/qua-tan-gia', reqs: [['collect?en=form_submit', '204'], ['lead', '201'], ['collect?en=generate_lead', '204']], sel: 1, endpoint: 'https://nhathom.example/wp-json/onmate/v1/lead', method: 'POST', status: '201 Created', ms: 212,
      payload: ['{', '  "name": "Nguyễn Văn An",', '  "phone": "0900000000",', '  "need": "qua-tan-gia",', '  "note": "Khoảng 3 hộp, cần trước 15/10",', '  "consent": true,', '  "utm_source": "google",', '  "utm_medium": "cpc",', '  "utm_campaign": "qua-tan-gia",', '  "page": "/qua-tan-gia",', '  "submission_id": "f-0912-7c1e"', '}'],
      mark: 10, note: 'Không có khóa của CRM trong yêu cầu này. Khóa nằm ở máy chủ và chỉ máy chủ mới gửi tiếp sang CRM.', pick: [1, 10]},
    // 4. the CRM: field mapping [field on the website, field in the CRM ("" = not mapped), rule]
    map: {url: 'crm.nhathom.example/cai-dat/ket-noi/website', brand: 'Khách hàng', logo: 'N', prop: 'Nhà Thơm (mẫu)', nav: [['person', 'Khách mới'], ['list', 'Việc cần làm'], ['chart', 'Báo cáo'], ['gear', 'Cài đặt']], active: 'Cài đặt',
      h: 'Kết nối với website', sub: 'nhathom.example · biểu mẫu “Nhận tư vấn quà tặng”', tabs: ['Ánh xạ trường', 'Chống trùng', 'Chia khách'], btn: 'Gửi thử 1 khách',
      rows: [['name', 'Họ và tên', 'Bỏ khoảng trắng thừa'], ['phone', 'Điện thoại (khóa chống trùng)', 'Đổi 0900… thành +84900…'], ['email', 'Email', 'Viết thường'], ['need', 'Nhu cầu', 'qua-tan-gia → Quà tân gia'], ['note', 'Ghi chú', 'Giữ nguyên'],
        ['utm_source, utm_medium', 'Nguồn khách', 'Ghép thành “google / cpc”'], ['utm_campaign', 'Chiến dịch', 'Giữ nguyên'], ['consent', 'Đồng ý liên hệ', 'Phải là true'], ['submission_id', 'Mã lần gửi', 'Duy nhất, để không tạo trùng'], ['page', '', 'Bỏ qua hoặc ghép vào “Trang gửi”']],
      pick: [1, 9]},
    // 5. the CRM: the rule against duplicates, the week's numbers, the six merges [day, customer, old customer, owner, contact]
    dup: {url: 'crm.nhathom.example/cai-dat/ket-noi/chong-trung', h: 'Chống trùng khách', sub: 'Tuần 29/09–05/10/2026', q: 'Có khách cũ cùng số điện thoại trong 90 ngày?',
      yes: ['Có', 'Không tạo khách mới. Ghi thêm một lần liên hệ và báo người phụ trách cũ.'], no: ['Không', 'Tạo khách mới và chia người phụ trách.'],
      rows: [['05/10', 'Trần Thu Hà', 'Khách từ 21/09', 'Hà Trang', 'Lần 2'], ['04/10', 'Phạm Mai', 'Khách từ 12/08', 'Minh Khoa', 'Lần 3'], ['03/10', 'Lê Quốc Bảo', 'Khách từ 30/09', 'Hà Trang', 'Lần 2'], ['02/10', 'Đỗ Thanh', 'Khách từ 17/09', 'Hà Trang', 'Lần 2'],
        ['01/10', 'Vũ Minh Châu', 'Khách từ 25/09', 'Hà Trang', 'Lần 2'], ['30/09', 'Ngô Bích', 'Khách từ 03/09', 'Hà Trang', 'Lần 2']], pick: [1]},
    // 6. Tag Manager: the tag that sends generate_lead to GA4, its trigger and the line the page pushes after the server answered 201
    gtm: {url: 'tagmanager.google.com/#/container/accounts/1/workspaces/12/tags/9', container: 'GTM-XXXXXXX', h: 'GA4 – sự kiện generate_lead', sub: 'Không gian làm việc 12 · chưa xuất bản',
      tag: [['Loại thẻ', 'Google Analytics: Sự kiện GA4'], ['ID đo lường', 'G-XXXXXXXXXX (mẫu)'], ['Tên sự kiện', 'generate_lead'], ['Thông số', 'form_id = {{DL – form_id}}', 'lead_source = {{DL – lead_source}}']],
      trg: [['Loại', 'Sự kiện tùy chỉnh'], ['Tên sự kiện', 'lead_submitted'], ['Kích hoạt khi', 'Mọi sự kiện tùy chỉnh trùng tên']],
      push: ["dataLayer.push({ event: 'lead_submitted',", "  form_id: 'tu-van-qua-tang', lead_source: 'google / cpc' });"], pushNote: 'Mã trên trang, chạy sau khi máy chủ trả 201:', pick: [2, 1]},
    // 7. GA4 DebugView: the events of one test visit and the parameters of the selected one
    ga: {url: 'analytics.google.com/analytics/web/#/a1/admin/debugview', prop: 'Nhà Thơm (mẫu) – GA4', device: 'Pixel 7 (gỡ lỗi)',
      ev: [['09:12:33', 'generate_lead'], ['09:12:31', 'form_submit'], ['09:11:58', 'form_start'], ['09:11:42', 'scroll'], ['09:11:36', 'page_view'], ['09:11:36', 'session_start']],
      params: [['form_id', 'tu-van-qua-tang'], ['lead_source', 'google / cpc'], ['page_location', 'https://nhathom.example/qua-tan-gia'], ['ga_session_id', '1791339096'], ['debug_mode', '1']], pick: [0, 0]},
    // 8. the payment gateway: where it sends its notices, the week's count and the last deliveries [time, event, id of the event, answer, attempt]
    hook: {url: 'dashboard.thanhtoan.example/developers/webhooks', brand: 'Cổng thanh toán', logo: 'T', prop: 'Nhà Thơm (mẫu) · Chế độ thật', h: 'Điểm nhận webhook', sub: 'Chế độ thật',
      endpoint: 'https://nhathom.example/wp-json/onmate/v1/payment-webhook', events: ['payment.succeeded', 'payment.failed', 'refund.created'], key: 'whsec_••••••••••••a91f',
      stat: [['Thông báo tuần qua', 29], ['Phản hồi 200', 29], ['Lỗi', 0]],
      rows: [['05/10 21:40', 'payment.succeeded', 'evt_7Kq2', '200', '1'], ['05/10 21:40', 'payment.succeeded', 'evt_7Kq2', '200', '2'], ['05/10 18:03', 'payment.failed', 'evt_7Jx9', '200', '1'], ['04/10 15:22', 'refund.created', 'evt_7Gm4', '200', '1']], pick: [0, 1]},
    // 9. the order in WordPress: the notes the site wrote when the two notices came (same event twice, once counted)
    order: {url: 'nhathom.example/wp-admin/post.php?post=3201&action=edit', h: 'Đơn hàng #3201', sub: 'Đang xử lý · 05/10/2026 · số liệu mẫu',
      items: [['Nến gỗ đàn hương 180 g × 2', '640.000 ₫'], ['Hộp quà 3 nến × 1', '590.000 ₫'], ['Phí giao hàng', '50.000 ₫']], total: '1.280.000 ₫', pay: 'Cổng thanh toán (mẫu) · mã giao dịch pay_7Kq2',
      notes: [['21:41', 'Đã gửi đơn sang phần mềm bán hàng (mẫu).', ''], ['21:40', 'Nhận lại thông báo cùng mã evt_7Kq2: đã xử lý trước đó, bỏ qua.', 'dup'], ['21:40', 'Nhận thông báo payment.succeeded. Chữ ký đúng, số tiền 1.280.000 ₫ khớp đơn. Chờ thanh toán → Đang xử lý.', 'ok'], ['21:38', 'Khách chuyển sang cổng thanh toán.', '']], pick: [1, 2]},
    // 10. the log of one order to the sales software during the outage [time, attempt, answer, what happened]
    try: {url: 'nhathom.example/wp-admin/admin.php?page=ket-noi&tab=nhat-ky&don=3187', h: 'Nhật ký gửi: đơn #3187', sub: 'Sang phần mềm bán hàng · 02/10/2026', key: 'ord-3187',
      at: [['14:12:03', 'Lần 1', '503', 'Hết giờ chờ sau 2,0 s'], ['14:13:05', 'Lần 2 · chờ 1 phút', '503', 'Chưa phản hồi'], ['14:15:07', 'Lần 3 · chờ 2 phút', '503', 'Chưa phản hồi'], ['14:19:09', 'Lần 4 · chờ 4 phút', '503', 'Vào hàng chờ'], ['14:30:00', 'Lần 5 · hàng chờ', '503', 'Chưa phản hồi'], ['14:45:01', 'Lần 6 · hàng chờ', '201', 'Đã tạo đơn · 212 ms']],
      req: ['POST /api/v1/orders', 'Idempotency-Key: ord-3187', 'Authorization: Bearer ••••••••••••', '', '{ "external_id": "NT-3187",', '  "customer": "Nguyễn Văn An",', '  "paid": true,', '  "lines": [ { "sku": "NT-GD-180", "qty": 2 },', '             { "sku": "NT-HQ-3", "qty": 1 } ] }'],
      note: 'Cùng khóa ord-3187 ở cả 6 lần thử, nên phần mềm bán hàng chỉ tạo một đơn.', pick: [3, 5]},
    // 11. the monitoring screen: the five connections, seven days each [name, what, count, note, bars, tone, label, index of the bar that is highlighted]
    log: {url: 'giamsat.nhathom.example/tong-quan', brand: 'Giám sát kết nối', logo: 'G', prop: 'Nhà Thơm (mẫu)', nav: [['dash', 'Tổng quan'], ['link', 'Kết nối'], ['bell', 'Cảnh báo'], ['list', 'Nhật ký'], ['gear', 'Cài đặt']], active: 'Tổng quan',
      h: 'Tổng quan 7 ngày', sub: '29/09–05/10/2026', kpi: [['Kết nối theo dõi', 5, ''], ['Cảnh báo trong tuần', 1, 'warn'], ['Cần xử lý tay', 0, 'ok']],
      rows: [['Biểu mẫu → CRM', 'Khách gửi form', 64, '3 thử lại', [82, 91, 73, 100, 82, 82, 73], 'ok', 'Tốt', -1], ['Website → Google Analytics', 'Sự kiện generate_lead', 59, 'ít hơn CRM 5', [80, 90, 70, 100, 90, 80, 80], 'ok', 'Trong ngưỡng', -1],
        ['Cổng thanh toán → Website', 'Thông báo giao dịch', 29, '1 trùng, bỏ qua', [80, 100, 60, 100, 80, 80, 80], 'ok', 'Tốt', -1], ['Website → Phần mềm bán hàng', 'Đơn hàng', 31, '2 gửi lại', [100, 80, 100, 80, 100, 80, 80], 'warn', 'Sự cố 02/10', 3],
        ['Phần mềm bán hàng → Website', 'Tồn kho, mỗi 15 phút', 672, '0 lỗi', [100, 100, 100, 100, 100, 100, 100], 'ok', 'Tốt', -1]], pick: [3, 1]},
    // what to have ready
    ready: [['Quyền quản trị website', 'Để thêm biểu mẫu, mã theo dõi và mô-đun kết nối'], ['Tài khoản các hệ thống cần nối', 'CRM, cổng thanh toán, phần mềm bán hàng: có quyền tạo khóa API'], ['Danh sách việc cần nối', 'Bên nào gửi, bên nào nhận, dữ liệu nào đi qua'], ['Người nhận cảnh báo', 'Có tên, có kênh liên lạc, có người dự phòng']]
  },
  ov: {
    // the group overview (Website & Landing Page): the three situations [what the owner says, the services that answer], the ten services in three groups of work (number = order on the group page)
    sit: [['Quảng cáo chạy, chưa có trang riêng', 'Landing Page · Website doanh nghiệp'], ['Có người vào, ít người liên hệ', 'UI/UX · CRO – tối ưu chuyển đổi'], ['Website chạy, nhiều việc chưa ai giữ', 'Bảo trì Website · Tích hợp hệ thống']],
    // 1. an advertisement that lands on the home page: what the ad says, what the page says
    ad: {name: 'Quà tặng doanh nghiệp', cta: 'Xem bộ quà', menu: ['Giới thiệu', 'Sản phẩm', 'Tin tức', 'Liên hệ'], page: 'Chào mừng đến với Nhà Thơm'},
    // 2. where visitors tap in a week [zone, taps]; the dots are an illustration of the first zone (positions in percent)
    taps: [['Ảnh sản phẩm', 41], ['Menu', 12], ['Nút Nhận tư vấn', 6]],
    dots: [[18, 30], [34, 56], [52, 24], [64, 62], [41, 42], [77, 34], [26, 74], [70, 78]],
    // 3. small jobs nobody looks at [what, state, tone]
    health: [['Sao lưu gần nhất', '9 ngày trước', 'warn'], ['Bản cập nhật chờ', '3 bản', 'warn'], ['Tải trên điện thoại', '4,6 giây (mẫu)', 'warn'], ['Biểu mẫu → CRM', 'Chưa nối', 'bad']],
    stages: [
      ['Dựng website và trang chiến dịch', [['01', 'Landing Page', 'Một chiến dịch, một hành động.'], ['02', 'Website doanh nghiệp', 'Giới thiệu năng lực, dịch vụ, dự án và liên hệ.'], ['03', 'Website bán hàng', 'Danh mục, sản phẩm, giỏ hàng và đơn.'], ['04', 'WordPress', 'Dựng và quản trị nội dung dễ sửa.'], ['05', 'Website theo yêu cầu', 'Nghiệp vụ riêng, vai trò riêng.']]],
      ['Thiết kế trải nghiệm và tăng chuyển đổi', [['06', 'UI/UX', 'Luồng thao tác và bản mẫu có trạng thái.'], ['07', 'CRO – tối ưu chuyển đổi', 'Tìm điểm rơi và thử nghiệm.']]],
      ['Giữ website chạy tốt và nối với hệ thống', [['08', 'Bảo trì Website', 'Sao lưu, cập nhật, xử lý sự cố.'], ['09', 'Tối ưu tốc độ', 'Đo, sửa, đo lại trên điện thoại.'], ['10', 'Tích hợp hệ thống', 'Form, CRM, API và dữ liệu.']]]
    ]
  },
  // @web-more
};

/* ---------- Thương mại điện tử: the shop of the made-up brand on a marketplace, on TikTok Shop and on its own website (illustrations; the identities are checked) ----------
   The figures mirror the service pages Shopee / TikTok Shop / Website bán hàng (one sample month, one sample video). They explain how to read the screens, they are not results. */
export const MK_SAMPLE = {
  counts: {sku: {all: 30, sell: 24, out: 3, wait: 2, hide: 1}, orders: {all: 14, wait: 4, pack: 6, sent: 3, back: 1}},
  // the shared SKU table: [sku, product, variant, price, stock, own photo]
  sku: [
    ['NT-NG-100', 'Nến thơm nắp gỗ 200g', 'Gỗ · 100g', 180000, 42, true],
    ['NT-NG-200', 'Nến thơm nắp gỗ 200g', 'Gỗ · 200g', 320000, 14, true],
    ['NT-NG-200-W', 'Nến thơm nắp gỗ 200g', 'Trắng · 200g', 320000, 0, false],
    ['NT-OH-030', 'Tinh dầu oải hương', '30ml', 285000, 26, true]],
  // orders: [no, item, qty, unit price, status, who, tone]
  orders: [
    ['#1044', 'Nến nắp gỗ 200g', 2, 320000, 'Còn 3 giờ để bàn giao', 'Mai', 'warn'],
    ['#1043', 'Nến trắng 200g', 1, 320000, 'Thiếu hàng khi đóng gói', 'Nam', 'bad'],
    ['#1042', 'Hộp quà 3 nến', 1, 540000, 'Đã đóng gói', 'Mai', 'ok'],
    ['#1041', 'Khuếch tán 150ml', 1, 340000, 'Chờ đơn vị vận chuyển', 'Nam', 'info']],
  // messages of the shop: [name, ago, text, owner (null = nobody yet)]
  chat: {tabs: [['Tất cả', 12], ['Chưa đọc', 3], ['Chưa nhận', 1]], rows: [
    ['Chị Lan', '2 phút', 'Còn mùi oải hương 200g không shop?', 'Mai'],
    ['Anh Hùng', '14 phút', 'Đơn #1041 chưa thấy giao, nhờ shop kiểm tra', 'Nam'],
    ['Chị Hoa', '35 phút', 'Mình muốn đổi sang màu trắng được không?', null],
    ['Anh Tuấn', '1 giờ', 'Cảm ơn shop, nến thơm lắm', 'Mai'],
    ['Chị Phương', '2 giờ', 'Cho mình xin hóa đơn của đơn #1038 nhé', 'Nam'],
    ['Anh Phúc', '3 giờ', 'Đã nhận hàng, đóng gói rất kỹ', 'Mai']]},
  // questions after one video: [name, ago, text]; the same question asked again and again is a sign to fix the video or the page
  askVideo: [
    ['Chị Thu', '5 phút', 'Nến này đốt được bao lâu vậy shop?'],
    ['Anh Khoa', '12 phút', 'Mùi trong video là mùi gì ạ?'],
    ['Chị Vân', '20 phút', 'Nến này đốt được bao lâu vậy shop?'],
    ['Anh Duy', '31 phút', 'Còn mẫu 400g không ạ?'],
    ['Chị Mai Anh', '40 phút', 'Nến này đốt được bao lâu vậy shop?']],
  // cancelled and returned orders, this month: [reason, share, whose]
  returns: {total: 47, reasons: [['Khách đổi ý', 30, 'khách'], ['Thiếu hàng khi đóng gói', 26, 'shop'], ['Giao không thành công', 21, 'khách'], ['Sai mẫu, sai màu', 17, 'shop'], ['Khác', 6, 'khách']], shop: 43, buyer: 57},
  // from the displayed revenue to the money received (million đồng, tenths)
  payout: {gross: 10.0, steps: [['Phí sàn, thanh toán', 1.1], ['Mã giảm giá shop chịu', 0.6], ['Quảng cáo', 1.2], ['Hoàn, hủy', 0.9]], net: 6.2, share: 62, cost: 4.0, left: 2.2},
  // funnels: marketplace (one month), TikTok Shop (one video), website (one month, GA4 events)
  funnel: {
    shop: {view: 12000, cart: 1100, order: 420, cancel: 31, done: 362},
    video: {view: 50000, tap: 1900, order: 310, done: 262},
    site: {view_item: 5200, add_to_cart: 640, begin_checkout: 310, payFail: 27, purchase: 188, back: 9}},
  quality: {
    before: {title: 'Nến thơm đẹp giá rẻ hot trend 2026 freeship', score: 41, bad: ['Tên nhồi từ khóa, không nói loại sản phẩm', 'Một ảnh dùng chung cho mọi mẫu', 'Thiếu khối lượng và mùi'], ok: 'Có giá và tồn kho'},
    after: {title: 'Nến thơm sáp đậu nành nắp gỗ 200g, mùi gỗ tuyết tùng', score: 86, good: ['Tên nói đúng loại, dung tích, mùi', 'Mỗi mùi một ảnh, có ảnh cận', 'Đủ thuộc tính theo bảng thông số của xưởng'], todo: 'Thêm video đốt thử'}},
  // the product page of the customer app: [variant, price, stock]
  pdp: {name: 'Nến thơm sáp đậu nành nắp gỗ 200g, mùi gỗ tuyết tùng', price: 320000, was: 400000, off: 20, rating: '4,8', reviews: '1,2k', sold: '3,4k', ship: 'Giao 2–3 ngày (tham khảo)', variants: [['100g', 180000, 42], ['200g', 320000, 14], ['400g', 0, 0]]},
  // search results of the customer app: [name, price, price before, rating, sold]
  search: {query: 'nến thơm quà tặng', found: 2400, rows: [
    ['Nến thơm sáp đậu nành nắp gỗ 200g, mùi gỗ tuyết tùng', 320000, 400000, '4,9', '1,2k'],
    ['Khuếch tán que gỗ 150ml, quà tặng tân gia', 340000, 0, '4,8', '0,8k'],
    ['Tinh dầu oải hương 30ml, hộp quà', 285000, 330000, '4,7', '2,1k'],
    ['Set quà 3 nến mini, hộp giấy', 540000, 0, '4,6', '0,5k']]},
  // the shelves of the shop: how customers look for a candle
  shelves: [['Theo nhu cầu', ['Quà tặng', 'Thư giãn', 'Phòng ngủ']], ['Theo dịp', ['Tân gia', 'Sinh nhật', 'Cảm ơn']], ['Theo khoảng giá', ['Dưới 200 nghìn', '200–400 nghìn', 'Trên 400 nghìn']]],
  // TikTok Shop: the script of one video, and which product each video points to: [video, shown in the clip, attached, ok]
  script: {title: 'Đốt thử trong 10 giây', len: 30, parts: [['Mở đầu', 0, 5, 'Câu hỏi'], ['Demo', 5, 15, 'Đốt thử'], ['Bằng chứng', 15, 25, 'Khách thật'], ['Kết', 25, 30, 'Giỏ']]},
  attach: [
    ['Đốt thử trong 10 giây', 'Nến nắp gỗ 200g', 'Nến nắp gỗ 200g', true],
    ['Quà tân gia trong một hộp', 'Set quà 3 nến mini', 'Khuếch tán que gỗ 150ml', false],
    ['Mùi oải hương cho giấc ngủ', 'Tinh dầu oải hương 30ml', 'Tinh dầu oải hương 30ml', true],
    ['Cách đốt nến an toàn', 'Nến nắp gỗ 200g', 'Nến nắp gỗ 200g', true]],
  // orders by hour after a video goes up (sample): the video goes up at 13:00
  surge: {hours: ['11h', '12h', '13h', '14h', '15h', '16h', '17h'], orders: [3, 4, 6, 24, 32, 15, 8], at: 2},
  // the website: listing, checkout, shared stock, GA4
  list: {total: 6, items: [['Nến nắp gỗ 200g', 320000, 'Gỗ ấm', 'Bán chạy'], ['Khuếch tán que gỗ', 450000, 'Gỗ ấm', ''], ['Tinh dầu hương trà', 210000, 'Trà', '−10%'], ['Hộp quà 3 nến', 690000, 'Hoa', ''], ['Nến thư giãn 100g', 180000, 'Hoa', 'Hết hàng'], ['Xịt phòng hương gỗ', 240000, 'Gỗ ấm', '']]},
  cart: {lines: [['Nến nắp gỗ 200g', 'Gỗ ấm · x1', 320000], ['Tinh dầu hương trà', 'x1', 210000]], ship: [['Giao nhanh 2 giờ', 35000], ['Giao tiêu chuẩn', 25000]], pick: 0},
  // shared stock: [sku, name, website, marketplace, video]; the first four rows agree, the rest are the rows that differ
  stock: {all: 30, rows: [
    ['NT-NG-100', 'Nến nắp gỗ 200g · Gỗ · 100g', 42, 42, 42], ['NT-NG-200', 'Nến nắp gỗ 200g · Gỗ · 200g', 14, 14, 14],
    ['NT-NG-200-W', 'Nến nắp gỗ 200g · Trắng · 200g', 0, 0, 0], ['NT-OH-030', 'Tinh dầu oải hương · 30ml', 26, 26, 26]],
    off: [['NT-HQ-003', 'Hộp quà 3 nến', 8, 6, 8], ['NT-KT-150', 'Khuếch tán que gỗ 150ml', 19, 19, 17], ['NT-NG-400', 'Nến nắp gỗ 200g · Gỗ · 400g', 5, 0, 0]]},
  admin: {today: 24, wait: 6, payFail: 2, rows: [
    ['#1042', 'Chị Lan', 640000, 'Đã thanh toán', 'Đang gói', '09:12'], ['#1041', 'Anh Hùng', 320000, 'Thanh toán lỗi', 'Chưa xử lý', '09:05'],
    ['#1040', 'Chị Mai', 1180000, 'COD', 'Đã giao', '08:40'], ['#1039', 'Anh Nam', 285000, 'Đã hoàn tiền', 'Đã hủy', '08:21']]},
  // the documents a website needs before the notice to the Ministry of Industry and Trade (the business files it, ONMATE prepares the pages)
  pages: ['Giới thiệu doanh nghiệp', 'Chính sách giao hàng', 'Chính sách đổi trả', 'Chính sách bảo mật', 'Hình thức thanh toán', 'Thông tin liên hệ'],
  // Shopee: the same shop seen by the customer and by the seller (video "shopee")
  sp: {
    tips: [['truck', '6 đơn chờ lấy hàng', 'Bàn giao trước 16:00 hôm nay'], ['chat', '1 tin nhắn chưa có người nhận', 'Chị Hoa hỏi đổi sang màu trắng'], ['star', '2 chỉ số cần xem', 'Tỷ lệ đơn hủy và giao đúng hạn']],
    shop: {follow: '3,2k', rating: '4,8', reviews: '1,2k', reply: 96, products: 30, joined: '2 năm trước'},
    // the voucher the shop makes and the way the customer meets it at checkout
    voucher: {name: 'Quà cảm ơn khách mới', code: 'NHATHOM20', off: 20000, min: 300000, qty: 100, from: '05/10/2026', to: '12/10/2026'},
    combo: {name: 'Mua 2 giảm 5%', note: 'Gợi ý mua thêm ngay trên trang sản phẩm'},
    checkout: {ship: 35000, total: 335000, buyer: 'Chị Lan', addr: '12 Đường số 5, Q.7, TP.HCM (mẫu)'},
    buyers: {'#1044': ['Chị Lan', 'lan.nt'], '#1043': ['Chị Hoa', 'hoa_tran'], '#1042': ['Anh Tuấn', 'tuan.le'], '#1041': ['Anh Hùng', 'hung.pham']},
    ship: {carrier: 'Giao Hàng Nhanh', code: 'GHN261044A1', pick: 'Kho Nhà Thơm, Q.7 (mẫu)', by: '16:00 hôm nay'},
    track: [['Đang giao hàng', '07/10 · 08:10'], ['Đã đến kho phân loại', '06/10 · 05:45'], ['Đã giao cho đơn vị vận chuyển', '05/10 · 15:20'], ['Shop đã chuẩn bị hàng', '05/10 · 11:40'], ['Đã đặt hàng', '05/10 · 09:12']],
    // the health page of the shop: [metric, value, target, shown, state]; the cancel rate = cancelled ÷ ordered of the shop funnel
    health: [['Tỷ lệ đơn hủy', 7.4, '< 5%', '7,4%', 'bad'], ['Giao hàng đúng hạn', 94, '≥ 90%', '94%', 'ok'], ['Phản hồi tin nhắn', 96, '≥ 85%', '96%', 'ok'], ['Điểm đánh giá', 4.8, '≥ 4,5', '4,8', 'ok']]
  },
  // TikTok Shop (video "tiktok-shop"): the shop, the clip, the orders waiting for a hand-over and the settlement of the finished ones
  tt: {
    shop: {follow: '12,6k', rating: '4,8', sold: '8,4k', score: '4,7', reply: 81},
    clip: {likes: '24,3k', talks: '1,2k', saves: '3,1k', shares: '860', tag: '#nenthom #quatang'},
    live: {title: 'Đốt thử nến thơm nắp gỗ', viewers: '1,2k', likes: '8,4k'},
    // orders: [no, product, qty, total, status, tone, due]
    orders: [['5789410', 'Nến nắp gỗ 200g', 1, 320000, 'Cần vận chuyển', 'warn', 'Còn 3 giờ'], ['5789402', 'Set quà 3 nến mini', 1, 540000, 'Cần vận chuyển', 'warn', 'Còn 5 giờ'],
      ['5789377', 'Tinh dầu oải hương 30ml', 2, 570000, 'Đã vận chuyển', 'info', ''], ['5789351', 'Khuếch tán que gỗ 150ml', 1, 340000, 'Đã hoàn thành', 'ok', '']],
    // settlement of finished orders: [no, revenue, commission, payment fee]; the money received = revenue - the two fees
    settle: [['5789351', 340000, 20400, 10200], ['5789344', 285000, 17100, 8550], ['5789338', 320000, 19200, 9600], ['5789329', 640000, 38400, 19200]],
    // the score of the shop: [metric, shown, target, state]
    health: [['Điểm cửa hàng', '4,7', '≥ 4,5', 'ok'], ['Trả lời tin nhắn', '81%', '≥ 90%', 'bad'], ['Giao đúng hạn', '95%', '≥ 90%', 'ok'], ['Hủy do shop', '2,1%', '< 4%', 'ok']]
  },
  // the shop on three channels (video "website-ban-hang"): one week, 05–11/10
  chan: {
    names: ['Website', 'Shopee', 'TikTok Shop'],
    days: ['05/10', '06/10', '07/10', '08/10', '09/10', '10/10', '11/10'],
    // orders per day: [website, Shopee, TikTok Shop]; the TikTok Shop peak is the day after the video goes up
    perDay: [[5, 7, 6, 8, 6, 6, 6], [12, 14, 13, 15, 14, 14, 14], [6, 5, 7, 18, 9, 7, 6]],
    // the way each channel names a listing: [sku, name, path on the website, item on Shopee, product on TikTok Shop] ('' = not linked yet)
    map: [
      ['NT-NG-100', 'Nến nắp gỗ 200g · Gỗ · 100g', '/nen-nap-go-100g', '24187365511', '1729384756102'],
      ['NT-NG-200', 'Nến nắp gỗ 200g · Gỗ · 200g', '/nen-nap-go-200g', '24187365529', '1729384756118'],
      ['NT-HQ-003', 'Hộp quà 3 nến', '/hop-qua-3-nen', '24187365577', '1729384756140'],
      ['NT-KT-150', 'Khuếch tán que gỗ 150ml', '/khuech-tan-que-go', '24187365603', '1729384756166'],
      ['NT-NG-400', 'Nến nắp gỗ 200g · Gỗ · 400g', '/nen-nap-go-400g', '', '']],
    // the ids the last SKU gets when it is linked: [item on Shopee, product on TikTok Shop] (same length as the others)
    link: ['24187365634', '1729384756193'],
    // what the warehouse counted for the three rows that differ: [sku, counted] (the website holds the same number)
    counted: [['NT-HQ-003', 8], ['NT-KT-150', 19], ['NT-NG-400', 5]],
    // one inbox for the three channels: [no, channel (0 website, 1 Shopee, 2 TikTok Shop), customer, product, total, status, tone, owner (null = nobody yet)]
    inbox: [
      ['W-1045', 0, 'Chị Mai', 'Nến nắp gỗ 200g, Tinh dầu hương trà', 565000, 'Chờ đóng gói', 'warn', 'Mai'],
      ['W-1044', 0, 'Anh Nam', 'Nến nắp gỗ 200g', 320000, 'Thanh toán lỗi', 'bad', null],
      ['#1044', 1, 'Chị Lan', 'Nến nắp gỗ 200g ×2', 640000, 'Còn 3 giờ để bàn giao', 'warn', 'Mai'],
      ['#1043', 1, 'Chị Hoa', 'Nến trắng 200g', 320000, 'Thiếu hàng khi đóng gói', 'bad', 'Nam'],
      ['5789410', 2, 'Anh Duy', 'Nến nắp gỗ 200g', 320000, 'Cần vận chuyển', 'warn', 'Nam']],
    // the customer of the checkout page (masked phone) and the parcel of the same order
    buyer: {name: 'Chị Mai', phone: '09•• ••• 128', addr: '25 Đường Lê Văn Thọ, P.8, Gò Vấp, TP.HCM (mẫu)', no: 'W-1045'},
    pack: {carrier: 'Giao Hàng Nhanh', service: 'Giao nhanh 2 giờ', code: 'GHN261045W1', weight: '0,9 kg', lines: [['NT-NG-200', 'Nến nắp gỗ 200g · Gỗ · 200g', 'Kệ A2', 1], ['NT-TH-030', 'Tinh dầu hương trà 30ml', 'Kệ C1', 1]]},
    // one week of money per channel: [orders, revenue, fees, received, state]
    pay: [[44, 17600000, 396000, 17204000, 'Đã khớp'], [96, 38400000, 4224000, 34176000, 'Chờ 1 đơn'], [58, 23200000, 1624000, 21576000, 'Đã khớp']]
  },
  // opening a shop (video "thiet-lap-gian-hang"): the six jobs of the setup list, the form, the papers, the category, the pickup address, the bank account, the shop page, the first listing and the first order
  setup: {
    todo: [['Đăng ký tài khoản người bán', 'Số điện thoại và email'], ['Xác minh giấy tờ', 'Doanh nghiệp và người đại diện'], ['Chọn ngành hàng', 'Quyết định thuộc tính phải điền'], ['Kho lấy hàng và vận chuyển', 'Nơi đơn vị vận chuyển đến lấy'], ['Tài khoản nhận tiền', 'Ngân hàng đứng tên công ty'], ['Đăng sản phẩm đầu tiên', 'Có ảnh, giá và tồn kho']],
    reg: {name: 'nhathom_official', phone: '09•• ••• 417', email: 'chu-shop@nhathom.example', kinds: ['Cá nhân', 'Hộ kinh doanh', 'Doanh nghiệp'], pick: 2},
    // the papers: [name, file, size, what is said about it]; the third is done on the phone of the legal representative
    docs: [['Giấy đăng ký doanh nghiệp', 'gpkd-nhathom.pdf', '2,1 MB'], ['Giấy tờ người đại diện', 'CCCD 079 ••• ••• 412', '1,4 MB'], ['Xác thực khuôn mặt', 'Làm trên điện thoại của người đại diện', '']],
    // the picker has three columns; pick = the row chosen in each; attrs = what the category asks for
    cat: {
      l1: ['Thời trang nữ', 'Sắc đẹp', 'Nhà cửa & Đời sống', 'Thiết bị điện gia dụng', 'Quà tặng & Hoa'],
      l2: ['Đồ dùng nhà bếp', 'Trang trí nhà cửa', 'Nến & Tinh dầu', 'Đồ dùng phòng ngủ'],
      l3: ['Nến thơm', 'Tinh dầu', 'Máy khuếch tán', 'Que khuếch tán'],
      pick: [2, 2, 0], attrs: ['Thương hiệu', 'Mùi hương', 'Khối lượng', 'Chất liệu sáp', 'Xuất xứ']},
    wh: {name: 'Kho Nhà Thơm', addr: '12 Đường Số 7, P. Tân Phong, Q.7, TP.HCM (mẫu)', who: 'Chị Thảo', phone: '09•• ••• 417', hours: 'Thứ Hai – Thứ Bảy · 09:00–17:00',
      carriers: [['Giao Hàng Nhanh', 'Nhanh', true], ['J&T Express', 'Tiêu chuẩn', true], ['Viettel Post', 'Tiết kiệm', false]]},
    pay: {bank: 'Ngân hàng Mẫu · CN Quận 7', acc: '•••• •••• 4821', holder: 'CÔNG TY TNHH NHÀ THƠM (MẪU)', code: 6},
    // the shop page and the rules of the shop
    shop: {bio: 'Nến thơm sáp đậu nành, tinh dầu và quà tặng, làm thủ công tại TP.HCM.', rules: [['Đổi trả', '7 ngày, sản phẩm còn nguyên tem'], ['Hàng lỗi hoặc vỡ', 'Chụp ảnh khi mở hộp, shop đổi hoặc hoàn tiền'], ['Chuẩn bị hàng', '1–2 ngày làm việc']]},
    // the chat: the first line the customer writes, the greeting that answers by itself, the saved replies
    reply: {ask: 'Mình mới dùng nến lần đầu, đốt sao cho đúng vậy shop?', hello: 'Cảm ơn bạn đã nhắn Nhà Thơm! Shop trả lời trong giờ làm việc 08:30–18:00.', hours: '08:30–18:00',
      quick: [['Thời gian giao', 'Nội thành 1–2 ngày, tỉnh 2–4 ngày (tham khảo).'], ['Cách đốt nến', 'Cắt bấc còn 5 mm, lần đầu đốt ít nhất 2 giờ để sáp tan đều.'], ['Đổi trả', 'Đổi trả trong 7 ngày nếu sản phẩm lỗi hoặc vỡ khi giao.']], pick: 1},
    // the first listing (the same product as the product page) and the first order
    first: {weight: '0,45 kg', photos: 5, order: ['2610178K4M2QHD', 'Chị Thu', 'Nến thơm sáp đậu nành nắp gỗ 200g', 1, 320000, 'Chờ xác nhận']},
    week: ['Xem đơn mới mỗi sáng', 'Đóng gói và bàn giao đúng hạn', 'Trả lời tin nhắn trong giờ làm việc', 'Xem điểm cửa hàng cuối tuần']
  },
  // improving a listing (video "toi-uu-san-pham"): the score, the list of products, the title, the photos, the attributes, the combo, the description and the reviews of the 200g candle
  listing: {
    score: [41, 86], query: 'nến sáp đậu nành mùi gỗ',
    // [name, hue, score, views of the last 30 days, orders]
    list: [['Nến thơm đẹp giá rẻ hot trend 2026 freeship', 34, 41, 126, 3], ['Khuếch tán que gỗ 150ml, quà tặng tân gia', 200, 64, 410, 17], ['Tinh dầu oải hương 30ml, hộp quà', 270, 72, 530, 24], ['Set quà 3 nến mini, hộp giấy', 150, 88, 380, 19]],
    title: ['Nến thơm đẹp giá rẻ hot trend 2026 freeship', 'Nến thơm sáp đậu nành nắp gỗ 200g, mùi gỗ tuyết tùng'],
    // the four parts of a good title and the words of the new title that carry them
    parts: [['Loại sản phẩm', 'Nến thơm'], ['Chất liệu', 'sáp đậu nành'], ['Mùi hương', 'mùi gỗ tuyết tùng'], ['Khối lượng', '200g']],
    issues: [['Tên sản phẩm', 'Chung chung, chưa nói loại, mùi, khối lượng'], ['Hình ảnh', 'Mới có 1 ảnh, chưa có ảnh cận cảnh'], ['Thuộc tính', 'Thiếu 3 trên 5 mục'], ['Mô tả', 'Chỉ 12 từ']],
    ok: [['Giá và tồn kho', 'Đã có']],
    // [what the photo shows, how, hue]
    photos: [['Ảnh bìa', 'Nền sạch, thấy cả sản phẩm', 34], ['Đang đốt', 'Có lửa, có ánh sáng', 20], ['Cận cảnh', 'Nắp gỗ và mặt sáp', 44], ['Kích thước', 'Đặt cạnh bàn tay', 28], ['Đóng gói', 'Hộp quà, giấy gói', 150]],
    // [name, value, filled before]
    attrs: [['Thương hiệu', 'Nhà Thơm', true], ['Mùi hương', 'Gỗ tuyết tùng', false], ['Khối lượng', '200 g', false], ['Chất liệu sáp', 'Sáp đậu nành', false], ['Xuất xứ', 'Việt Nam', true]],
    // what the customer reads in the results for the query: [title, price, price before, sold, hue]; the 200g candle is the third
    serp: [['Nến thơm giá rẻ hot trend sale sốc freeship', 99000, 0, '0,3k', 200], ['Nến sáp đậu nành mùi oải hương 150g, hộp thiếc', 245000, 290000, '0,9k', 270], ['Nến thơm sáp đậu nành nắp gỗ 200g, mùi gỗ tuyết tùng', 320000, 400000, '3,4k', 34], ['Combo 3 nến thơm mini, quà tặng', 210000, 0, '0,6k', 150]],
    combo: {name: 'Bộ quà 2 nến', tiers: [['Mua 2', 5], ['Mua 3', 10]], from: '01/12', to: '31/12'},
    short: 'Nến thơm đẹp, giá rẻ, mua đi rồi biết, ib shop nhé',
    desc: [['Đặc điểm', 'Sáp đậu nành, bấc cotton, nắp gỗ sồi; mùi gỗ tuyết tùng nhẹ, dễ chịu trong phòng ngủ.'], ['Cách đốt', 'Cắt bấc còn 5 mm; lần đầu đốt ít nhất 2 giờ để sáp tan đều tới mép nến.'], ['Lưu ý', 'Đặt trên mặt phẳng, xa tầm tay trẻ nhỏ; không để nến cháy khi không có người.']],
    reviews: [['Chị Thu', 5, 'Mùi dễ chịu, đóng gói cẩn thận. Sẽ mua lại.', '2 ngày trước'], ['Anh Khoa', 3, 'Nến cháy hơi lệch một bên, mùi thì ổn.', '5 ngày trước']],
    reply: 'Cảm ơn anh Khoa đã góp ý ạ. Anh cắt bấc còn 5 mm trước mỗi lần đốt thì sáp tan đều hơn; nếu vẫn lệch, anh nhắn shop để bên em hỗ trợ nhé.',
    // [check, before, after]
    checks: [['Tên sản phẩm', 'Chưa đạt', 'Đạt'], ['Hình ảnh', '1/5', '5/5'], ['Thuộc tính', '2/5', '5/5'], ['Mô tả', '12 từ', '54 từ'], ['Phân loại', 'Có', 'Có'], ['Video', 'Chưa có', 'Chưa có']],
    todo: 'Thêm video đốt thử'
  },
  // advertising on the marketplace (video "quang-cao-san"): one sample month; what the three advertised products spend is the "Quảng cáo" line of the payout (1,2 triệu)
  ads: {
    // the products that could be advertised: [name, hue, margin per order, stock, page score]; one runs when the stock is at least min.stock, the page score at least min.score and the margin is above 0
    pool: [['Nến thơm nắp gỗ 200g', 34, 130000, 14, 86], ['Tinh dầu oải hương 30ml', 270, 120000, 26, 72], ['Khuếch tán que gỗ 150ml', 200, 140000, 19, 64], ['Set quà 3 nến mini', 150, 210000, 8, 88], ['Nến thơm nắp gỗ 200g · Trắng', 44, 130000, 0, 58]],
    min: {stock: 10, score: 60},
    // the three that run: [name, hue, price, cost, platform fee, voucher the shop pays, impressions, clicks, orders placed, orders completed, spend, daily budget]; margin per order = price − cost − fee − voucher
    lines: [
      ['Nến thơm nắp gỗ 200g', 34, 320000, 135000, 35000, 20000, 19800, 420, 9, 8, 480000, 16000],
      ['Tinh dầu oải hương 30ml', 270, 285000, 115000, 31000, 19000, 24600, 410, 4, 3, 420000, 14000],
      ['Khuếch tán que gỗ 150ml', 200, 340000, 140000, 37000, 23000, 13000, 260, 6, 5, 300000, 10000]],
    // the orders placed that did not finish: cancelled and still on the way, per product
    open: {cancelled: [1, 1, 0], shipping: [0, 0, 1]},
    // keywords of the first product: [keyword, searches, competition, suggested bid, picked, remark]
    kw: [
      ['nến', 'Rất cao', 'Rất cao', 2600, false, 'Quá rộng, khách chưa rõ cần gì'],
      ['nến thơm quà tặng', 'Cao', 'Cao', 1500, true, 'Khách đang tìm quà'],
      ['nến sáp đậu nành', 'Trung bình', 'Trung bình', 1200, true, 'Đúng chất liệu của món'],
      ['nến thơm gỗ tuyết tùng', 'Thấp', 'Thấp', 1000, true, 'Đúng mùi của món'],
      ['nến thơm phòng ngủ', 'Trung bình', 'Trung bình', 1100, true, 'Đúng nhu cầu thư giãn'],
      ['nến thơm giá rẻ', 'Cao', 'Cao', 900, false, 'Khách tìm giá thấp, món này 320.000 ₫']],
    // what the customer meets for the query: [name, price, price before, sold, hue, is an ad]
    serp: {query: 'nến sáp đậu nành', rows: [
      ['Nến thơm sáp đậu nành nắp gỗ 200g, mùi gỗ tuyết tùng', 320000, 400000, '3,4k', 34, true],
      ['Nến sáp đậu nành mùi oải hương 150g, hộp thiếc', 245000, 290000, '0,9k', 270, false],
      ['Nến sáp đậu nành mini 50g, set 4 mùi', 159000, 0, '1,8k', 150, false],
      ['Nến thơm sáp đậu nành mùi trà trắng 180g', 265000, 310000, '1,1k', 44, false]]},
    // the first product by place: [place, impressions, clicks, orders placed, spend, bid]
    place: [['Tìm kiếm', 14200, 330, 7, 390000, 1200], ['Khám phá', 5600, 90, 2, 90000, 1100]],
    // the daily budget goes up in steps while the cost of an order stays under the ceiling
    budget: {days: 30, ladder: [['Tuần 1', 10000, 'Chạy thử, xem chi phí mỗi đơn'], ['Tuần 2', 13000, 'Tăng khi còn dưới mức trần'], ['Từ tuần 3', 16000, 'Giữ khi còn dưới mức trần']]},
    // the decision for the next month: [what to do, why], and the daily budget it leads to
    decide: [['Giữ', 'Còn dưới mức trần, xem lại mỗi tuần'], ['Giảm ngân sách, đổi từ khóa', 'Chi phí mỗi đơn vượt mức trần'], ['Giữ, thử tăng nhẹ', 'Còn dư so với mức trần']],
    next: [16000, 7000, 12000]
  },
  // running the shop day to day (video "van-hanh-gian-hang"): the queues are those of Monday 12/10 around 13:00, the report is the week 05–11/10 (the week of chan); the figures tie to counts, orders, returns, chan, tt, admin and sp.health
  ops: {
    cutoff: '16:00',
    // what waits in the three places in the morning: [channel (index in chan.names), [label, value, tone]]
    morning: [
      [1, [['Cần vận chuyển', 6, 'warn'], ['Tin nhắn chưa có người nhận', 1, 'warn'], ['Tỷ lệ đơn hủy', '7,4%', 'bad']]],
      [2, [['Cần vận chuyển', 2, 'warn'], ['Trả lời tin nhắn', '81%', 'bad']]],
      [0, [['Đơn chờ xử lý', 6, 'warn'], ['Thanh toán lỗi', 2, 'bad']]]],
    // the Shopee tab "Chờ lấy hàng": [no, buyer, item, qty, unit price, state]; "Cần xử lý" = still to pack, "Đã xử lý" = packed and waiting for the carrier
    queue: [
      ['#1044', 'Chị Lan', 'Nến nắp gỗ 200g', 2, 320000, 'Cần xử lý'],
      ['#1043', 'Chị Hoa', 'Nến trắng 200g', 1, 320000, 'Cần xử lý'],
      ['#1042', 'Anh Tuấn', 'Hộp quà 3 nến', 1, 540000, 'Đã xử lý'],
      ['#1041', 'Anh Hùng', 'Khuếch tán 150ml', 1, 340000, 'Đã xử lý'],
      ['#1040', 'Chị Ngọc', 'Tinh dầu oải hương 30ml', 1, 285000, 'Cần xử lý'],
      ['#1039', 'Anh Bảo', 'Nến nắp gỗ 100g', 2, 180000, 'Cần xử lý']],
    // the pick list, by shelf: [shelf, sku, name, qty, order]; skip = orders left out (waiting for a call to the customer), done = orders packed already
    pick: {
      lines: [['A1', 'NT-NG-100', 'Nến nắp gỗ 200g · Gỗ · 100g', 2, '#1039'], ['A2', 'NT-NG-200', 'Nến nắp gỗ 200g · Gỗ · 200g', 2, '#1044'], ['C2', 'NT-OH-030', 'Tinh dầu oải hương · 30ml', 1, '#1040']],
      skip: [['#1043', 'Chờ gọi khách: hết màu trắng']], done: ['#1042', '#1041']},
    // packing one parcel (#1044): the slip checks and the label of the carrier (sp.ship)
    pack: {no: '#1044', checks: [['Đúng mẫu, đúng số lượng', 'Gỗ · 200g × 2'], ['Bọc chống sốc', 'Giấy bọc và hộp cứng'], ['Dán đúng phiếu', 'GHN261044A1'], ['Chụp ảnh gói', 'Lưu cùng mã đơn']]},
    // the hand-over: parcels [code, order, carrier index] (the 5 Shopee orders that are packed, the website order of chan.pack and the 2 TikTok orders to ship); the first count differs by one parcel that sat in the wrong bin (index misplaced)
    hand: {
      carriers: [['Giao Hàng Nhanh', '14:00'], ['J&T Express', '14:30']],
      parcels: [['GHN261044A1', '#1044', 0], ['GHN261042A1', '#1042', 0], ['GHN261041A1', '#1041', 0], ['GHN261040A1', '#1040', 0], ['GHN261039A1', '#1039', 0], ['GHN261045W1', 'W-1045', 0], ['JT7001234567', '5789410', 1], ['JT7001234568', '5789402', 1]],
      first: [5, 3], misplaced: 5, signer: 'Mai'},
    // the shifts of the chat (08:30–18:00 = the opening hours of the greeting of the shop): [shift, hours, on duty, stand-in]; the chat nobody has taken (chat.rows[take]) goes to the one on duty (index duty)
    chat: {shifts: [['Ca sáng', '08:30–13:30', 'Mai', 'Nam'], ['Ca chiều', '13:30–18:00', 'Nam', 'Mai']], duty: 0, take: 2},
    // answering one chat (chat.rows[1], the order #1041): the saved reply that is picked (setup.reply.quick[0]) and the text sent after the person has read it and made it fit
    reply: {row: 1, pick: 0, sent: 'Chào anh Hùng, đơn #1041 đã đóng gói và đang chờ hãng vận chuyển đến lấy chiều nay. Nội thành thường 1–2 ngày (tham khảo); anh theo dõi mã vận đơn trong mục Đơn hàng nhé.'},
    // a return request and what the shop checks before it answers
    ret: {id: 'RT2610120047', no: '#1037', buyer: 'Anh Quân', handle: 'quan.do', item: 'Nến nắp gỗ 200g', total: 320000, reason: 'Sai mẫu, sai màu', said: 'Mình đặt nến nắp gỗ mà nhận được nến trắng.', ordered: ['Gỗ · 200g', 34], packed: ['Trắng · 200g', 44], due: 'Còn 2 ngày'},
    // the reasons of the month (returns.reasons) in orders, and the fix at the root: [reason, orders, whose, fix]
    why: {cancel: 31, back: 16, rows: [
      ['Khách đổi ý', 14, 'khách', 'Ảnh và mô tả rõ hơn'],
      ['Thiếu hàng khi đóng gói', 12, 'shop', 'Đếm kho mỗi sáng, chia số cho từng kênh'],
      ['Giao không thành công', 10, 'khách', 'Xác nhận địa chỉ và số điện thoại'],
      ['Sai mẫu, sai màu', 8, 'shop', 'Đối chiếu mã hàng ở bước kiểm'],
      ['Khác', 3, 'khách', 'Đọc từng trường hợp']]},
    // the stock log: the count on the shelf, and each channel's part by its share of the orders of the week (chan.perDay); min = the level that asks for a new batch
    stock: {shares: [44, 96, 58], min: 10, rows: [
      ['NT-TH-030', 'Tinh dầu hương trà 30ml', 12, [3, 6, 3]],
      ['NT-XP-150', 'Xịt phòng hương gỗ 150ml', 9, [2, 4, 3]],
      ['NT-NG-200-W', 'Nến nắp gỗ 200g · Trắng · 200g', 0, [0, 0, 0]]]},
    // the report of the week: per channel [orders, cancelled, late, chats asked, chats answered in time], this week (05–11/10) and the week before (28/09–04/10)
    week: {
      cur: [[44, 2, 1, 36, 33], [96, 7, 6, 120, 115], [58, 3, 3, 84, 68]],
      prev: [[41, 3, 2, 30, 26], [92, 9, 8, 118, 108], [53, 4, 4, 70, 52]],
      // what the meeting leaves open: [job, who, by, the figure it is for]
      open: [['Đếm kho 08:30 mỗi sáng, chia số cho từng kênh', 'Nam', '14/10', 'Tỷ lệ hủy'], ['Bật tin tự động ngoài giờ cho TikTok Shop', 'Mai', '15/10', 'Tin nhắn trả lời']]}
  },
  // @mk-more
};

export const fmt = {
  num: nf,
  vnd: n => nf(n) + ' ₫',
  vndShort: n => n >= 1e6 ? (n / 1e6).toFixed(n >= 1e7 ? 1 : 2).replace('.', ',').replace(/,?0+$/, '') + ' tr ₫' : nf(n) + ' ₫',
  pct: (x, d = 2) => (x * 100).toFixed(d).replace('.', ',') + '%',
  x: (x, d = 2) => x.toFixed(d).replace('.', ',') + 'x',
  date: dmy, dm,
  phone: p => p
};

/* ---------- self check, called by scripts/test-film-universe.cjs ---------- */
export const check = () => {
  const bad = [], eq = (a, b, w) => { if (a !== b) bad.push(`${w}: ${a} ≠ ${b}`); };
  for (const r of ROWS) {
    eq(r.cost, r.clicks * r.cpc, `cost = clicks × cpc (${r.channel} day ${r.day})`);
    if (r.clicks > r.impr && channel(r.channel).paid) bad.push(`clicks > impressions (${r.channel} day ${r.day})`);
    if (r.orders > r.clicks) bad.push(`orders > clicks (${r.channel} day ${r.day})`);
    if (!channel(r.channel).paid && r.cost) bad.push(`organic channel with a cost (${r.channel})`);
  }
  const all = totals();
  for (const k of ['impr', 'clicks', 'cost', 'orders', 'revenue']) eq(CHANNELS.reduce((a, c) => a + channelTotals(c.id)[k], 0), all[k], `sum of channels = total (${k})`);
  for (const k of ['impr', 'clicks', 'cost', 'orders', 'revenue']) eq(Array.from({length: PERIOD.days}, (_, i) => dayTotals(i)[k]).reduce((a, b) => a + b, 0), all[k], `sum of days = total (${k})`);
  eq(ORDERS.length, all.orders, 'orders listed = orders counted');
  eq(ORDERS.reduce((a, o) => a + o.value, 0), all.revenue, 'orders value = revenue');
  eq(new Set(ORDERS.map(o => o.no)).size, ORDERS.length, 'order numbers are unique');
  for (const o of ORDERS) {
    eq(o.value, o.lines.reduce((a, l) => a + l.price * l.qty, 0), `order ${o.no} value = its lines`);
    if (o.customer && !customer(o.customer)) bad.push(`order ${o.no}: unknown customer ${o.customer}`);
    if (o.customer && customer(o.customer).first !== o.channel && !customer(o.customer).returning) bad.push(`order ${o.no}: ${o.customer} bought on ${o.channel}, first came from ${customer(o.customer).first}`);
  }
  for (const k of KEYWORDS) eq(k.cost, k.clicks * k.cpc, `keyword "${k.kw}" cost`);
  eq(YT_SAMPLE.byFormat.reduce((a, f) => a + f[1], 0), YT_SAMPLE.views, 'YouTube views by format = views');
  eq(YT_SAMPLE.retention[0][1] * 1000, YT_SAMPLE.views, 'YouTube retention starts at the views');
  for (const id of Object.keys(CLAIM)) if (claimed(id) < channelTotals(id).orders) bad.push(`platform claims fewer orders than the CRM (${id})`);
  eq(ROLES.reduce((a, r) => a + r.plan, 0).toFixed(2), '1.00', 'role shares of the plan add up to the whole');
  eq(ROLES.flatMap(r => r.ch).every(id => channel(id).paid), true, 'every channel of a role is a paid channel');
  eq(new Set(ROLES.flatMap(r => r.ch)).size, ROLES.flatMap(r => r.ch).length, 'a channel plays one role only');
  eq(RT_SAMPLE.freq.length, RT_SAMPLE.conv.length, 'frequency and conversions have the same days');
  eq(RT_SAMPLE.days.length, RT_SAMPLE.freq.length, 'one label per day of the frequency report');
  const rf = RT_SAMPLE.funnel; if (!(rf.pool > rf.back && rf.back > rf.done && rf.done > rf.fit)) bad.push('remarketing funnel does not narrow');
  eq(RT_SAMPLE.audiences.some(a => a.exclude), true, 'one audience is an exclusion');
  eq(AB_TEST.b.cpl < AB_TEST.a.cpl, true, 'the test arm costs less per lead than the control');
  eq(Object.keys(LEAD_STATUS).every(id => customer(id)) && CUSTOMERS.every(c => LEAD_STATUS[c.id]), true, 'every sample customer has one lead status');
  const cs = CRO_SAMPLE;
  eq(cs.device.reduce((a, d) => a + d[1], 0), cs.visits, 'visits by device = visits');
  eq(cs.device.reduce((a, d) => a + d[2], 0), cs.done, 'forms sent by device = forms sent');
  eq(cs.source.reduce((a, d) => a + d[1], 0), cs.visits, 'visits by source = visits');
  eq(cs.source.reduce((a, d) => a + d[2], 0), cs.done, 'forms sent by source = forms sent');
  eq(cs.source.map(d => d[2] / d[1]).every((r, i, a) => i === 0 || r <= a[i - 1]), true, 'source rates sorted high to low');
  if (!(cs.visits > cs.started && cs.started > cs.errors && cs.started > cs.done && cs.done > cs.fit)) bad.push('form funnel does not narrow');
  if (cs.visits - cs.bounce < cs.started) bad.push('more form starts than people who stayed');
  const sm = SM_SAMPLE, mo = sm.month, sum = a => a.reduce((x, y) => x + y, 0);
  eq(mo.replied + mo.waiting, mo.msgs, 'messages answered + waiting = messages');
  eq(sum(mo.msgs30), mo.msgs, 'messages by day = messages of the month');
  eq(sum(mo.replies30), mo.replied, 'answers by day = answered');
  eq(mo.msgs30.length, PERIOD.days, 'one value per day of the month');
  eq(mo.msgs30.every((v, i) => mo.replies30[i] <= v), true, 'no day has more answers than messages');
  eq(sum(mo.weeks), mo.engage, 'engagement by week = engagement of the month');
  eq(sum(mo.kinds.map(k => k[1])), mo.msgs, 'messages by kind of post = messages');
  eq(sm.inbox.length, mo.waiting, 'the inbox lists the messages still waiting');
  eq(sm.inbox.every(m => customer(m.who)), true, 'every inbox message is from a sample customer');
  eq(sm.pillars.includes('Hướng dẫn') && sm.posts.every(p => sm.pillars.includes(p.pillar)), true, 'every post of the week belongs to a pillar');
  eq(sm.posts.filter(p => p.status === 'planned').every(p => p.when), true, 'a planned post has a time');
  eq(sm.team.filter(m => m.until).length, 1, 'one member of the team has an end date');
  eq(sm.tt.hooks.every((h, i, a) => i === 0 || h[1] > a[i - 1][1]), true, 'the three openings are listed from weakest to strongest');
  eq(sm.tt.questions.every((q, i, a) => i === 0 || q[1] <= a[i - 1][1]), true, 'customer questions are sorted by how many asked');
  eq(sm.tt.series.eps.length >= 4, true, 'the series has at least four episodes');
  // content plan: four Monday-to-Sunday weeks, 24 posts, one main post a week, the pillar counts, the peak chart and the month report agree
  const pl = sm.plan, pAll = pl.weeks.flatMap(w => w.days.flat());
  eq(pl.weeks.length === 4 && pl.weeks.every(w => w.days.length === 7), true, 'the plan is four weeks of seven days');
  eq(pAll.length, mo.posts[1], 'the plan lists as many posts as were due in the month');
  eq(pl.weeks.every(w => w.days.flat().filter(p => p[2]).length === 1), true, 'every week of the plan has exactly one main post');
  eq(pAll.every(p => pl.pillars.includes(p[1])), true, 'every post of the plan belongs to a pillar of the plan');
  eq(pl.weeks.map(w => w.days.flat().length).join(), pl.peak.posts.slice(-4).join(), 'the peak chart ends with the posts of the four weeks');
  eq(pl.report.pillars.map(r => r[1]).join(), pl.pillars.map(n => pAll.filter(p => p[1] === n).length).join(), 'the month report counts the posts of each pillar');
  eq(pl.report.pillars.reduce((a, r) => a + r[1], 0), mo.posts[1], 'posts by pillar = posts of the month');
  eq(pl.report.pillars.reduce((a, r) => a + r[2], 0), mo.ask, 'asks by pillar = asks of the month');
  eq(pl.report.top.every(t => pl.pillars.includes(t[1])) && pl.report.top.reduce((a, t) => a + t[2], 0) <= mo.ask, true, 'the top posts belong to a pillar and bring no more asks than the month');
  eq(pl.board.flatMap(c => c[1]).every(c => sm.team.some(m => m.id === c[2])), true, 'every card of the board has an owner from the team');
  eq(pl.peak.steps.every(st => sm.team.some(m => m.id === st[2])), true, 'every milestone of the peak has an owner from the team');
  eq(pl.goals.length, 3, 'three goals to choose from');
  eq(pl.report.next.reduce((a, n) => a + n, 0), mo.posts[1], 'the proposed mix of next month keeps the number of posts');
  // design: the templates used this month are the designs made from the kit; the check has the four marks
  const ds = sm.design;
  eq(ds.templates.reduce((a, t) => a + t[2], 0), ds.report.fromKit, 'uses of the templates = designs made from the kit');
  eq(ds.report.fromKit <= ds.report.onTime && ds.report.onTime <= ds.report.delivered, true, 'designs from the kit ≤ on time ≤ delivered');
  eq(ds.groups[0][1], ds.groups.slice(1).reduce((a, g) => a + g[1], 0), 'template groups add up to all templates');
  eq(ds.check.map(c => c[2]).join(), 'Đạt,Đạt,Sửa,Lỗi', 'the check before delivery shows two passes, one fix and one error');
  eq(ds.colors.length === 5 && ds.colors.every(c => /^#[0-9A-F]{6}$/.test(c[1])), true, 'five brand colours written as hex');
  // reels: viewers still watching only fall, the last point is the share who finished, the script covers thirty seconds without a gap
  const rl = sm.reels, rs = rl.script;
  eq(rl.retain.every((v, i, a) => i === 0 || v < a[i - 1]), true, 'viewers still watching fall at every step');
  eq(rl.retain[rl.retain.length - 1], rl.finish, 'the last point of the curve = the share who watched to the end');
  eq(rl.retain.length, rs.len / 3 + 1, 'one point of the curve every three seconds');
  const drops = rl.retain.slice(1).map((v, i) => rl.retain[i] - v);
  eq(drops.indexOf(Math.max(...drops)) * 3 + 3, rl.worst, 'the worst second is where the curve falls most');
  eq(rs.beats.every((b, i, a) => i === 0 ? b[1] === 0 : b[1] === a[i - 1][2]) && rs.beats[rs.beats.length - 1][2] === rs.len, true, 'the script beats follow each other from 0 to the end');
  eq(rl.ideas.reduce((a, g) => a + g[1].length, 0) >= 8, true, 'at least eight Reels ideas');
  eq(rl.before.filter(b => !b[1]).length, 1, 'one check before posting is still open');
  // short video: the figures per place add up to the week of the page, the trial runs four weeks, the library tabs add up
  const sv = sm.short, svSum = k => sv.places.reduce((a, p) => a + p[k], 0);
  eq(svSum('views'), 18200, 'views of the three places = 18.200');
  eq(svSum('saves'), 240, 'saves of the three places = 240');
  eq(svSum('msgs'), 19, 'messages of the three places = 19');
  eq(Math.round(sv.places.reduce((a, p) => a + p.views * p.finish, 0) / svSum('views')), 31, 'the share who watched to the end over all views is 31');
  eq(sv.places.reduce((a, p) => p.views > a.views ? p : a).id !== sv.places.reduce((a, p) => p.msgs > a.msgs ? p : a).id, true, 'the place with most views is not the one with most messages');
  eq(sv.tabs[0][1], sv.tabs.slice(1).reduce((a, t) => a + t[1], 0), 'library groups add up to all scenes');
  eq(sv.trial.weeks.length === 4 && sv.trial.tt.views.length === 4 && sv.trial.rl.msgs.length === 4, true, 'the trial runs four weeks');
  eq(sv.trial.tt.views.every((v, i, a) => i === 0 || v > a[i - 1]) && sv.trial.rl.views.every((v, i, a) => i === 0 || v > a[i - 1]), true, 'trial views grow week after week');
  eq(sv.clips.length, 8, 'eight scenes are shown from the library');
  // community management: tabs, rules, the rota, the week of the report (days 22-28 of the month)
  const cr = sm.care, wk = cr.week;
  eq(cr.tabs[0][1], cr.tabs.slice(1).reduce((a, t) => a + t[1], 0), 'reply groups add up to all replies');
  eq(sm.inbox.every(m => cr.ruleOf[m.tag] !== undefined), true, 'every inbox tag falls under a rule');
  eq(cr.rules.every(r => sm.team.some(m => m.id === r[2])), true, 'every rule gives the work to a person of the team');
  eq(cr.replies.every(r => sm.team.some(m => m.id === r[2])), true, 'every reply template has an owner from the team');
  eq(cr.rota.grid.length, 7, 'the rota has seven days');
  eq(cr.rota.grid.every(d => d.length === cr.rota.slots.length && d.every(p => cr.rota.people[p])), true, 'every shift of the rota has a known person');
  eq(wk.perDay.join(), mo.msgs30.slice(21, 28).join(), 'messages per day of the week = days 22-28 of the month');
  eq(wk.answered.join(), mo.replies30.slice(21, 28).join(), 'answers per day of the week = days 22-28 of the month');
  eq(sum(wk.perDay), wk.inbox, 'messages per day = messages of the week');
  eq(sum(wk.answered), wk.answeredAll, 'answers per day = answers of the week');
  eq(wk.inbox - wk.answeredAll, wk.waiting, 'messages − answers = waiting');
  eq(wk.inboxPrev, sum(mo.msgs30.slice(14, 21)), 'the week before = days 15-21 of the month');
  eq(wk.first < wk.firstPrev, true, 'the first answer is faster than the week before');
  eq(wk.waiting <= mo.waiting, true, 'waiting of the week fits in the waiting of the month');
  eq(sum(wk.questions.map(q => q[1])) <= wk.answeredAll && wk.questions.every((q, i, a) => i === 0 || q[1] <= a[i - 1][1]), true, 'repeated questions are sorted and fit in the answers of the week');
  // posting calendar: December 2026, 19 scheduled + 4 drafts, the peaks of the hours, the report slots
  const sc = sm.sched, rp = sc.report;
  eq(sc.month.filter(p => p[4] === 's').length + ' ' + sc.month.filter(p => p[4] === 'd').length, '19 4', 'December has 19 scheduled posts and 4 drafts');
  eq(sc.queueTabs[1][1], sc.month.filter(p => p[4] === 'd').length, 'drafts of the queue = drafts of the month');
  eq(sc.queueTabs[0][1] <= sc.month.filter(p => p[4] === 's').length, true, 'the queue shows no more scheduled posts than the month');
  eq(sc.month.every(p => p[0] >= 1 && p[0] <= 31) && sc.month.every((p, i, a) => i === 0 || p[0] >= a[i - 1][0]), true, 'calendar posts are in date order');
  eq(sc.hours.heat.length === 7 && sc.hours.heat.every(r => r.length === sc.hours.cols.length), true, 'the heat map is seven days by seven hours');
  eq(sc.hours.try.every(([d, t]) => { const c = sc.hours.cols.filter(x => x <= +t.split(':')[0]).length - 1; return sc.hours.heat[sc.hours.days.indexOf(d)][c] >= 80; }), true, 'each hour to try sits on a peak of the heat map');
  eq(sum(rp.slots.map(r => r[1])), rp.asks, 'asks by slot = asks of the month');
  eq(rp.asks, mo.ask, 'asks of the posting report = asks of the month figures');
  eq(rp.due, mo.posts[1], 'posts due in the posting report = posts due of the month figures');
  eq(rp.onTime, mo.posts[0], 'on-time posts in the posting report = on-time posts of the month figures');
  eq(rp.onTime + rp.spare + rp.late, rp.due, 'on time + spare + late = posts due');
  eq(sc.spare.length, 3, 'three spare posts');
  // building a channel: three posts of each pillar in the first stock, one readiness item still open, the weeks of the plan are 1–4
  const bd = sm.build;
  eq(bd.stock.length, 12, 'the first stock has 12 posts');
  eq(bd.pillars.map((_, i) => bd.stock.filter(p => p[0] === i).length).join(), '3,3,3,3', 'three posts of each pillar in the first stock');
  eq(bd.ready.filter(r => !r[1]).length, 1, 'one readiness item is still open');
  eq(bd.profile.fields.filter(f => f[2]).length + '/' + bd.profile.fields.length, '5/6', 'five of six profile fields are done');
  eq(bd.days30.every(d => d[1] >= 1 && d[2] <= 4 && d[1] <= d[2]), true, 'every task of the first 30 days sits on weeks 1–4');
  eq(bd.pick.filter(r => r[3] === 'Kênh chính' || r[3] === 'Kênh thứ hai').length, 2, 'one or two channels are chosen first');
  // group overview: ten services numbered 01–10 once each, a month of 28 days whose gaps match the note of the screen
  const gr = sm.group, runs = gr.gaps.join('').split('1').map(s => s.length);
  eq(gr.stages.flatMap(s => s[1].map(x => x[0])).sort().join(), '01,02,03,04,05,06,07,08,09,10', 'the ten services of the group are numbered 01–10 once each');
  eq(gr.stages.length + ' ' + gr.sit.length, '4 3', 'four groups of work and three situations');
  eq(gr.gaps.length, 28, 'the irregular month has 28 days');
  eq(gr.gaps.filter(Boolean).length, gr.gapNote.posts, 'posts of the irregular month match its note');
  eq(Math.max(...runs), gr.gapNote.longest, 'the longest gap of the irregular month matches its note');
  // thương mại điện tử: the same shop on every screen of the group
  const mk = MK_SAMPLE, mf = mk.funnel, mq = mk.payout;
  eq(mk.counts.sku.sell + mk.counts.sku.out + mk.counts.sku.wait + mk.counts.sku.hide, mk.counts.sku.all, 'SKU states add up to the products of the shop');
  eq(mk.counts.orders.wait + mk.counts.orders.pack + mk.counts.orders.sent + mk.counts.orders.back, mk.counts.orders.all, 'order states add up to the orders of the shop');
  eq(mk.sku.filter(r => r[4] === 0).map(r => r[0]).join(), 'NT-NG-200-W', 'one SKU of the sample table is out of stock');
  eq(mk.sku.filter(r => r[4] === 0).every(r => !r[5]), true, 'the out-of-stock SKU is the one without its own photo');
  eq(mk.orders.find(o => o[0] === '#1043')[2] * mk.orders.find(o => o[0] === '#1043')[3], mk.sku[2][3], 'order #1043 is one white 200g candle at the SKU price');
  eq(mk.orders[0][2] * mk.orders[0][3], 640000, 'order #1044 is two 200g candles');
  eq(mk.chat.rows.filter(r => !r[3]).length, mk.chat.tabs[2][1], 'messages without an owner = the tab "Chưa nhận"');
  eq(mk.askVideo.filter(r => r[2] === mk.askVideo[0][2]).length, 3, 'one question is asked three times after the video');
  eq(mk.returns.reasons.reduce((a, r) => a + r[1], 0), 100, 'reasons of cancelled and returned orders add up to 100');
  eq(mk.returns.reasons.filter(r => r[2] === 'shop').reduce((a, r) => a + r[1], 0), mk.returns.shop, 'shop-side reasons = the share of the shop');
  eq(mk.returns.shop + mk.returns.buyer, 100, 'shop and customer shares add up to 100');
  eq(Math.round((mq.gross - mq.steps.reduce((a, s) => a + s[1], 0)) * 10), Math.round(mq.net * 10), 'revenue minus the steps = the money received');
  eq(Math.round(mq.net / mq.gross * 100), mq.share, 'the money received is 62 percent of the revenue');
  eq(Math.round((mq.net - mq.cost) * 10), Math.round(mq.left * 10), 'money received minus the cost = what is left');
  eq(mf.shop.view > mf.shop.cart && mf.shop.cart > mf.shop.order && mf.shop.order > mf.shop.done, true, 'the marketplace funnel narrows');
  eq(mf.video.view > mf.video.tap && mf.video.tap > mf.video.order && mf.video.order > mf.video.done, true, 'the video funnel narrows');
  eq(mf.site.view_item > mf.site.add_to_cart && mf.site.add_to_cart > mf.site.begin_checkout && mf.site.begin_checkout > mf.site.purchase, true, 'the website funnel narrows');
  eq(mk.quality.after.score > mk.quality.before.score && mk.quality.before.bad.length === 3 && mk.quality.after.good.length === 3, true, 'the page quality goes up, three problems and three fixes');
  eq(mk.pdp.variants.filter(v => !v[2]).map(v => v[0]).join(), '400g', 'only the 400g variant of the product page is out');
  eq(Math.round(mk.pdp.price / mk.pdp.was * 100), 100 - mk.pdp.off, 'the discount of the product page matches the two prices');
  eq(mk.pdp.price, mk.sku[1][3], 'the product page price = the SKU price of the 200g candle');
  eq(mk.search.rows.filter(r => r[2]).every(r => r[1] < r[2]), true, 'a search result with a price before is cheaper now');
  eq(mk.attach.filter(a => !a[3]).length + ' ' + mk.attach.every(a => a[3] === (a[1] === a[2])), '1 true', 'one video points to a different product than it shows');
  eq(mk.script.parts.every((p, i, a) => p[1] < p[2] && (i === 0 ? p[1] === 0 : p[1] === a[i - 1][2])) && mk.script.parts[3][2] === mk.script.len, true, 'the four parts of the script cover the whole video');
  eq(mk.surge.orders.length, mk.surge.hours.length, 'one count of orders per hour');
  eq(Math.max(...mk.surge.orders) === mk.surge.orders[4] && mk.surge.orders[mk.surge.at + 1] > mk.surge.orders[mk.surge.at], true, 'the orders rise right after the video goes up');
  eq(mk.cart.lines.reduce((a, l) => a + l[2], 0) + mk.cart.ship[mk.cart.pick][1], 565000, 'cart 530.000 + fast delivery 35.000 = 565.000');
  eq(mk.stock.rows.every(r => r[2] === r[3] && r[3] === r[4]) && mk.stock.off.length === 3 && mk.stock.off.every(r => !(r[2] === r[3] && r[3] === r[4])), true, 'three shared-stock rows differ between channels');
  eq(mk.admin.rows.filter(r => r[3] === 'Thanh toán lỗi').length, mk.admin.payFail - 1, 'the shown rows hold one of the two failed payments');
  eq(mk.list.items.length, mk.list.total, 'six products in the listing');
  eq(mk.sp.checkout.total, mk.pdp.price + mk.sp.checkout.ship - mk.sp.voucher.off, 'Shopee checkout: price + shipping − voucher = total');
  eq(mk.pdp.price >= mk.sp.voucher.min, true, 'the product price reaches the minimum of the shop voucher');
  eq(Math.round(mf.shop.cancel / mf.shop.order * 1000) / 10, mk.sp.health[0][1], 'the cancel rate of the health page = cancelled ÷ ordered of the shop funnel');
  eq(mk.tt.settle.reduce((a, r) => a + r[1] - r[2] - r[3], 0), 1442350, 'TikTok Shop: the money received = revenue minus commission and payment fee');
  eq(mk.tt.settle.every(r => r[2] + r[3] < r[1]) + ' ' + mk.tt.orders.filter(r => r[5] === 'warn').length, 'true 2', 'TikTok Shop: fees are smaller than the revenue; two orders wait for a hand-over');
  eq(mk.tt.orders.every(r => r[3] % 1000 === 0) + ' ' + mk.tt.health.filter(r => r[3] === 'bad').map(r => r[0]).join(), 'true Trả lời tin nhắn', 'TikTok Shop: order totals are whole thousands; the reply rate is the one metric under its target');
  eq(mk.sp.tips[0][1].startsWith(mk.counts.orders.pack + ' '), true, 'the first tip counts the orders waiting to be picked up');
  eq(Object.keys(mk.sp.buyers).join() + ' ' + mk.sp.buyers['#1041'][0], mk.orders.map(o => o[0]).join() + ' ' + mk.chat.rows[1][0], 'every order has a buyer, and #1041 is the buyer who asks in the chat');
  // thương mại điện tử: one shop on three channels (video website-ban-hang)
  const ch = mk.chan, chSum = r => r.reduce((a, n) => a + n, 0);
  eq(ch.perDay.map(chSum).join(), ch.pay.map(p => p[0]).join(), 'the orders of the week per day = the orders of the week per channel');
  eq(chSum(ch.perDay.map(chSum)), 198, 'one week: 198 orders over the three channels');
  eq(ch.perDay[2].indexOf(Math.max(...ch.perDay[2])) + ' ' + (mk.surge.orders.indexOf(Math.max(...mk.surge.orders)) === mk.surge.at + 2), '3 true', 'TikTok Shop peaks on the fourth day, the day after the video; the hourly peak comes two hours after it goes up');
  eq(ch.pay.every(p => p[1] - p[2] === p[3]), true, 'money received = revenue minus the fees, on every channel');
  eq(chSum(ch.pay.map(p => p[3])) + ' ' + chSum(ch.pay.map(p => p[2])), '72956000 6244000', 'one week: 72.956.000 received after 6.244.000 of fees');
  eq(ch.pay.filter(p => p[4] !== 'Đã khớp').length + ' ' + ch.inbox.filter(r => r[1] === 1 && r[6] === 'bad').length, '1 1', 'one channel does not match its money, and it holds the order short of goods');
  eq(ch.inbox[0][4], mk.cart.lines.reduce((a, l) => a + l[2], 0) + mk.cart.ship[mk.cart.pick][1], 'the order of the checkout = the cart + the fast delivery');
  eq(ch.inbox.filter(r => !r[7]).length + ' ' + ch.inbox.filter(r => r[5] === 'Thanh toán lỗi').length, '1 1', 'one order has nobody yet: the failed payment');
  eq(ch.inbox.filter(r => r[1] === 1).every(r => mk.orders.some(o => o[0] === r[0] && o[2] * o[3] === r[4])) && ch.inbox.filter(r => r[1] === 2).every(r => mk.tt.orders.some(o => o[0] === r[0] && o[3] === r[4])), true, 'the Shopee and TikTok Shop orders of the inbox are the ones of the two videos');
  eq(ch.counted.map(r => r[0]).join(), mk.stock.off.map(r => r[0]).join(), 'the three counted SKUs are the three rows that differ');
  eq(ch.counted.every((r, i) => r[1] === Math.max(...mk.stock.off[i].slice(2))), true, 'the warehouse count is the highest of the three numbers');
  eq(ch.map.filter(r => !r[3] || !r[4]).map(r => r[0]).join(), mk.stock.off[2][0], 'the SKU that is not linked to the two marketplaces is the one that shows 0 there');
  eq(ch.map.every(r => mk.stock.rows.concat(mk.stock.off).some(x => x[0] === r[0])), true, 'every SKU of the channel map is in the shared stock');
  eq(ch.link[0].length + ' ' + ch.link[1].length, ch.map[0][3].length + ' ' + ch.map[0][4].length, 'the new ids have the shape of the others');
  // thương mại điện tử: opening a shop (video thiet-lap-gian-hang)
  const su = mk.setup;
  eq(su.todo.length + ' ' + su.reg.kinds[su.reg.pick], '6 Doanh nghiệp', 'six setup jobs; the shop is registered as a company');
  eq(su.docs.length + ' ' + su.docs.filter(d => d[2]).length + ' ' + su.docs[1][1].includes('•'), '3 2 true', 'three papers, two uploaded, the third done on the phone; the ID number is masked');
  eq(su.cat.l1[su.cat.pick[0]] + ' > ' + su.cat.l2[su.cat.pick[1]] + ' > ' + su.cat.l3[su.cat.pick[2]], 'Nhà cửa & Đời sống > Nến & Tinh dầu > Nến thơm', 'the category path of a candle');
  eq(su.wh.carriers.filter(c => c[2]).length + ' ' + su.wh.addr.endsWith('(mẫu)') + ' ' + su.wh.addr.includes('Q.7') + ' ' + mk.sp.ship.pick.includes('Q.7'), '2 true true true', 'two carriers on; the pickup address is in district 7 like the one of the Shopee video');
  eq(su.pay.acc.startsWith('•') + ' ' + su.pay.holder.endsWith('(MẪU)') + ' ' + su.pay.code, 'true true 6', 'the account number is masked; the holder is the company; a six-digit code');
  eq(su.reg.phone.includes('•') + ' ' + su.wh.phone + ' ' + su.reg.email.endsWith('.example'), 'true ' + su.reg.phone + ' true', 'the phone is masked and the same everywhere; the email is a made-up one');
  eq(su.reply.quick.length + ' ' + su.reply.hello.includes(su.reply.hours) + ' ' + su.reply.quick[su.reply.pick][0], '3 true Cách đốt nến', 'three saved replies; the greeting names the working hours; the customer asks about burning time');
  eq(su.first.order[2] === mk.pdp.name.split(',')[0] && su.first.order[4] === mk.pdp.price && su.first.order[3] * 320000 === su.first.order[4], true, 'the first order is the 200g candle at the price of the product page');
  // thương mại điện tử: improving a listing (video toi-uu-san-pham)
  const qu = mk.listing, words = t => t.trim().split(/\s+/).length;
  eq(qu.score[0] + ' ' + qu.score[1] + ' ' + qu.list.every(r => r[2] >= qu.score[0]) + ' ' + (qu.list[0][2] === qu.score[0]) + ' ' + (qu.list[0][0] === qu.title[0]), '41 86 true true true', 'the weakest product of the list is the candle at the score before; the others are higher');
  eq(qu.title[1] === mk.pdp.name && qu.title[0] === mk.quality.before.title && qu.score[1] === mk.quality.after.score && qu.score[0] === mk.quality.before.score && mk.quality.after.todo === 'Thêm video đốt thử', true, 'the new title is the title of the product page; the scores and the last job are those of the quality block');
  eq(qu.attrs.map(a => a[0]).join('|') === mk.setup.cat.attrs.join('|') && qu.attrs.filter(a => !a[2]).length === 3 && qu.issues[2][1].includes('3 trên 5'), true, 'five attributes, the same names as the category page; three are missing before');
  eq(qu.parts.map(p => qu.title[1].includes(p[1])).join(' ') + ' ' + qu.parts.length, 'true true true true 4', 'every part of a good title is written in the new title');
  eq(qu.serp[2][3] === mk.pdp.sold && qu.serp.every(r => r[0].trim().length > 0), true, 'the results page says the same number sold as the product page');
  eq(qu.photos.length + ' ' + (qu.photos.length === mk.setup.first.photos), '5 true','five photos, as many as the first listing has slots');
  eq(words(qu.short) + ' ' + qu.issues[3][1] + ' ' + words(qu.desc.map(x => x[1]).join(' ')) + ' ' + qu.checks[3][1] + ' ' + qu.checks[3][2], '12 Chỉ 12 từ 54 12 từ 54 từ', 'the word counts of the old and the new description are written as they are');
  eq(qu.reviews[1][1] + ' ' + qu.reply.includes('5 mm') + ' ' + (mk.setup.reply.quick[1][1].includes('5 mm')), '3 true true', 'the customer with three stars gets an answer that agrees with the saved reply about the wick');
  eq(qu.serp.length + ' ' + (qu.serp[2][0] === mk.pdp.name) + ' ' + (qu.serp[2][1] === mk.pdp.price) + ' ' + (qu.serp[2][2] === mk.pdp.was), '4 true true true', 'the 200g candle is the third of four results, with the price and the price before of its product page');
  eq(qu.combo.tiers.length + ' ' + qu.combo.tiers[1][1] + ' ' + (mk.pdp.variants[1][1] === 320000), '2 10 true', 'two tiers of the combo; the product of the combo is the 200g candle');
  // thương mại điện tử: advertising on the marketplace (video quang-cao-san)
  const ad = mk.ads, al = ad.lines, adm = r => r[2] - r[3] - r[4] - r[5], adS = (i) => al.reduce((a, r) => a + r[i], 0);
  eq(al.map(adm).join() + ' ' + ad.pool.slice(0, 3).map(r => r[2]).join(), '130000,120000,140000 130000,120000,140000', 'the margin per order of the three advertised products = price − cost − fee − voucher, and it is the one of the pool');
  eq(adS(10) + ' ' + (adS(10) === mk.payout.steps[2][1] * 1e6) + ' ' + mk.payout.steps[2][0], '1200000 true Quảng cáo', 'the spend of the three products is the advertising line of the payout');
  eq(al[0][2] === mk.sku[1][3] && al[1][2] === mk.sku[3][3] && al[2][2] === mk.search.rows[1][1] && al[0][0] === mk.sku[1][1], true, 'the prices of the advertised products are the ones of the SKU table and of the results page');
  eq(al.map(r => r[11] * ad.budget.days === r[10]) + ' ' + adS(11), 'true,true,true 40000', 'a daily budget × 30 days = the spend of each product; the three budgets add up to 40.000 a day');
  eq(ad.budget.ladder.at(-1)[1] === al[0][11] && ad.budget.ladder.every((s, i, a) => !i || s[1] > a[i - 1][1]), true, 'the budget goes up in steps and ends at the daily budget of the first product');
  eq(ad.place.reduce((a, p) => a + p[1], 0) + ' ' + ad.place.reduce((a, p) => a + p[2], 0) + ' ' + ad.place.reduce((a, p) => a + p[3], 0) + ' ' + ad.place.reduce((a, p) => a + p[4], 0), al[0][6] + ' ' + al[0][7] + ' ' + al[0][8] + ' ' + al[0][10], 'search + discovery = the impressions, clicks, orders and spend of the first product');
  eq(ad.place.every(p => p[4] / p[2] <= p[5]), true, 'the cost of a click never goes over the bid of its place');
  const adPick = ad.kw.filter(k => k[4]);
  eq(adPick.length + ' ' + (adPick.reduce((a, k) => a + k[3], 0) / adPick.length === ad.place[0][5]) + ' ' + ad.kw[0][0] + ' ' + ad.kw[0][4], '4 true nến false', 'four keywords are picked, their average bid is the bid of the search place; the one-word keyword is not picked');
  eq(ad.serp.rows.filter(r => r[5]).length + ' ' + ad.serp.rows[0][5] + ' ' + (ad.serp.rows[0][0] === mk.pdp.name) + ' ' + (ad.serp.rows[0][1] === mk.pdp.price) + ' ' + (ad.serp.rows[0][3] === mk.pdp.sold), '1 true true true true', 'one result of the page is our ad: the 200g candle with the name, price and number sold of its product page');
  eq(al.every(r => r[9] <= r[8]) + ' ' + adS(8) + ' ' + adS(9) + ' ' + (ad.open.cancelled.reduce((a, n) => a + n, 0) + ad.open.shipping.reduce((a, n) => a + n, 0)), 'true 19 16 3', 'completed ≤ placed per product; 19 placed, 16 completed, 3 not finished');
  eq(al.every((r, i) => r[8] - r[9] === ad.open.cancelled[i] + ad.open.shipping[i]), true, 'the orders not finished = cancelled + still on the way, per product');
  eq(al.map(r => r[1]).join() + ' ' + al.map(r => Math.round(r[10] / (r[9] || 1))).join(), '34,270,200 60000,140000,60000', 'the cost of a completed order per product: two under the ceiling, one over');
  eq(al.map(r => Math.round(r[10] / r[9]) <= adm(r) / 2).join(), 'true,false,true', 'the ceiling is half the margin: the second product (140.000 a completed order, ceiling 60.000) is over it');
  eq(al.reduce((a, r) => a + r[9] * adm(r), 0) + ' ' + (al.reduce((a, r) => a + r[9] * adm(r), 0) - adS(10)), '2100000 900000', 'gross margin of the completed ad orders 2.100.000 − spend 1.200.000 = 900.000 left');
  eq(al.reduce((a, r) => a + r[8] * r[2], 0) + ' ' + al.reduce((a, r) => a + r[9] * r[2], 0), '6060000 5115000', 'revenue of the orders placed 6.060.000, of the ones completed 5.115.000');
  eq(al.reduce((a, r) => a + r[9] * r[2], 0) < mk.payout.gross * 1e6, true, 'what the ads bring in is less than the whole revenue of the month');
  const adOk = ad.pool.filter(r => r[3] >= ad.min.stock && r[4] >= ad.min.score && r[2] > 0);
  eq(adOk.map(r => r[0]).join() + ' ' + (adOk.map(r => r[0]).join() === al.map(r => r[0]).join()), al.map(r => r[0]).join() + ' true', 'the three products that run are the ones of the pool that have the stock, the page score and a margin');
  eq(ad.decide.length + ' ' + ad.next.length + ' ' + ad.next.reduce((a, n) => a + n, 0), '3 3 35000', 'three decisions, and the daily budget of the next month is 35.000');
  // thương mại điện tử: running the shop day to day (video van-hanh-gian-hang)
  const op = mk.ops, oq = op.queue, ot = op.hand.parcels, ow = op.week, oc = i => ot.filter(p => p[2] === i).length, oSum = (a, i) => a.reduce((x, r) => x + r[i], 0);
  const lr = (n, shares) => { const t = shares.reduce((a, b) => a + b, 0), q = shares.map(s => n * s / t), f = q.map(Math.floor), left = n - f.reduce((a, b) => a + b, 0); q.map((x, i) => [x - f[i], i]).sort((a, b) => b[0] - a[0] || a[1] - b[1]).slice(0, left).forEach(r => f[r[1]]++); return f; };
  eq(op.morning.map(m => m[0] + ':' + m[1].map(r => r[1]).join('/')).join(' '), '1:6/1/7,4% 2:2/81% 0:6/2', 'what waits in the morning: Shopee 6 to ship, 1 chat nobody has and the 7,4% of cancelled orders; TikTok Shop 2 and 81%; the website 6 and 2 failed payments');
  eq(op.morning[0][1][0][1] === mk.counts.orders.pack && op.morning[0][1][2][1] === mk.sp.health[0][3] && op.morning[0][1][1][1] === mk.chat.tabs[2][1] && op.morning[1][1][0][1] === mk.tt.orders.filter(r => r[4] === 'Cần vận chuyển').length && op.morning[1][1][1][1] === mk.tt.health[1][1] && op.morning[2][1][0][1] === mk.admin.wait && op.morning[2][1][1][1] === mk.admin.payFail && op.morning.map(m => mk.chan.names[m[0]]).join() === 'Shopee,TikTok Shop,Website', true, 'the morning counters are the ones of the Shopee orders, the chat tabs, TikTok Shop, its health and the website admin');
  eq(oq.length + ' ' + oq.filter(r => r[5] === 'Cần xử lý').length + ' ' + oq.filter(r => r[5] === 'Đã xử lý').length + ' ' + (oq.length === mk.counts.orders.pack), '6 4 2 true', 'six Shopee orders wait for pickup: four still to pack, two packed; six is the count of the order tabs');
  eq(mk.orders.map((o, i) => oq[i][0] === o[0] && oq[i][1] === mk.sp.buyers[o[0]][0] && oq[i][2] === o[1] && oq[i][3] === o[2] && oq[i][4] === o[3] && (oq[i][5] === 'Đã xử lý') === (o[4] === 'Đã đóng gói' || o[4] === 'Chờ đơn vị vận chuyển')).join(), 'true,true,true,true', 'the first four rows of the queue are the four orders of the order page, with the same buyer, item, quantity and price');
  const opSku = c => mk.sku.find(r => r[0] === c), opTodo = oq.filter(r => r[5] === 'Cần xử lý' && r[0] !== op.pick.skip[0][0]);
  eq(op.pick.lines.map(l => l[4]).sort().join() + ' ' + opTodo.map(r => r[0]).sort().join(), '#1039,#1040,#1044 #1039,#1040,#1044', 'the pick list holds the orders still to pack, without the one that waits for a call');
  eq(op.pick.lines.every(l => opSku(l[1]) && opSku(l[1])[4] >= l[3] && oq.find(r => r[0] === l[4])[3] === l[3]) + ' ' + op.pick.lines.map(l => mk.stock.rows.find(r => r[0] === l[1])[1] === l[2]).join(), 'true true,true,true', 'every line is a SKU of the table with the stock to cover it, the quantity of its order and the name of the stock page');
  eq(op.pick.skip[0][0] + ' ' + oq.find(r => r[0] === op.pick.skip[0][0])[2] + ' ' + opSku('NT-NG-200-W')[4] + ' ' + (mk.chan.pack.lines[0][2] === 'Kệ ' + op.pick.lines[1][0]), '#1043 Nến trắng 200g 0 true', 'the order left out is the white candle, whose stock is 0; the shelf of the 200g candle is the one of the packing slip');
  eq(op.pick.done.join() + ' ' + op.pick.done.every(n => oq.find(r => r[0] === n)[5] === 'Đã xử lý'), '#1042,#1041 true', 'the two orders already packed are the ones marked so in the queue');
  eq(op.pack.no + ' ' + op.pack.checks[2][1] + ' ' + op.pack.checks[0][1] + ' ' + (op.pack.checks[2][1] === mk.sp.ship.code), '#1044 GHN261044A1 Gỗ · 200g × 2 true', 'the parcel packed on screen is order #1044: its label is the code of the shipping page, the item is the one of the order');
  eq(oc(0) + ' ' + oc(1) + ' ' + op.hand.first.join() + ' ' + ot.length, '6 2 5,3 8', 'six parcels for the first carrier and two for the second; the first count was 5 and 3, because one parcel sat in the wrong bin');
  eq(ot[op.hand.misplaced][0] === mk.chan.pack.code && ot[op.hand.misplaced][2] === 0 && op.hand.first[0] + 1 === oc(0) && op.hand.first[1] - 1 === oc(1) && op.hand.first[0] + op.hand.first[1] === ot.length, true, 'the parcel in the wrong bin is the website parcel of the packing slip; moved back, the counts are 6 and 2');
  eq(ot.map(p => p[1]).join() + ' ' + (ot[0][0] === mk.sp.ship.code) + ' ' + (ot[6][1] === mk.tt.orders[0][0]) + ' ' + (ot[7][1] === mk.tt.orders[1][0]), '#1044,#1042,#1041,#1040,#1039,W-1045,5789410,5789402 true true true', 'the parcels are the packed Shopee orders (not the one on hold), the website order and the two TikTok orders to ship');
  eq(op.hand.carriers[0][0] + ' ' + (op.hand.carriers[0][0] === mk.sp.ship.carrier) + ' ' + (op.hand.carriers[0][0] === mk.chan.pack.carrier) + ' ' + op.hand.carriers.every(c => c[1] < op.cutoff) + ' ' + mk.sp.ship.by.startsWith(op.cutoff), 'Giao Hàng Nhanh true true true true', 'both carriers come before the cut-off of the shipping page');
  eq(op.chat.shifts.map(s => s[1]).join('|') + ' ' + (op.chat.shifts[0][1].slice(0, 5) + '–' + op.chat.shifts[1][1].slice(-5) === mk.setup.reply.hours) + ' ' + (op.chat.shifts[0][1].slice(-5) === op.chat.shifts[1][1].slice(0, 5)), '08:30–13:30|13:30–18:00 true true', 'two shifts follow each other and cover the opening hours of the greeting');
  eq(op.chat.shifts.map(s => s[2] + '>' + s[3]).join() + ' ' + (mk.chat.rows[op.chat.take][3] === null) + ' ' + mk.chat.rows[op.chat.take][0] + ' ' + op.chat.shifts[op.chat.duty][2], 'Mai>Nam,Nam>Mai true Chị Hoa Mai', 'each person stands in for the other; the chat nobody has taken goes to the one on duty');
  eq(mk.chat.rows[op.reply.row][0] + ' ' + mk.chat.rows[op.reply.row][2].includes('#1041') + ' ' + op.reply.sent.includes('#1041') + ' ' + op.reply.sent.includes(mk.sp.buyers['#1041'][0].replace('Anh', 'anh')) + ' ' + (mk.setup.reply.quick[op.reply.pick][0] === 'Thời gian giao') + ' ' + op.reply.sent.includes('1–2 ngày') + ' ' + op.reply.sent.includes('tham khảo'), 'Anh Hùng true true true true true true', 'the reply answers the chat of order #1041, starts from the saved reply about delivery time and keeps its "tham khảo"');
  eq(op.ret.item + ' ' + (op.ret.total === opSku('NT-NG-200')[3]) + ' ' + (op.ret.ordered[0] === opSku('NT-NG-200')[2]) + ' ' + (op.ret.packed[0] === opSku('NT-NG-200-W')[2]) + ' ' + (mk.returns.reasons[3][0] === op.ret.reason) + ' ' + mk.returns.reasons[3][2], 'Nến nắp gỗ 200g true true true true shop', "the return: the buyer ordered the wooden-lid 200g, the photo shows the white one; the reason is the shop's own");
  eq(op.why.cancel === mk.funnel.shop.cancel && op.why.cancel + op.why.back === mk.returns.total && oSum(op.why.rows, 1) === mk.returns.total, true, 'the cancelled orders of the funnel and the returns make the 47 of the reasons');
  eq(op.why.rows.map((r, i) => Math.round(r[1] / mk.returns.total * 100) === mk.returns.reasons[i][1] && r[0] === mk.returns.reasons[i][0] && r[2] === mk.returns.reasons[i][2]).join() + ' ' + Math.round(op.why.rows.filter(r => r[2] === 'shop').reduce((a, r) => a + r[1], 0) / mk.returns.total * 100) + ' ' + Math.round(op.why.rows.filter(r => r[2] === 'khách').reduce((a, r) => a + r[1], 0) / mk.returns.total * 100), 'true,true,true,true,true 43 57', "the orders per reason give the percentages of the returns block; 43% are the shop's, 57% the customers'");
  eq(op.why.rows[1][3].startsWith('Đếm kho') + ' ' + op.why.rows[3][3].includes('mã hàng') + ' ' + ow.open[0][0].startsWith('Đếm kho') + ' ' + ow.open[0][3], 'true true true Tỷ lệ hủy', 'the fix for "out of stock when packing" is counting the stock each morning; the first open job of the week is that fix');
  eq(op.stock.shares.join() + ' ' + (op.stock.shares.join() === mk.chan.perDay.map(r => r.reduce((a, b) => a + b, 0)).join()) + ' ' + (op.stock.shares.join() === mk.chan.pay.map(r => r[0]).join()), '44,96,58 true true', 'the parts of the stock follow the orders of the week of each channel');
  eq(op.stock.rows.map(r => r[3].reduce((a, b) => a + b, 0) === r[2] && r[3].join() === lr(r[2], op.stock.shares).join()).join() + ' ' + op.stock.rows.map(r => r[2] < op.stock.min).join(), 'true,true,true false,true,true', 'every count is shared with no piece lost (largest remainder); two products are under the level that asks for a new batch');
  eq(op.stock.rows[0][1] === mk.chan.pack.lines[1][1] && op.stock.rows[0][0] === mk.chan.pack.lines[1][0] && op.stock.rows[2][1] === mk.stock.rows[2][1] && op.stock.rows[2][2] === mk.stock.rows[2][4] && op.stock.rows.every(r => !mk.stock.off.some(o => o[0] === r[0])), true, 'the stock log reuses the product names of the packing slip and of the stock page, and leaves out the three products of the website video');
  eq(ow.cur.map(r => r[0]).join() + ' ' + oSum(ow.cur, 0) + ' ' + oSum(ow.cur, 1) + ' ' + oSum(ow.cur, 2) + ' ' + oSum(ow.cur, 3) + ' ' + oSum(ow.cur, 4), '44,96,58 198 12 10 240 216', 'this week: 198 orders (the orders of the channel page), 12 cancelled, 10 late, 240 chats asked, 216 answered');
  eq(oSum(ow.prev, 0) + ' ' + oSum(ow.prev, 1) + ' ' + oSum(ow.prev, 2) + ' ' + oSum(ow.prev, 3) + ' ' + oSum(ow.prev, 4), '186 16 14 218 186', 'the week before: 186 orders, 16 cancelled, 14 late, 218 chats asked, 186 answered');
  const opPct = (a, b) => (Math.round(a / b * 1000) / 10).toFixed(1).replace('.', ',') + '%';
  eq([opPct(oSum(ow.cur, 1), oSum(ow.cur, 0)), opPct(oSum(ow.prev, 1), oSum(ow.prev, 0)), opPct(oSum(ow.cur, 2), oSum(ow.cur, 0)), opPct(oSum(ow.prev, 2), oSum(ow.prev, 0)), opPct(oSum(ow.cur, 4), oSum(ow.cur, 3)), opPct(oSum(ow.prev, 4), oSum(ow.prev, 3))].join(' '), '6,1% 8,6% 5,1% 7,5% 90,0% 85,3%', 'rates of the week: cancelled 6,1% (8,6% before), late 5,1% (7,5%), chats answered 90,0% (85,3%)');
  eq(Math.round(ow.cur[1][4] / ow.cur[1][3] * 100) === mk.sp.health[2][1] && mk.tt.health[1][1] === Math.round(ow.cur[2][4] / ow.cur[2][3] * 100) + '%' && Math.round(100 - ow.cur[1][2] / ow.cur[1][0] * 100) === mk.sp.health[1][1] && mk.tt.health[2][1] === Math.round(100 - ow.cur[2][2] / ow.cur[2][0] * 100) + '%', true, 'the answered chats and the late orders of the week give the Shopee 96% and 94% and the TikTok Shop 81% and 95% of the health pages');
  eq(ow.open.map(r => r[1] + ' ' + r[2]).join() + ' ' + ow.open.every(r => op.chat.shifts.some(s => s[2] === r[1])) + ' ' + (ow.open[1][3] === 'Tin nhắn trả lời'), 'Nam 14/10,Mai 15/10 true true', 'two open jobs, each with an owner of the shifts and a date after the week');
  // SEO: the same website on every screen of the group
  const se = SEO_SAMPLE, sp = se.perf, si = se.index, sl = se.local, sm2 = se.month, so2 = se.order, sr = se.road;
  const ctr = (c, i) => (Math.round(c / i * 1000) / 10).toFixed(1).replace('.', ',') + '%', nfvx = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  eq(sp.queries.every(q => ctr(q[1], q[2]) === q[3]), true, 'the CTR of every query = clicks ÷ impressions');
  eq(ctr(sp.clicks, sp.impr), sp.ctr, 'the total CTR = total clicks ÷ total impressions');
  eq(sp.queries.reduce((a, q) => a + q[1], 0) < sp.clicks && sp.queries.reduce((a, q) => a + q[2], 0) < sp.impr, true, 'the six queries are part of the totals');
  eq(sp.series.clicks.length + ' ' + sp.series.impr.length + ' ' + sp.dates.length, '14 14 8', 'two lines of 14 points and 8 dates under the chart');
  eq(si.ok + si.no, si.total, 'pages indexed + not indexed = pages known');
  eq(si.reasons.reduce((a, r) => a + r[2], 0), si.no, 'the reasons add up to the pages not indexed');
  eq(si.okSeries.at(-1) + ' ' + si.noSeries.at(-1) + ' ' + si.dates.length + ' ' + si.okSeries.length, si.ok + ' ' + si.no + ' 4 4', 'the index chart ends at the numbers of the page');
  eq(se.links.sites.reduce((a, r) => a + r[1], 0), 245, 'four linking sites add up to 245');
  eq(se.map.length + ' ' + se.map.filter(r => !r[2]).length + ' ' + se.map.filter(r => r[3] === 'Chưa có trang').length, '6 2 2', 'six keywords, two without a page = the two marked "Chưa có trang"');
  eq(se.map.filter(r => r[2] && r[3] === 'Chưa có trang').length, 0, 'a keyword with a page is never marked "Chưa có trang"');
  eq(se.serp.after.rate === '4,8' && se.serp.products[0][3] === se.serp.after.rate && sl.places[0][1] === se.serp.after.rate, true, 'the rating of the shop is 4,8 on every results page');
  eq(se.serp.after.n === sl.places[0][2] && se.serp.products[0][4] === se.serp.after.n, true, 'the number of reviews of the shop is the same on every results page');
  eq(sl.places.filter(p => p[6]).length + ' ' + sl.places.filter(p => !p[5]).length, '1 1', 'one place is ours, one place is closed');
  eq(sm2.tiers.length + ' ' + (sm2.tiers[0][1] > sm2.tiers[1][1] && sm2.tiers[1][1] > sm2.tiers[2][1]), '3 true', 'the three layers narrow');
  eq(ctr(sm2.tiers[1][1], sm2.tiers[0][1]), sm2.tiers[1][5], 'the click rate of the month = clicks ÷ impressions');
  eq(sm2.next.every(n => se.map.some(m => m[0] === n[0] && m[3] !== 'Đã có trang')), true, 'the work of the next month comes from keywords of the map that still need a page or a rewrite');
  eq(se.links.sites.some(s => se.serp.other.url.includes(s[0])), true, 'the third result of the page is a website that links to the shop');
  eq(so2.cols.length + ' ' + so2.rows.length, '4 6', 'four situations and six parts');
  eq(so2.cols.every((_, c) => so2.rows.some(r => r[1][c] === 0)), true, 'every situation has at least one part to do first');
  eq(so2.rows.every(r => r[1].length === so2.cols.length), true, 'every part has a state in every situation');
  const rt = sr.groups.flatMap(g => g[2]);
  eq(rt.length + ' ' + rt.every(r => r[2] >= 0 && r[2] + r[3] <= sr.weeks), '9 true', 'nine tasks sit inside the 12 weeks');
  eq(rt.filter(r => r[4] === 'ok').every(r => r[2] + r[3] <= sr.today) && rt.filter(r => r[4] === 'warn').every(r => r[2] <= sr.today && r[2] + r[3] > sr.today), true, 'finished tasks end before today, the task in progress spans today');
  // SEO từ khóa
  const kw = se.kw, mapKw = new Map(se.map.map(m => [m[0], m]));
  eq(kw.suggest.list.every(s => s.startsWith(kw.suggest.typed)) && kw.suggest.list.length, 6, 'six suggestions, all start with what is typed');
  eq(kw.board.length + ' ' + kw.board.map(b => b[0]).join('|'), '4 Tìm hiểu|So sánh|Mua|Tìm cửa hàng', 'four intents on the board');
  eq(se.map.every(m => !kw.board.some(b => b[3].includes(m[0])) || kw.board.find(b => b[3].includes(m[0]))[0] === m[1]), true, 'a keyword of the map sits under its own intent on the board');
  eq(se.map.filter(m => kw.board.some(b => b[3].includes(m[0]))).length >= 5, true, 'at least five keywords of the map are on the board');
  eq(kw.serp.query === se.map[1][0] && kw.serp.ours.url.endsWith(se.map[1][2].slice(1)), true, 'the results page of the video is the "Tìm hiểu" keyword of the map, our guide is its page');
  eq(kw.serp.ask.length + ' ' + kw.serp.snippet.steps.length, '4 4', 'four related questions and four steps in the answer box');
  eq(kw.planner.slice(0, 5).every(r => sp.queries.some(q => q[0] === r[0])), true, 'the first five ideas of the planner are queries of Search Console');
  eq(kw.planner.length + ' ' + kw.long.length + ' ' + kw.long.every(r => r[0].split(' ').length >= 4 && r[3] !== 'Cao'), '6 6 true', 'six ideas and six longer phrases (four words or more)');
  eq(kw.sources.length, 5, 'five sources of phrases');
  eq(kw.groups.reduce((a, g) => a + g[1], 0), 41, 'the five groups hold 41 phrases');
  eq(kw.groups.every(g => { const m = se.map.filter(x => x[2] === g[2]); return m.length === 0 ? g[4] === 'Chưa có trang' : m.every(x => x[3] === g[4]); }), true, 'the state of a group = the state of the same page in the map, a page not in the map is "Chưa có trang"');
  eq(se.map.filter(m => m[2]).every(m => kw.groups.some(g => g[2] === m[2]) || m[2] === '/nen-thom'), true, 'every page of the map is the page of a group (or the product list)');
  eq(kw.pages.every(p => ctr(p[1], p[2]) === p[3]), true, 'the CTR of every page = clicks ÷ impressions');
  eq(kw.pages.reduce((a, p) => a + p[1], 0) < sp.clicks && kw.pages.reduce((a, p) => a + p[2], 0) < sp.impr, true, 'the six pages are part of the totals');
  eq(kw.pageQ.every(q => ctr(q[1], q[2]) === q[3]) && kw.pageQ.every(q => kw.board.some(b => b[0] === q[5])), true, 'the CTR of every query of the page is right, every intent is one of the four');
  const pg2 = kw.pages[1];
  eq(pg2[0] === se.map[1][2] && kw.pageQ.reduce((a, q) => a + q[1], 0) < pg2[1] && kw.pageQ.reduce((a, q) => a + q[2], 0) < pg2[2], true, 'the five queries are part of the page they belong to');
  eq(kw.pageQ.every(q => { const t = sp.queries.find(x => x[0] === q[0]); return !t || (q[1] <= t[1] && q[2] <= t[2]); }), true, 'a query of the page never has more clicks than the same query of the whole site');
  const fx0 = kw.pages.find(p => kw.fix[0][1].startsWith(p[0] + ' '));
  eq(fx0 && kw.fix[0][1].includes(nfvx(fx0[2]) + ' hiển thị') && kw.fix[0][1].includes(nfvx(fx0[1]) + ' nhấp (' + fx0[3] + ')'), true, 'the figures of the first problem are the figures of its page');
  eq(mapKw.get('nến thơm giá bao nhiêu')[1] === 'So sánh' && kw.fix[1][1].includes('nến thơm giá bao nhiêu') && kw.fix[1][1].includes(mapKw.get('nến thơm giá bao nhiêu')[2]), true, 'the second problem is the "So sánh" keyword of the map, sent to its product page');
  eq(mapKw.has('nến thơm quà tặng') && kw.fix[2][1].includes(mapKw.get('nến thơm quà tặng')[2]), true, 'the third problem names a page of the map');
  // Technical SEO
  const te = se.tech, tPath = u => u.replace('https://' + se.site, '');
  eq(te.sitemaps[1][4] + te.sitemaps[2][4] === te.sitemaps[0][4] && te.sitemaps[0][4] === si.total, true, 'the two sitemaps add up to the index sitemap = the 252 pages of the index report');
  eq(te.crawl.total === si.total && te.crawl.tabs.slice(1).reduce((a, t) => a + t[1], 0) === te.crawl.bad && te.crawl.total - te.crawl.bad === te.crawl.ok, true, 'the crawl: 252 URLs, the problem groups add up to 19, the rest are fine');
  eq(te.noindex.total === si.reasons[0][2] && te.noindex.rows.length < te.noindex.total && te.noindex.rows.filter(r => r[2].startsWith('Sót')).length, 1, 'twelve noindex pages as in the index report, five shown, one of them left by mistake');
  eq(tPath(te.inspect.url) === te.noindex.rows.find(r => r[2].startsWith('Sót'))[0], true, 'the inspected URL is the noindex page left by mistake');
  eq(te.robots.some(l => l === 'Sitemap: https://' + se.site + te.sitemaps[0][0]) && te.robots.filter(l => l.startsWith('Disallow')).every(l => !te.noindex.rows.some(r => l.endsWith(r[0]))), true, 'robots.txt names the sitemap, and blocks no page that carries noindex (Google could not read the tag)');
  eq(te.crawl.rows.some(r => r[0] === te.source.url && r[4] === 'Trùng tiêu đề') && te.source.lines.some(l => l.includes('rel="canonical" href="https://' + se.site + te.source.url.split('?')[0] + '"')), true, 'the duplicate address of the crawl has a canonical pointing at the main page');
  eq(te.crawl.rows.filter(r => r[1] === 404).length === 1 && te.redirect.filter(r => r[2].includes('302')).length === 1 && te.redirect.some(r => r[0] === '/khuyen-mai-tet' && r[1] === te.noindex.rows[4][0]), true, 'one 404 row, one 302 in the redirect map, and the redirect goes to the noindex page');
  eq(te.speed.before.score < 90 && te.speed.after.score >= 90 && te.speed.before.ok === false && te.speed.after.ok === true && te.speed.before.m[1][1] !== te.speed.after.m[1][1], true, 'PageSpeed before 58, after 91 (sample), Core Web Vitals fail then pass');
  eq(te.net.rows.slice(0, 2).every(r => te.net.after[r[0]]) && te.net.foot.length, 2, 'the two heavy images have a lighter copy; two footer lines (before, after)');
  eq(te.schema.code.join('').includes('"price": "189000"') && se.serp.products[0][1] === '189.000 ₫' && te.schema.items.length, 2, 'the schema price is the price of the product list; two valid items');
  eq(te.watch.length + ' ' + te.log.length, '5 4', 'five watched items, four log lines');
  // Content SEO
  const co = se.content, dow = d => new Date(2026, 9, d).getDay();
  eq(co.asks.every(q => ctr(q[1], q[2]) === q[3]) && co.old.every(o => ctr(o[1], o[2]) === o[3]), true, 'the CTR of every question query and every old article = clicks ÷ impressions');
  eq(co.asks.reduce((a, q) => a + q[1], 0) < sp.clicks && co.asks.reduce((a, q) => a + q[2], 0) < sp.impr, true, 'the five question queries are part of the totals');
  eq(kw.pages.reduce((a, p) => a + p[1], 0) + co.old.reduce((a, o) => a + o[1], 0) < sp.clicks && kw.pages.reduce((a, p) => a + p[2], 0) + co.old.reduce((a, o) => a + o[2], 0) < sp.impr, true, 'the six pages and the four old articles together stay under the totals');
  eq(co.questions.map(q => q[2]).join('|'), [co.asks[0], co.asks[1], co.asks[3], co.asks[4], co.asks[2]].map(q => q[6]).join('|'), 'the sheet of customer questions says the same as Search Console about which questions have an article');
  eq(co.questions[0][0] === co.brief.title && co.cal.posts[1][1] === co.brief.title && co.draft.name.endsWith(co.brief.title) && co.editor.h1 === co.brief.title, true, 'the brief, the editor, the draft and the calendar are about the same article');
  eq(co.brief.rows[0][1] === co.asks[0][0] && co.serp.query === co.asks[0][0] && co.brief.rows[3][1].startsWith('/nen-thom'), true, 'the main keyword of the brief is the first question query; it leads to the product list');
  eq(co.editor.seo.title.length <= 60 && co.editor.seo.desc.length <= 160 && co.editor.seo.title.length > 30, true, 'the SEO title fits 60 characters, the description fits 160');
  eq(co.draft.parts.filter(p => p[2]).length + ' ' + co.draft.parts.filter(p => !p[2]).length, '3 1', 'three sentences of the draft are fixed, one is left as it is');
  eq(co.check.filter(r => r[2] === 'Chờ xác nhận').length, 1, 'one line of the check waits for the owner: the article is not published yet');
  eq(co.prio.every((r, i, a) => i === 0 || ['Làm trước', 'Làm tiếp', 'Làm sau'].indexOf(r[4]) >= ['Làm trước', 'Làm tiếp', 'Làm sau'].indexOf(a[i - 1][4])), true, 'the priority list goes from "Làm trước" to "Làm sau"');
  eq(co.prio.every(r => { const m = se.map.find(x => x[0] === r[0]); return !m || (m[3] === 'Chưa có trang') === (r[3] === 'Chưa có'); }), true, 'a phrase of the map that has no page is "Chưa có" in the priority list');
  eq(co.cal.posts.map(p => dow(p[0])).join(''), '4222', 'the first post is on a Thursday (1/10), the other three on a Tuesday (13, 20, 27)');
  eq(dow(1) + ' ' + co.cal.first, '4 3', 'October 2026 starts on a Thursday: the fourth day of a week that begins on Monday');
  eq(co.cal.posts.every(p => p[5].split('/')[0] * 1 <= p[0] || p[5].endsWith('/09')) && co.cal.posts[1][5] === co.brief.review && co.cal.posts[1][0] + '/10' === co.brief.post, true, 'each review is before the day of the post; the brief and the calendar give the same dates');
  eq(co.old.every(o => ctr(o[9][1], o[9][0]).replace('.', ',') === o[9][2] || o[9][2] === '0%') && co.old.every(o => o[9][0] <= o[1]), true, 'the key-event rate = events ÷ sessions; the sessions from search are never more than the clicks');
  eq(co.old.every((o, i, a) => !i || a[i - 1][1] >= o[1]), true, 'the old articles are listed as Search Console sorts them: clicks, high to low');
  eq(co.old.filter(o => o[7] === 'Đã làm').every(o => o[8]) && co.old.filter(o => o[7] !== 'Đã làm').every(o => !o[8]), true, 'a date is written only for the work that is done');
  // Local SEO
  const lo = se.place, ws = a => a.reduce((x, y) => x + y, 0), pc = (n, t) => Math.round(n / t * 100) + '%';
  eq(lo.hours.length + ' ' + lo.hours[6][0] + ' ' + dow(4), '7 Chủ nhật 0', 'seven days, the last is Sunday (4 Oct 2026 is a Sunday)');
  eq(lo.check.find(r => r[0] === 'Giờ Chủ nhật')[2] === lo.hours[6][1] + ' – ' + lo.hours[6][2] && lo.check.find(r => r[0] === 'Giờ Chủ nhật')[1] === 'Đóng cửa' && lo.maps.places[0][5] === false, true, 'the Sunday of real life is 09:00 – 18:00 while Google says closed: the same fact on the map, in the profile and in the check');
  eq(lo.maps.places[0][6] && lo.maps.places[0][0] === lo.shop.name && lo.maps.places[0][1] === lo.shop.rating && lo.maps.places[0][2] === lo.shop.n && lo.maps.places.filter(p => p[6]).length, 1, 'our shop is the one place of the map with the rating and the reviews of the profile');
  eq(lo.nap[0][1] === lo.shop.name && lo.shop.addr.startsWith(lo.nap[0][2]) && lo.nap[0][3] === lo.shop.phone && lo.nap.slice(1).filter(r => r[4] !== 'Chuẩn').length, 3, 'the master row is the shop; the three other places each differ in one thing');
  eq(lo.nap.slice(1).every(r => r[4] === 'Khác tên' ? r[1] !== lo.nap[0][1] : r[4] === 'Số cũ' ? r[3] !== lo.nap[0][3] : r[2] !== lo.nap[0][2]) && lo.nap[2][1] === lo.nap[0][1] && lo.nap[3][1] === lo.nap[0][1], true, 'the result of each place names the thing that differs from the master (name, phone, address)');
  eq(lo.profile.rows[1][1] === lo.shop.phone && lo.profile.rows[0][1] === lo.shop.addr && lo.profile.rows[3][1] === lo.shop.site && lo.profile.todo.length, 3, 'the profile shows the facts of the shop and three things to add');
  eq(lo.cat.desc.length <= lo.cat.max && lo.cat.desc.length > 60 && !/\d{3,}|http|www|khuyến mại|giảm giá/i.test(lo.cat.desc), true, 'the description fits 750 characters, has no phone, link or promotion');
  eq(lo.reviews.every(r => r[1] >= 1 && r[1] <= 5 && (r[4] || r[5])) && lo.reviews.filter(r => r[4]).length, 1, 'every review has a reply (one is already answered, two are answered in the video)');
  eq(ws(lo.perf.views) === ws(lo.perf.find.map(f => f[1])) && ws(lo.perf.views) + ' ' + ws(lo.perf.directions) + ' ' + ws(lo.perf.calls) + ' ' + ws(lo.perf.web), '4380 214 98 362', 'the four weeks add up to the figures of the service page; the three ways of finding the shop add up to the views');
  eq(lo.perf.find.every(f => f[2] === pc(f[1], ws(lo.perf.views))), true, 'the shares of the three ways = count ÷ views');
  eq(lo.perf.views.every((v, i) => lo.perf.directions[i] + lo.perf.calls[i] + lo.perf.web[i] < v), true, 'every week the actions are fewer than the views');
  eq(lo.grid.ranks.length + ' ' + lo.grid.ranks.every(r => r.length === 5) + ' ' + lo.grid.ranks[2][2], '5 true 1', 'a 5 by 5 grid, the shop stands in the middle and is first at its own door');
  eq(lo.photos.filter(p => p[1] < p[2]).length + ' ' + lo.photos[1][0], '3 Bên trong cửa hàng', 'three kinds of photo are below the number needed, the inside of the shop among them');
  /* ---- the audit, the entity, the keyword research, the onpage work and the offpage work ---- */
  {
    const au = se.audit, en = se.entity, kr = se.kr, po = se.po, of = se.of, bk = se.bk, ow = se.ow, add = a => a.reduce((x, y) => x + y, 0);
    const pcx = (a, b) => (Math.round(a / b * 1000) / 10).toFixed(1).replace('.', ',') + '%', cnt = (a, f) => a.filter(f).length;
    // audit
    eq(add(au.groups.map(g => g[1])) + ' ' + add(au.levels.map(l => l[1])) + ' ' + au.levels[0][1], '48 48 9', 'the five groups and the three levels both add up to 48 issues, 9 of them high');
    eq(add(au.recheck.rows.map(r => r[1])) + ' ' + add(au.recheck.rows.map(r => r[2])) + ' ' + add(au.recheck.rows.map(r => r[3])), '48 31 26', 'the re-check: 48 issues, 31 fixed, 26 checked again');
    eq(au.recheck.rows.every((r, i) => r[0] === au.groups[i][0] && r[1] === au.groups[i][1] && r[2] <= r[1] && r[3] <= r[2]), true, 'the re-check lists the same groups as the audit; checked ≤ fixed ≤ issues');
    eq(au.issues.every(r => au.groups.some(g => g[0] === r[2]) && au.levels.some(l => l[0] === r[4])) && au.issues.length, 8, 'the eight issues of the list belong to a known group and level');
    eq(au.scope[0][2] === se.tech.crawl.total + ' trang' && au.scope.length, 5, 'the scope names the 252 pages of the crawl, five things are checked');
    eq(au.cats.slice(0, 3).every(c => se.links.inner.some(l => l[0] === c[1] && l[1] === c[2])) && au.cats.filter(c => c[3] === 'Không').every(c => c[2] < 10), true, 'the three categories in the menu have the internal links of the links report; the three left out have almost none');
    eq(au.topics[0][1] === '/qua-tang' && au.topics[0][2] === '/nen-thom' && se.kw.fix[2][1].includes('/qua-tang và /nen-thom'), true, 'the first topic is the one the keyword video fixes: /qua-tang and /nen-thom both show');
    eq(au.titles[0][1] + ' ' + au.titles[1][1], se.tech.crawl.tabs[2][1] + ' ' + se.tech.crawl.tabs[3][1], 'the duplicate and short titles are the numbers of the crawl');
    eq(['Anh Long', 'Chị Hạnh', 'Chăm sóc 1'].map(w => cnt(au.mess, m => m[0] === w) + '/' + cnt(au.second, m => m[1] === w)).join(' '), '3/3 3/3 2/2', 'each person has as many opinions as ideas');
    eq(au.todo.every(t => ['Cao', 'Thấp'].includes(t[1]) && ['Ít', 'Nhiều'].includes(t[2])) && cnt(au.todo, t => t[1] === 'Cao' && t[2] === 'Ít'), 3, 'seven pieces of work, three of them high effect and low effort');
    eq(['Nên làm', 'Chưa cần', 'Không nên'].map(v => cnt(au.second, s => s[2] === v)).join(' '), '2 4 2', 'two to do, four not needed now, two not to do');
    eq(au.speed.length + ' ' + (au.speed[1][1] === se.tech.speed.url.split('.example')[1]) + ' ' + (au.speed[1][2] === se.tech.speed.before.score) + ' ' + (au.speed[1][3] === se.tech.speed.before.m[1][1]) + ' ' + au.speed[1][4].includes(se.tech.net.rows[0][2]) + ' ' + au.speed[0][4].includes(se.tech.net.rows[1][2]), '3 true true true true true', 'the speed of the product page is the one measured in the technical video; its heavy picture and the heavy banner of the home page are in the network panel');
    // entity
    eq(add(en.names.map(n => n[1])) + ' ' + en.mentions.total + ' ' + pcx(en.names[0][1], en.mentions.total), '48 48 85,4%', 'the five writings of the name add up to the 48 mentions; the standard one is 85%');
    eq(cnt(en.mentions.rows, r => r[2] === 'Có') + ' ' + en.mentions.withLink + ' ' + en.mentions.review, '3 19 3', 'the five rows shown have three links of the 19; three mentions are to review');
    eq(en.mentions.rows.every(r => en.names.some(n => n[0] === r[1])), true, 'every writing in the mentions is in the list of writings');
    eq(add(en.watch.map(w => w[1])) + ' ' + add(en.watch.map(w => w[2])) + ' ' + add(en.watch.map(w => w[3])), '24 20 12', 'the check: 24 items, 20 same as the standard, 12 confirmed again');
    eq(en.cross.reduce((a, r) => a + cnt(r.slice(2), c => c !== 'Khớp'), 0), 4, 'four cells differ from the standard in the cross-check');
    eq(en.facts[4][1] === se.place.shop.addr && en.facts[5][1] === se.place.shop.phone && en.facts[0][1] === se.place.shop.name, true, 'the standard facts are the address, phone and name of the shop');
    eq(en.serp.before[1][3].includes('2021') && en.serp.after[1][3].includes('2022') && en.cross[2][3] === '2021', true, 'the social page says 2021 before and 2022 after; the cross-check says the same');
    eq(en.serp.before[2][2].includes(en.page.wrong) && en.serp.after[2][2].includes(en.page.right) && en.names[2][0] === en.page.wrong, true, 'the press page writes the name wrong before and right after');
    const core = 'nến thơm và quà tặng handmade tại Quận 3, TP.HCM';
    eq(en.ai.before.includes('2021') && en.ai.after.includes('2022') && en.ai.after.includes(core) && en.facts[2][1].includes(core) && en.serp.after[0][3].includes(core), true, 'the answer of the AI tool follows the facts: mixed before, the standard one-line description after');
    eq(en.schema.join('').includes('"foundingDate": "2022"') && en.schema.join('').includes('https://' + se.site) && en.sync.length, 6, 'the structured data carry the year and the address of the site; six places to put in line');
    eq(en.map.reduce((a, g) => a + g[1].length, 0) + ' ' + en.map.reduce((a, g) => a + cnt(g[1], p => p[1] === 'warn'), 0), '6 3', 'the map has six places, three of them with a difference');
    // keyword research
    eq(add(kr.sources.map(s => s[1])) + ' ' + kr.funnel.map(f => f[1]).join(' '), '412 412 286 120', 'five sources add up to 412 phrases; 412, 286, 120');
    eq(add(kr.groups.map(g => g[1])) + ' ' + add(kr.groups.map(g => g[2])), '120 41', 'six groups keep 120 phrases; 41 of them are on the keyword map');
    eq(kr.groups.slice(0, 5).every((g, i) => g[0] === se.kw.groups[i][0] && g[2] === se.kw.groups[i][1] && g[3] === se.kw.groups[i][2]) && kr.groups[5][2], 0, 'the first five groups give the phrases and pages of the keyword video; the season group has none yet');
    eq(kr.merge.every(m => m[2] === m[1].length + 1), true, 'the number of ways = the phrase kept + the others');
    eq(kr.season.values.indexOf(Math.max(...kr.season.values)) + 1 + ' ' + kr.season.values.length + ' ' + Math.max(...kr.season.values), '12 12 100', 'twelve months, the highest is the last one, T12 = 100');
    eq(kr.prio[0][0] === se.map[2][0] && se.map[2][2] === null && kr.prio[0][3] === 'Chưa có', true, 'the first priority is the keyword of the map that has no page');
    eq(kr.trend.every(t => t[2] > t[1] && t[4] > t[3] && Number(t[6].replace(',', '.')) < Number(t[5].replace(',', '.'))), true, 'three months later impressions and clicks are higher and the position number is lower');
    eq(kr.gap.length + ' ' + cnt(kr.gap, g => g[1] === 'Chưa có'), '4 2', 'four topics, two of them missing on our website');
    // onpage
    eq(po.after.every(r => r[2] / r[1] < r[4] / r[3]) && pcx(po.after[0][2], po.after[0][1]) + ' ' + pcx(po.after[0][4], po.after[0][3]), '2,3% 3,1%', 'the click rate is higher after on every page; the first is 2,3% then 3,1%');
    eq(se.kw.pages.find(p => p[0] === po.after[1][0])[3] + ' ' + pcx(po.after[1][2], po.after[1][1]) + ' ' + pcx(po.after[2][2], po.after[2][1]), '2,7% 2,7% 3,4%', '/qua-tang is 2,7% as in the Pages tab');
    eq(po.page.price === se.serp.after.price && po.page.notes[4][2].includes(se.serp.after.rate) && po.page.notes[4][2].includes(String(se.serp.after.n)), true, 'the page shows the price and the rating of the results page');
    eq(cnt(po.page.notes, n => n[3] === 'ok') + ' ' + cnt(po.page.notes, n => n[3] === 'warn'), '3 3', 'six notes on the page: three fine, three to fix');
    eq(po.url.old.includes('/san-pham?id=24') && se.tech.redirect[3][0] === '/san-pham?id=24' && se.tech.redirect[3][1] === '/nen-thom/nap-go-200g' && po.url.next.endsWith(se.tech.redirect[3][1]), true, 'the address to change is the redirect that was not yet run in the technical video');
    eq(po.dup.length === se.tech.crawl.tabs[2][1] && po.dup.every(d => d[1] === se.tech.crawl.rows[0][2]), true, 'three pages share the title of the crawl');
    eq(po.images.rows[0][0] === se.tech.net.rows[0][0] && po.images.rows[0][1] === se.tech.net.rows[0][2] && po.images.total + ' ' + po.images.fix, '210 38', 'the first image is the 2,4 MB one of the network panel; 210 images, 38 to fix');
    eq(po.heads.before.filter(r => r[0] === 'H1').length + ' ' + po.heads.after.filter(r => r[0] === 'H1').length, '2 1', 'two H1 before, one after');
    eq(po.heads.after.every((r, i, a) => i === 0 || Number(r[0][1]) - Number(a[i - 1][0][1]) <= 1), true, 'the headings after never skip a level');
    eq(po.link.sentence.includes(po.link.words) && po.link.to === se.tech.redirect[3][1] && po.link.article === se.content.old[0][0], true, 'the words of the link are in the sentence and lead to the product page');
    eq(se.serp.after.title.length <= 70 && po.ctr.title.length <= 70 && po.ctr.desc.length > 70 && po.ctr.desc.length <= 160 && se.serp.after.desc.length <= 160, true, 'titles are up to 70 characters, descriptions between 70 and 160');
    // offpage
    eq(add(of.pipeline.map(c => c[1].length)) + ' ' + add(of.pipeline.slice(1).map(c => c[1].length)) + ' ' + add(of.pipeline.slice(2).map(c => c[1].length)) + ' ' + of.pipeline[3][1].length, '9 5 2 1', 'nine places, five were sent, two replied, one was posted');
    eq(add(of.traffic.visits) + ' ' + pcx(of.traffic.orders, add(of.traffic.visits)) + ' ' + of.traffic.fromNew + ' ' + of.traffic.orders, '1840 2,1% 214 38', 'the visits of the four weeks add up to 1.840; 38 orders = 2,1%');
    eq(add(of.traffic.refs.map(r => r[1])), of.traffic.fromNew, 'the three sources of the new links add up to the visits from new links');
    eq(cnt(of.inbox, r => /Mời/.test(r[4])) + ' ' + cnt(of.inbox, r => r[4] === 'Thư thật') + ' ' + cnt(of.alerts, a => a[2] === 'Mới'), '3 1 3', 'three offers to buy links, one real mail; three new alerts');
    eq(of.quality.slice(0, 3).every(q => se.links.sites.some(s => s[0] === q[0])) && cnt(of.quality, q => q[3] === 'Đáng ngờ'), 2, 'three sites of the links report are rated; two are doubtful');
    eq(of.pitch.to.endsWith(se.serp.other.url.split('//')[1].split(' ')[0]) && of.guest.url.startsWith('tintuc-doisong.example') && of.guest.title === se.serp.other.title, true, 'the editor to write to is the site of the article on the results page');
    eq(of.asset.url.endsWith(se.kw.serp.ours.url.split('› ')[1]) && of.asset.rows.length, 3, 'the guide worth linking to is the guide of the keyword video; three rows in its table');
    eq(of.sources.slice(0, 3).every(s => se.links.sites.some(l => l[0] === s[1])) , true, 'the first three places are sites of the links report');
    // backlink
    eq(add(bk.anchors.map(a => a[2])) + ' ' + bk.picture + ' ' + bk.total, '149 22 171', '149 links with words + 22 on a picture = 171 external links');
    eq(add(bk.sites.map(s => s[1])) + ' ' + bk.sites.length, '119 5', 'the five sites that link most carry 119 of the 171 links');
    eq(bk.months.every((m, i) => m[3] === (i ? bk.months[i - 1][3] : bk.start) + m[1] - m[2]) + ' ' + bk.months[3][3], 'true 171', 'each month: the last total + new - lost; October ends at 171');
    eq(bk.risky.find(r => r[0] === 'lienketre.example')[2] === bk.sites[4][1] && bk.risky.find(r => r[0] === 'banner-quangcao.example')[2] === bk.sites[3][1] && bk.risky.find(r => r[0] === 'lienketre.example')[3] === 'Nhờ gỡ', true, 'the two sites of the risky list that are also in the top five have the same number of links');
    eq(add(bk.risky.map(r => r[2])) + ' ' + cnt(bk.risky, r => r[3] === 'Giữ nguyên'), '41 1', 'risky list: 41 links, one site is fine as it is');
    eq(bk.ask.text.includes('14 liên kết') && bk.ask.site === bk.sites[3][0] && bk.disavow.filter(l => /^domain:/.test(l)).length, 2, 'the letter names the 14 links of the paid banner site; two sites are disavowed as a whole');
    eq(bk.disavow.filter(l => !/^#/.test(l)).map(l => l.replace(/^domain:/, '')).every(l => bk.risky.some(r => l.includes(r[0]))) + ' ' + bk.disavow.some(l => l.includes(bk.sites[3][0])), 'true false', 'only sites of the risky list are in the file, the paid banner site is asked to mark the links instead');
    eq(bk.log.length + ' ' + cnt(bk.log, r => r[3] === 'Đã bị gỡ') + ' ' + cnt(bk.mails, m => m[4] === 'Thư dội lại'), '4 1 1', 'four new links in the log, one removed; one mail bounced');
    eq(add(bk.content.map(c => c[3] === 'Bỏ' ? 0 : 1)) + ' ' + bk.sites[0][0] + ' ' + bk.visit.site, '3 blog-nhacua.example blog-nhacua.example', 'three pieces of content are kept; the site we read is the first of the sites that link');
    const reach = es => { const seen = new Set([0]); for (let more = true; more;) { more = false; es.forEach(([a, b]) => { if (seen.has(a) && !seen.has(b)) { seen.add(b); more = true; } }); } return seen.size; };
    const into = es => ow.graph.nodes.map((_, i) => cnt(es, e => e[1] === i));
    eq(ow.pages.length + ' ' + cnt(ow.pages, p => p[3] === 'Đủ nội dung') + ' ' + cnt(ow.pages, p => p[3] === 'Còn thiếu ý') + ' ' + cnt(ow.pages, p => p[3] === 'Nên gộp'), '6 4 1 1', 'six pages in the content map: four complete, one with ideas missing, one to merge');
    eq(ow.split.rows[0][0] === ow.dupes[0][2] && ow.split.rows[1][0] === ow.dupes[0][0] && ow.dupes[0][0] === ow.pages[1][2] && ow.split.rows[3][0] === ow.pages[3][2] && ow.pages[3][3] === 'Nên gộp', true, 'the two pages that show for one search are the pair of the duplicate table; the page to merge is the page Dịch vụ');
    eq(ow.split.rows.every(r => { const c = r[1] / r[2] * 100; return r[3] === (Math.round(c * 10) / 10).toFixed(1).replace('.', ',') + '%'; }) + ' ' + add(ow.split.rows.map(r => r[1])), 'true 290', 'ctr = clicks ÷ impressions on each row of the pages for one search; 290 clicks');
    eq(ow.redirects[0][0] === ow.dupes[0][2] && ow.redirects[0][1] === ow.dupes[0][0] && ow.redirects.every(r => r[2] === '301' && r[3] === 'Đang chạy') + ' ' + ow.redirects.length, 'true 3', 'the first redirect moves the duplicate to the page we keep; three permanent redirects, all running');
    eq(reach(ow.graph.edges) + ' ' + reach(ow.graph.edges.concat([ow.graph.fix])) + ' ' + cnt(into(ow.graph.edges).slice(1), n => n === 0) + ' ' + cnt(into(ow.graph.edges.concat([ow.graph.fix])).slice(1), n => n === 0) + ' ' + ow.graph.nodes[ow.graph.fix[1]], '8 9 1 0 Hộp quà tân gia', 'from the home page eight of nine pages are reached; the gift box page has no link to it until the line from Quà tặng is added');
    eq(cnt(ow.dupes, d => d[2] !== 'Không có') + ' ' + ow.months[2][2] + ' ' + ow.months.every((m, i) => !i || (m[2] <= ow.months[i - 1][2] && m[3] <= ow.months[i - 1][3])), '2 2 true', 'two pairs of pages for one need now, as in the report; pairs and pages nobody links to only go down');
    eq(ow.log.length + ' ' + ow.months[2][4] + ' ' + ow.log[0][2].includes('50 hộp') + ' ' + ow.form.need.includes('50 hộp') + ' ' + (ow.months[2][4] <= ow.months[1][4]), '4 4 true true true', 'four requests in the log, as many as October has so far; the first one is the 50 boxes of the form');
    eq(ow.link.text[0] + ow.link.after + ow.link.text[1] + ' ' + ow.link.to, 'Nhà Thơm có thiệp và hộp gói sẵn cho nhà mới, xem hộp quà tân gia. /hop-qua-tan-gia', 'the sentence of the editor reads well with the words of the link in it; the link goes to the page nobody linked to');
  }
  {
    const ec = se.ec, price = ec.product.price, add = a => a.reduce((x, y) => x + y, 0), cnt = (a, f) => a.filter(f).length, cut = s => +s.replace(/\D/g, '');
    eq(add(ec.index.rows.map(r => r[1])) + ' ' + ec.index.rows[1][1] + ' ' + cnt(ec.index.urls, u => u.startsWith('/nen-thom')) + ' ' + (ec.index.urls[0] === ec.filtered.url1.replace('nhathom.example', '')), '177 38 4 true', 'Search Console: 177 pages are not on Google, 38 are copies where Google picked another page; the first example is the address the filter makes');
    eq(add(ec.facets.scent.map(f => f[1])) + ' ' + add(ec.facets.price.map(f => f[1])) + ' ' + ec.tree[0][1] + ' ' + (ec.tree[0][1] + ec.tree[2][1] + ec.tree[3][1]), '14 14 14 25', 'the scents and the prices each count the 14 candles of the category; 25 products in the shop, the wooden-lid candles being inside the candles');
    eq(ec.filtered.list.length + ' ' + ec.facets.scent[0][1] + ' ' + ec.filtered.list.every((p, i, a) => !i || a[i - 1][1] <= p[1]) + ' ' + ec.rules[0][1].replace('/nen-thom?', '') + ' ' + ec.filtered.url1.split('?')[1].split('&')[0], '3 3 true mui=go mui=go', 'the scent Gỗ tuyết tùng has 3 candles and they are listed from the lowest price; the filter address is the one of the first rule');
    eq([ec.cat.products[0][1], ec.filtered.list[1][1], cut(ec.serp.cards[0][1]), cut(ec.schema.price)].every(v => v === price) + ' ' + price + ' ' + (cut(ec.schema.was) !== price) + ' ' + ec.cat.products[0][0] + ' ' + ec.product.short, 'true 185000 true Nến nắp gỗ 200 g Nến nắp gỗ 200 g', 'one price in the whole video: 185.000₫ in the category, the filtered list, the results of Google and the data of the product; the old price in the code was different');
    eq(ec.serp.cards[0][3] + ' ' + ec.serp.cards[0][4] + ' ' + ec.product.rating + ' ' + ec.product.reviews + ' ' + ec.schema.count + ' ' + ec.schema.rating, '4,8 24 4,8 24 24 4.8', 'the rating and the number of reviews are the same on the page, in the results and in the data of the product');
    eq((ec.oos.cases[0][0] === ec.product.short && ec.oos.cases[1][2].includes(ec.oos.like[0][0]) && !ec.oos.like.some(p => p[0] === ec.product.short)) + ' ' + ec.oos.cases.map(c => c[3]).join('|'), 'true Giữ trang|Chuyển hướng 301|Trang báo không còn|Giữ trang', 'the empty product is the first case, the one stopped is replaced by a candle of the list of suggestions; three ways to handle it');
    eq(ec.oos.like[0][1] === ec.filtered.list[0][1] && ec.oos.like[1][1] === ec.cat.products[2][1] && ec.oos.like[2][1] === ec.filtered.list[2][1], true, 'the suggested candles cost what they cost in the category');
  }
  {
    const g = se.group, all = g.stages.flatMap(s => s[1]), names = all.map(s => s[1]);
    eq(all.length + ' ' + g.stages.length + ' ' + all.every((s, i) => +s[0] === i + 1) + ' ' + new Set(names).size, '13 5 true 13', 'the group page lists thirteen different services, numbered 01 to 13, in five groups of work');
    eq(g.sit.every(s => s[1].split(' · ').every(n => names.includes(n))) + ' ' + g.sit.length, 'true 3', 'every service a situation starts from is one of the thirteen');
    eq(si.ok + si.no === si.total && sl.places[0][6] === true && se.serp.before.title.length < se.serp.after.title.length, true, 'the three pictures of the overview draw on the index report, the results page before and after, and the place search of the plan');
  }
  {
    const da = DA_SAMPLE, add = a => a.reduce((x, y) => x + y, 0), ev = n => da.events.find(e => e[0] === n), g4 = da.ga4;
    eq(add(da.sources.map(s => s[2])) + ' ' + add(da.sources.map(s => s[3])) + ' ' + da.ga.sessions + ' ' + da.ga.orders, '8900 188 8900 188', 'the sources of traffic add up to the sessions and the orders of the property');
    eq(ev('purchase')[1] + ' ' + ev('generate_lead')[1] + ' ' + ev('session_start')[1] + ' ' + ev('first_visit')[1], '188 236 8900 5980', 'the events purchase, generate_lead, session_start and first_visit equal the orders, the leads, the sessions and the new users');
    eq(add(da.devices.map(d => d[1])) + ' ' + add(da.devices.map(d => d[2])) + ' ' + da.funnel[0][1] + ' ' + da.funnel[4][1], '7420 179 7420 179', 'the devices add up to the users and to the buyers of the funnel');
    eq(da.funnel.slice(1).every(([n, u]) => ev(n)[2] === u) + ' ' + (da.funnel[2][1] - da.funnel[3][1]) + ' ' + (da.funnel[4][1] / da.funnel[0][1] * 100).toFixed(1), 'true 410 2.4', 'the steps of the funnel are the users of their events; 410 leave at step 3; 2,4% finish');
    eq(g4.plan.every(p => ev(p[1])) + ' ' + g4.keys.every(k => ev(k[0])) + ' ' + g4.seen.every(n => ev(n)), 'true true true', 'the events of the plan, of the key events and of the first report are all in the events report');
    eq(g4.keys.map(k => k[0] + (k[1] ? '*' : '')).join(',') + ' ' + g4.keys.every(k => !!k[1] === !!ev(k[0])[3]), 'purchase*,generate_lead*,click_contact,begin_checkout,add_to_cart true', 'two key events are on in the list of the property, as in the events report; the others are only events');
    eq(g4.debug.params[1][1] + ' ' + g4.debug.params[2][1] + ' ' + g4.debug.params[3][1] + ' ' + g4.debug.stream[0][1], da.product.price + ' ' + da.product.id + ' ' + da.product.name + ' add_to_cart', 'the add_to_cart of DebugView carries the price, the id and the name of the product');
    eq(add(g4.utmBad.rows.map(r => r[1])) + ' ' + g4.utmBad.rows.length + ' ' + new Set(g4.utmBad.rows.map(r => r[0].toLowerCase())).size, '156 5 4', 'five rows before the names were agreed: the first two are one source written in two ways');
    const gt = da.tm, trigNames = gt.trigs.map(t => t[0]);
    eq(gt.tags.every(t => trigNames.includes(t[2])) + ' ' + gt.trigs.every(t => gt.tags.filter(x => x[2] === t[0]).length === t[2]), 'true true', 'every trigger a tag uses is in the list of triggers, with the number of tags that use it');
    eq(gt.tags.filter(t => t[1] === 'Sự kiện GA4').every(t => ev(t[0].replace('GA4 – ', ''))) + ' ' + ev(gt.tag.event)[3] + ' ' + gt.tag.name + ' ' + (gt.tag.mid === da.mid) + ' ' + (gt.tags[0][0] === 'Google tag – ' + da.mid), 'true 1 GA4 – generate_lead true true', 'the tags send events of the events report; the new tag sends the key event generate_lead with the measurement id of the property');
    eq(gt.tag.event + ' ' + g4.plan[2][1] + ' ' + g4.plan[2][3] + ' ' + gt.varNew.param + ' ' + g4.dim.param, 'generate_lead generate_lead form_id form_id form_id', 'the tag, the plan of GA4 and the dimension "Mã biểu mẫu" use the same event and the same parameter');
    eq(gt.trig.name + ' ' + gt.tag.trigger + ' ' + gt.dl.event + ' ' + gt.trig.event + ' ' + gt.prev.msgs[2], 'CE – lead_submitted CE – lead_submitted lead_submitted lead_submitted lead_submitted', 'the trigger, the tag, the data layer and the Tag Assistant message use one event name');
    eq(gt.varNew.name + ' ' + gt.dl.formId + ' ' + gt.trig.cond[2] + ' ' + (gt.dl.url.split('/')[0] === gt.trig.cond[2]) + ' ' + (gt.prev.site.includes(gt.trig.cond[2])), 'DL – form_id tu-van-qua-tang nhathom.example true true', 'the variable, the form and the host of the trigger belong to the shop');
    eq(gt.prev.why.filter(r => !r[2]).length + ' ' + gt.prev.why[1][1] + ' ' + (gt.dl.url.endsWith(gt.prev.why[1][1])) + ' ' + gt.tags[5][2], '1 /qua-tan-gia true Trang cảm ơn – /cam-on', 'one condition is false in Tag Assistant: the real path of the thank-you page is not the one the trigger of Ads waits for');
    eq(gt.submit.changes.length + ' ' + (gt.submit.to - gt.submit.from) + ' ' + gt.submit.changes.filter(c => c[2] === 'Đã thêm').length + ' ' + gt.submit.changes.some(c => c[0] === gt.tag.name) + ' ' + gt.submit.changes.some(c => c[0] === gt.tags[5][0]), '4 1 3 true true', 'four changes are sent: the new tag, trigger and variable, and the fix of the tag of Ads; the version goes from 13 to 14');
    eq(gt.builtin.filter(b => !b[1]).map(b => b[0]).includes('Page Path') + ' ' + gt.trigTypes.flatMap(g => g[1]).some(t => t[0] === 'Sự kiện tùy chỉnh'), 'true true', 'Page Path is off in the built-in variables at first; "Sự kiện tùy chỉnh" is one of the types of trigger');
    const cv = da.cv, cvs = (a, f) => a.reduce((x, y) => x + f(y), 0);
    eq(cvs(cv.acts.filter(a => a[2] === 'Chính'), a => a[4]) + ' ' + cvs(cv.acts, a => a[4]) + ' ' + cv.kpi.primary + ' ' + cv.kpi.all + ' ' + cv.acts.filter(a => a[2] === 'Chính').length, '31 96 31 96 3', 'the primary actions give 31 conversions and all the actions give 96; three actions are primary');
    eq(cvs(cv.thanks.items, i => i[1]) + ' ' + cv.thanks.order + ' ' + cv.thanks.url.endsWith(cv.thanks.path) + ' ' + gt.tags[5][2].endsWith(cv.thanks.path), '301000 NT-20261005-009 true true', 'the order of the thank-you page adds up to 301.000 ₫ and its page is the /cam-on that the trigger of Ads waits for');
    eq(cv.tag.name === gt.tags[4][0] && cv.tag.trigger === gt.tags[4][2] && cv.prev.fired.some(f => f[0] === cv.tag.name && f[1] === cv.tag.trigger), true, 'the tag of Ads in the conversion video is the "Ads – Mua hàng" tag of Tag Manager, with the same trigger');
    eq([cv.tag.value, cv.tag.currency, cv.tag.tid].every(v => gt.vars.some(x => '{{' + x[0] + '}}' === v)) + ' ' + cv.prev.msgs[2] + ' ' + cv.prev.fired.every(f => f[1] === gt.trigs[3][0]), 'true purchase true', 'the value, the currency and the transaction id come from variables that exist in Tag Manager; both tags run on the purchase event');
    eq(cvs(cv.gap.ads, x => x) + ' ' + cv.gap.book.reduce((x, y) => x + y, 0) + ' ' + cv.srcs.map(s => s[1]).join('/') + ' ' + cv.acts[0][4] + ' ' + cv.gap.ads.length + ' ' + (cv.gap.ads.length === da.days.length) + ' ' + da.days[3] + ' ' + cv.gap.click, '9 8 9/8/8 9 7 true 02/10 02/10', 'Google Ads counts 9 purchases, GA4 and the order book count 8; the days of the bars are the days of the week');
    eq(cv.value.amount * cv.acts[1][4] + ' ' + cv.value.rows[1][2] + ' ' + cvs(cv.value.rows, r => r[1]) + ' ' + cvs(cv.value.rows, r => r[2]) + ' ' + cv.value.rows[0][2] + ' ' + cv.srcs[0][2], '700000 700000 31 3446000 2506000 2506000', 'the value of a lead is 50.000 ₫ times 14 leads; the three primary actions give 31 conversions and 3.446.000 ₫ in the report');
    eq(cv.imp.list.every(n => ev(n) && ev(n)[3] === 1) + ' ' + cv.dup[0][0] + ' ' + cv.dup[1][0] + ' ' + cv.dup.filter(d => d[2] === 'Chính').length + ' ' + (cv.acts[0][0] === cv.dup[0][0]) + ' ' + cv.count.length, 'true Mua hàng (Website) Mua hàng (GA4) 3 true 2', 'only key events of GA4 are imported; the second source of the same purchase is the one that is set to secondary');
    const sv = da.sv, pk = sv.consent.pick, mx = Math.max(...sv.blocked);
    eq(sv.req[1][1] === cv.thanks.order && +sv.req[2][1] === cvs(cv.thanks.items, i => i[1]) && sv.req[3][1].endsWith(cv.thanks.path) && sv.req[0][1] === sv.msgs[2], true, 'the purchase the tagging server receives is the order of the thank-you page of the conversion video: same order number, same total, same page');
    eq((sv.fields.in - sv.fields.drop) + ' ' + sv.fields.ads + ' ' + sv.excl.params.split(', ').length + ' ' + sv.fields.drop + ' ' + (sv.excl.tag === gt.tags[4][0]) + ' ' + (sv.tags[1][0] === gt.tags[4][0]) + ' ' + sv.req.some(r => r[0] === 'ip_override'), '12 12 2 2 true true true', '14 fields come in, two are kept back from the tag of Ads, 12 go on; the tag is the "Ads – Mua hàng" tag of Tag Manager');
    eq((pk[1] ? 'Đã cấp' : 'Từ chối') + ' ' + (pk[2] ? 'Đã cấp' : 'Từ chối') + ' ' + sv.state[0][1] + ' ' + sv.state[1][1] + ' ' + (sv.state[1][2] === sv.tags[1][0]) + ' ' + sv.consent.rows.length + ' ' + sv.consent.rows.filter(r => r[1]).length + ' ' + (sv.log[2][2].includes(sv.tags[1][0]) && sv.log[2][2].includes('thiếu đồng ý') && sv.why.includes(sv.state[1][0])), 'Đã cấp Từ chối Đã cấp Từ chối true 3 1 true', 'the customer allows measurement and refuses ads, so the server reads analytics_storage as granted and ad_storage as denied, and the log blocks the tag of Ads for that reason');
    eq(sv.nums.rows.every(r => ev(r[0])) + ' ' + sv.nums.rows.every((r, i, a) => !i || (r[1] <= a[i - 1][1] && r[2] <= a[i - 1][2])) + ' ' + (sv.nums.rows[3][1] <= cv.srcs[1][1] && sv.nums.rows[3][2] <= cv.srcs[1][1]) + ' ' + sv.pilot.length + ' ' + sv.nums.weeks.length, 'true true true 2 2', 'the events of the test page are events of GA4, each step is not larger than the one before, and its purchases are fewer than those of the whole shop');
    eq(sv.blocked.length + ' ' + (sv.blocked.length === da.days.length) + ' ' + sv.blocked.indexOf(mx) + ' ' + da.days[sv.blocked.indexOf(mx)] + ' ' + add(sv.blocked) + ' ' + sv.log.filter(l => l[1] === 'WARN').length, '7 true 4 03/10 472 1', 'the events kept back are counted by the 7 days of the week; the most are on 03/10; one line of the log is a warning');
    const ad = da.ad, ad2 = (a, i) => add(a.map(r => r[i])), mkLink = r => 'https://nhathom.example/' + r[0] + '?utm_source=' + (r[1] === 'meta' ? ad.meta[0] : r[1]) + '&utm_medium=' + (r[1] === 'meta' ? ad.meta[1] : 'cpc') + '&utm_campaign=' + r[4];
    eq(ad.names.every(n => /^[a-z]+_[a-z]+_[a-z0-9-]+_\d{4}$/.test(n)) + ' ' + ad.rule.length + ' ' + (ad.names[0] === ad.rule.map(r => r[1]).join('_')) + ' ' + ad.camps.every((c, i) => c[1] === ad.names[i]) + ' ' + ad.sheet.every((r, i) => r[4] === ad.names[i] && r[4] === [r[1], r[2], r[0], r[3]].join('_')), 'true 4 true true true', 'every name of a campaign is platform, type, product and month joined by underscores; the example of the rule is the first name; the sheet and the renamed campaigns carry the same names');
    eq(ad.sheet.every(r => r[5] === mkLink(r)) + ' ' + (ad.sheet[0][5] === 'https://' + ad.page + '?' + ad.utm.map(u => u[0] + '=' + u[1]).join('&')) + ' ' + (ad.utm[2][1] === ad.names[0]) + ' ' + (ad.live[0] === ad.meta.join(' / ') && ad.live[1] === ad.names[2] && ad.live[1] === ad.sheet[2][4]), 'true true true true', 'every link of the sheet is the page plus source, medium and campaign; the anatomy shows the first link; the realtime test reads the third (Meta writes facebook and paid_social)');
    eq(ad2(ad.before.rows, 1) + ' ' + ad.before.rows.length + ' ' + ad.before.rows.filter(r => r[0] === '(not set)')[0][1] + ' ' + (ad.before.rows[0][0] === ad.camps[0][0] && ad.before.rows[1][0] === ad.camps[1][0]) + ' ' + ad.ask.length, '704 6 27 true 3', 'the week before the names were agreed: six rows for three campaigns and an empty one; the first two are the old names of the Google Ads campaigns');
    const rc = ad.recon, gp = ad.paid[0], dif = rc.clicks.map((c, i) => c - rc.sessions[i]);
    eq(ad2(rc.rows, 1) + ' ' + ad2(rc.rows, 2) + ' ' + ad2(rc.rows, 3) + ' ' + add(rc.clicks) + ' ' + add(rc.sessions) + ' ' + add(dif) + ' ' + da.days[dif.indexOf(Math.max(...dif))] + ' ' + Math.max(...dif) + ' ' + rc.clicks.length + ' ' + ad.camps.every((c, i) => c[2] === rc.rows[i][1]), '443 390 8 443 390 53 03/10 16 7 true', 'clicks of Google Ads and sessions of GA4 add up by campaign and by day; 53 more clicks than sessions, most on 03/10; the clicks equal the clicks of the campaigns');
    eq(gp[1] + ' ' + gp[2] + ' ' + (gp[1] === ad2(rc.rows, 2) && gp[2] === ad2(rc.rows, 3)) + ' ' + (gp[1] <= da.sources[2][2] && gp[2] <= da.sources[2][3]) + ' ' + rc.adsBuy + ' ' + (rc.adsBuy === cv.srcs[0][1] && gp[2] === cv.srcs[1][1]) + ' ' + ad2(ad.paid, 2) + ' ' + (ad2(ad.paid, 2) === ad.real) + ' ' + ad2(ad.claim, 1) + ' ' + (ad2(ad.claim, 1) - ad.real), '390 8 true true 9 true 19 true 23 4', 'google / cpc of the week is the sum of the two campaigns and is part of the four weeks of the property; Google Ads counts 9 purchases and GA4 8, as in the conversion video; the paid sources give 19 orders, the platforms claim 23, four are claimed twice');
    eq(ad.claim[0][1] + ' ' + (ad.claim[0][1] === rc.adsBuy) + ' ' + ad.ledger.length + ' ' + ad.ledger.every(r => r[1] + r[2] > 0) + ' ' + ad.ledger.filter(r => r[1] && r[2]).length + ' ' + ad.ledger.every(r => r[0].slice(3, 11) >= '20260929' && r[0].slice(3, 11) <= '20261005'), '9 true 5 true 2 true', 'five of the nineteen orders, each claimed by at least one platform, all inside the week; two of the five are claimed by both');
    const chan = {}; for (const s of da.sources) { const c = chan[s[1]] || (chan[s[1]] = [0, 0]); c[0] += s[2]; c[1] += s[3]; }
    eq(Object.entries(chan).map(([k, v]) => k + ':' + v.join('/')).join(' '), 'Organic Search:3120/62 Direct:1980/41 Paid Search:1640/33 Organic Social:1310/24 Referral:540/12 Email:310/16', 'the channel groups come from the sources');
  }
  return bad;
};

/* ---------- Tư vấn chiến lược: the videos of the strategy group (sample shop "Nhà Thơm (mẫu)", 28 days to 05/10/2026, 188 orders) ----------
   One block per video (mk = marketing-strategy, gr = growth-strategy, di = digital-strategy, dx = digital-transformation, br = brand-strategy ...).
   Targets are "mốc thử" (trial marks), never forecasts; the numbers mirror the strategy pages (scripts/strategy-atlas). Everything is a sample. */
const stChan = (() => { const m = new Map(); for (const s of DA_SAMPLE.sources) { const c = m.get(s[1]) || [s[1], 0, 0]; c[1] += s[2]; c[2] += s[3]; m.set(s[1], c); } return [...m.values()]; })();
export const ST_SAMPLE = {
  who: {H: 'chị Hạnh', L: 'anh Long', M: 'bạn Mai'},
  // the three customer groups: [name, short, orders]; the orders add up to the 188 of the website
  groups: [['Người mua quà tặng', 'Quà tặng', 83], ['Người tự mua cho phòng mình', 'Tự mua', 71], ['Quà tặng doanh nghiệp', 'Doanh nghiệp', 34]],
  // the channel groups of GA4: [name, sessions, orders]
  chan: stChan,
  mk: {
    // the situation: the sheet of ideas nobody owns: [idea, owner, goal, why]
    ideas: [
      ['Chạy thêm quảng cáo Meta', '', '', 'Thấy shop khác đang chạy'],
      ['Làm kênh TikTok', 'anh Long', '', 'Nghe nói đang hot'],
      ['Đăng Instagram mỗi ngày', '', '', 'Nghe nói tốt'],
      ['Gửi email cho khách cũ', '', '', 'Chưa ai làm'],
      ['Thuê người quay video', '', '', 'Ảnh chưa đủ']],
    // the interview of the owner: date, who writes, what is done, the worry, what is unclear
    talk: {date: '02/10/2026', by: 'bạn Mai', doing: ['Đăng Fanpage và Instagram vài lần mỗi tuần', 'Chạy quảng cáo Google Tìm kiếm cho nến thơm', 'Trả lời khách qua Zalo mỗi ngày'], worry: '“Khách hỏi nhiều qua Zalo nhưng mình không biết họ biết shop từ đâu.”', open: ['Bài nào dẫn khách tới website', 'Khách quà tặng và khách tự mua có hỏi giống nhau không']},
    // the board of the current state: [frame, tone, [[note, who, colour]]]
    swot: [['Đang tốt', 'g', [['Khách quay lại mua quà', 'M', 'g'], ['Ảnh sản phẩm đẹp', 'M', 'g']]], ['Chưa rõ', 'o', [['Kênh nào mang đơn', 'H', 'o'], ['Khách doanh nghiệp từ đâu', 'L', 'o']]],
      ['Có thể thử', 'b', [['Email cho khách cũ', 'M', 'b'], ['Trang quà tặng riêng', 'L', 'b']]], ['Cần cẩn thận', 'p', [['Một người làm nhiều việc', 'H', 'p']]]],
    // the persona of the gift buyers
    persona: {name: 'Linh (mẫu)', role: '28 tuổi · mua quà sinh nhật bạn thân', need: ['Gợi ý theo dịp', 'Hộp quà gói sẵn', 'Giao đúng ngày'], worry: ['Mùi không hợp', 'Giao trễ'], lead: 'Chọn quà cho người khác, thường gấp và ngại chọn sai.'},
    // the sheet of the customer groups: [group, to solve, asks, channels, orders]
    seg: [['Mua quà tặng', 'Chọn quà đúng dịp', 'Dịp này tặng mùi nào', 'Fanpage, Zalo OA', 83], ['Tự mua', 'Chọn mùi hợp phòng', 'Mùi nào dễ chịu', 'Google, Instagram', 71], ['Doanh nghiệp', 'Mua số lượng', 'Báo giá, giao hàng', 'Website, Zalo OA', 34]],
    // the house of the message
    house: {roof: 'Hương thơm nhẹ cho góc nhỏ của bạn', pillars: [['Mùi dễ chịu', 'Dịp nào cũng có mùi hợp'], ['Gói sẵn', 'Hộp quà gói sẵn'], ['Rõ ràng', 'Ghi thành phần']], base: 'Bằng chứng: ảnh thật, thành phần ghi rõ, hỏi đáp qua Zalo'},
    // the voice document: [kind, rule, example]
    voice: {rules: ['Nói như đang hỏi khách', 'Mỗi bài một ý', 'Không hứa điều không kiểm được'], rows: [['Nên', 'Gần gũi, nói như hỏi han', 'Bạn muốn tặng ai?'], ['Nên', 'Nói rõ thành phần', 'Sáp đậu nành, bấc cotton'], ['Tránh', 'Hứa quá mức', 'Ai dùng cũng ngủ ngon']], quote: '“Bạn muốn tặng ai?” tốt hơn “Mua ngay kẻo hết”.'},
    // the map of the channels by stage: [stage, channels, job, gap]
    stage: [['Biết tới shop', 'Instagram, Fanpage', 'Cho xem sản phẩm', 'Chưa có bài giúp chọn mùi'], ['Cân nhắc', 'Website, Google', 'Trả lời “mùi nào hợp”', 'Hai kênh cùng nói một ý'], ['Mua', 'Website, Zalo OA', 'Chốt đơn, giao đúng ngày', ''], ['Quay lại', 'Email, Zalo OA', 'Gợi ý mùi mới', 'Chưa có nhịp gửi']],
    // the goals of the quarter: [goal, how it is measured, now, trial mark, who]
    goal: [['Bài đăng có UTM', 'Đếm bài trong bảng bài đăng', '6 / 12', '12 / 12', 'M'], ['Email khách cũ', 'Đếm email đã gửi trong tháng', '1', '1 mỗi tháng', 'M'], ['Đơn nhóm quà tặng', 'Báo cáo GA4, 28 ngày', '83', '90', 'L']],
    // the six weeks (a reference, not a promise): [task, first week (0 = T1), number of weeks, tone, who]
    plan: [['Phỏng vấn khách', 0, 2, '', 'M'], ['Viết thông điệp', 1, 2, 'g', 'M'], ['Gắn UTM cho bài', 2, 2, 'o', 'M'], ['Thử email khách cũ', 3, 3, 'v', 'M'], ['Họp rà lại', 5, 1, 'm', 'H']],
    // the board of tasks: [column, [[task, who, due]]]
    board: [['Cần làm', [['Gắn UTM cho bài Fanpage', 'M', '09/10'], ['Soạn email khách cũ', 'M', '14/10']]], ['Đang làm', [['Viết bản thông điệp', 'M', '07/10']]], ['Chờ duyệt', [['Bản giọng nói', 'M', '']]], ['Xong', [['Phỏng vấn chủ shop', 'M', ''], ['Bảng kênh đang chạy', 'L', '']]]]
  },
  gr: {
    // the situation: users and orders of the four weeks: [week, users, orders]; they add up to the 7.420 users and the 188 orders
    weeks: [['Tuần 1', 1620, 46], ['Tuần 2', 1760, 47], ['Tuần 3', 1890, 47], ['Tuần 4', 2150, 48]],
    // the funnel of the 28 days, counted by users: [step, users] (the same as DA_SAMPLE.funnel)
    funnel: [['Người dùng', 7420], ['Xem sản phẩm', 3560], ['Thêm vào giỏ', 740], ['Vào thanh toán', 330], ['Hoàn tất đơn', 179]],
    // the step "thêm vào giỏ" by device: [device, people who viewed a product, people who added to the cart]
    device: [['Điện thoại', 2170, 395], ['Máy tính', 1200, 305], ['Máy tính bảng', 190, 40]],
    // the board "why the cart": [frame, tone, [[note, who, colour]]]
    why: [['Số liệu cho thấy', 'b', [['Thêm vào giỏ còn 20,8%', 'M', 'b'], ['Điện thoại 18,2%, máy tính 25,4%', 'M', 'b']]], ['Khách hỏi qua Zalo', 'o', [['“Mùi nào hợp phòng ngủ?”', 'H', 'o'], ['“Phí giao bao nhiêu?”', 'H', 'o']]],
      ['Giả thuyết', 'g', [['Nút khó thấy trên điện thoại', 'M', 'g'], ['Khách chưa rõ phí giao', 'M', 'g'], ['Mô tả chưa nói mùi hợp ai', 'L', 'g']]]],
    // the card of hypothesis 1
    hypo: {title: 'Giả thuyết 1 · nút Thêm vào giỏ', meta: 'Bản nháp · bạn Mai viết · chị Hạnh duyệt', obs: 'Điện thoại thêm vào giỏ 18,2%, máy tính 25,4% (28 ngày, mẫu).', claim: 'Nếu đưa nút lên sát giá trên điện thoại, nhiều người bấm hơn, vì nút hiện nằm thấp.', wrong: 'Tỉ lệ thêm vào giỏ trên điện thoại không đổi sau một vòng.', measure: 'Tỉ lệ thêm vào giỏ, điện thoại, trong báo cáo phễu.'},
    // the five ideas of the matrix: [number, short name, x (effort, 0 = little), y (impact, 1 = a lot), tone]; same order as the rows of the scores
    matrix: [[1, 'Nút cao hơn', .14, .82, 'g'], [2, 'Phí giao sớm', .22, .66, 'g'], [3, 'Mô tả theo dịp', .66, .68, ''], [4, 'Đổi màu nút', .14, .3, 'o'], [5, 'Trang quà tặng', .68, .3, 'm']],
    // the scores, scale 1-5: [idea, impact by Mai, impact by Long, trust, effort (more = harder)]
    score: [['Nút Thêm vào giỏ cao hơn', 4, 4, 3, 2], ['Hiện phí giao sớm hơn', 3, 4, 3, 2], ['Viết lại mô tả theo dịp tặng', 5, 2, 2, 4], ['Đổi màu nút', 2, 2, 2, 1], ['Dựng trang quà tặng riêng', 3, 2, 2, 5]],
    // the experiment sheet 1: [item, content]; the rule to keep is written before the run
    brief: [['Một thay đổi', 'Nút Thêm vào giỏ lên sát giá, trên điện thoại'], ['Số chính', 'Tỉ lệ thêm vào giỏ, điện thoại'], ['Giữ nguyên', 'Giá, ảnh sản phẩm, quảng cáo'], ['Giữ khi', 'Tỉ lệ thêm vào giỏ tăng rõ so với hai tuần trước'], ['Dừng khi', 'Hết hai tuần (tham khảo) hoặc trang lỗi'], ['Người giữ', 'L']],
    // the two versions of the product page: [block, kind]; only the place of the button changes
    variant: {a: [['Ảnh sản phẩm', 'img'], ['Tên và giá', ''], ['Chọn dung tích', ''], ['Mô tả sản phẩm', 'tall'], ['Thêm vào giỏ', 'btn']], b: [['Ảnh sản phẩm', 'img'], ['Tên và giá', ''], ['Thêm vào giỏ', 'btn'], ['Chọn dung tích', ''], ['Mô tả sản phẩm', 'tall']]},
    // an example (assumed) of the two weeks before and the two weeks after, rate of "thêm vào giỏ" on the phone, in tenths of a point: [week, period, rate]
    weekly: [['Tuần 28/09', 'Trước', 176], ['Tuần 05/10', 'Trước', 188], ['Tuần 12/10', 'Sau', 181], ['Tuần 19/10', 'Sau', 190]],
    // the decision of round 1 (an assumed example): the three ways to conclude and the rows of the sheet
    outcomes: [['Giữ', 'Số cải thiện đúng như tiêu chí đã viết', 'g'], ['Dừng', 'Số không đổi hoặc xấu đi: ghi bài học', 'o'], ['Thử thêm', 'Chưa đủ để kết luận: kéo thêm đúng một kỳ', 'b']],
    decision: [['Tiêu chí viết trước', 'Tỉ lệ thêm vào giỏ tăng rõ so với hai tuần trước'], ['Kết quả', '18,2% → 18,6% (mẫu)'], ['Kết luận', 'Dừng'], ['Bài học', 'Vị trí nút chưa phải lý do chính']],
    // the board of experiments: [column, [[experiment, who, note or dates]]]
    board: [['Chưa làm', [['Dựng trang quà tặng riêng', 'L', 'công sức lớn']]], ['Chờ chạy', [['Viết lại mô tả theo dịp tặng', 'M', 'chưa xếp ngày'], ['Đổi màu nút', 'M', 'chưa xếp ngày']]], ['Đang chạy', [['Hiện phí giao sớm hơn', 'L', '02/11 – 16/11']]], ['Xong', [['Nút Thêm vào giỏ cao hơn', 'L', 'dừng, đã ghi bài học']]]]
  },
  di: {
    // the eight channels of the sample shop: [channel, who keeps it ('' = nobody yet), role now ('' = none), state]
    chan: [['Website', 'L', 'Chốt đơn', 'Đang chạy'], ['Google Tìm kiếm', 'L', 'Thu hút', 'Đang chạy'], ['Google Ads', 'M', 'Thu hút', 'Đang chạy'], ['Fanpage', 'M', 'Thu hút', 'Đang chạy'],
      ['Instagram', '', '', 'Đăng thưa'], ['Zalo OA', 'H', 'Giữ liên lạc', 'Đang chạy'], ['Email bản tin', '', 'Giữ liên lạc', 'Ít gửi'], ['Shopee', 'H', 'Chốt đơn', 'Đang chạy']],
    // the roles as four cards: [role, what the customer needs there, channels, tone]
    roles: [['Thu hút', 'Khách chưa biết shop', ['Google Tìm kiếm', 'Google Ads', 'Fanpage'], ''], ['Chốt đơn', 'Khách đã muốn mua', ['Website', 'Shopee'], 'g'], ['Giữ liên lạc', 'Khách đã mua hoặc đang hỏi', ['Zalo OA', 'Email bản tin'], 'o'], ['Chưa có vai', 'Cần bàn lại', ['Instagram'], 'r']],
    // the board "trùng và trống": [frame, tone, [[note, who, colour]]]
    gap: [['Làm trùng', 'o', [['Fanpage và Instagram đăng cùng một ảnh', 'M', 'o'], ['Tìm kiếm và Ads cùng đón từ “nến thơm”', 'L', 'o'], ['Website và Zalo cùng trả lời khách hỏi giá', 'H', 'o']]],
      ['Bỏ trống', 'p', [['Khách đã mua chưa ai gửi gì thêm', 'H', 'p'], ['Instagram chưa có vai', 'M', 'p'], ['Email bản tin chưa có người giữ', 'L', 'p']]],
      ['Đã rõ', 'g', [['Zalo OA trả lời khách mỗi ngày', 'H', 'g'], ['Shopee chốt đơn trên sàn', 'H', 'g'], ['Trang sản phẩm có nút chat Zalo', 'L', 'g']]]],
    // the path of a customer: lanes, and steps [lane, column, title, small, tone]; the order of the steps is the order of the path
    path: {lanes: ['Khách', 'Quảng cáo', 'Website', 'Zalo OA'], steps: [[0, 0, 'Tìm “nến thơm”', '', ''], [1, 1, 'Thấy quảng cáo', 'Google Ads', ''], [2, 2, 'Xem sản phẩm', 'Link gắn nguồn', 'ok'], [3, 3, 'Nhắn Zalo', 'Nút chat cạnh giá', 'ok'], [3, 4, 'Đặt đơn', 'Chưa ghi nguồn', 'wait']]},
    // the points where one channel hands the customer to the next: [from, to, what goes along, who keeps it, state, tone]
    handoff: [['Google Ads', 'Website', 'Link gắn nguồn', 'M', 'Đã nối', 'ok'], ['Website', 'Zalo OA', 'Nút chat cạnh giá', 'L', 'Đã nối', 'ok'], ['Zalo OA', 'Đơn hàng', 'Ghi nguồn khách', 'H', 'Chưa ghi', 'warn'], ['Đơn hàng', 'Email bản tin', 'Danh sách khách cũ', '', 'Chưa có người giữ', 'bad']],
    // the three shared rules: [rule, what it says, example]
    rules: [['Tên chiến dịch', 'Chữ thường, không dấu, nối bằng gạch ngang', 'nen-thom-thang10'], ['Điểm nhận khách', 'Trang sản phẩm hoặc nút chat Zalo', 'nhathom.example/nen-thom'], ['Định nghĩa lead', 'Khách để lại cách liên lạc', 'Số Zalo hoặc email']],
    // the acquisition report after the names were agreed: [source / medium, campaign, sessions, purchases]; google / cpc is the week of DA_SAMPLE.ad
    utm: {range: '29/09 – 05/10/2026', rows: [['google / cpc', 'nen-thom-thang10', 390, 8], ['facebook / social', 'qua-tang-thang10', 151, 5], ['email / newsletter', 'khach-cu-thang10', 78, 4], ['(not set) / (not set)', '(not set)', 5, 0]]},
    // an example (assumed) of the split of the effort, in percent of the budget: the even split and the split by role
    split: {even: 12.5, roles: [['Thu hút', 45], ['Chốt đơn', 30], ['Giữ liên lạc', 25]]},
    // the hours per week of every channel (a reference): [channel, who keeps it, hours]
    hours: [['Google Ads', 'M', 5], ['Fanpage', 'M', 5], ['Website', 'L', 4], ['Zalo OA', 'H', 4], ['Google Tìm kiếm', 'L', 3], ['Shopee', 'H', 2], ['Instagram', '', 0], ['Email bản tin', '', 0]],
    // the roadmap, eight weeks from Monday 12/10/2026 (a reference): [task, phase, first week (0 = T1), number of weeks, tone]
    road: {weeks: 8, rows: [['Gán người giữ kênh', 'Giai đoạn 1', 0, 1, ''], ['Họp phân vai kênh', 'Giai đoạn 1', 1, 1, 'g'], ['Chốt nguyên tắc chung', 'Giai đoạn 2', 2, 2, 'o'], ['Nối Ads, website, Zalo', 'Giai đoạn 2', 3, 3, 'v'], ['Rà soát kênh lần đầu', 'Giai đoạn 3', 6, 2, 'm']]},
    // October 2026 (1/10 is a Thursday): the dates of the first weeks and the monthly review
    cal: {title: 'Tháng 10 năm 2026', first: 3, days: 31, today: 8, events: {12: [['Gán người giữ', '']], 19: [['Họp phân vai', 'g']], 26: [['Chốt nguyên tắc', 'o']], 30: [['Rà soát tháng', 'v']]}}
  },
  dx: {
    // the situation: the order sheet that is copied by hand from Zalo: [date, customer, product, address, note]
    orders: [['06/10', 'Chị Thu', 'Nến Cam quế 180 g', '12 đường Hoa Sữa', ''], ['06/10', 'Anh Bình', 'Gỗ tuyết tùng 180 g', '', 'Thiếu địa chỉ'], ['07/10', 'Cô Lệ', 'Hoa nhài 180 g', '45 đường Cúc', ''],
      ['07/10', 'Bạn Vy', 'Trà xanh 180 g', '8 ngõ Lan', 'Ghi hai lần'], ['07/10', 'Bạn Vy', 'Trà xanh 180 g', '8 ngõ Lan', 'Ghi hai lần'], ['08/10', 'Anh Khoa', 'Gỗ đàn hương 180 g', '', 'Thiếu địa chỉ']],
    // the readiness in four areas, scale 1-5 (graded by H, read again by L): [area, level, what it looks like, what to do, tone of the verdict]
    level: [['Người', 3, 'Quen bảng tính, chưa quen công cụ mới', 'Đủ để thử', ''], ['Quy trình', 2, 'Phần lớn ghi miệng hoặc trong tin nhắn', 'Làm trước', 'warn'], ['Dữ liệu', 2, 'Nằm ở ba bảng tính khác nhau', 'Làm trước', 'warn'], ['Công cụ', 3, 'Có bảng tính và Zalo OA, dùng chưa hết', 'Chưa cần mua thêm', '']],
    // what the people who do the work say: [frame, tone, [[note, who, colour]]]
    voice: [['Điều người làm lo', 'o', [['Học công cụ mới trong tuần bận', 'M', 'o'], ['Mất dữ liệu khi chuyển sang chỗ mới', 'L', 'o']]], ['Đã thử trước đây', 'p', [['Từng thử phần mềm bán hàng, bỏ sau hai tuần', 'H', 'p'], ['Bảng đơn chung có, nhưng mỗi người ghi một kiểu', 'L', 'p']]],
      ['Điều mong muốn', 'g', [['Nhập đơn một lần là xong', 'M', 'g'], ['Nhìn là biết đơn nào chưa giao', 'H', 'g']]]],
    // the inventory of the tools: [tool, used for, who keeps it ('' = nobody), people who use it, state]
    tools: [['Zalo OA', 'Nhận đơn và trả lời', 'H', 3, 'Dùng hằng ngày'], ['Bảng tính đơn hàng', 'Ghi đơn thủ công', 'M', 3, 'Dùng hằng ngày'], ['Bảng tính liên hệ khách', 'Lưu tên và số Zalo', 'M', 2, 'Dùng hằng tuần'],
      ['Sổ tay giấy', 'Ghi đơn gấp ở kho', 'L', 1, 'Dùng hằng ngày'], ['Phần mềm kế toán', 'Ghi sổ cuối tháng', 'H', 1, 'Ít dùng'], ['Bảng tính tồn kho cũ', 'Không ai cập nhật', '', 0, 'Bỏ không']],
    // where the data lives: the places, and for every kind of data a 0/1 per place
    where: {cols: ['Zalo OA', 'Bảng đơn', 'Bảng khách', 'Kho cũ', 'Sổ tay', 'Kế toán'], rows: [['Khách', [1, 0, 1, 0, 0, 0]], ['Đơn hàng', [1, 1, 0, 0, 1, 0]], ['Tồn kho', [0, 0, 0, 1, 1, 0]], ['Thanh toán', [0, 1, 0, 0, 0, 1]], ['Báo cáo tuần', [0, 1, 1, 0, 0, 1]]]},
    // the process of an order as it is now, in lanes by person: [lane, column, title, small, tone]; the order is the order of the steps
    flow: {lanes: ['Chị Hạnh', 'Bạn Mai', 'Anh Long'], steps: [[0, 0, 'Khách nhắn Zalo', 'Chị Hạnh trả lời', ''], [1, 1, 'Chép vào bảng', 'Làm tay', 'man'], [1, 2, 'Chờ xác nhận', 'Hỏi lại địa chỉ', 'wait'], [2, 3, 'Gói hàng', 'Theo bảng đơn', ''], [0, 4, 'Đối soát', 'Cuối tuần, làm tay', 'man']]},
    // the count of steps of three processes: [process, steps, done by hand, points of waiting]
    steps: [['Xử lý đơn', 4, 2, 1], ['Báo cáo tuần', 5, 5, 1], ['Nhắc khách mua lại', 3, 3, 0]],
    // the scores, scale 1-3 (3 = a lot): [work, benefit, effort, risk, order]
    score: [['Nhận đơn qua form', 3, 1, 'Thấp', 'Làm trước'], ['Gom dữ liệu khách', 3, 3, 'Vừa', 'Kế hoạch'], ['Nhắc khách mua lại', 2, 2, 'Thấp', 'Nếu rảnh'], ['Phần mềm kho riêng', 2, 3, 'Cao', 'Để sau']],
    // the order of digitising: what goes first, and what waits (not dropped)
    order: {ranked: [['Nhận đơn qua form', 'Làm trước', 'g'], ['Gom dữ liệu khách', 'Kế hoạch', 'b'], ['Nhắc khách mua lại', 'Nếu rảnh', '']], later: {t: 'Phần mềm kho riêng', why: 'Công sức lớn, rủi ro cao', note: 'Không bỏ, chỉ chưa làm. Xem lại cuối giai đoạn 2; chị Hạnh quyết.'}},
    // the roadmap by month (a reference), T11 to T4: [phase, done when, first month (0 = T11), number of months, tone]
    road: {months: ['T11', 'T12', 'T1', 'T2', 'T3', 'T4'], rows: [['1 · Bảng đơn chung', 'Mọi đơn vào một bảng', 0, 2, 'g'], ['2 · Form nhận đơn', 'Đơn vào bảng, không chép tay', 2, 2, 'o'], ['3 · Dữ liệu khách', 'Mỗi khách một hồ sơ', 4, 2, 'v'], ['Rà soát giữa kỳ', 'Giữ, đổi hay dừng', 3, 1, 'm']]},
    // an example (assumed) of how far the work gets: [step, count]
    use: [['Đã kiểm kê', 14], ['Có người giữ', 10], ['Đã chọn số hóa', 5], ['Đang dùng thật', 3]],
    // the register of risks: [risk, level, who keeps it, how to lower it]
    risk: [['Dữ liệu khách nằm trên máy cá nhân', 'Cao', 'L', 'Chuyển lên bảng chung'], ['Một người giữ hết mật khẩu', 'Cao', 'H', 'Ghi người có quyền truy cập'], ['Phụ thuộc một nhà cung cấp', 'Vừa', 'H', 'Giữ bản sao dữ liệu'], ['Người làm chưa quen công cụ', 'Vừa', 'M', 'Thử ở tuần thường']]
  },
  br: {
    // the situation: one shop, three places, three ways of writing the name and of speaking: [place, name as written, a sample line, how it reads, tone of the chip]
    sit: [['Website', 'NHÀ THƠM', 'Quý khách vui lòng liên hệ để được tư vấn.', 'Trang trọng', 'info'], ['Zalo OA', 'Nhà Thơm Shop', 'Dạ em gửi chị nến mới về nè!', 'Thân mật', 'info'], ['Tờ rơi', 'Nhà Thơm Candle', 'Nến thơm cao cấp, giá cực mềm!', 'Quảng cáo', 'warn']],
    // the audit of the touchpoints: [touchpoint, name as written, how the shop calls itself, verdict, tone]
    touch: [['Website', 'NHÀ THƠM', 'chúng tôi', 'Lệch', 'warn'], ['Zalo OA', 'Nhà Thơm Shop', 'em', 'Lệch', 'warn'], ['Bao bì', 'Nhathom', 'không có', 'Lệch', 'warn'], ['Tờ rơi', 'Nhà Thơm Candle', 'chúng tôi', 'Lệch', 'warn'], ['Bài đăng', 'Nhà Thơm', 'em', 'Khớp', 'ok']],
    // what people say, three frames: [frame, tone, [[note, who, colour]]]
    said: [['Khách nói', 'o', [['Hương nhẹ, không nồng', 'M', 'o'], ['Nhớ mùi, không nhớ tên đầy đủ', 'M', 'o']]], ['Người trong shop nói', 'b', [['Mỗi người giới thiệu một kiểu', 'L', 'b'], ['Chưa có câu giới thiệu chung', 'H', 'b']]],
      ['Điều chủ shop muốn nói', 'g', [['Hương nhẹ cho góc nhà nhỏ', 'H', 'g'], ['Ghi rõ hương và thành phần', 'H', 'g']]]],
    // how well each touchpoint says what the shop wants to say, scale 1-5 (an example): [what, level, what it looks like]
    gap: {target: 4, rows: [['Tên gọi', 2, 'Năm cách viết ở năm nơi'], ['Xưng hô', 3, 'Hai cách xưng, một nơi không xưng'], ['Lời hứa', 2, 'Mỗi nơi nói một ý'], ['Giọng nói', 3, 'Lúc trang trọng, lúc suồng sã'], ['Hình ảnh', 4, 'Ảnh và màu khá giống nhau']]},
    // the map of the others (all made up): [number, name, x (0..1, right = a gift set), y (0..1, up = a light scent), tone]
    map: {xl: 'Dùng làm quà →', yl: 'Hương nhẹ →', q: ['Hương nhẹ, dùng hằng ngày', 'Hương nhẹ, bộ quà', 'Hương đậm, dùng hằng ngày', 'Hương đậm, bộ quà'], pts: [[1, 'Nhóm A (mẫu)', .22, .26, ''], [2, 'Nhóm B (mẫu)', .76, .22, ''], [3, 'Nhà Thơm (mẫu)', .26, .78, 'g'], [4, 'Nhóm C (mẫu)', .76, .72, '']]},
    // the positioning sentence in three pieces, and three questions to test it: [question, answered, note]
    stmt: {who: 'người ở thành phố muốn góc nhà dễ thở', what: 'nến và tinh dầu hương nhẹ', diff: 'ghi rõ hương và thành phần trên mọi nhãn', test: [['Cho ai?', 1, 'Một nhóm cụ thể'], ['Khác ở đâu?', 1, 'Chỉ một điểm'], ['Bằng chứng thật?', 0, 'Một bằng chứng chưa có ví dụ']]},
    // the proof behind the sentence: [what the customer is told, the proof, where it sits, have it?]
    proof: [['Ghi rõ hương', 'Nhãn nào cũng có tên hương và thành phần chính', 'Bao bì', 1], ['Gói hàng gọn', 'Hộp giấy, kèm phiếu hướng dẫn một trang', 'Phiếu giao hàng', 1], ['Hỏi gì trả lời đó', 'Chưa có ví dụ đã gửi khách', 'Tin nhắn Zalo', 0]],
    // the house: the promise on the roof, the values as pillars, the proof as the base
    house: {roof: 'Hương nhẹ cho góc nhà nhỏ', pillars: [['Rõ ràng', 'Nói đúng điều có thật'], ['Chu đáo', 'Nghĩ trước một bước cho khách'], ['Giản dị', 'Viết ngắn, nói thường']], base: ['Ghi rõ hương', 'Gói hàng gọn', 'Hỏi gì trả lời đó']},
    // the values as behaviour: [value, do it when, do not, has a sample situation?]
    vals: [['Rõ ràng', 'Ghi hương và thành phần trên nhãn', 'Nói chung chung "hương dễ chịu"', 1], ['Chu đáo', 'Báo trước khi sắp hết hàng', 'Im lặng đến khi khách hỏi', 1], ['Giản dị', 'Viết câu ngắn, ít từ chuyên môn', 'Dùng từ nước ngoài khi không cần', 0]],
    // the voice in three traits, and one message written again: [trait, say, do not say]
    tone: {traits: [['Ấm', 'Dạ, em gửi anh bảng hương nhé.', 'Khách hàng vui lòng chờ.'], ['Rõ', 'Mẫu này hương gỗ, nhẹ, không ngọt.', 'Hương đặc biệt, không đâu có.'], ['Gọn', 'Một tin gồm hương và cách đặt.', 'Một đoạn dài, nhiều ý chen nhau.']],
      before: 'Hàng chất lượng cao, mua ngay kẻo hết!', after: 'Dạ, em gửi anh chị bảng hương. Anh chị thích hương nhẹ hay đậm ạ?', changes: ['Bỏ lời khen chung', 'Thêm một câu hỏi']},
    // the rules of use: [item, rule, example], and the sample colours [colour, name]
    rules: {rows: [['Tên', 'Viết "Nhà Thơm", hai chữ đầu viết hoa', 'Nhà Thơm'], ['Xưng hô', 'Shop xưng em, gọi khách anh hoặc chị', 'Dạ, em gửi anh'], ['Ảnh', 'Nền sáng, mỗi sản phẩm một ảnh chính', 'Nến trên bàn gỗ'], ['Màu', 'Dùng đúng bảng màu của shop', 'Bốn màu bên dưới']],
      palette: [['#c8a27a', 'Nền ấm'], ['#4f6b5a', 'Xanh rêu'], ['#2b2b2b', 'Chữ'], ['#f4efe6', 'Nền sáng']]},
    // what to check about the trademark (a reminder only, no legal advice): [item, used at, state, tone], and where to look: [place, what it tells]
    legal: {rows: [['Tên "Nhà Thơm"', 'Website, bao bì, Zalo', 'Đã ghi câu hỏi', 'info'], ['Biểu tượng ngọn nến', 'Logo, hộp quà', 'Chưa tra cứu', 'warn'], ['Khẩu hiệu hương nhẹ', 'Bài đăng', 'Chưa tra cứu', 'warn']],
      where: [['Cục Sở hữu trí tuệ', 'Quy định hiện hành ở Việt Nam'], ['WIPO', 'Nhãn hiệu là gì, bảo hộ thế nào']]}
  },
  sy: {
    // the situation: what each person keeps in their head: [frame, tone, [[note, who, colour]]]; the purple note of each frame is a question that nobody answers
    head: [['Trong đầu chị Hạnh', 'o', [['Trả lời Zalo OA và chốt đơn', 'H', 'o'], ['Duyệt bài đăng mỗi sáng', 'H', 'o'], ['Tin ngoài giờ ai trả lời?', 'H', 'p']]],
      ['Trong đầu anh Long', 'b', [['Trang sản phẩm và kho', 'L', 'b'], ['Đóng gói và giao hàng', 'L', 'b'], ['Khách mua xong ai nhắc lại?', 'L', 'p']]],
      ['Trong đầu bạn Mai', 'g', [['Đăng bài và chạy quảng cáo', 'M', 'g'], ['Ghi khách vào bảng', 'M', 'g'], ['Báo cáo tuần ai duyệt?', 'M', 'p']]]],
    // the five steps from a lead to a delivered order: [icon, step, keeper ('' = nobody), jobs, jobs that have a keeper]
    steps: [['search', 'Nguồn khách', 'M', 4, 4], ['chat', 'Nhận khách', 'H', 3, 2], ['list', 'Ghi khách', 'M', 3, 3], ['box', 'Giao hàng', 'L', 4, 4], ['sync', 'Chăm sóc lại', '', 2, 0]],
    // what goes through the map: [column, tone, [[job, who]]]
    board: [['Việc đang chạy', 'g', [['Đăng bài và chạy quảng cáo', 'M'], ['Trả lời khách trên Zalo OA', 'H']]], ['Việc bị sót', 'o', [['Trả lời ngoài giờ chưa ai giữ', 'H'], ['Tin sau mua hàng chưa ai gửi', 'L']]], ['Cần hỏi ai', 'b', [['Ai nhắc khách mua lại?', 'H']]]],
    // who does, who approves, who is told: [job, does, approves ('' = nobody yet), told]; the first five rows of a table of twelve jobs
    raci: [['Viết bài đăng', 'M', 'H', 'L'], ['Chạy quảng cáo', 'M', 'H', 'L'], ['Cập nhật trang sản phẩm', 'L', 'M', 'H'], ['Ghi khách vào bảng', 'M', 'L', 'H'], ['Báo cáo tuần', 'M', '', 'H']],
    // the count of the whole table of twelve jobs: [person, jobs done, jobs approved]; the last row is the jobs that nobody approves
    load: [['M', 6, 3], ['L', 4, 3], ['H', 2, 5], ['', 0, 1]],
    // the page of one role: written by one person, approved by another
    role: {who: 'M', by: 'L', ok: 'H', keep: ['Viết bài đăng và chạy quảng cáo', 'Ghi khách mới vào bảng'], not: 'Duyệt bài của chính mình và giao hàng.', away: 'Anh Long giữ bảng khách, chị Hạnh giữ bài đăng.'},
    // the procedure "a customer writes on Zalo for the first time": the lines of the page, and the rows of the sheet [step, who does, done when, who approves]
    sop: {title: 'Quy trình: khách nhắn Zalo lần đầu', by: 'M', ok: 'H', when: 'Khi có khách nhắn Zalo OA lần đầu trong giờ bán.', lines: ['Chị Hạnh trả lời và gửi bảng hương', 'Bạn Mai ghi khách vào bảng', 'Chị Hạnh hẹn ngày nhắn lại'], done: 'Khách có tên trong bảng và có ngày nhắn lại.',
      rows: [['Trả lời tin đầu tiên', 'H', 'Khách nhận được lời chào', 'M'], ['Gửi bảng hương', 'H', 'Khách mở được bảng', 'M'], ['Ghi khách vào bảng', 'M', 'Có tên và câu hỏi', 'L'], ['Hẹn ngày nhắn lại', 'H', 'Có ngày trong bảng', 'M']]},
    // the tools, named by what they do (never a password): [tool, used for, keeps the account, back-up ('' = nobody), approves the access]
    tools: [['Tài khoản Zalo OA', 'Nhận và trả lời khách', 'H', 'M', 'L'], ['Bảng tính khách', 'Ghi khách, ngày nhắn lại', 'M', '', 'H'], ['Bảng việc', 'Chia việc theo tuần', 'M', '', 'H'], ['Trang web', 'Trang sản phẩm', 'L', 'H', 'M']],
    // how many jobs and how many people use each tool: [tool, jobs, people]
    use: [['Tài khoản Zalo OA', 3, 2], ['Bảng tính khách', 5, 3], ['Bảng việc', 2, 1], ['Trang web', 3, 1]],
    // October 2026 (1/10 is a Thursday, today is Sunday 11/10): the working rhythm of the shop
    cal: {title: 'Tháng 10 năm 2026', first: 3, days: 31, today: 11, events: {5: [['Họp đầu tuần', 'o']], 9: [['Báo cáo tuần', 'g']], 12: [['Họp đầu tuần', 'o']], 16: [['Báo cáo tuần', 'g']], 19: [['Họp đầu tuần', 'o']], 23: [['Báo cáo tuần', 'g']], 26: [['Họp đầu tuần', 'o']], 30: [['Rà hệ thống', 'v']]}},
    // the pack for the hand-over: [document, written by, approved by, tried by the new person, what is missing ('' = nothing)]
    hand: [['Sơ đồ hệ thống', 'M', 'H', 'Đã làm', ''], ['Bảng vai trò', 'M', 'H', 'Đã làm', ''], ['Các quy trình đang dùng', 'M', 'H', 'Đã làm', ''], ['Danh sách công cụ', 'M', 'H', 'Chưa làm', 'Thiếu người dự phòng']],
    // the new person tries the documents: [column, tone, [[job, who]]]; 'N' is the new person
    trial: [['Làm được', 'g', [['Trả lời khách Zalo lần đầu', 'N'], ['Ghi khách vào bảng', 'N']]], ['Phải hỏi lại', 'o', [['Hẹn ngày nhắn lại thế nào?', 'N'], ['Ai duyệt báo cáo tuần?', 'N']]], ['Sửa tài liệu', 'b', [['Thêm ví dụ vào quy trình Zalo', 'M']]]],
    newbie: 'Người mới'
  },
  co: {
    // the situation: the numbers exist, nobody reads them together: [frame, tone, [[note, who, colour]]]; the last frame holds three questions that nobody answers
    head: [['Số shop đang có', 'b', [['Khách nhắn Zalo mỗi ngày', 'H', 'b'], ['Đơn trong bảng đơn hàng', 'L', 'b'], ['Lượt xem bài đăng', 'M', 'b']]],
      ['Xem khi nào', 'o', [['Xem khi nhớ ra, không có lịch', 'H', 'o'], ['Mỗi người xem một con số', 'L', 'o'], ['Xem xong không ghi lại', 'M', 'o']]],
      ['Chưa ai trả lời', 'p', [['Số nào đáng theo dõi?', 'H', 'p'], ['Số tăng thì làm gì tiếp?', 'L', 'p'], ['Ai ghi lại điều đã học?', 'M', 'p']]]],
    // the week read (05/10 - 11/10) next to the week before (28/09 - 04/10): [number, this week, the week before, how it reads, tone of the chip]; 6 is double 3
    kpi: {week: '05/10 – 11/10', prev: '28/09 – 04/10', rows: [['Khách nhắn Zalo', 38, 31, 'Tăng', 'ok'], ['Đã nhận bảng hương', 24, 22, 'Tăng nhẹ', 'ok'], ['Đơn chốt', 9, 8, 'Gần như giữ', 'info'], ['Tin chưa trả lời', 6, 3, 'Hỏi thêm', 'warn']], odd: 'Tin chưa trả lời gấp đôi tuần trước'},
    // the notes of the meeting: one line per number, one odd thing, one question with an owner
    notes: {title: 'Ghi chú buổi xem số, tuần 05/10 – 11/10', by: 'M', ok: 'H', main: ['Khách nhắn Zalo: 38, tăng so với tuần trước', 'Đã nhận bảng hương: 24, tăng nhẹ', 'Đơn chốt: 9, gần như giữ nguyên'], odd: 'Tin chưa trả lời tăng từ 3 lên 6, chưa biết vì sao.', ask: 'Đếm lại tin chưa trả lời theo từng ngày và báo lại trong buổi sau.', who: 'H'},
    // October 2026 (1/10 is a Thursday, today is Sunday 11/10): the weekly look at the numbers on Thursday, the minutes on Friday, the monthly review on Friday 30
    cal: {title: 'Tháng 10 năm 2026', first: 3, days: 31, today: 11, events: {1: [['Xem số', 'o']], 2: [['Gửi biên bản', 'g']], 8: [['Xem số', 'o']], 9: [['Gửi biên bản', 'g']], 15: [['Xem số', 'o']], 16: [['Gửi biên bản', 'g']], 22: [['Xem số', 'o']], 23: [['Gửi biên bản', 'g']], 29: [['Xem số', 'o']], 30: [['Rà soát tháng', 'v']]}},
    // the three rhythms (the length is a reference): [icon, rhythm, length, asks, decides]
    rhythm: [['calendar', 'Hằng tuần', '30 phút', 'Số nào lạ, việc nào kẹt', 'Việc tuần sau'], ['list', 'Hằng tháng', '60 phút', 'Việc nào nên bỏ', 'Thứ tự tháng sau'], ['trend', 'Hằng quý', '90 phút', 'Hướng còn đúng không', 'Giữ hay đổi hướng']],
    // the shared board of jobs (today is 11/10): [column, tone, [[job, who ('' = nobody), due, note]]]; one job is two days late, one has no keeper
    board: [['Chờ', 'b', [['Email nhắc mua lại', 'M', '23/10', ''], ['Sửa trang bảng hương', 'L', '27/10', ''], ['Tin sau mua hàng', '', '', 'chưa có người giữ']]],
      ['Đang làm', 'o', [['Soạn mẫu trả lời đầu', 'H', '09/10', ''], ['Chia ca trả lời Zalo', 'H', '16/10', ''], ['Đăng bài hương gỗ', 'M', '14/10', '']]],
      ['Xong', 'g', [['Chốt bốn số chính', '', '', 'cả ba người'], ['Đặt lịch xem số', 'M', '', '']]]],
    // every unfinished job tied to the number it aims at: [job, keeper ('' = nobody), due, number]
    tie: [['Soạn mẫu trả lời đầu', 'H', '09/10', 'Đã nhận bảng hương'], ['Đăng bài hương gỗ', 'M', '14/10', 'Khách nhắn Zalo'], ['Chia ca trả lời Zalo', 'H', '16/10', 'Tin chưa trả lời'], ['Email nhắc mua lại', 'M', '23/10', 'Đơn chốt'], ['Sửa trang bảng hương', 'L', '27/10', 'Đã nhận bảng hương'], ['Tin sau mua hàng', '', '—', 'Đơn chốt']],
    // the four weeks of messages on Zalo: [week, messages]; the last two are the "this week" and "week before" of kpi
    weeks: [['14/09 – 20/09', 27], ['21/09 – 27/09', 33], ['28/09 – 04/10', 31], ['05/10 – 11/10', 38]],
    // the card of one number: [item, what is written]
    card: {title: 'Thẻ chỉ số: Tin chưa trả lời', by: 'M', ok: 'H', rows: [['Cách tính', 'Số tin khách nhắn mà sau một ngày làm việc vẫn chưa có ai trả lời, đếm một lần cuối tuần.'], ['Lấy số từ đâu', 'Tài khoản Zalo OA, mục tin nhắn. Không dùng số ước chừng.'], ['Ai ghi, ai duyệt', 'Bạn Mai ghi mỗi tuần, chị Hạnh duyệt.']], skip: 'Lượt xem bài đăng chưa có việc nào gắn, nên chưa đưa vào bảng chính.'},
    // the book of lessons: [period, tried, saw, next time, used again (1/0)]; two of the four are still waiting
    lesson: [['Tháng 6', 'Lời chào có tên khách', 'Khách trả lời sớm', 'Lời chào đầu', 1], ['Tháng 7', 'Gửi bảng hương hai lần mỗi ngày', 'Khách thấy phiền', 'Bỏ', 1], ['Tháng 8', 'Ảnh bảng hương chụp ban ngày', 'Chưa rõ khác biệt', 'Đổi cách chụp', 0], ['Tháng 9', 'Đổi giờ đăng bài sang buổi tối', 'Chưa kết luận được', 'Thử thêm hai tuần', 0]],
    // the three stages of handing back: [stage, who leads, what happens, share of the meeting led by the team, in tenths of a whole (0 = none, 5 = half, 10 = all)]
    stages: [['Giai đoạn 1', 'Người đồng hành dẫn', 'Đội xem cách làm và hỏi lại chỗ chưa rõ', 0], ['Giai đoạn 2', 'Cùng dẫn', 'Đội dẫn một nửa buổi, người đồng hành góp ý ngắn ở cuối', 5], ['Giai đoạn 3', 'Đội dẫn', 'Đội tự dẫn, người đồng hành chỉ đọc lại biên bản', 10]],
    // the signs that the team runs by itself: [sign, present (1/0)]
    signs: [['Đội tự đặt lịch xem số', 1], ['Biên bản có ngay sau buổi, không cần nhắc', 1], ['Có người dự phòng cho mỗi phần', 0], ['Đội tự chọn việc để bỏ', 0], ['Bài học được dùng lại ở kỳ sau', 0]]
  },
  op: {
    // the situation: the group chat of the shop around one order, 07/10 and 08/10 (an assumed example): [day label ('' = same day), who, time, text]; the question of the last message gets no answer
    chat: {name: 'Nhóm Nhà Thơm (mẫu)', msgs: [['Thứ Tư 07/10', 'H', '09:05', 'Đơn khách Lan chốt rồi, Mai ghi vào bảng đơn giúp chị nhé.'], ['', 'M', '09:20', 'Em ghi xong rồi ạ.'], ['', 'L', '15:30', 'Em vừa mở bảng đơn, thấy đơn khách Lan. Em soạn luôn.'], ['', 'L', '17:50', 'Gói xong rồi, em chờ đơn vị vận chuyển qua lấy.'], ['Thứ Năm 08/10', 'H', '09:40', 'Khách Lan hỏi hàng đi chưa. Ai báo khách rồi?']], none: 'Chưa ai trả lời'},
    // the six steps of an order from Zalo OA as they are really done: [step, icon, who ('' = nobody), minutes of work, hours of waiting before it, who approves the estimate]; 65 minutes of work and 24 hours of waiting
    steps: [['Nhận đơn', 'chat', 'H', 10, 0, 'L'], ['Ghi bảng đơn', 'list', 'M', 5, 1, 'H'], ['Soạn hàng', 'box', 'L', 20, 6, 'H'], ['Đóng gói', 'tag', 'L', 15, 1, 'H'], ['Giao đi', 'right', 'L', 10, 4, 'H'], ['Báo khách', 'bell', '', 5, 12, 'H']],
    // what each person said about their own step, in their own words: [who, step, what they said]; the first and the third do not match
    tell: [['H', 'Nhận đơn', 'Khách chốt thì mình nhắn Zalo cho Mai ghi vào bảng đơn. Mình nghĩ Long soạn hàng ngay.'], ['M', 'Ghi bảng đơn', 'Mình ghi một dòng mới vào bảng đơn, không nhắn Long vì dòng đã nằm trong bảng.'], ['L', 'Soạn hàng', 'Mình xem bảng đơn buổi sáng và buổi chiều. Thấy dòng mới thì mình soạn.']],
    odd: 'Hai lời kể không khớp: chị Hạnh nghĩ anh Long soạn ngay, anh Long xem bảng đơn hai lần mỗi ngày.',
    // the three hand-offs between two different people: [from step, to step, who gives, who receives ('' = nobody), how, leaves a trace (1/0), how it reads]
    hand: [['Nhận đơn', 'Ghi bảng đơn', 'H', 'M', 'Nhắn Zalo', 1, 'Có dấu vết, nhưng tin có thể trôi giữa các tin khác'], ['Ghi bảng đơn', 'Soạn hàng', 'M', 'L', 'Bảng đơn', 1, 'Có dấu vết, nhưng người nhận phải tự mở bảng'], ['Giao đi', 'Báo khách', 'L', '', 'Không có', 0, 'Chưa ai chuyển và không để lại dấu vết']],
    // the bottlenecks by kind: [kind, tone, [[bottleneck, trial ('' = none yet), keeper ('' = nobody)]]]; three of the nine orders of the week asked for the address again
    kinds: [['Chờ lâu', 'o', [['Chờ anh Long xem bảng đơn', 'Cột sẵn sàng soạn', 'L'], ['Chờ vận chuyển lấy hàng', '', '']]], ['Làm lại', 'b', [['Hỏi lại địa chỉ khách', 'Mẫu tin có địa chỉ', 'H']]], ['Không ai giữ', 'r', [['Báo khách đã gửi hàng', '', '']]]],
    redo: {orders: 9, again: 3},
    // who keeps and who stands in for each step: [step, keeper ('' = nobody), stand-in ('' = nobody), approver]
    own: [['Nhận đơn', 'H', 'M', 'L'], ['Ghi bảng đơn', 'M', 'H', 'H'], ['Soạn hàng', 'L', '', 'H'], ['Đóng gói', 'L', '', 'H'], ['Giao đi', 'L', 'H', 'H'], ['Báo khách', '', '', 'H']],
    // the rule of one step: [column, heading, [lines]]; the reference of the deadline is not a promise
    rule: {step: 'Soạn hàng', by: 'M', ok: 'H', use: 'L', cols: [['Đầu vào', 'Dòng bảng đơn đủ tin', ['Hương', 'Số lượng', 'Tên người nhận', 'Địa chỉ', 'Cách giao']], ['Đầu ra', 'Hàng đã soạn', ['Hàng soạn đủ theo dòng', 'Dòng đánh dấu “đã soạn”']], ['Hạn', 'Nửa ngày làm việc', ['Tính từ lúc dòng đủ tin', 'Mốc tham khảo, shop tự chỉnh']]]},
    // the rules of the six steps: [step, input, output, deadline] ('—' = not written yet); five have an input, five an output, three a deadline
    rules: [['Nhận đơn', 'Tin hỏi mua', 'Đơn chốt', 'Trong ngày'], ['Ghi bảng đơn', 'Đơn chốt', 'Dòng bảng đơn', 'Một giờ'], ['Soạn hàng', 'Dòng đủ tin', 'Hàng đã soạn', 'Nửa ngày'], ['Đóng gói', 'Hàng đã soạn', 'Gói có nhãn', '—'], ['Giao đi', 'Gói có nhãn', 'Mã vận đơn', '—'], ['Báo khách', '—', '—', '—']],
    // the small trials, one week each: [trial, keeper ('' = not chosen yet), first day, last day, the way back, approver]
    plan: [['Cột sẵn sàng soạn', 'L', '12/10', '18/10', 'Xóa cột', 'H'], ['Mẫu tin có địa chỉ', 'H', '19/10', '25/10', 'Dùng tin cũ', 'L'], ['Người báo khách', '', '26/10', '01/11', 'Bỏ lượt báo', 'H']],
    // the card of the first trial and what is decided after the week: [item, what is written]; [decision, when, tone]
    pilot: {title: 'Việc thử: Cột sẵn sàng soạn', by: 'M', ok: 'H', rows: [['Thử gì', 'Thêm một cột “Sẵn sàng soạn” vào bảng đơn, chưa đổi quy trình.'], ['Ai giữ, khi nào', 'Anh Long, tuần 12/10 – 18/10.'], ['Cách quay lại', 'Xóa cột; anh Long xem bảng đơn như cũ. Không đơn nào bị mất.'], ['So với số nào', 'Giờ chờ trước bước soạn hàng; mốc hiện tại khoảng 6 giờ (ước lượng).']], choice: [['Giữ', 'Số tốt hơn mốc và đội thấy dễ làm', 'ok'], ['Chỉnh', 'Số tốt hơn nhưng thêm việc cho một người', 'warn'], ['Quay lại', 'Số không đổi hoặc có đơn bị sót', 'bad']]}
  },
  jo: {
    // the situation: the shop shares the work by channel, the customer walks one road: [channel, keeper, what is kept] and [what the customer does, channel ('' = no channel)]
    chans: [['Instagram', 'M', 'Bài đăng'], ['Zalo OA', 'H', 'Tin nhắn'], ['Website', 'L', 'Trang sản phẩm']],
    walk: [['Thấy bài đăng', 'Instagram'], ['Xem trang sản phẩm', 'Website'], ['Hỏi ngày giao', 'Zalo OA'], ['Trả tiền', 'Website'], ['Chờ gói về', '']],
    gap: 'Khách hỏi ngày giao ở Zalo, trang sản phẩm chưa ghi.',
    // the five stages: [stage, icon, starts when, ends when, the number (of the 28 days), what it counts, keeper ('' = nobody)]; Biết tới and Nhận hàng have no number yet; 1.440 = 7.420 users - 5.980 new users
    stages: [['Biết tới', 'eye', 'Thấy shop lần đầu', 'Vào web hoặc Zalo', 'Chưa tách', 'chưa tách được nguồn', 'M'], ['Cân nhắc', 'search', 'Vào web hoặc Zalo', 'Thêm vào giỏ', '3.560', 'người xem sản phẩm', 'L'], ['Mua', 'cart', 'Thêm vào giỏ', 'Đơn đặt xong', '179 đơn', 'đơn đặt xong', 'L'],
      ['Nhận hàng', 'box', 'Đơn đặt xong', 'Khách nhận gói', 'Chưa có', 'chưa ai đếm', ''], ['Quay lại', 'sync', 'Khách nhận gói', 'Mua lần hai', '1.440', 'người quay lại', 'H']],
    // the map seen through the customer's eyes: [stage, what the customer does, its source, what the customer thinks, its source, the feeling, its source, the level 0 (low) - 4 (high)]; sources: s = numbers, k = words of the customers, g = guess
    map: [['Biết tới', 'Thấy bài đăng', 'k', 'Mùi hợp phòng?', 'k', 'Tò mò', 'k', 3], ['Cân nhắc', 'Xem trang, hỏi Zalo', 's', 'Giao mấy ngày?', 'k', 'Phân vân', 's', 2], ['Mua', 'Chọn, trả tiền', 's', 'Trả tiền yên tâm?', 'g', 'Yên tâm', 'g', 3],
      ['Nhận hàng', 'Chờ gói, dùng thử', 'k', 'Gói đã đi chưa?', 'k', 'Sốt ruột', 'k', 0], ['Quay lại', 'Mua lần hai', 's', 'Có mùi mới không?', 'g', 'Vui', 'k', 4]],
    // the six touchpoints: [touchpoint, stage, keeper ('' = nobody), has a number (1/0), who starts, customers (of the 6 asked) who named it, what is decided]
    touch: [['Bài đăng Instagram', 'Biết tới', 'M', 0, 'Shop chủ động', 1, 'Để sau'], ['Trang sản phẩm', 'Cân nhắc', 'L', 1, 'Khách chủ động', 6, 'Giữ nguyên'], ['Zalo OA hỏi mùi', 'Cân nhắc', 'H', 0, 'Khách chủ động', 5, 'Thêm số đếm'],
      ['Trang thanh toán', 'Mua', 'L', 1, 'Khách chủ động', 2, 'Giữ nguyên'], ['Tin báo gói đã đi', 'Nhận hàng', '', 0, 'Shop chủ động', 3, 'Chọn người giữ'], ['Tin Zalo hỏi thăm', 'Quay lại', 'H', 0, 'Shop chủ động', 1, 'Để sau']],
    // where the customers go after one product page (28 days): the page, its visitors, then [where, people]; the four add up to the visitors
    path: {page: 'Trang Gỗ đàn hương', users: 960, next: [['Quay lại danh mục', 280], ['Thoát khỏi shop', 370], ['Sang thanh toán', 190], ['Xem trang khác', 120]]},
    // what six customers said (6 short interviews, an assumed example): [when, tone, [[what, people of 6 (null = a number from the data, not from the interviews)]]]; 370 of 960 left after the product page
    talk: {people: 6, groups: [['Trước khi mua', 'b', [['Hỏi ngày giao', 4], ['Hỏi mùi qua Zalo', 5]]], ['Sau khi mua', 'o', [['Chưa biết gói đã đi chưa', 3]]], ['Chưa rõ vì sao', 'r', [['370 trên 960 khách rời sau trang sản phẩm', null]]]]},
    // the groups of customers named by what they do: [group, people of 6, often asks, often stuck, source (k = words, g = guess)]; 3 + 2 + 1 = 6
    seg: [['Mua cho mình', 3, 'Mùi hợp phòng', 'Chọn mùi', 'k'], ['Mua làm quà', 2, 'Hộp quà, ngày nhận', 'Ngày giao', 'k'], ['Mua cho quán', 1, 'Số lượng mỗi lần', 'Chưa biết', 'g']],
    // one action per stage: [stage, the work, keeper ('' = not chosen yet), the number to watch, counted before (1/0)]; four have a keeper, three are counted
    act: [['Biết tới', 'Bài giải thích mùi', 'M', 'Lượt nhắn Zalo', 0], ['Cân nhắc', 'Mục giao hàng', 'L', 'Thêm vào giỏ', 1], ['Mua', 'Rà trang thanh toán', 'L', 'Bắt đầu trả tiền', 1], ['Nhận hàng', 'Tin báo gói đã đi', '', 'Tin “hàng đâu”', 0], ['Quay lại', 'Tin hỏi thăm', 'H', 'Mua lần hai', 1]],
    // the board of the work: [column, tone, [[stage ('' = none), the work, keeper ('' = nobody), when]]]; the job without a keeper waits for chị Hạnh to choose
    board: [['Chờ làm', 'b', [['Cân nhắc', 'Mục giao hàng', 'L', '19/10'], ['Nhận hàng', 'Tin báo gói đã đi', '', 'chờ chọn người']]], ['Đang làm', 'o', [['Biết tới', 'Bài giải thích mùi', 'M', '12/10 – 18/10']]], ['Xong', 'g', [['', 'Phỏng vấn sáu khách đã mua', 'M', ''], ['', 'Vẽ bản đồ năm giai đoạn', 'M', '']]]]
  },
  fu: {
    // the situation: one word, three counts; the group chat on Monday morning, [day, who, time, text]
    chat: {name: 'Nhóm Nhà Thơm (mẫu)', msgs: [['Thứ Hai 05/10', 'H', '09:10', 'Tuần này có bao nhiêu khách quan tâm vậy? Chiều chị cần báo.'], ['', 'M', '09:25', 'Em đếm người nhắn Zalo OA, được 38 ạ.'], ['', 'L', '09:40', 'Anh đếm người xem từ hai sản phẩm trở lên, 640.'], ['', 'H', '10:05', 'Chị lại đếm người hỏi giá, 14 người. Báo số nào đây?']], none: 'Chưa ai ghi “quan tâm” nghĩa là gì'},
    // one word, three meanings (the week of 05/10 – 11/10): [who, what that person counts, people]; 38 = the Zalo messages of the week in ST_SAMPLE.co
    word: 'Khách quan tâm',
    means: [['M', 'Người nhắn Zalo OA', 38], ['L', 'Người xem từ hai sản phẩm', 640], ['H', 'Người hỏi giá', 14]],
    // the five steps of the funnel: [step, icon, what the customer does, counted by, keeper ('' = not chosen yet), approver]; the numbers are ST_SAMPLE.gr.funnel
    steps: [['Vào website', 'home', 'Mở website', 'Mọi người dùng', 'M', 'H'], ['Xem sản phẩm', 'eye', 'Mở một sản phẩm', 'view_item', 'L', 'H'], ['Thêm vào giỏ', 'cart', 'Bấm Thêm vào giỏ', 'add_to_cart', 'L', 'H'], ['Bắt đầu thanh toán', 'list', 'Vào trang trả tiền', 'begin_checkout', '', 'H'], ['Hoàn tất đơn', 'ok', 'Đặt hàng xong', 'purchase', 'L', 'H']],
    // three ways to read one number: [how, the number, in words, the note]
    read: [['So với đầu', '2,4%', '179 trên 7.420 người dùng', 'Nhìn cả phễu'], ['So với bước trước', '20,8%', 'sang giỏ sau khi xem sản phẩm', 'Thấp nhất'], ['Số người thật', '2.820', 'người rời ở bước hai', 'Nên ghi']],
    // where people leave: [from, to, people left, kept from the step before, words of customers (Có / Chưa có), the trial]; 7.420 - 3.560, 3.560 - 740, 740 - 330, 330 - 179
    leak: [['Vào website', 'Xem sản phẩm', 3860, '48,0%', 'Chưa có', 'Chưa thử'], ['Xem sản phẩm', 'Thêm vào giỏ', 2820, '20,8%', 'Có', 'Mục giao hàng'], ['Thêm vào giỏ', 'Bắt đầu thanh toán', 410, '44,6%', 'Chưa có', 'Chưa thử'], ['Bắt đầu thanh toán', 'Hoàn tất đơn', 151, '54,2%', 'Chưa có', 'Chưa thử']],
    // the four places on a board of how many leave x how hard it is to fix: [corner, the place, what to do, tone]
    matrix: [['Thử trước', 'Xem sản phẩm sang giỏ', 'Thêm mục giao hàng', 'g'], ['Bàn kỹ', 'Vào website sang xem sản phẩm', 'Sắp lại trang', 'b'], ['Làm nếu rảnh', 'Giỏ sang thanh toán', 'Ghi phí giao sớm', 'y'], ['Để sau', 'Thanh toán sang đơn', 'Thêm cách trả tiền', 'o']],
    // the definition of one step: the title, who wrote it, who approved it, [label, text], and a warning about a step that is still unclear
    def: {title: 'Thẻ bước: thêm vào giỏ', by: 'L', ok: 'H', rows: [['Tính khi', 'Khách bấm nút Thêm vào giỏ trên trang một sản phẩm.'], ['Không tính khi', 'Khách chỉ đổi số lượng trong giỏ hoặc mở lại giỏ đã có.'], ['Người giữ', 'Anh Long giữ định nghĩa. Đổi định nghĩa thì chị Hạnh duyệt và ghi ngày đổi.']], warn: 'Bắt đầu thanh toán còn mờ: sự kiện bắn khi mở trang hay khi điền địa chỉ? Anh Long kiểm tra.'},
    // what each step says, from six short interviews (counts only): [step, the customer asks, the content, writer ('' = not chosen yet), due]
    content: [['Xem sản phẩm', 'Mùi hợp phòng?', 'Bài giải thích mùi', 'M', '18/10'], ['Thêm vào giỏ', 'Giao mấy ngày?', 'Mục giao hàng', 'L', '19/10'], ['Bắt đầu thanh toán', 'Trả tiền ra sao?', 'Cách trả tiền', 'L', ''], ['Hoàn tất đơn', 'Gói bao giờ tới?', 'Tin xác nhận đơn', '', '']],
    // the interviews: 4 of 6 asked about the delivery date, 5 of 6 about the scent
    asked: [['Hỏi ngày giao', 4], ['Hỏi mùi hợp phòng', 5]],
    // going after the people who left (410 added to the cart and did not begin to pay): [left at, the work, the condition, keeper ('' = not chosen yet), when to stop ('' = not written yet)]
    next: [['Xem sản phẩm', 'Hiện mục hay hỏi', 'Mọi khách', 'L', 'Bỏ mục'], ['Thêm vào giỏ', 'Nhắn lại Zalo', 'Khách đã đồng ý', 'H', 'Khách nhắn dừng'], ['Bắt đầu thanh toán', 'Email nhắc', 'Khách đã đồng ý', '', '']],
    // the board of the work: [column, tone, [[step ('' = none), the work, keeper ('' = nobody), when]]]; the job without a keeper waits for chị Hạnh to choose
    board: [['Chờ làm', 'b', [['Bắt đầu thanh toán', 'Kiểm sự kiện thanh toán', 'L', '19/10'], ['Hoàn tất đơn', 'Tin xác nhận đơn', '', 'chờ chọn người']]], ['Đang làm', 'o', [['Thêm vào giỏ', 'Mục giao hàng', 'L', '19/10'], ['Xem sản phẩm', 'Bài giải thích mùi', 'M', '12/10 – 18/10']]], ['Xong', 'g', [['', 'Chốt năm bước của phễu', 'M', ''], ['', 'Ghi cách đếm từng bước', 'L', '']]]]
  },
  te: {
    // the situation: a shared folder where nobody knows which file is the right one: [file, kind (sheet / folder), last edited, keeper ('' = nobody)], and the group chat about it [who, time, text]
    files: [['Đơn hàng tháng 9 (bản cuối)', 'sheet', '05/10', 'L'], ['Đơn hàng tháng 9 (bản cuối 2)', 'sheet', '03/10', 'M'], ['Tồn kho cũ', 'sheet', '21/09', ''], ['Danh sách khách Zalo', 'sheet', '30/09', 'H'], ['Ảnh sản phẩm', 'folder', '12/09', ''], ['Lịch đăng bài', 'sheet', '18/08', '']],
    ask: [['H', '09:12', 'Bảng đơn nào là bảng mới nhất vậy? Chị cần số tuần này.'], ['L', '09:30', 'Anh nghĩ là bản cuối 2, nhưng Mai cũng có sửa.'], ['M', '09:41', 'Em chỉ sửa bản cuối thôi ạ. Vậy bản nào đúng?']],
    none: 'Chưa ai ghi bảng nào là bảng đúng',
    // the card of one question: the title, who wrote it, who approved it, [label, text]
    card: {title: 'Thẻ câu hỏi: khách rời ở bước nào', by: 'M', ok: 'H', rows: [['Câu hỏi', 'Khách xem sản phẩm xong thường rời ở bước nào của phễu?'], ['Quyết định đi kèm', 'Chọn một trang để sửa trước trong tuần 19/10.'], ['Dữ liệu cần', 'Số người từng bước trong GA4 và số đơn trong kho. Không cần dữ liệu cá nhân của khách.']]},
    // the four questions: [question, the decision it goes with ('' = none yet), the data it needs, the data exists (1/0), keeper, the corner of the board, tone]; 3 of 4 have a decision, 2 of 4 have data, 4 of 4 have a keeper
    qs: [['Khách rời ở bước nào?', 'Chọn trang sửa', 'GA4, kho', 1, 'M', 'Làm trước', 'g'], ['Đơn nào từ Zalo?', 'Chia việc nhắn', 'Chưa có cột nguồn', 0, 'H', 'Chuẩn bị dữ liệu', 'b'], ['Sản phẩm nào sắp hết?', 'Chọn hàng nhập', 'Bảng tồn kho', 1, 'L', 'Làm nếu rảnh', 'y'], ['Mua lại sau bao lâu?', '', 'Chưa có mã khách', 0, 'M', 'Để sau', 'o']],
    // the twelve systems named by what they do: [system, what it holds, personal data noted (Có / Không / '' = not noted yet), keeper ('' = nobody), last reviewed ('' = not yet)]; 9 of 12 have a keeper, 8 of 12 have the personal data noted (4 Có), 3 of 12 were reviewed on 05/10
    inv: [['Website bán hàng', 'Đơn, giỏ hàng', 'Có', 'L', '05/10'], ['Trang tính đơn', 'Đơn đã chốt', 'Có', 'L', ''], ['Bảng tồn kho', 'Số hàng trong kho', 'Không', 'L', ''], ['Zalo OA', 'Tin nhắn khách', 'Có', 'H', '05/10'], ['Tài khoản quảng cáo', 'Chi phí, lượt bấm', 'Không', 'M', '05/10'], ['Công cụ gửi email', 'Danh sách nhận tin', 'Có', '', ''],
      ['Kho ảnh sản phẩm', 'Ảnh, mô tả', 'Không', '', ''], ['Lịch đăng bài', 'Lịch bài, nội dung', 'Không', '', ''], ['Công cụ đo website', 'Lượt truy cập', '', 'L', ''], ['Trang Facebook', 'Bài đăng, tin nhắn', '', 'M', ''], ['Máy tính tiền', 'Hóa đơn bán lẻ', '', 'H', ''], ['Thư mục chứng từ', 'Hóa đơn, hợp đồng', '', 'H', '']],
    // the card of one system: the title, who wrote it, who approved it, [label, text]; only the names of the columns, never real data
    sys: {title: 'Thẻ hệ thống: trang tính đơn', by: 'M', ok: 'H', rows: [['Chứa gì', 'Đơn đã chốt trong ba tháng: ngày, mã đơn, sản phẩm, tỉnh thành.'], ['Dữ liệu cá nhân', 'Có tên và số điện thoại khách ở hai cột. Thẻ này chỉ ghi tên cột, không ghi dữ liệu thật.'], ['Người giữ', 'Anh Long giữ. Đổi người giữ thì ghi ngày đổi.']]},
    // how an order travels: [system, icon, how it gets there, tone (ok / warn)], and the system that feeds the sheet by hand
    flow: [['Website bán hàng', 'home', 'Đơn tự ghi', 'ok'], ['Trang tính đơn', 'list', 'Nhập tay từ Zalo', 'warn'], ['Bảng tồn kho', 'box', 'Trừ kho bằng tay', 'warn'], ['Tin xác nhận', 'mail', 'Chưa có', 'warn']],
    feed: ['Zalo OA', 'chat', 'Nhập tay'],
    // the links: [from, to, how, keeper ('' = nobody yet), hours of typing by hand per week]; 2 of 4 have a keeper; 5 systems are on the map (of 12)
    links: [['Website', 'Trang tính đơn', 'Tự động', 'L', '0 giờ'], ['Zalo OA', 'Trang tính đơn', 'Nhập tay', 'H', 'Chưa đo'], ['Trang tính đơn', 'Bảng tồn kho', 'Nhập tay', '', 'Chưa đo'], ['Trang tính đơn', 'Tin xác nhận', 'Chưa có', '', 'Chưa có']],
    mapped: 5,
    // the options: [option, the questions it answers, hours per week, keeper ('' = nobody yet), effort dots of 5, what the effort means]; 2 of 3 have a keeper and hours
    opts: [['Thêm cột nguồn', 'Câu 2', '1 giờ', 'L', 1, 'Vẫn nhập tay một lần'], ['Một form đơn chung', 'Câu 2, 3', '2 giờ', 'L', 3, 'Một chỗ nhập, ghi vào trang tính'], ['Nối tự động', 'Câu 2, 3', 'Chưa rõ', '', 5, 'Cần người viết và người giữ phần nối']],
    need: 'Đơn từ Zalo không nhập hai lần',
    // the card of the decision: the title, who wrote it, who approved it, [label, text]
    decide: {title: 'Thẻ quyết định: đơn từ Zalo không nhập hai lần', by: 'M', ok: 'H', rows: [['Chọn', 'Thêm cột nguồn trước, đếm một tuần, rồi mới bàn một form đơn chung.'], ['Ai quyết', 'Chị Hạnh quyết. Anh Long góp ý kỹ thuật, bạn Mai góp ý cách đọc số.'], ['Xem lại', 'Họp ngắn thứ Hai 26/10. Chưa đủ số thì giữ nguyên.']]},
    // safety of the four systems that hold customer data: [system, people who can open it, two-step sign-in, last reviewed]; 2 of 4 reviewed, one has no two-step sign-in
    safe: [['Website bán hàng', '3 người', 'Đã bật', '05/10'], ['Zalo OA', '2 người', 'Đã bật', '05/10'], ['Trang tính đơn', '5 người', 'Chưa bật', 'Chưa rà'], ['Công cụ gửi email', 'Chưa rõ', 'Chưa rõ', 'Chưa rà']],
    // three questions to every supplier (called only A, B, C): who wrote them, who approved them, [topic, question]
    vq: {by: 'M', ok: ['L', 'H'], qs: [['Dữ liệu của shop', 'Xuất toàn bộ dữ liệu ra tệp được không, và theo định dạng nào?'], ['Khi dừng dùng', 'Dừng dùng thì dữ liệu còn ở lại bao lâu, và xóa bằng cách nào?'], ['Cách nối', 'Có tài liệu mô tả cách nối với hệ thống khác không, ví dụ theo chuẩn OpenAPI?']]},
    // the answers: [topic, A, B, C]; 3 of 3 answered, 1 of 3 answered everything (B), 2 of 3 put it in writing
    va: {cols: ['Nhà A', 'Nhà B', 'Nhà C'], rows: [['Xuất dữ liệu', 'Có', 'Có', 'Chưa rõ'], ['Tài liệu nối', 'Có', 'Không', 'Có'], ['Xóa khi dừng', 'Chưa rõ', 'Có', 'Chưa rõ'], ['Văn bản', 'Có', 'Có', 'Chưa']]}
  },
  ov: {
    // the group overview (Tư vấn chiến lược): the three situations [what the owner says, the services that answer], the eleven services in four groups of work (number = order on the group page)
    sit: [['Mỗi kênh nói một kiểu', 'Digital Strategy · Marketing Strategy'], ['Nhiều bảng số, chưa rõ ai giữ', 'Tư vấn dữ liệu & công nghệ · Xây dựng hệ thống Marketing'], ['Khách vào nhiều, ít người mua', 'Marketing Funnel · Customer Journey']],
    // what four channels say in the same week (the first situation): [channel, what it says]
    say: [['Website', 'Giảm giá cuối tháng'], ['Zalo OA', 'Mùi mới về'], ['Facebook', 'Quà tặng mùa lễ'], ['Quảng cáo', 'Giao hàng nhanh']],
    stages: [
      ['Chọn hướng đi cho marketing', [['01', 'Marketing Strategy', 'Khách hàng, thông điệp, vai trò từng kênh.'], ['02', 'Growth Strategy', 'Điểm nghẽn tăng trưởng và thử nghiệm có tiêu chí dừng.'], ['03', 'Digital Strategy', 'Vai trò từng kênh số và cách nối với nhau.']]],
      ['Số hóa, hệ thống và công nghệ', [['04', 'Digital Transformation', 'Mức sẵn sàng và thứ tự số hóa.'], ['05', 'Xây dựng hệ thống Marketing', 'Vai trò, quy trình, công cụ, dữ liệu.'], ['06', 'Tư vấn dữ liệu & công nghệ', 'Kiểm kê dữ liệu, hệ thống, cách nối.']]],
      ['Thương hiệu và khách hàng', [['07', 'Brand Strategy', 'Định vị, khác biệt, nguyên tắc thể hiện.'], ['08', 'Customer Journey', 'Vẽ hành trình khách và điểm nghẽn.'], ['09', 'Marketing Funnel', 'Chia phễu, chọn chỉ số từng bước.']]],
      ['Vận hành và đồng hành', [['10', 'Tối ưu vận hành', 'Quy trình, điểm nghẽn, người chịu trách nhiệm.'], ['11', 'Tư vấn tăng trưởng', 'Đồng hành theo nhịp tuần, tháng.']]]
    ]
  }
  // @st-more
};
