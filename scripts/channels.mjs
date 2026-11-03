// Contact channels of ONMATE, shared by /lien-he/, the article template and the consult form of every service page.
// Data only: a channel with href = null is shown as "Đang cập nhật" and is not a link.
// Add a fanpage / Zalo here and every page picks it up on the next build.
//   fanpage   — facebook.com/Onlifeco was supplied by the owner.
//   messenger — m.me/Onlifeco is derived from that page name: confirm it before relying on it.
//   zalo      — zalo.me/0977020305 was supplied by the owner.
// Rebuild the floating actions with scripts/build-contact-dock.mjs after changing links.
export const channels = [
  { id: 'fanpage', kind: 'Fanpage', name: 'ONMATE', handle: 'Cập nhật từ ONMATE', href: 'https://www.facebook.com/Onlifeco/', cta: 'Mở fanpage' },
  { id: 'messenger', kind: 'Messenger', name: 'ONMATE', handle: 'Trò chuyện cùng ONMATE', href: 'https://m.me/Onlifeco', cta: 'Mở Messenger' },
  { id: 'zalo', kind: 'Zalo', name: 'ONMATE', handle: 'Nhắn tin cùng ONMATE', href: 'https://zalo.me/0977020305', cta: 'Mở Zalo' }
];

// Full-color platform marks for the contact cards; compact actions use the glyphs below.
export const channelCardIcon = {
  fanpage: '/assets/channels/facebook.svg',
  messenger: '/assets/channels/messenger.svg',
  zalo: '/assets/channels/zalo.svg'
};

// Brand glyphs, 24×24, drawn with currentColor (no external assets).
export const channelGlyph = {
  fanpage: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.6-1.5h1.5V4.3c-.3 0-1.2-.1-2.2-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.9v3h2.6V21z"/></svg>',
  messenger: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2.5C6.7 2.5 2.5 6.5 2.5 11.5c0 2.8 1.3 5.2 3.4 6.8V21l3.1-1.7c.9.2 1.9.4 3 .4 5.3 0 9.5-4 9.5-9s-4.2-8.2-9.5-8.2zm1 10.9-2.4-2.5-4.6 2.5 5.1-5.4 2.5 2.5 4.5-2.5z"/></svg>',
  zalo: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 3C6.9 3 3 6.4 3 10.8c0 2.5 1.2 4.6 3.1 6L5.5 20.5l3.6-1.9c.9.2 1.9.4 2.9.4 5.1 0 9-3.4 9-7.7S17.100 3 12 3z"/><path d="M8.600 8.700h5.300l-5.300 5.600h5.600" fill="none" stroke="var(--lf-ink,#07111f)" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};
