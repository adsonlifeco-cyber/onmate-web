import {DomUtils} from 'htmlparser2';

const byClass = (root, name) => DomUtils.findOne(node => node.attribs.class?.split(/\s+/).includes(name), root.children);
const range = node => [node.startIndex, node.endIndex + 1];
const contents = (html, node) => html.slice(...range(node));
export function layoutEdits(main, file, html) {
  if (file === 'du-an/index.html') {
    const wall = byClass(main, 'pj-wall');
    const toggle = byClass(main, 'mq-toggle');
    const count = byClass(main, 'pj-count');
    if (!wall || !toggle || !count) return [];
    const proof = '<div class="portfolio-proof">' + contents(html, count) + contents(html, wall) + contents(html, toggle) + '</div>';
    return [[...range(wall), ''], [...range(toggle), ''], [...range(count), proof]];
  }
  return [];
}
