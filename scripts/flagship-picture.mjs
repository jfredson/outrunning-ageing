// Draws the year-end picture "The race against ageing": every treatment on the site as a runner on
// an eight-lane track, one lane for each kind of ageing damage, placed at the stage its record gives.
//   node scripts/flagship-picture.mjs        writes site/public/news/2026-12-22-the-race-against-ageing-at-the-end-of-2026.png (2160 by 2700)
//   node scripts/flagship-picture.mjs --table        prints the same information as the news post's table, and draws nothing
// Read from the records: the lanes and their order (data/branches.toml), each treatment's lane, stage and the
// date it reached that stage (data/leaves/), and every count. Written here by hand: the short names, and the
// two panels' lines, whose sources are in docs/drafts/flagship-picture-2026-12-23.md. The script stops if a
// treatment has no short name, if a label is too wide for its place, or if the 2026 panel and the records disagree.
// Needs `sharp` and `smol-toml`, which Astro installs in site/node_modules (run `npm ci` in site/ first).
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { readFileSync, readdirSync } from 'node:fs';
const require = createRequire(new URL('../site/', import.meta.url));
const sharp = require('sharp');
const { parse } = await import(new URL('../site/node_modules/smol-toml/dist/index.js', import.meta.url));

const root = new URL('../', import.meta.url);
const toml = (p) => parse(readFileSync(new URL(p, root), 'utf8'));
const branches = toml('data/branches.toml').branch.sort((a, b) => a.order - b.order);
const leaves = readdirSync(new URL('data/leaves/', root)).filter((f) => f.endsWith('.toml')).map((f) => toml(`data/leaves/${f}`)).filter((l) => !l.example);

const NAMES = {
  'clearing-aged-cells-makes-old-animals-live-longer': 'Cell clearing, for lifespan',
  'aged-cell-clearing-drug-relieves-knee-arthritis': 'Cell clearing, for knees',
  'immune-cells-engineered-to-kill-aged-cells': 'Engineered immune cells',
  'drug-clears-aged-cells-from-a-person': 'Drugs that clear old cells',
  'aged-cell-clearing-drug-beats-a-sham-in-a-controlled-trial': 'Cell clearing, eye or liver',
  'gene-therapy-lengthens-chromosome-ends-in-an-old-animal': 'Chromosome-tip gene',
  'premature-ageing-mutation-corrected-in-a-living-animal': 'Early-ageing gene repair',
  'a-drug-lengthens-chromosome-ends-in-a-person': 'Chromosome-tip drug',
  'a-gene-is-edited-inside-a-persons-body': 'Gene editing in the body',
  'a-cocktail-of-ordinary-drugs-resets-cell-age': 'Drug mix that|resets cells',
  'partially-resetting-cells-reverses-ageing-in-an-animal': 'Partial cell resetting',
  'a-cells-settings-are-rewritten-at-one-gene-in-a-person': 'One gene switched off',
  'a-person-receives-cell-resetting-genes-in-a-trial': 'Cell-resetting genes',
  'a-persons-biological-age-reading-falls-after-treatment': 'Age clock turned back',
  'drug-boosts-the-cells-recycling-of-worn-parts': 'Cell-recycling drug',
  'eye-drops-dissolve-the-clouded-protein-of-a-cataract': 'Cataract eye drops',
  'drug-breaks-the-sugar-cross-links-that-stiffen-old-tissue': 'Artery-softening drug',
  'antibody-clears-amyloid-from-the-brain-and-slows-decline': 'Alzheimer’s antibody',
  'drug-stops-a-misfolded-protein-piling-up-in-the-heart': 'Heart-protein pill',
  'a-drug-is-approved-to-make-dogs-live-longer': 'Lifespan drug|for dogs',
  'a-drug-adds-healthy-years-to-a-life': 'Lifespan drug for people',
  'metformin-delays-age-related-disease-in-people-without-diabetes': 'Metformin, for ageing',
  'rapamycin-improves-an-age-related-measure-in-older-people': 'Rapamycin-type drugs',
  'an-nad-raising-supplement-improves-a-function-in-a-controlled-trial': 'NAD-raising supplements',
  'mitochondria-are-transplanted-into-a-person': 'Mitochondria transplant',
  'a-drug-renews-the-cells-power-plants-and-improves-muscle-in-older-people': 'Urolithin A, for muscle',
  'a-weight-loss-drug-is-approved-to-prevent-heart-attacks-and-strokes': 'Wegovy, for hearts',
  'a-human-organ-is-grown-inside-an-animal': 'Human organ|grown in a pig',
  'an-old-animals-blood-stem-cells-are-rejuvenated': 'Renewed marrow cells',
  'organ-from-a-gene-edited-pig-keeps-a-person-alive': 'Gene-edited pig organs',
  'cells-grown-from-stem-cells-restore-a-lost-organ-function': 'Lab-grown insulin cells',
  'lab-grown-organ-works-in-a-person-for-a-year': 'Lab-grown bladder',
  'heart-muscle-grown-from-stem-cells-is-grafted-onto-a-failing-heart': 'Heart-muscle sheets',
  'a-persons-own-cells-are-grown-to-rebuild-a-worn-joint-surface': 'Regrown cartilage',
  'blocking-one-messenger-protein-makes-old-animals-live-longer': 'Blocking interleukin-11',
  'young-blood-rejuvenates-an-old-animal': 'Young blood',
  'young-gut-microbes-rejuvenate-an-old-animal': 'Young gut microbes',
  'replacing-a-persons-plasma-slows-an-age-related-disease': 'Plasma exchange',
  'an-anti-inflammatory-drug-is-approved-to-prevent-heart-attacks': 'Colchicine, for hearts',
  'a-regulator-recognises-ageing-as-a-condition-a-drug-can-treat': 'Ageing named|as treatable',
  'a-regulator-accepts-a-marker-of-ageing-as-proof-a-treatment-worked': 'Ageing marker|taken as proof',
  'a-blood-test-predicts-a-persons-death-and-disease-better-than-their-age': 'Age clock from blood',
  'an-age-for-each-organ-is-read-from-blood-proteins': 'An age for each organ',
  'a-blood-count-of-mitochondrial-dna-predicts-death-and-disease': 'Mitochondrial DNA count',
  'a-treatment-slows-a-biological-age-clock-in-a-controlled-trial': 'Slowing an age clock',
};
// The treatments that reached the stage they are at in 2026, by the date on each record.
const MOVED = [
  ['heart-muscle-grown-from-stem-cells-is-grafted-onto-a-failing-heart', 'Approved in Japan, on conditions, in March'],
  ['a-treatment-slows-a-biological-age-clock-in-a-controlled-trial', 'Slightly slower on a daily multivitamin, March'],
  ['replacing-a-persons-plasma-slows-an-age-related-disease', 'Routine care at one Barcelona center, reported in April'],
  ['a-person-receives-cell-resetting-genes-in-a-trial', 'First person dosed in an eye trial, reported in June'],
];
const NEXT = [
  ['A trial against ageing itself', 'Two approved drugs, 1,200 people, from January'],
  ['Pig kidneys', 'A 33-patient trial, from early 2027'],
  ['Cell-resetting genes', 'Main safety data due to be in by May'],
  ['Ziltivekimab, for hearts', 'Anti-inflammatory drug, results by midyear'],
];

