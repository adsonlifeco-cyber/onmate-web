import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {DomUtils, parseDocument} from 'htmlparser2';
import {diagnosticIndex} from '../tools/service-guide.mjs';

function firstExample(route) {
  const html = readFileSync(new URL('../site/dich-vu/' + route + '/index.html', import.meta.url), 'utf8');
  return firstRow(html);
}

function firstRow(html) {
  const document = parseDocument(html, {withStartIndices: true, withEndIndices: true});
  const list = DomUtils.findOne(node => node.attribs.class === 'diag-list', document.children);
  const output = parseDocument(diagnosticIndex(list, html));
  return DomUtils.findOne(node => node.name === 'details', output.children);
}

test('Google Ads keeps all sample metrics in a disclosure and its remedy in the summary', () => {
  const row = firstExample('quang-cao-da-kenh/google-ads');
  const summary = DomUtils.findOne(node => node.name === 'summary', row.children);
  assert.match(DomUtils.textContent(summary), /trước khi tăng giá thầu/);
  assert.doesNotMatch(DomUtils.textContent(summary), /1\.240/);
  const values = DomUtils.findAll(node => node.name === 'dd', row.children);
  assert.deepEqual(values.map(node => DomUtils.textContent(node)), ['1.240', '6,8%', '4']);
});

test('a qualitative example leads with the remedy and retains the observed symptom', () => {
  const row = firstRow(`
    <div class="diag-list"><div class="diag-row">
      <div class="diag-report"><div class="v-report-top"><b>Tên đặt theo ý riêng</b></div>
        <table><tbody>
          <tr><td>Hiện tượng</td><td>Click_Zalo, click-zalo và zalo click</td></tr>
          <tr><td>Nguyên nhân</td><td>Chưa có quy tắc viết tên</td></tr>
          <tr><td>Việc cần làm</td><td>Chọn một quy tắc: viết thường, nối bằng dấu gạch dưới</td></tr>
        </tbody></table>
      </div>
      <div class="diag-check"><p>Mỗi người một kiểu viết.</p></div>
    </div></div>`);
  const summary = DomUtils.findOne(node => node.name === 'summary', row.children);
  assert.match(DomUtils.textContent(summary), /Chọn một quy tắc/);
  assert.doesNotMatch(DomUtils.textContent(summary), /Mỗi người một kiểu viết/);
  assert.match(DomUtils.textContent(row), /Mỗi người một kiểu viết/);
});
