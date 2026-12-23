// Each family opens with its own plate. Sibling services have distinct subjects.
const collections = {
  'quang-cao-da-kenh': {
    cover: 'swarm',
    'google-ads': 'compass',
    'facebook-ads': 'voices',
    'instagram-ads': 'iris',
    'tiktok-ads': 'hummingbird',
    'youtube-ads': 'ribbon',
    'zalo-ads': 'connect',
    'chatgpt-ads': 'synapse',
    remarketing: 'core',
    'performance-marketing': 'prism',
    'toi-uu-chuyen-doi-quang-cao': 'lens'
  },
  'thuong-mai-dien-tu': {
    cover: 'sail',
    shopee: 'parcel',
    'tiktok-shop': 'ribbon',
    'website-ban-hang': 'layers',
    'thiet-lap-gian-hang': 'compass',
    'toi-uu-san-pham': 'lens',
    'quang-cao-san': 'swarm',
    'van-hanh-gian-hang': 'hourglass',
    'content-thuong-mai-dien-tu': 'quill'
  },
  'website-landing-page': {
    cover: 'layers',
    'website-doanh-nghiep': 'bridge',
    'website-ban-hang': 'parcel',
    'landing-page': 'flight',
    wordpress: 'quill',
    'website-theo-yeu-cau': 'nautilus',
    'ui-ux': 'iris',
    'cro-toi-uu-chuyen-doi': 'prism',
    'bao-tri-website': 'hourglass',
    'toi-uu-toc-do': 'hummingbird',
    'tich-hop-he-thong': 'connect'
  },
  'social-media': {
    cover: 'hummingbird',
    'quan-tri-fanpage': 'voices',
    'facebook-content': 'quill',
    'tiktok-content': 'swarm',
    'content-plan': 'compass',
    'thiet-ke-social-media': 'layers',
    reels: 'ribbon',
    'short-video': 'iris',
    'community-management': 'connect',
    'lich-dang-noi-dung': 'hourglass',
    'xay-dung-kenh-social-media': 'tree'
  },
  'ai-tu-dong-hoa': {
    cover: 'synapse',
    'ai-agent': 'iris',
    'ai-chatbot': 'voices',
    'ai-sales': 'parcel',
    'ai-customer-care': 'connect',
    'ai-content': 'quill',
    'ai-marketing': 'swarm',
    'marketing-automation': 'flight',
    'workflow-automation': 'core',
    'crm-automation': 'bridge',
    'api-integration': 'layers',
    'tu-dong-hoa-bao-cao': 'prism',
    'ai-agent-noi-bo-doanh-nghiep': 'nautilus'
  },
  'du-lieu-phan-tich': {
    cover: 'prism',
    ga4: 'lens',
    'google-tag-manager': 'layers',
    'conversion-tracking': 'compass',
    'server-side-tracking': 'core',
    'ads-tracking': 'swarm',
    'looker-studio': 'iris',
    dashboard: 'nautilus',
    crm: 'connect',
    'ads-reporting': 'quill',
    'data-integration': 'bridge',
    'phan-tich-hanh-vi-khach-hang': 'synapse',
    'bao-cao-tu-dong': 'hourglass'
  },
  seo: {
    cover: 'tree',
    'seo-tong-the': 'compass',
    'seo-tu-khoa': 'lens',
    'technical-seo': 'core',
    'content-seo': 'quill',
    'local-seo': 'crane',
    'entity-seo': 'synapse',
    'seo-audit': 'iris',
    'keyword-research': 'prism',
    'seo-onpage': 'layers',
    'seo-offpage': 'swarm',
    backlink: 'bridge',
    'seo-website': 'nautilus',
    'seo-thuong-mai-dien-tu': 'sail'
  },
  'tu-van-chien-luoc': {
    cover: 'compass',
    'marketing-strategy': 'swarm',
    'growth-strategy': 'tree',
    'digital-strategy': 'sail',
    'digital-transformation': 'bridge',
    'brand-strategy': 'iris',
    'xay-dung-he-thong-marketing': 'layers',
    'tu-van-tang-truong': 'flight',
    'toi-uu-van-hanh': 'hourglass',
    'customer-journey': 'connect',
    'marketing-funnel': 'nautilus',
    'tu-van-du-lieu-cong-nghe': 'prism'
  },
  'crm-quan-ly-khach-hang': {
    cover: 'bridge',
    'tu-van-chon-crm': 'compass',
    'trien-khai-crm': 'layers',
    bitrix24: 'core',
    hubspot: 'synapse',
    'lead-pipeline': 'tree',
    'ket-noi-kenh-vao-crm': 'connect',
    'cham-soc-khach-hang-tren-crm': 'voices',
    'bao-cao-dashboard-crm': 'prism',
    'chuyen-du-lieu-sang-crm': 'sail'
  }
};

const chapterPlates = {
  'google-ads': ['flight', 'hourglass'],
  'facebook-ads': ['compass', 'prism'],
  'tiktok-ads': ['ribbon', 'lens'],
  'zalo-ads': ['voices', 'core'],
  'chatgpt-ads': ['iris', 'nautilus'],
  'seo-tong-the': ['layers', 'tree']
};

export function servicePlate(file) {
  const [, group, service, chapter] = file.split('/');
  const collection = collections[group];
  const pair = chapterPlates[service];
  if (pair && chapter && chapter !== 'index.html') {
    return pair[chapter.startsWith('chon-') ? 0 : 1];
  }
  return collection?.[service] ?? collection?.cover ?? 'core';
}