if (process.argv.includes('--table')) {
  const stages = [['in-wide-use', 'In wide use'], ['in-clinical-use', 'In use with patients'], ['first-human', 'Tried in people'], ['shown-in-animals', 'Shown in animals'], ['idea-only', 'Idea only']];
  console.log('| Lane | Where each one is |\n|---|---|');
  for (const b of branches) console.log(`| [${b.name}](/branches/${b.key}/) | ${stages.map(([k, t]) => [t, leaves.filter((l) => l.branch === b.key && l.stage === k).map((l) => `[${(NAMES[l.id] ?? l.name).replace('|', ' ')}](/leaves/${l.id}/)`)]).filter((x) => x[1].length).map(([t, x]) => `**${t}:** ${x.join(', ')}`).join('<br>')} |`);
  process.exit(0);
}
const W = 1080, H = 1350;
const C = { bg: '#f3eee3', text: '#1c1a16', soft: '#3a362f', muted: '#6e675b', accent: '#2b5c8a', lane: '#2f628f', lane2: '#295781', dark: '#1d4266', paper: '#faf6ed', pale: '#c9dcec', line: 'rgba(28,26,22,0.24)' };
const SANS = "'Helvetica Neue', Helvetica, Arial, sans-serif", MONO = "Menlo, 'SF Mono', Consolas, monospace";
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const f1 = (v) => (+v).toFixed(1);
const T = (x, y, s, { size = 16, fill = C.soft, w = 400, a = 'start', font = SANS, ls = 0 } = {}) =>
  `<text x="${f1(x)}" y="${f1(y)}" font-family="${font}" font-size="${size}" font-weight="${w}" text-anchor="${a}" letter-spacing="${ls}" fill="${fill}">${esc(s)}</text>`;
