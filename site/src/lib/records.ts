// The typed view of the JSON the export script writes (scripts/export.py), plus the wording and
// the small helpers every page shares. Every page reads from here; nothing in the browser touches
// the TOML records. The file src/data/records.json is generated at build time and not committed:
// `npm run export` (or any build or dev run) writes it from ../data. Widened 2026-10-17 from the
// holding version's short forms to the full records the pages need.
import data from '../data/records.json';

export type StageKey = 'idea-only' | 'shown-in-animals' | 'first-human' | 'in-clinical-use' | 'in-wide-use';
export type Horizon = 'near' | 'mid' | 'far' | 'top';
export type Verdict = 'not-yet-due' | 'delivered' | 'missed' | 'unfalsifiable';
export type ReadingVerdict = 'quiet' | 'noted' | 'moved' | 'flagged';
export type ReadingKind = 'leaf' | 'claim' | 'experiment';
export type StoryKind = 'stage-settled' | 'moved-range' | 'held' | 'revision' | 'reading';

export interface Counts {
  branches: number;
  branches_expected: number;
  leaves: number;
  leaves_tracked: number;
  leaves_by_stage: Record<StageKey, number>;
  leaves_in_clinic: number;
  leaves_first_pass: number;
  long_shots: number;
  siblings: number;
  claims: number;
  experiments: number;
  publications: number;
  scans: number;
  scans_real: number;
  retired: number;
  verify: number;
  examples: number;
}

export interface Stage { key: StageKey; label: string; meaning: string; rank: number }

/** A short pointer at a leaf, resolved by the export so no page looks an id up. */
export interface LeafRef {
  id: string;
  name: string;
  path: string;
  branch: string;
  branch_name: string;
  stage: StageKey;
  stage_label: string;
  stage_rank: number;
  horizon: Horizon;
  status: 'tracked' | 'withdrawn';
  example: boolean;
}
export interface BranchRef { key: string; name: string; path: string }
export interface PublicationRef {
  id: string;
  title: string;
  date: string;           // a world date as text: "2019", "2019-09" or "2019-09-18"
  path: string;
  link: string;
  first_author: string;
  authors_short: string;
  settles_rung?: string | null;  // on a leaf page: the rung this paper is the record of, if any
}
export interface ClaimRef {
  id: string;
  who: string;
  said_on: string;
  commits_to: string;
  due: number | null;
  verdict: Verdict;
  verdict_label: string;
  path: string;
}
export interface ExperimentRef {
  id: string;
  who: string;
  name: string;
  started: string;
  status: 'running' | 'ended';
  path: string;
}

export interface Branch {
  key: string;
  order: number;
  name: string;
  meaning: string;
  hallmarks: { key: string; words: string }[];
  required: boolean;
  handled_when: number;
  what_would_move_this: string;
  notes: string;
  leaves: number;
  leaves_tracked: number;
  counts_by_stage: Record<StageKey, number>;
  in_clinic: number;
  furthest_stage: StageKey | null;
  furthest_label: string | null;
  furthest_rank: number | null;
  median_handled_year: number | null;   // from the computed headline, when it exists
  leaf_refs: LeafRef[];
  claims: ClaimRef[];
  experiments: ExperimentRef[];
  publications: PublicationRef[];
  path: string;
}

