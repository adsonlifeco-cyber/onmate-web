import {test} from 'node:test';
import assert from 'node:assert/strict';
import {parseDocument, DomUtils} from 'htmlparser2';
import {applyIdentity} from '../tools/identity.mjs';

function render(markup) {
  return parseDocument(applyIdentity('<html><head></head><body><main>' + markup + '</main></body></html>', 'dich-vu/sample/index.html'));
}
const first = (root, name) => DomUtils.findOne(node => node.name === name, root.children);

test('a compact campaign introduction keeps the original source, accessible copy and inline entities', () => {
  const root = render('<div class="panel-banner"><span class="kicker">Ví dụ</span><h3>A &amp; B — Công việc</h3><p class="lead">Điều kiện áp dụng.</p><p class="sources"><span>Nguồn</span><a href="/tai-lieu/">Tài liệu</a></p></div>');
  assert.equal(DomUtils.textContent(first(root,'h3')), 'A & B');
  assert.equal(DomUtils.textContent(first(root,'p')), 'Công việc');
  const more = first(root,'details');
  assert.match(DomUtils.textContent(more), /Điều kiện áp dụng/);
  assert.equal(first(more,'a').attribs.href, '/tai-lieu/');
  assert.equal(DomUtils.findAll(node => node.name === 'a', root.children).length, 1);
});

test('only optional lead fields go inside the disclosure', () => {
  const form = required => '<form data-lead-form><input name="phone" required><div class="lf-wide"><textarea name="topic"></textarea></div><fieldset><input name="budget"' + required + '></fieldset><button>Gửi</button></form>';
  const root = render(form(''));
  const more = first(root,'details');
  assert.equal(first(more,'textarea').attribs.name, 'topic');
  assert.equal(first(more,'input').attribs.name, 'budget');
  assert(!first(more,'button'));
  assert(!first(render(form(' required')),'details'));
});
