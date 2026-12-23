// Non-interactive product previews. Timeline drives the same state on play, pause and seek.
import {h} from './film-kit.js';

const stills = ['sofa', 'classroom', 'cake', 'reception', 'analyst', 'technician', 'wedding', 'adviser', 'fabric'];

function photo(name) {
  const index = stills.indexOf(name);
  if (index < 0) return null;
  const tile = h('span', 'story-tile');
  tile.style.backgroundPosition = (index % 3) * 50 + '% ' + Math.floor(index / 3) * 50 + '%';
  return h('div', 'demo-photo', tile);
}

function browser(screen, body) {
  const toolbar = h('div', 'demo-browser', [
    h('i', 'demo-dots'), h('span', '', screen.address), h('i', 'demo-tab')
  ]);
  return h('div', 'demo-window', [toolbar, body]);
}

function website(s) {
  const menu = h('div', 'demo-menu', [h('b', '', s.brand), ...s.links.map(link => h('span', '', link))]);
  const banner = h('div', 'demo-hero', [
    h('div', '', [h('strong', '', s.title), h('span', '', s.info), h('b', 'demo-button', s.action)]),
    photo(s.photo)
  ]);
  return browser(s, h('div', 'demo-website', [menu, banner,
    h('div', 'demo-footer', [h('b', '', s.section), h('span', '', s.more)])
  ]));
}

function landing(s) {
  const banner = h('div', 'demo-form-hero', [
    photo(s.photo), h('div', '', [h('span', '', s.brand), h('strong', '', s.title)])
  ]);
  const fields = s.fields.map(([label, value], i) => h('div', 'demo-field' + (s.focus === i ? ' chosen' : ''),
    [h('span', '', label), h('b', '', value)]));
  return browser(s, h('div', 'demo-form', [
    banner, ...fields, h('div', 'demo-submit', [h('span', '', s.input), h('b', 'demo-button', s.action)])
  ]));
}

function product(s) {
  const cover = s.photo ? photo(s.photo) : h('div', 'demo-book', [
    h('small', '', 'Lumen English'), h('strong', '', 'Speak up.'), h('b', '', 'A2')
  ]);
  return browser(s, h('div', 'demo-shop', [
    h('div', 'demo-menu', [h('b', '', s.brand), h('span', '', 'Giỏ hàng (0)')]),
    h('div', 'demo-product', [cover, h('div', '', [
      h('strong', '', s.title), h('span', '', s.info), h('b', 'demo-price', s.price), h('b', 'demo-button', s.action)
    ])])
  ]));
}

function search(s) {
  const result = row => h('div', 'demo-result', [
    h('small', '', row.source), h('strong', '', row.title), h('span', '', row.info)
  ]);
  return browser(s, h('div', 'demo-search', [
    h('div', 'demo-query', [h('i'), s.query]),
    ...s.results.map(result)
  ]));
}

function post(s) {
  const profile = h('div', 'demo-profile', [
    h('i', '', s.brand[0]), h('div', '', [h('b', '', s.brand), h('small', '', s.network)])
  ]);
  const image = photo(s.photo);
  if (s.video) image.append(h('i', 'demo-play'), h('span', 'demo-length', s.video));
  return h('div', 'demo-post', [profile, image,
    h('div', 'demo-footer', [h('b', '', s.title), h('span', 'demo-button', s.action)])
  ]);
}

function dialog(s) {
  return h('div', 'demo-chat', [
    h('div', 'demo-profile', [photo(s.photo), h('div', '', [h('b', '', s.title), h('small', '', s.source)])]),
    h('div', 'demo-thread', s.messages.map((message, i) =>
      h('div', i % 2 ? 'outgoing' : 'incoming', message))),
    h('div', 'demo-composer', [s.status, h('i')])
  ]);
}

function report(s) {
  const rows = s.rows.map(([label, value, percent]) => {
    const bar = h('i', 'demo-bar');
    bar.style.width = percent + '%';
    return h('div', 'demo-row', [h('div', '', [label, h('b', '', value)]), h('div', 'demo-track', bar)]);
  });
  return h('div', 'demo-report', [
    h('div', 'demo-context', s.source), h('strong', '', s.title),
    ...rows, h('small', '', s.note)
  ]);
}

function record(s) {
  const profile = h('div', 'demo-profile', [
    s.photo ? photo(s.photo) : h('i', '', s.title[0]),
    h('div', '', [h('b', '', s.title), h('small', '', s.source)])
  ]);
  return h('div', 'demo-record', [
    profile, ...s.rows.map(([label, value]) => h('div', 'demo-row', [h('span', '', label), h('b', '', value)])),
    h('div', 'demo-status', s.note)
  ]);
}

function schedule(s) {
  return h('div', 'demo-schedule', [
    h('div', 'demo-context', s.source), h('strong', '', s.title),
    ...s.rows.map(([day, title, owner]) => h('div', 'demo-row', [
      h('b', '', day), h('span', '', title), h('small', '', owner)
    ]))
  ]);
}

function compare(s) {
  const row = (values, cls) => h('div', cls, values.map(value => h('span', '', value)));
  return h('div', 'demo-table', [
    h('div', 'demo-context', s.source), h('strong', '', s.title),
    row(s.columns, 'demo-th'), ...s.rows.map(values => row(values, 'demo-row'))
  ]);
}

function receipt(s) {
  return browser(s, h('div', 'demo-receipt', [
    h('i'), h('strong', '', s.title), h('span', '', s.info), h('b', '', s.note)
  ]));
}

const renderers = {website, landing, product, search, post, dialog, report, record, schedule, compare, receipt};

function cue(node, points, index, timeline) {
  timeline.on(node, points[index].at, 'current');
  if (points[index + 1]) timeline.on(node, points[index + 1].at, 'past');
}

export function serviceExample(scene, timeline) {
  const preview = h('div', 'story-demo', null, {'aria-hidden': 'true'});
  if (scene.screen) {
    // A continuous report keeps its other rows in view while the narration moves down it.
    const screen = renderers[scene.screen.kind](scene.screen);
    screen.querySelectorAll('.demo-row').forEach((row, index) => cue(row, scene.points, index, timeline));
    preview.append(screen);
  } else {
    scene.points.forEach(({screen}, index) => {
      const shot = h('div', 'demo-shot', renderers[screen.kind](screen));
      cue(shot, scene.points, index, timeline);
      const start = scene.points[index].at;
      const end = scene.points[index + 1]?.at ?? scene.d;
      const replies = shot.querySelectorAll('.demo-thread > :not(:first-child)');
      replies.forEach((reply, i) => {
        const delay = Math.min(2.2, (end - start) / (replies.length + 1));
        timeline.on(reply, start + delay * (i + 1), 'arrived');
      });
      preview.append(shot);
    });
  }
  return preview;
}