export interface Rung {
  key: StageKey;
  label: string;
  reached: boolean;
  current: boolean;
  reached_on: string | null;
  record: string | null;
  publication: PublicationRef | null;
}
export interface EstimateRung {
  rung: StageKey;
  rung_label: string;
  earliest: number;
  likely: number;
  latest: number;
  feeds_headline: boolean;
}
export interface Estimate {
  status: 'first-pass' | 'reviewed';
  set_on: string;
  why: string;
  sources: PublicationRef[];
  rungs: EstimateRung[];
}
export interface Revision {
  date: string;
  field: string;
  old: unknown;
  new: unknown;
  field_words: string;   // the field in plain words ("the likely year to reach clinical use"); field names stay off the pages (2026-10-18)
  paragraph: boolean;    // a paragraph field (notes, description, reasoning): its old and new text is not printed
  old_words: string;     // the old and new values with rung keys and statuses in words
  new_words: string;
  anchor: string;        // "revision-3", the revision's anchor on its treatment's page
  path: string;
  why: string;
  publication: PublicationRef | null;
}
// One record's line in a weekly reading, as a leaf, claim or self-experiment page shows its last three.
export interface LeafReading {
  read_on: string;
  path: string;
  verdict: ReadingVerdict;
  verdict_label: string;
  found: string;
  sources: string[];
  search_short: string;
  for_john: string;
  resolved_on: string | null;
  resolved_by: string;
  moved_from_label: string | null;
  moved_to_label: string | null;
  publications: PublicationRef[];
}

export interface Leaf {
  id: string;
  name: string;
  path: string;
  branch: string;
  branch_name: string;
  branch_path: string;
  description: string;
  test: string;
  settler: string;
  stage: StageKey;
  stage_rank: number;
  stage_label: string;
  stage_reached_on: string | null;
  stage_record: string | null;
  stage_publication: PublicationRef | null;
  ladder: Rung[];
  status: 'tracked' | 'withdrawn';
  horizon: Horizon;
  horizon_words: string;
  horizon_label: string;
  long_shot: boolean;
  mechanism: string;
  breaking_point: string;
  sibling: string | null;
  sibling_url: string | null;
  estimate: Estimate | null;
  estimate_status: 'first-pass' | 'reviewed' | null;
  clinic_year: number | null;   // known, for a leaf already in the clinic
  headline_draw: { known: boolean; year: number | null; earliest: number | null; likely: number | null; latest: number | null } | null;
  revisions: Revision[];
  verify: string[];
  notes: string;
  example: boolean;
  claims: ClaimRef[];
  experiments: ExperimentRef[];
  publications: PublicationRef[];
  readings: LeafReading[];   // the last three real weekly readings of this leaf
  file: string;
}

export interface Claim {
  id: string;
  who: string;
  who_is: string;
  said_on: string;
  where: string;
  link: string | null;
  quote: string;
  is_paraphrase: boolean;
  paraphrase_seen_in: string;
  commits_to: string;
  due: number | null;
  verdict: Verdict;
  verdict_label: string;
  verdict_on: string | null;
  verdict_why: string;
  about_the_headline: boolean;
  leaves: LeafRef[];
  branches: BranchRef[];
  verify: string[];
  notes: string;
  readings: LeafReading[];   // the last three weekly readings of this claim (not yet shown on the page)
  example: boolean;
  file: string;
  path: string;
}
export interface ClaimsCounts {
  claims: number;
  speakers: number;
  by_verdict: Record<Verdict, number>;
  about_the_headline: number;
  coverage_only: number;
  to_verify: number;
  first_year: string | null;
  last_year: string | null;
}

export interface Experiment {
  id: string;
  who: string;
  who_is: string;
  name: string;
  started: string;
  status: 'running' | 'ended';
  ended: string | null;
  what: string;
  measures: string;
  claims: string;
  public_record: string;
  link: string;
  leaves: LeafRef[];
  branches: BranchRef[];
  verify: string[];
  notes: string;
  readings: LeafReading[];   // the last three weekly readings of this self-experiment (not yet shown on the page)
  example: boolean;
  file: string;
  path: string;
}

export interface SettledRung extends LeafRef { rung: StageKey; rung_label: string }
export interface MovedRange extends LeafRef { date: string; field: string; field_words: string; paragraph: boolean; old: unknown; new: unknown; old_words: string; new_words: string; why: string }
export interface Publication {
  id: string;
  title: string;
  date: string;
  added_on: string;
  authors: string[];
  authors_short: string;
  venue: string;
  link: string;
  finding: string;
  moved_range: boolean;
  settled_stage: boolean;
  kind: StoryKind;
  kind_label: string;
  settles: SettledRung[];
  moved: MovedRange[];
  leaves: LeafRef[];
  branches: BranchRef[];
  verify: string[];
  notes: string;
  example: boolean;
  file: string;
  path: string;
}

