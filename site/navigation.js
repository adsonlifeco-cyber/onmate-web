// Adapter for the existing JS-only menu video player. Rust selects the group and item.
import {offeredServices} from './navigation-data.js';

let pending;
export function menuDemo(groupIndex, childIndex) {
  const host = document.querySelector('#category-detail .menu-demo');
  clearTimeout(pending);
  if (!host || groupIndex === undefined) {
    host?._md?.stop();
    return;
  }
  const group = offeredServices[groupIndex];
  const child = group.children[childIndex];
  pending = setTimeout(async () => {
    try {
      const {mountDemo} = await import('./menu-demo.js?v=2');
      const active = host.parentElement.querySelector('[data-category]:not([hidden]) li.is-demo a');
      if (active?.getAttribute('href') !== child.href) return;
      if (!host._md) mountDemo(host);
      host._md.show(group, child);
    } catch {
      // Service links remain available if the optional preview failed to load.
    }
  }, 110);
}