const measure = async (s, size, w) => { const m = await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1400" height="80"><rect width="1400" height="80" fill="#fff"/>${T(10, 50, s, { size, w, fill: '#000' })}</svg>`)).trim().toBuffer({ resolveWithObject: true }); return m.info.width; };

// A small running figure, facing right, about 20 units tall, centered on x, y.
const runner = (x, y, col) => `<g transform="translate(${f1(x)} ${f1(y)})" stroke="${col}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" fill="none"><circle cx="3.6" cy="-7.4" r="2.5" fill="${col}" stroke="none"/><path d="M1.8 -3.8 L-0.6 2.2"/><path d="M1.8 -3.4 L5 -0.6 L8 -2.2"/><path d="M1.4 -3.6 L-3.4 -3.6 L-5.2 -0.2"/><path d="M-0.6 2.2 L3.8 4 L2.6 9"/><path d="M-0.6 2.2 L-3.2 6 L-8 6"/></g>`;

const STAGES = [
  { key: 'idea-only', x: 136, label: ['Idea only'] },
  { key: 'shown-in-animals', x: 288, label: ['Shown in', 'animals'] },
  { key: 'first-human', x: 516, label: ['Tried in', 'people'] },
  { key: 'in-clinical-use', x: 752, label: ['In use with', 'patients'] },
  { key: 'in-wide-use', x: 972, label: ['In wide', 'use'] },
];
const TOP = 272, LANE = 98, BOT = TOP + LANE * 8;
const LANE_LABEL = { 'worn-out-cells': ['Worn-out', 'cells'], 'damaged-dna': ['Damaged', 'DNA'], 'cell-settings': ['The cell’s', 'settings'], 'broken-proteins': ['Broken', 'proteins', 'and waste'], 'energy-and-fuel': ['Energy', 'and fuel', 'sensing'], 'replacing-parts': ['Replacing', 'lost cells', 'and parts'], 'inflammation-and-signalling': ['Inflammation', 'and', 'messaging'], 'measuring-age': ['Measuring', 'ageing'] };
const problems = [];
for (const l of leaves) if (!NAMES[l.id]) problems.push(`no short name: ${l.id}`);
for (const id of Object.keys(NAMES)) if (!leaves.some((l) => l.id === id)) problems.push(`no record: ${id}`);
const newIn2026 = leaves.filter((l) => String(l.stage_reached_on ?? '').startsWith('2026')).map((l) => l.id);
if ([...newIn2026].sort().join() !== MOVED.map((m) => m[0]).sort().join()) problems.push(`the 2026 panel and the records disagree: ${newIn2026}`);

let track = '', marks = '';
for (const [i, b] of branches.entries()) {
  const y = TOP + i * LANE;
  track += `<rect x="0" y="${y}" width="${W}" height="${LANE}" fill="${i % 2 ? C.lane2 : C.lane}"/>`;
  const nm = LANE_LABEL[b.key];
  marks += nm.map((s, k) => T(20, y + LANE / 2 + 6 + (k - (nm.length - 1) / 2) * 21, s, { size: 17.5, w: 700, fill: C.paper })).join('');
  for (const [si, s] of STAGES.entries()) {
    const here = leaves.filter((l) => l.branch === b.key && l.stage === s.key).sort((p, q) => String(q.stage_reached_on ?? '').localeCompare(String(p.stage_reached_on ?? '')) || p.id.localeCompare(q.id));
    const rows = here.map((l) => NAMES[l.id].split('|')), lh = here.length > 3 ? 23 : 27, two = 19;
    const heights = rows.map((r) => lh + (r.length - 1) * two), total = heights.reduce((p, q) => p + q, 0);
    let cy = y + (LANE - total) / 2;
    for (const [k, l] of here.entries()) {
      const isNew = newIn2026.includes(l.id), mid = cy + heights[k] / 2, x = s.x + 14, tx = x + 13;
      const end = STAGES[si + 1]?.x ?? W, pad = s.key === 'in-clinical-use' ? 21 : 5; // clear of the finish line
      for (const [n, line] of rows[k].entries()) {
        const w = await measure(line, 17, isNew ? 700 : 500);
        if (tx + w > end - pad) problems.push(`too wide by ${f1(tx + w - end + pad)}: ${line}`);
        if (isNew) marks += `<rect x="${f1(s.x + 2)}" y="${f1(mid - 11.5)}" width="${f1(tx - s.x + w + 4)}" height="23" rx="4" fill="${C.paper}"/>`;
        marks += T(tx, mid + 6 + (n - (rows[k].length - 1) / 2) * two, line, { size: 17, w: isNew ? 700 : 500, fill: isNew ? C.dark : C.paper });
      }
      marks += runner(x, mid, isNew ? C.dark : C.pale);
      cy += heights[k];
    }
  }
}
for (let i = 0; i <= 8; i++) track += `<line x1="0" x2="${W}" y1="${TOP + i * LANE}" y2="${TOP + i * LANE}" stroke="${C.paper}" stroke-width="2.6"/>`;
for (const s of STAGES.slice(0, 4)) track += `<line x1="${s.x}" x2="${s.x}" y1="${TOP}" y2="${BOT}" stroke="${C.paper}" stroke-width="1.4" stroke-dasharray="${s.key === 'idea-only' ? 'none' : '5 6'}" opacity="0.6"/>`;
// The finish line, a checkered strip just before "in wide use".
const fx = STAGES[4].x, cs = 7; let flag = `<rect x="${fx}" y="${TOP}" width="${W - fx}" height="${BOT - TOP}" fill="${C.dark}"/><rect x="${fx - 14}" y="${TOP}" width="14" height="${BOT - TOP}" fill="${C.paper}"/>`;
for (let r = 0; r < (BOT - TOP) / cs; r++) flag += `<rect x="${fx - 14 + (r % 2) * cs}" y="${TOP + r * cs}" width="${cs}" height="${cs}" fill="${C.text}"/>`;
flag += T(0, 0, 'Nothing here yet', { size: 27, w: 700, fill: C.paper, a: 'middle', ls: 1 }).replace('<text ', `<text transform="translate(${(fx + W) / 2 + 9.5} ${(TOP + BOT) / 2}) rotate(-90)" `);

const count = (k) => leaves.filter((l) => l.stage === k).length;
const heads = STAGES.map((s) => T(s.x + 6, 257, count(s.key), { size: 38, w: 700, fill: C.accent }) + s.label.map((t, n) => T(s.x + 6 + (count(s.key) > 9 ? 50 : 29), (s.label.length > 1 ? 240 : 249) + n * 18, t, { size: 16.5, w: 600, fill: C.text })).join('')).join('');

const panel = (x, title, rows) => T(x, BOT + 34, title, { size: 21, w: 700, fill: C.accent }) + rows.map(([n, d], k) => T(x, BOT + 62 + k * 42, n, { size: 17.5, w: 700, fill: C.text }) + T(x, BOT + 80.5 + k * 42, d, { size: 16.5 })).join('');
for (const [list, max] of [[MOVED.map((m) => m[1]), 490], [NEXT.map((m) => m[1]), 490]]) for (const s of list) { const w = await measure(s, 16.5, 400); if (w > max) problems.push(`panel line too wide: ${s}`); }

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W * 2}" height="${H * 2}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="${C.bg}"/>
${T(40, 56, 'OUTRUNNING AGEING', { size: 17, w: 600, fill: C.accent, ls: 3 })}${T(W - 40, 56, 'outrunningageing.com', { size: 17, fill: C.muted, a: 'end', font: MONO })}
${T(38, 113, 'The race against ageing at the end of 2026', { size: 48, w: 700, fill: C.text, ls: -1.2 })}
${T(40, 149, `The ${leaves.length} treatments and tools I follow, by how far each has got. Seven lanes are kinds`, { size: 20 })}
${T(40, 175, 'of damage that build up with age. The eighth is for tools that measure ageing.', { size: 20 })}
<rect x="${W - 230}" y="158" width="190" height="24" rx="4" fill="${C.paper}" stroke="${C.dark}" stroke-width="1.4"/>${runner(W - 215, 170, C.dark)}${T(W - 201, 176, 'Got this far in 2026', { size: 17, w: 700, fill: C.dark })}
${heads}${track}${flag}${marks}
${panel(40, 'Got this far in 2026', MOVED.map(([id, d]) => [NAMES[id], d]))}${panel(560, 'Due in 2027', NEXT)}
<line x1="40" x2="${W - 40}" y1="1279" y2="1279" stroke="${C.line}"/>
${['A place on the track shows how far a treatment has got, not how well it works. Each is placed by the test I set for it, for the use', 'named, so a drug that people already take can sit under animals. None moves back when a later trial fails.', 'Stages checked December 20th, 2026. Dates in 2027 are plans.'].map((t, k) => T(40, 1297 + k * 17.5, t, { size: 15, fill: C.muted })).join('')}
</svg>`;
if (problems.length) { console.error(problems.join('\n')); if (!process.argv.includes('--force')) process.exit(1); }
const out = fileURLToPath(new URL('site/public/news/2026-12-22-the-race-against-ageing-at-the-end-of-2026.png', root));
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(out);
console.log('wrote', out);