export interface StoryEntry {
  kind: StoryKind;
  kind_label: string;
  date: string;              // the project date it was logged
  world_date: string | null; // when the thing itself happened, for a publication
  publication?: string;      // the publication id, for a publication entry
  leaf?: LeafRef;
  revision?: Revision;
  moves_estimate?: boolean;  // for a revision: true when it changed a year of an estimate
  reading?: string;
}
export interface Story {
  entries: StoryEntry[];
  totals: Record<StoryKind, number>;
  moved_estimate: number;
  days: string[];
  changelog: { source: string; intro: string; days: { date: string; items: string[] }[] };
  what_changed: ChangedDay[];
}
// The story page's "what changed" section: one line per day, built from the records' own flags (John's ruling of 2026-10-18).
interface NamedLink { id: string; name: string; path: string }
export interface ChangedDay {
  date: string;
  year: { old: number; new: number; branch: { key: string; name: string; path: string } | null } | null;   // from the headline's history (2026-10-18)
  added: { leaf: NamedLink[]; claim: NamedLink[]; experiment: NamedLink[] };   // from the records' added dates (2026-10-18)
  moves: { leaf: NamedLink; from: string; to: string; path: string }[];
  ranges: ({ leaf: NamedLink; goal: string; path: string } & (
    { kind: 'revised'; changes: { which: 'earliest' | 'likely' | 'latest'; old: number; new: number }[] } |
    { kind: 'set'; years: string }))[];
  papers: number;
  readings: { id: string; path: string }[];
  wording: boolean;      // true on a day whose only changes were to wording
}

export interface ReadingItem {
  kind: ReadingKind;
  kind_label: string;
  id: string;
  name: string;
  record: LeafRef | ClaimRef | ExperimentRef;
  group: string;                 // a branch key, or 'the-whole-question' for a claim about the headline
  verdict: ReadingVerdict;
  verdict_label: string;
  queries: string[];
  reused: string[];
  search_short: string;
  found: string;
  sources: string[];
  publications: PublicationRef[];
  moved_from: StageKey | null;
  moved_to: StageKey | null;
  moved_from_label: string | null;
  moved_to_label: string | null;
  for_john: string;
  resolved_on: string | null;   // a flagged item the records have since dealt with (decision 19)
  resolved_by: string;
  sibling_stage: StageKey | null;
  sibling_stage_label: string | null;
  sibling_agrees: boolean | null;
}
export interface ReadingGroup {
  key: string;
  name: string;
  path: string;
  items: ReadingItem[];
}
export interface Reading {
  id: string;
  read_on: string;
  covers_from: string;
  ran_at: string;
  run_by: 'hand' | 'scheduled';
  commit_before: string;
  summary: string;
  limits: string;                // what the reading could not see (decision 20); empty on readings that predate it
  later_notes: { date: string; text: string }[];   // dated notes added after the reading, never by it (decision 21)
  read: number;
  leaves_read: number;
  claims_read: number;
  experiments_read: number;
  searches: number;
  short_of_two: number;
  counts: Record<ReadingVerdict, number>;
  moved: LeafRef[];
  logged: string[];
  items: ReadingItem[];
  groups: ReadingGroup[];
  waiting: number;               // flagged items of this reading still waiting on the author
  resolved: number;              // flagged items of this reading since marked resolved
  notes: string;
  verify: string[];
  file: string;
  path: string;
}
export interface WaitingItem extends ReadingItem {
  reading: string;
  read_on: string;
  path: string;
}
export interface LatestReading {
  read_on: string;
  covers_from: string;
  summary: string;
  read: number;
  leaves_read: number;
  claims_read: number;
  experiments_read: number;
  searches: number;
  moved: string[];
  movers: LeafRef[];
  logged: number;
  flagged: number;
  waiting: number;
  path: string;
}

export interface HeadlineLeafDraw {
  id: string;
  name: string;
  stage: StageKey;
  known: boolean;
  estimate_status?: 'first-pass' | 'reviewed' | null;   // of the estimate the leaf carries, drawn or not
  year?: number;
  earliest?: number;
  likely?: number;
  latest?: number;
  estimate_status?: string;
}
export interface HeadlineBranch {
  key: string;
  name: string;
  required: boolean;
  handled_when: number;
  median_handled_year: number;
  leaves: HeadlineLeafDraw[];
}
export interface WorkedRunRow {
  key: string;
  name: string;
  required: boolean;
  handled_when: number;
  years: { id: string; name: string; year: number | null; known: boolean }[];
  handled_year: number | null;
  handled_by: { id: string; name: string } | null;
}
export interface WorkedRun {
  rows: WorkedRunRow[];
  latest_handled_year: number | null;
  latest_branch: string | null;
  lag: number;
  escape_year: number | null;
  note: string;
}
export interface HeadlineBound {
  year: number;
  slowest_branch: string;
  slowest_name: string;
  lag: number;
}
export type Headline =
  | { available: false; reason: string }
  | {
      available: true;
      computed_on: string;
      method: {
        document: string;
        status: string;
        runs: number;
        seed: number;
        lag_years: { earliest: number; likely: number; latest: number };
        before_year: number;
        century_end: number;
        draw: string;
        combination: string;
      };
      median_year: number;
      before_2050: number;
      after_2100: number;
      percentiles: { p5: number; p25: number; p50: number; p75: number; p95: number };
      // The two ends of the argument (proposed 2026-11-09): every range at its earliest with the
      // shortest delay, then every range at its latest with the longest. Missing in a headline
      // file written before that date.
      bounds?: {
        hopeful: HeadlineBound;
        doubtful: HeadlineBound;
        ranges_drawn: number;
        ranges_past_century: number;
      };
      histogram: { from: number; to: number | null; share: number }[];
      branches: HeadlineBranch[];
      counts: { leaves_counted: number; leaves_in_clinic_already: number; estimates_first_pass: number; estimates_first_pass_drawn: number; verify_entries: number };
      file: string;          // the file in the repository, data/headline.json
      served_at: string;     // the same file served from this site, /data/headline.json (2026-10-17)
      worked_run: WorkedRun;
    };

export interface Records {
  exported_on: string;   // year-month-day
  commit: string;        // short code of the source version, or ""
  counts: Counts;
  headline: Headline;
  fixed_dates: { before: number; century_end: number };
  reading: LatestReading | null;   // the latest real weekly reading, or null when none has run
  readings: Reading[];             // every real weekly reading, newest first
  waiting: WaitingItem[];          // flagged items still waiting on the author, newest reading first
  reading_verdicts: { key: ReadingVerdict; label: string; meaning: string }[];
  stages: Stage[];
  verdicts: { key: Verdict; label: string; meaning: string }[];
  story_kinds: { key: StoryKind; label: string }[];
  branches: Branch[];
  leaves: Leaf[];
  claims: Claim[];
  claims_counts: ClaimsCounts;
  experiments: Experiment[];
  publications: Publication[];
  story: Story;
  examples: { kind: string; id: string }[];
  retired: { id: string; kind: string; date: string; why: string; replaced_by?: string }[];
}

// Dates written out for the pages: "October 16th, 2026" from "2026-10-16". The family's rule for
// prose a stranger reads (sentient-horizons/editorial/dates-in-prose.md, John 2026-10-21) writes a
// date the way it is said: month name, day with its ending, comma, year. The site used the British
// order ("16 October 2026") until 2026-12-19; it switched with the reader cleanup, as The Belt
// Equation had. Formatted from the date's own digits, so a date never shifts with the time zone.
// Defined before `records` below, because the display copy of the records uses them as it loads.
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
const ordinal = (d: number): string => {
  const rem100 = d % 100;
  if (rem100 >= 11 && rem100 <= 13) return `${d}th`;
  switch (d % 10) {
    case 1: return `${d}st`;
    case 2: return `${d}nd`;
    case 3: return `${d}rd`;
    default: return `${d}th`;
  }
};

/** "October 16th, 2026" for every date a reader sees; data files keep year-month-day. */
export function longDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d || m < 1 || m > 12) return iso;
  return `${MONTHS[m - 1]} ${ordinal(d)}, ${y}`;
}

// A pointer to one of the project's own files (docs/method.md, data/scans/2026-12-13.toml) means
// nothing to a reader and leads nowhere they can use. Added 2026-12-19, when John asked for the
// sibling site to carry information for the reader rather than the project's working notes, and
// the same cut was made here: a bracketed pointer is dropped, and a sentence that rests on one is
// dropped whole. A path inside a web address (sec.gov/Archives/edgar/data/...) is not a pointer to
// the project's files and is left alone; so is a bare ".md" name, which in these records is a
// website (media-azi.md), not a file. The record files keep everything.
const FILE_REF = /(?<![\w/.:-])(?:docs|data|scripts)\/[\w./-]+|(?<![\w/.:-])[\w-]+\.(?:toml|py)\b/;
const withoutFileRefs = (text: string): string => {
  if (!FILE_REF.test(text)) return text;
  const unbracketed = text.replace(new RegExp(`\\s*\\([^()]*(?:${FILE_REF.source})[^()]*\\)`, 'g'), '');
  return unbracketed
    .split(/(?<=[.!?])\s+(?=[A-Z0-9"“])/)
    .filter((sentence) => !FILE_REF.test(sentence))
    .join(' ')
    .trim();
};

// Some records write a date day first, the British way ("16 June 2023"). The family's public
// pages use American order ("June 16th, 2023"), ruled by John 2026-12-13, and he asked on
// 2026-12-19 for these dates to read that way too. The records themselves keep what was written,
// because weekly readings are written once and never edited; only the page turns the date round.
// Only the order changes, written the way the site writes every other date ("June 16th, 2023").
// Titles and quotations are not prose fields, so they keep their own order.
const DAY_FIRST = new RegExp(
  `\\b(\\d{1,2})(?:st|nd|rd|th)?(?:\\s+to\\s+(\\d{1,2})(?:st|nd|rd|th)?)?\\s+(${MONTHS.join('|')})(?:\\s+(\\d{4}))?\\b`,
  'g',
);
const americanDates = (text: string): string =>
  text.replace(
    DAY_FIRST,
    (whole: string, day: string, toDay: string | undefined, month: string, year: string | undefined) => {
      const d = Number(day);
      const d2 = toDay ? Number(toDay) : null;
      if (d < 1 || d > 31 || (d2 !== null && (d2 < 1 || d2 > 31))) return whole;
      const said = `${month} ${ordinal(d)}${d2 !== null ? ` to ${ordinal(d2)}` : ''}`;
      return year ? `${said}, ${year}` : said;
    },
  );

/**
 * Record prose as a reader sees it: every year-month-day date spelled out ("checked 2026-10-17"
 * becomes "checked October 17th, 2026"), and pointers to the project's own files dropped. A date
 * that is part of something else is left alone: a file path or web address, an id, a longer number.
 */
export function prose(text: string | null | undefined): string {
  if (!text) return '';
  return americanDates(withoutFileRefs(text)).replace(
    /(^|[^\w/.-])(\d{4}-\d{2}-\d{2})(?![\w/-]|\.[A-Za-z])/g,
    (_m, before: string, iso: string) => before + longDate(iso),
  );
}

// A weekly reading's note on one record sometimes says that no web search could be run for it,
// because the reading's shared allowance of searches had run out. The reading says that once, in
// "What this reading could not see"; repeated on every record it is the project's working note, so
// the record-level line is dropped here (2026-12-19). A sentence that says something else as well
// keeps the rest of what it says.
const SEARCH_TOOL_SENTENCE = /^(?:No web search could be run|The open web could not be searched)\b/;
const SEARCH_TOOL_CLAUSE = /;\s*(?:the open web could not be searched|no web search could be run)\b[^.;]*/g;
const withoutSearchToolNotes = (text: string): string => text
  .replace(SEARCH_TOOL_CLAUSE, '')
  .split(/(?<=[.!?])\s+(?=[A-Z0-9"“])/)
  .filter((sentence) => !SEARCH_TOOL_SENTENCE.test(sentence.trim()))
  .join(' ')
  .trim();

// The record fields that are prose a reader sees. Ids, paths, links, titles, quotations, the
// searches as run and every date field are not in the list, so they reach the page as written.
const PROSE_FIELDS = new Set([
  'description', 'test', 'settler', 'mechanism', 'breaking_point', 'why', 'notes', 'found',
  'for_john', 'resolved_by', 'summary', 'limits', 'text', 'commits_to', 'where', 'verdict_why',
  'paraphrase_seen_in', 'who_is', 'what', 'measures', 'claims', 'public_record', 'finding', 'venue',
  'old_words', 'new_words', 'meaning', 'verify', 'what_would_move_this', 'name',
]);
const forReaders = (value: unknown, key?: string): unknown => {
  if (typeof value === 'string') {
    if (!key || !PROSE_FIELDS.has(key)) return value;
    const out = prose(value);
    return key === 'found' ? withoutSearchToolNotes(out) : out;
  }
  if (Array.isArray(value)) return value.map((v) => forReaders(v, key));
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, forReaders(v, k)]));
  }
  return value;
};

/** The records as the pages show them: the export, with its prose passed through `prose`. */
export const records = forReaders(data) as unknown as Records;
export const REPO = 'https://github.com/jfredson/outrunning-ageing';
export const SITE_NAME = 'Outrunning Ageing';
export const SIBLING_SITE = 'https://theupgradetree.com';

export const branchByKey = (key: string) => records.branches.find((b) => b.key === key);
export const leafById = (id: string) => records.leaves.find((l) => l.id === id);
export const publicationById = (id: string) => records.publications.find((p) => p.id === id);


/** A world date as the record gives it: "2004" stays "2004", "2019-09" becomes "September 2019",
 *  "2019-09-18" becomes "September 18th, 2019". */
export function worldDate(text: string | null | undefined): string {
  if (!text) return '';
  const parts = text.split('-').map(Number);
  if (parts.length === 1) return text;
  if (parts.length === 2) {
    if (!parts[1] || parts[1] < 1 || parts[1] > 12) return text;
    return `${MONTHS[parts[1] - 1]} ${parts[0]}`;
  }
  return longDate(text);
}

/** "damaged DNA" from "Damaged DNA": only the first letter drops, so initials keep their capitals. */
export function lowerFirst(name: string): string {
  return name.charAt(0).toLowerCase() + name.slice(1);
}

export function plural(n: number, one: string, many: string): string {
  return `${n} ${n === 1 ? one : many}`;
}

/** "2.7%" from 0.0266; whole numbers above ten percent, one decimal below. */
export function percent(share: number): string {
  const p = share * 100;
  if (p === 0) return '0%';
  if (p >= 10) return `${Math.round(p)}%`;
  return `${p.toFixed(1)}%`;
}

/** "2.7 percent" for prose. */
export function percentWords(share: number): string {
  const p = share * 100;
  if (p === 0) return 'none';
  if (p >= 10) return `${Math.round(p)} percent`;
  return `${p.toFixed(1)} percent`;
}

/** "200,000" for a run count. */
export function plainNumber(n: number): string {
  return n.toLocaleString('en-US');
}

/** A year past the century's end is said as "not this century" (docs/method.md, parameter 10). */
export function yearWords(year: number): string {
  return year > records.fixed_dates.century_end ? 'not this century' : String(year);
}

/** The spread under the headline: "anywhere from 2051 to 2068", or "... to not this century". */
export function spreadWords(): string {
  const h = records.headline;
  if (!h.available) return '';
  return `nine runs in ten between ${yearWords(h.percentiles.p5)} and ${yearWords(h.percentiles.p95)}`;
}

export function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

/** A link that opens a new issue in the public repository from one of the three templates
 *  (.github/ISSUE_TEMPLATE/), with the title and, where given, the body filled in. Copied from
 *  The Quiet Galaxy's records.ts on 2026-10-17. */
export function issueUrl(template: string, title: string, body = ''): string {
  const q = new URLSearchParams({ template, title });
  if (body) q.set('body', body);
  return `${REPO}/issues/new?${q.toString()}`;
}

/** Where a record lives in the public repository. */
export function recordUrl(file: string): string {
  return `${REPO}/blob/main/${file}`;
}

/** The footer's "from ..." clause: how much is behind the page, in the reader's terms. */
export function builtFrom(): string {
  const c = records.counts;
  return `${plural(c.branches, 'branch', 'branches')}, ${plural(c.leaves, 'treatment or tool', 'treatments and tools')}, ${plural(c.claims, 'promise', 'promises')}, ${plural(c.experiments, 'public self-experiment', 'public self-experiments')} and ${plural(c.publications, 'publication', 'publications')}`;
}

/** The one line the site repeats about self-experiments (ruled in the kickoff, 2026-10-16). */
export const ONE_PERSON_LINE = 'A claim about one person is a story, not a record, and it moves nothing on the tree.';

/** The weekly reading's one-line form of a note (tracker pattern rule 4.1): its first sentence, and
 *  the rest for when the entry is opened. Nothing is rewritten; the split is at the first full stop,
 *  question or exclamation mark followed by a space and a capital, a digit or an opening bracket,
 *  skipping initials ("U.S.") and the common abbreviations. A note with no such break is all line. */
const ABBREVIATIONS = /(?:^|\s)(?:e\.g|i\.e|etc|vs|cf|al|Dr|Mr|Mrs|Ms|Prof|St|No|Fig|approx|Inc|Ltd|Co|Jr|Sr)\.$/;
export function splitFirstSentence(note: string): { line: string; rest: string } {
  const text = note.replace(/\s+/g, ' ').trim();
  const breakAt = /[.!?]["'’”)]?\s+(?=[A-Z0-9(“"‘'])/g;
  let m: RegExpExecArray | null;
  while ((m = breakAt.exec(text)) !== null) {
    const upTo = text.slice(0, m.index + 1);
    if (ABBREVIATIONS.test(upTo) || /(?:^|[\s.])[A-Z]\.$/.test(upTo)) continue;
    const end = m.index + m[0].trimEnd().length;
    return { line: text.slice(0, end), rest: text.slice(end).trim() };
  }
  return { line: text, rest: '' };
}

/** Which entries of a reading open by default (tracker pattern rule 4.1): everything but Quiet, so
 *  anything left for the author, anything that moved, anything noted and anything resolved. */
export const opensByDefault = (item: ReadingItem) => item.verdict !== 'quiet';

/** "84 checked · 71 quiet · 13 left for the author, all since resolved", in the verdicts' own words. */
export function readingCountLine(r: Reading, verdicts: { key: ReadingVerdict; label: string }[]): string {
  const parts = [`${r.read} checked`];
  for (const v of verdicts) {
    const n = r.counts[v.key];
    if (n === 0) continue;
    let part = `${n} ${lowerFirst(v.label)}`;
    if (v.key === 'flagged' && r.resolved > 0) {
      part += r.waiting === 0 ? (n === 1 ? ', since resolved' : `, all ${n} since resolved`) : `, ${r.resolved} since resolved`;
    }
    parts.push(part);
  }
  return parts.join(' · ');
}
