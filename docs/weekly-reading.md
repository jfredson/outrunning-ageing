# The weekly reading: how the records are read against the news

Written 2026-10-17, the day the site went live, in a cloud session from the master session's brief, as the kickoff's first after-launch step (`docs/2026-10-16-kickoff.md`, "Plan for the build", item 8). Adapted from the two siblings' documents of 2026-10-16, The Upgrade Tree's `docs/weekly-reading.md` (the closer copy source, because it shares the five-rung stage ladder) and The Quiet Galaxy's (the closer source for the publications log and the publish command), which both descend from The Belt Equation's scan plan and scan procedure (ruled by John 2026-09-19, audited 2026-10-06). The design choices in the first half were proposed, each with a confidence level and the strongest alternative, per the ground rule of 2026-09-08. **John ruled on 2026-10-17 that the schedule (Sundays at 06:00 Pacific), the caps and the widened reading record (decision 18 in `docs/record-schema.md`) are accepted as proposed**; the other choices in the table stay proposals until he rules on them. The procedure in the second half is the standalone instruction the scheduled session follows, top to bottom. The first reading ran by hand the same day (`data/scans/2026-10-17.toml`), so the site has a real reading to show; what it found, and what it could not do, is at the end.

**Changed 2026-10-18, after the first audit** (`docs/readings/audit-2026-10-18.md`; John ruled on 2026-10-18 on its proposals 1 to 9 and left 10 to 12 out). Nine changes, each marked in the step it touches: (1) the reading record carries a `limits` line saying what the reading could not see; (2) a trial registry is read through its data interface; (3) before a flagged item says the records lack something, `data/` is searched for it; (4) helper agents are allowed on conditions, and the main session opens every source behind a flagged item itself; (5) a flagged item's `sources` are pages that were opened and say the thing; (6) every release, regulator's decision or paper that was read is logged, and "read" is spelt out; (7) the window is always the seven days up to the reading; (8) the first search for a leaf is aimed at the kind of record its settler names, in its words; (9) a quiet verdict says what the searches could and could not see. The routine reads this file fresh at the start of every run, so the routine itself needs no change.

**Changed 2026-11-09, after a trial** (`docs/readings/fable-trial-2026-11-09.md`). A trial compared this procedure with a deeper one on two models, and John ruled the same day. Step 1a is new and in force, except its part E: a reading starts from sources that can be filtered by date (the trial registry, the paper database, a search limited to the press-release newswires and company filings), opens what they return, files a result that counts against a treatment or bears on an estimate as a flagged item, runs one field-wide sweep, and reports a ranked shortlist of the week's stories. The dated queries sit outside cap 3. John also made it a hard rule that any limit the project sets on itself is always up for review when it may be costing quality; step 1a says how the reading reports a limit that cut something. Which model reads what (part E) waits on a measured comparison.

**Changed again 2026-11-09, after the comparison** (`docs/readings/model-comparison-2026-11-09.md`). Four full readings of the same week were run from one fixed brief and every story was checked blind. Of 21 top-graded stories, readings wholly on Sonnet 5.5 found 12 and 9, Sonnet 5.5 readers with a Fable 5.2 sweep 13 to 17, and readings wholly on Fable 5.2 21 and 16; the scheduled reading of the same week, whose helpers were briefed in the main session's own words, found 3. John ruled the same day: "All Fable 5.2". Part E of step 1a is now in force: the routine and every helper run on Fable 5.2, and every helper is given a fixed brief from `docs/reading-briefs/`, word for word.

**Changed a third time 2026-11-09, after the first reading on the fixed briefs** (`data/scans/2026-11-09-2.toml`). That reading found at least 13 of the 21 top-graded stories, but the search tool's allowance of about 200 web searches a run, shared by all helpers, ran out part-way: 30 records were short of searches and the sweep ran two. John ruled "Split into two runs". The field-wide sweep now has its own scheduled run an hour earlier (`docs/weekly-sweep.md`), and the reading uses the file that run publishes (step 1a part D).

This is a working document, so it uses the project's own words (leaf, scan, settler, verdict). On the public site the reading is "This week's reading", a leaf is a treatment and the test is "what would count". The reading record's prose is printed on the public site as written, so it uses the public words, not these (John's ruling of 2026-10-18; step 1, "Written for visitors").

## The idea in one paragraph

Every leaf carries a test that says exactly what would count as it having happened, a settler that says what kind of public record settles the test, and a line in its notes or its estimate on what would move it. Every claim carries a date it can be judged by and a verdict. Every self-experiment carries a paragraph on what its subject has made public. Those are the things to read against. Once a week a fresh Claude session with no memory of earlier conversations searches the web for what happened in the past week against each one, writes down for every record what it searched, what it found and one of four verdicts, logs every paper, regulator's record, registry entry or company release that bears on a test in the publications log, moves a leaf's stage up one rung when, and only when, a record of the kind the leaf's settler names shows the next rung reached, files everything else as a flagged item for John, reruns the headline if a leaf changed, and commits. The site rebuilds from the commit. Recording the weeks when nothing happened is the point: a reader can see the records being watched instead of taking it on faith, and the publications log grows into the dated record of the science that the kickoff promised.

Three things are different from the siblings. The reading reads three kinds of record, not one: the leaves against their tests, the claims against their due dates, the self-experiments against what their subjects publish. It has a number at the top that it may not touch: the estimates the headline draws from are John's judgment, revised only with a dated reason, so the reading's room to act is narrower than The Quiet Galaxy's (which may move a range within a cap) and the same as The Upgrade Tree's (a rung, on the record the entry names). And it has a medical notice to honour: nothing the reading writes recommends anything.

## What the reading reads

- **Every tracked leaf, every week**, against the test for the rung above its current stage, with the settler saying what kind of record would count and the notes and the estimate's reasoning saying what the project expected. A leaf at the top of the ladder (`horizon = "top"`, in wide use) has no rung left and is read for a withdrawal or a recount; none is at the top as of 2026-10-17. For the five leaves shared with The Upgrade Tree, the reading also reads that site's record of the same treatment (`data/lifespan.toml` in its public repository) and writes the sibling's stage into the item, so the two sites can be seen to agree; when they do not, the item is flagged and a reading is filed on both sites.
- **Every claim, every week**, against its due year and its verdict: has the date passed with the verdict still not yet due; did the thing it commits to happen; did the speaker restate, move or withdraw it; is there a better primary source than the record holds. The reading never gives a verdict: a claim whose date has passed is a flagged item with the proposed verdict and the record it would rest on.
- **Every self-experiment, every week**, against what its subject has published: a paper, a data release, a new measurement, a new claim, an end to the programme, a change to what the public record shows. A self-experiment moves no leaf, and the reading says so again whenever one looks as if it should.
- **The `verify` lists are read, not worked.** The reading reads a record's list so that it does not report as new a fact the list already names, and so that a search which settles a listed fact either way becomes a flagged item with the finding. It may not edit or clear a list.

## What the reading may and may not do

**It may:**

- log a publication under `data/papers/`, with `added_on` the reading's date, once the paper's own page (the journal, the DOI, the registry entry, the regulator's notice, the company's own release) has been read and its date, authors, title and venue checked there; `moved_range` false; `settled_stage` true only when the same reading moved a leaf on it;
- move a leaf's stage up by exactly one rung, onto `shown-in-animals` or `first-human` only, when a primary record of the kind named in the leaf's `settler` shows the next rung's test met on a plain reading (two readers would agree), dated in the window, with the leaf's `stage`, `stage_reached_on`, `stage_record` and `stage_publication` set, the old stage moved into `earlier_stage`, and a `[[revision]]` dated the reading's day whose `why` begins "The weekly reading of YYYY-MM-DD";
- rerun the headline (`python3 scripts/compute.py run`) when a leaf changed, and commit `data/headline.json`;
- write the reading record and the changelog line, and commit and push.

**It may not:**

- edit a `test`, a `settler`, a `name`, a `description`, a `horizon`, a `mechanism`, a `breaking_point`, a `sibling`, or the `notes` of any record;
- touch an `[estimate]` in any way: not a year, not the reasoning, not the status; the estimates are the one judgment on the leaf and they are John's, revised by him with a dated reason and a source;
- move a leaf onto `in-clinical-use` or `in-wide-use`, however good the record: the headline reads the clinic rung, and a leaf arriving there changes what is drawn and needs its estimate rewritten, which is John's (design choice 4);
- move a leaf more than one rung in one reading, move a leaf down, or move one on press coverage, a company's claim without the record the settler names, a plan, a target date, a funding round, a preprint where the settler asks for a paper, or a conference presentation;
- move a stage on a record older than the window that the entry missed: that record means the entry as written was wrong, and correcting an entry is John's (The Upgrade Tree's rule of 2026-10-16, adopted here);
- change a claim's `verdict`, `verdict_on` or `verdict_why`, or any other field of a claim or a self-experiment; add, retire or rename any record; touch `data/branches.toml`, `data/retired.toml`, the headline parameters in `scripts/compute.py` or anything in `docs/`;
- edit or clear a `verify` list;
- edit a publication record that already exists, or a reading record;
- change the headline's method or parameters, or the fixed dates.

Anything it would have done outside these limits becomes a `flagged` item: the change it would have made, the record it rests on, and why it was not the reading's to make. John rules after the fact by editing the record himself, with a revision or a dated note that names the reading's date; he never edits the reading.

## The four verdicts

| Verdict | Meaning | What the item carries |
|---|---|---|
| `quiet` | Nothing in the window bears on the test. `found` still says in a sentence what was seen and why it falls short. | the searches and `found` |
| `noted` | Something in the window bears on the test and does not meet it, and it was logged in the publications log. A reading never says "something relevant happened" without logging it, so the log is the one place the science accumulates. | `sources`, `publications` (at least one, which must exist) |
| `moved` | A leaf only. The next rung's test is met on a primary record of the kind the settler names, dated in the window; the leaf is moved one rung, onto `shown-in-animals` or `first-human`, with a stage revision dated the reading's day. | `sources`, `moved_from`, `moved_to`, usually `publications` |
| `flagged` | Anything the reading may not decide on its own, with `for_john` saying the change it would have made, the record, and why it stopped: an older record the entry missed, a press-only report, a record it could not open to check, a move onto the clinic rung, a claim past its due year, a claim restated or withdrawn, a self-experiment ended or contradicted by the record, a settled `verify` fact, a disagreeing sibling stage, a test that no longer fits what was found, a validation error. | `sources`, `for_john`, and `publications` where one was logged |

The record layout of 2026-10-16 had five verdicts for a leaf-only reading (quiet, noted, moved, met, waiting). Four replace them (design choice 2): `met` folds into `moved`, because the reading may not touch an estimate, so a move can only ever be a rung; `waiting` becomes `flagged`, the siblings' word, and carries its line for John.

## The caps (ruled by John 2026-10-17, as proposed)

1. **One rung per leaf per reading, and only onto `shown-in-animals` or `first-human`.** A move onto the clinic rung is flagged with the record.
2. **No more than three leaves moved in one reading.** A fourth move is flagged with the record and the words "over the cap"; a week that moves four leaves is a week John should read himself before the site says so.
3. **Two to four searches aimed at each record**, and no more than four, with a borrowed search listed under the record it was borrowed for and a `reused` line saying why. A search aimed at another record never counts toward the floor of two. If the search tool fails twice, or refuses because its allowance is spent, the item carries `search_short` saying so and the floor is waived for that item.
4. **No more than three publications logged per item**, the ones that bear most directly on the test; the rest are named in `found`.
5. **A publication is logged only after its page has been read.** A paper, release or registry entry seen only in a search result goes into the flagged item's `for_john` with its citation, for the next reading to log once it can be opened.

## The reading record

One file per run, `data/scans/YYYY-MM-DD.toml` (`-2`, `-3` for a second or third run the same day), written once and never edited. The kickoff named the folder `data/scans/` and the record layout, the validator and the site followed it on 2026-10-16, so it stays, although the siblings' folder is `data/readings/`; the record layout says so. The layout is in `docs/record-schema.md` under "The scan record", and `scripts/compute.py validate` refuses the site a build if a record breaks it. In short: a header with the date, the first day of the window, the time it finished, who ran it (`hand` or `scheduled`), the commit the records were read at, how many leaves, claims and self-experiments were read and how many distinct searches were run, and a summary paragraph; then one `[[item]]` per record read, in the order read, naming exactly one leaf, claim or self-experiment, with the searches, what was found in one to three plain sentences, the verdict, the sources for every verdict but quiet, the publications logged, the rungs for a move, the line for John on a flagged item, and the sibling's stage on a shared leaf. The validator checks that the header counts match the items, that every item lists two searches or says why not, that a noted item names a publication that exists, that a moved item is a leaf with a stage revision dated the reading's day from the rung it names to the next, and that only a flagged item carries a line for John.

## What the reader sees

Three surfaces, the tracker pattern's section 5 (ruled by John 2026-10-16):

- **The strip on the home page**, under the year: "Last checked 17 October 2026: 44 treatments, 27 claims and 9 self-experiments read; none moved; 19 left for the author", with the moved treatment and "the week's reading" as links.
- **"This week's reading"** at `/reading/`, linked from the home page, About, News and the footer (it leaves the top bar under tracker pattern rule 4.21, 2026-10-21): the latest reading at the top with its summary and its counts, every item grouped by branch (a claim or a self-experiment under the first branch it bears on; the claims about the headline itself under "the whole question"), under the summary, any dated note added by a later batch (`later_note`) and the reading's `limits` line; each item one row that opens to show the rest, as the next point says; the flagged items still waiting on John; earlier readings collapsed below; and the key to the four verdicts.
- **How the reading page lays out its entries (2026-10-21, as John approved; tracker pattern rule 4.1).** The three-column card grid is gone, because one long entry stretched every card in its row and the narrow columns made the prose hard to read. The entries now run in one column under their branch headings. Each is one row when closed: its name, its verdict and the first sentence of what was found, with no new text written for it. Opening it shows the rest of the note, the line left for the author and how it was resolved, the searches and the sources, and a link to the record. Quiet entries start closed; every other verdict starts open (Noted, Moved a rung, and Left for the author whether still open or since resolved). The counts sit under the page's heading, in the verdicts' own words. Earlier readings use the same rows.
- **On each treatment's page**, its last three readings, each a line with the date, the verdict, the found sentence and the sources. The claims and self-experiments pages do not yet show theirs; the export carries them for when they do.

## Design choices, with confidence and alternatives

Proposed by Claude on 2026-10-17. **Ruled by John on 2026-10-17, as proposed: the schedule (choice 10), the caps (the five numbered caps above, which choices 4 and 5 build on) and the widened reading record (decision 18, which choices 2 and 3 describe).** Nothing else here is settled until John says so.

| # | Choice | Confidence | Standard or judgment | Strongest alternative and its cost |
|---|---|---|---|---|
| 1 | **Every record, every week**: all 44 leaves, all 30 claims and all 9 self-experiments, two to four searches each, with a search allowed to serve several records when their tests name the same evidence. | Moderate. The first reading cost 191 distinct searches for 80 records, which is about what The Quiet Galaxy's weekly reading costs and inside a single run's allowance if the run has the tool to itself. The claims are cheap to read (most are quiet by construction) and the self-experiments are few. | Judgment. | The Upgrade Tree's split: leaves weekly, everything else on the first reading of the month. Cheaper by a third most weeks, at the cost of a claims page whose last reading can be five weeks old and a split the reader has to be told about. If a run takes more than about an hour or the claims come back quiet for a month running, switch. |
| 2 | **Four verdicts, replacing the five of 2026-10-16.** | High on the count, since the reading may not touch an estimate and a move can only be a rung; moderate on the words, which are the siblings'. | Judgment. | Keep `met` for a rung reached and `moved` for a lesser field changed. Rejected because the reading may change no lesser field, so `moved` would never be used, and the badge would say nothing new. |
| 3 | **The reading reads claims and self-experiments as well as leaves, and may change neither.** | High that they are read: the kickoff names the claims log as talk set against delivery and gives the verdicts to be "filled in as dates pass", which needs a weekly check; high that the reading may not judge, because a verdict is the site's public word on a named person. | Judgment on the reading; the kickoff's rule on the verdicts. | Let the reading give `missed` when a due year has passed with nothing delivered. Faster, at the cost of a verdict on a named person given by a session with no memory, which John would in any case review. |
| 4 | **The reading may move a leaf onto `shown-in-animals` or `first-human` only; a move onto the clinic rung is flagged.** | High. The clinic rung is the one the headline draws; a leaf arriving there changes a drawn year into a known one and leaves an estimate rung that the validator refuses (a rung must be above the current stage), so the estimate has to be rewritten, which the reading may not do. The two lower rungs change nothing the headline reads. | Judgment. | Let the reading move any rung and delete the estimate rung the move makes invalid. One fewer flagged item a year, at the cost of the reading editing an estimate and the headline changing without John's ruling. |
| 5 | **The reading edits the leaf itself, within those limits**, rather than proposing every move. | Moderate. John ruled this for The Belt Equation on 2026-09-19 (a review gate "does not earn its place" when every edit is marked and append-only), and The Upgrade Tree carried it over; the limits here are tighter still. | Judgment. | Propose-only, every move a flagged item. It would cost John a ruling on every real move, and real moves on this tree should be a few a year. |
| 6 | **A publication is logged only after its page has been read; otherwise the citation rides in the flagged item for the next reading.** | High. The publications log is public and append-only, and the record layout requires authors, title, venue and date; a citation seen only in a search result can be wrong in any of them, and the first reading showed what that looks like (twelve candidates, none openable). | Judgment, following the layout's own rule that the log is as good as its sources. | Log with every unchecked field on the record's `verify` list, as The Quiet Galaxy allows. The log fills faster, at the cost of entries whose author lists read "unchecked" on a public page until a later session clears them. |
| 7 | **An older record the entry missed is a flagged item, not a move.** | Moderate; The Upgrade Tree's rule of 2026-10-16, made on its first reading. Such a record means the entry as written was wrong, and correcting an entry is John's; the reading's job is to say what the world did in the week read. The first reading here produced fourteen of them, which is what a first reading after a verify pass should produce. | Judgment. | Let the reading move the stage whenever the record qualifies, whatever its date. Faster; the first audit should decide whether the distinction earns its place. |
| 8 | **The reading does not work the `verify` lists**, only reads them, and flags a fact its searches settle. | Moderate; The Quiet Galaxy's rule, for load (53 open entries here on 2026-10-17). | Judgment. | The Belt Equation's rule: a search per listed fact per week. About fifty more searches a week until the lists are cleared. Revisit when the lists are short. |
| 9 | **A flagged item waits on John until a later reading reads the record again with another verdict, or the record carries a dated change on or after the reading that names the reading's date** (a leaf revision, a claim's verdict date). A later reading that finds the thing still unruled flags it again, saying when it was first flagged. | High; the Belt Equation's rule of 2026-10-12, as the siblings carry it, with the re-flag added so that an item cannot fall off the list because a week went quiet. | Standard, for this family. | A hand-kept list of rulings, which is one more file to forget. |
| 10 | **Schedule: Sundays at 06:00 Pacific** (ruled by John 2026-10-17, as proposed), between The Quiet Galaxy's Saturday 19:00 reading and The Upgrade Tree's Monday 06:00 one, and before The Belt Equation's Sunday 18:00 scan, so no two runs push at once and all four are on the record by Monday morning. | Low; any slot works, and the cost of changing it is one field on the scheduled task. | Judgment. | Sunday 18:00 Pacific with The Belt Equation, which keeps the family on one evening at the cost of two cloud sessions pushing at once and two reports landing together. |
| 11 | **The scheduled session is a cloud routine with the repository attached, pushing to main, falling back to a `claude/reading-YYYY-MM-DD` branch when the push is refused**, with a prompt that only says to follow this file. | High; the siblings' arrangement, ruled for The Belt Equation 2026-09-19. The routine is created at claude.ai/code/routines by John or the master session from `docs/weekly-reading-prompt.md`; this session could not create it. | Standard, for this family. | A GitHub Action with a search key and a model key: two secrets and a script to maintain, for the same result. |
| 12 | **The headline is rerun only when a leaf changed.** The seed is fixed, so with no change the only difference would be the date in `data/headline.json`, which would put a line in every week's diff for nothing. | Moderate. | Judgment. | Rerun every week so the method page's "computed on" date is the reading's. Honest about freshness, at the cost of a weekly diff that says nothing. |
| 13 | **The reading ends with a worklog entry on the TimeAssembler project Outrunning Ageing** through the connector attached to the routine, as the workspace rules ask of every working session, and skips it with a line in the report when the connector is not reachable. | Moderate; The Quiet Galaxy's choice. | Judgment. | A separate Monday digest, as The Belt Equation has. Worth adding once the readings have found something worth a digest. |
| 14 | **The folder stays `data/scans/`**, as the kickoff named it and the layout, validator and site already expect, although the siblings use `data/readings/`. | Moderate. Changing it costs a retired id, a folder rename in three scripts and a line in four documents for no gain the reader sees; the record layout notes the difference. | Judgment. | Rename to `data/readings/` for one word across the family. |
| 15 | **A first audit after four readings**, John reading every reading item to date and correcting by revision. | High; The Belt Equation's first audit (2026-10-06) is the model, and it changed that procedure twice (two searches as a floor; reused searches must carry a reason). Both rules are built in here from the start. | Standard, for this family. | None worth the name. |

Flagged for reconsideration: choice 1 is the one I would most expect to change, for load; and choice 6 should be revisited once a scheduled run has shown it can open pages, since it exists for the case where it cannot. The first scheduled run (2026-10-18) showed it can open company releases, a regulator's PDF and open copies of papers, and cannot open most journals or the registry's ordinary pages (the registry's data interface was not tried); choice 6 stands, and step 2 now says that what was read is logged. Choice 15, a first audit after four readings, was brought forward on John's request: the audit of the first scheduled reading is `docs/readings/audit-2026-10-18.md`.

## What the first reading found

Run by hand on 2026-10-17 in the cloud session that built this document, with twelve searchers each given a branch of leaves, ten claims or the self-experiments, and their findings read and assembled by the session into `data/scans/2026-10-17.toml`. Every one of the 44 leaves, 27 of the 30 claims and all 9 self-experiments were read; 191 distinct searches; 61 quiet, 19 flagged, nothing moved, nothing logged. Two limits shaped it, and both are written in the record: the session's network policy refused every page outside the search tool (journals, DOIs, registries, regulators, company newsrooms), so no citation could be checked and, by cap 5, nothing was logged; and the search tool's allowance of 200 searches per turn, shared across the twelve searchers, ran out before the end, so 12 records had fewer than two searches of their own and three claims were not read at all. The scheduled run will have the tool to itself and should be given network access to the hosts the records name (`docs/weekly-reading-prompt.md`). The nineteen flagged items, nearly all a record older than the week that the entry as written did not know, are on the reading page under "Waiting on the author" and in the pull request that delivered this document; the twelve citations they carry are for the next reading to log.

The same day, 2026-10-17, John ruled that the schedule, the caps and the widened record are accepted as proposed and asked for the nineteen flagged items to be applied as a dated batch, moving nothing onto the clinic rung without him. A session did so from the primary pages (this machine could open them where the cloud session could not): twelve publications were logged, fourteen treatment entries and five claim entries were brought up to date with a dated revision or note, one new claim was entered, and no stage moved and no estimate year changed; what is left for John is listed in the changelog's entry for 2026-10-17. The tool the cloud session lacked was not a limit of the procedure, but the scheduled run should still be checked for whether it can open pages (design choice 6).

## The procedure

The standalone instruction for the scheduled reading. A fresh Claude session with no memory of any earlier conversation follows this from top to bottom. When this file and anything else disagree, this file wins for the reading and the disagreement is a flag for John.

### 0. Orient

- Get the date in John's time zone before anything else: `TZ=America/Los_Angeles date +%F`. That is the reading's `read_on` and its id; every date you write is absolute (year-month-day), never "today" or "last week".
- The repository `jfredson/outrunning-ageing` is cloned in the cloud workspace; `cd` into it. Never work in the linked computer's copy at `~/Code/outrunning-ageing`; John's own sessions run there.
- Switch to main and bring it up to date with GitHub in one command: `git fetch origin && git checkout -B main origin/main`. The workspace clones onto a session branch named `claude/...` and its copy of main can be days old; the publish command refuses to push from any branch but main and refuses a main that is behind. Nothing in a fresh clone is worth keeping.
- Record `git rev-parse --short HEAD` as `commit_before`.
- Read this file, `docs/record-schema.md` (the scan record, the publication record, the leaf record's stage fields and revision log), `CLAUDE.md` at the root (plain language; absolute dates; no internal vocabulary on public pages; nothing about John's own health; a commit hook that refuses a relative date), and `docs/weekly-reading-prompt.md`.
- The window is the seven days up to the reading: `covers_from` is seven days before `read_on` (a reading on 2026-10-25 covers from 2026-10-18), whatever the date of the last reading, so that a missed week or a short gap leaves no hole; say in the summary that it overlaps the last reading, and that a record the last reading already logged is seen again and named as already logged. Read the newest file in `data/scans/` all the same, for what its summary says it could not read, and read those records first.
- Load the records with Python's `tomllib` to get the lists: every file under `data/leaves/`, `data/claims/` and `data/experiments/`. Do not parse by hand. Every record is read every week; a record the last reading could not read (its summary names them) is read first.
- Load The Upgrade Tree's `data/lifespan.toml` from its public repository (`https://raw.githubusercontent.com/jfredson/upgrade-tree/main/data/lifespan.toml`) for the five shared leaves' sibling stages; if it cannot be reached, say so in the summary and leave the sibling fields off.

### 1. Read each record against the world

**Helpers (allowed, on conditions).** The reading may be shared among helper agents, one group of records each, as the first two readings were. Every helper gets the same brief (from 2026-11-09 the fixed brief of step 1a part E, which carries this step and the caps), and writes only its own output file; none edits the repository or runs git. The main session reads every flagged item itself and, before it files one, opens each source the item cites (or says in the item that the source was not opened and why). The main session names the helpers, the groups and the brief in the header comment of the reading record, and says in `limits` that helpers were used.

For each record, the leaves first in branch order (`data/branches.toml`, `order` 1 to 8) and by id within a branch, then the claims by id, then the self-experiments by id:

1. Compose two to four web searches from the record's test: a leaf's `test` for the rung above its stage, the kind of record its `settler` names, and the names in its `notes` (a drug, a trial, a company); a claim's `who`, `commits_to` and `due`; a self-experiment's `who`, `name` and `measures`. Two is a floor: at least one aimed at the kind of record the settler names (a journal, a regulator's register, a trial registry, a company's own newsroom) and at least one at wider reporting, worded differently, both listed in the item's `queries`. For a leaf, put the kind of record in the words of the first query ("ClinicalTrials.gov", "FDA approval", the journal's name, the company's name with "press release"), so that anyone reading the record can see the search was aimed there; the validator cannot check this and the audit samples it. Ask for the window in the words (the month, "this week"); the search tool cannot limit results by date, so this only asks, and `limits` says so. A search counts toward a record only if it was aimed at it; a search first run for another record may be listed again under this one with a `reused` line quoting it as written, naming the record it was first run for, and saying in one line why it bears on this record's test; a borrowed search never counts toward the floor. Read the record's `verify` list first, so that a fact it already names is not reported as new.
2. Read the results that bear on the test, literally: two people reading the test would agree whether the thing named has happened. A press claim, a plan, a target date, a funding round, a demonstration, a conference presentation, a preprint where the settler asks for a paper, and a company's statement that a patient has been dosed are not the record unless the settler says the company's own release counts. Open the record's own page (the journal, the DOI, the registry entry, the regulator's notice, the release) and check its date, authors, title and venue there before logging it or moving anything on it. Some pages need a different road. For a trial registry number, open `https://clinicaltrials.gov/api/v2/studies/NCT…` (the ordinary study page is an empty shell to a page-reading tool; the data interface gives status, enrolment, dates and any posted results as text). For a paper whose journal page asks for a sign-in, Europe PMC gives the abstract, authors and date (`https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI:%22…%22&format=json&resultType=core`) and, for an open copy, the full text (`…/rest/PMC…/fullTextXML`); Crossref (`https://api.crossref.org/works/<DOI>`) gives a title, authors and date. A company's release that its own site refuses can be read as the wire text on a news site that carries it; say so in the publication's `notes`. A PDF that comes back as unreadable bytes is read with a PDF reader on the machine, not skipped.
3. Give one verdict (the table above). For `moved`, name the rung and the record. For `flagged`, write `for_john`: the change you would have made, the record, and why it is not yours; when the record could not be opened, say so and give the citation as seen, for the next reading to log.
   - **Written for visitors.** `found`, `for_john`, `search_short`, `reused`, the `summary`, the `limits` line, a publication's `finding` and `notes`, and a revision's `why` are printed on the public pages as written, so they follow "Writing for visitors" in `docs/record-schema.md` (ruled by John 2026-10-18): plain words, no file, field or record ids (name a treatment, a claim, a self-experiment or a paper in words: "the 2019 trial report by Hickson and colleagues", not `hickson-2019`), no ladder keys ("first human", not `first-human`), no internal names ("leaf", "settler", "session", "batch", "verify list"), and no numbered references to documents a visitor cannot see. The `queries` are the exception: they are logged exactly as run.
   - **Look in the records first.** Before a flagged item says a record is missing something ("the notes do not mention", "not in the log"), search `data/` for it: the registry number, the distinctive words of the title, the company's or the first author's name, across `data/papers/`, `data/leaves/`, `data/claims/`, `data/experiments/`, `CHANGELOG.md` and the newest earlier reading. Write in `found` what was searched. A fact the records already hold is not new: the item is `quiet` and names where it is held.
   - **Sources that carry the fact.** The `sources` of a flagged item are pages you opened and that say what the item says it says. A page seen only in a search result goes in `for_john` as "seen in a search result only", with its citation. Say in `for_john` which sources were opened and which were not.
   - **What a quiet sentence covers.** The `found` sentence of a quiet item names at least one thing the searches returned (a title, a date, a company) or says that no result turned up in a news-style search for the window. It never says that nothing happened: the search tool cannot limit results by date, so it can show only what it returned.

Search economy: no fewer than two searches aimed at each record, no more than four. If the search tool fails twice, or refuses because its allowance is spent, write `search_short` on the item saying so, give the verdict the searches you have support, and move on; a record with no search at all is left out of the reading and named in the summary, to be read first at the next reading.

### 1a. Dated sources, results against, the sweep and the shortlist (in force from 2026-11-09)

Drafted on 2026-11-09 from the trial written up in `docs/readings/fable-trial-2026-11-09.md`. The trial
showed that reading sources that can be filtered by date is what finds the week's news. **John ruled on
2026-11-09: parts A, B, C, D, F, G and H are in force**, results against are filed as flagged items with
no fifth verdict, and the dated queries of part A sit outside cap 3. **Part E (which model reads what,
and the fixed briefs) came into force later the same day**, when John ruled "All Fable 5.2" on the
comparison in `docs/readings/model-comparison-2026-11-09.md`. Each part says what it changes in the steps above. Nothing here changes the
record layout, the validator or the site.

**How the limits in this step are drawn (John's hard rule of 2026-11-09).** John ruled that any limit the
project sets on itself is always up for review when it may be costing quality, and that a limit should
not be an arbitrary number. So in this step: (1) a limit is written as a test where one will do
("everything that bears on an estimate") and not as a count; (2) where a count remains, the text says
what it protects; (3) **every time any limit in this file leaves something out, the reading says so**,
in the report under a heading "Limits that cut" (which limit, what it left out, on which record), and in
the `limits` line where there is room. That covers the older caps too (two to four web searches a
record, three publications an item, three moves a reading), which stay as John ruled them on 2026-10-17
until he rules again; (4) a limit that cuts something in two readings is put to John in the report as a
question. The wording of these four points is the drafting session's and is John's to confirm or change.

**A. Dated sources first (before the web searches of step 1, for every treatment; for a claim or a
self-experiment only where it commits to something a registry or a paper would show).** A web search
cannot limit results by date; these can. Run them with `curl`, with the window's two dates:

- The trial registry, by date last updated and by date first posted, with words from the test and the
  notes (the drug, the condition, the kind of treatment):
  `https://clinicaltrials.gov/api/v2/studies?query.term=<words>+AND+AREA[LastUpdatePostDate]RANGE[<from>,<to>]&pageSize=20&fields=NCTId,BriefTitle,OverallStatus,LastUpdatePostDate,ResultsFirstPostDate,StudyFirstPostDate`
  and the same with `StudyFirstPostDate`. For every registry number the record names, open its own entry
  and compare its status, its last update and whether results are posted with what the record says.
- Papers, by date first published:
  `https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=(<words>)%20AND%20FIRST_PDATE:[<from>%20TO%20<to>]&format=json&pageSize=25&resultType=lite`.
  Read the titles and open the abstract of any that may bear on the test. Say when one is a preprint.
- Company releases and filings: one web search limited to the sites `globenewswire.com`,
  `businesswire.com`, `prnewswire.com` and `sec.gov`, worded by the **kind of treatment and the kind of
  event**, not by the companies the notes name ("amyloid antibody phase 2 topline results did not meet
  primary endpoint", with the month and year). The newswires refuse a direct read, but this search
  reaches them. It is here because of one miss: on 2026-10-30 a company the amyloid entry does not name
  announced that its antibody had failed, and no reader on either model found it until a search worded
  this way was tried. If the search tool will not take a limit to named sites, put the site names in
  the query's words and say so in `limits`.

From 2026-11-09 the fixed brief adds a fourth dated source, the filings site's full-text search by date
(`filings: ` in front), which is read with `curl` and reaches company announcements that a web search
does not find while they are days old.

Each dated query is listed in the item's `queries` exactly as run, with `registry: `, `papers: ` or
`newswire: ` in front. They do not count toward the two to four web searches of cap 3 (ruled by John
2026-11-09). There is no fixed number of them: a record normally needs the four above (the registry
twice, the papers once, the newswires once), and a record whose test names several drugs or conditions
runs as many more as it takes to cover them.

**B. Open what the dated sources return.** Every result dated in the window that may bear on a record is
opened and its date and wording checked on the page before anything is written about it. When a page
refuses, take another road before calling the record quiet: the registry's data interface, Europe PMC or
Crossref for a paper, the filed copy on `sec.gov` or the wire text on a news site for a company's
release. A quiet verdict that rests only on pages that would not load says so in `found`.

**C. Results that count against, and anything that bears on an estimate.** A failed or stopped trial, a
withdrawal, a safety hold, a company setting a treatment aside, or a result for it that a careful person
would weigh when revising the estimate, is a `flagged` item whose `for_john` begins "Bears on the
estimate, towards later:" (or "towards earlier:"), then two sentences: what happened, on what record, and
why it cuts that way. The reading still may not touch an estimate. No fifth verdict is added (ruled by
John 2026-11-09), so the validator and the site are unchanged. A registry status that now differs from
what the records say (a trial the records call completed that the registry calls stopped) is flagged the
same way, as a correction for John.

**D. A field-wide sweep, once a reading, in its own run (from 2026-11-09; John's ruling: "Split into two
runs").** The sweep is done one hour before the reading by a second scheduled run, which follows
`docs/weekly-sweep.md` and publishes `docs/readings/sweeps/YYYY-MM-DD.md`. It was split off because the
search tool's allowance of about 200 web searches a run, shared by every helper, ran out part-way through
the reading of 2026-11-09 and cut the sweep and 30 records short. The reading looks for the sweep file
dated its own `read_on` (the newest, if there is more than one). If it is there, the reading starts no
sweep helper: it uses the file, and opens the source behind any of its stories itself before that story
goes into an item or a publication record. If the file is missing, the reading starts the sweep helper
of part E as before and says so in `limits`. What the sweep covers: one reader starts from the field's
sources and not from the
records: the two regulators' announcement pages, the field's own press (Longevity.Technology,
lifespan.io, Fight Aging!), the headlines of the trade press where its articles refuse, Europe PMC for
the main journals by date, the registry for trials first posted or with results first posted in the
window, and the results releases of the large companies the records name. A story that matches a record
is handed to that record's item. A story that matches none is listed in the report and the worklog
entry, every one of them, and the `summary` names those a visitor to the site would call news about the
field (the summary is printed on the site, so it stays a paragraph; a story left out of it for length is
named under "Limits that cut"). The reading may not add a record; proposing one is a line for John. The
`limits` line says which of these sources were reached.

**E. Who reads what, and the fixed briefs (in force from 2026-11-09; John's ruling: "All Fable 5.2"; the model changed to Opus 5.5 on 2026-11-27, see below).**
This part replaces the sentence in step 1 that says a helper's brief "is this step and the caps".

- **One model throughout.** The routine's model field is set to Opus 5.5, and the main session starts
  every helper without naming a model, so that each helper runs on the main session's model. The main
  session says in `limits` which model it is running on. If the routine could not be started on Opus
  5.5 and is running on another model, the reading goes ahead, and the first line of the report and the
  `limits` line both say so.
- **Why Opus 5.5 and not Fable 5.2 (changed 2026-11-27, John's ruling that every tracker's news run
  uses the latest Opus).** On Sunday 2026-11-22 both this reading and the sweep were refused within
  seconds of starting, because the account's weekly Fable allowance was already used up; nothing was
  read and nothing warned anyone. The allowance resets on Wednesdays at 1 pm Pacific, so a Sunday run
  comes late in its week. The comparison of 2026-11-09 that chose Fable 5.2 did not test Opus 5.5, so
  how Opus readings compare on the 21 top-graded stories is not measured.
- **Helpers always read.** The main session does not read the records itself. It shares all of them
  among record readers. The sweep of part D comes from its own run; only if its file is missing does
  the main session start one more helper for it.
- **The briefs are fixed.** A record reader is given the whole text of
  `docs/reading-briefs/record-reader.md`, and the sweep helper the whole text of
  `docs/reading-briefs/sweep.md`, word for word, with only the values in curly brackets filled in (the
  window, the helper's records, the repository's path, the output file). The main session does not
  shorten, summarise or reword a brief, and adds no limit of its own: no number of searches, pages or
  minutes. This is here because of one finding: in the week of 2026-11-02 the scheduled reading's main
  session briefed its helpers in its own words, and the reading found 3 of the week's 21 top stories;
  readers on the same model given the fixed brief found 12 and 9.
- **Group size.** A record reader gets no more than eight treatments, or no more than ten claims or
  self-experiments, grouped in the order of step 1. Eight is the size the comparison used; ten is the
  size the reading of 2026-11-09 used for claims. The numbers are there so that each record gets a
  reader's full attention and so that a stopped reader loses little (part F). They are not tested
  against other sizes, so a reader's note that its group was too large to read properly goes under
  "Limits that cut".
- **Output files** go in a working folder outside the repository. Each record reader writes its items
  in the reading record's layout and a notes file; the sweep writes one file. The briefs say what goes
  in each.
- **What the main session does with them.** It checks that every record has an item and that each
  items file loads. It opens every source behind a flagged item itself (step 1, "Helpers"). It decides
  every move itself: a helper never files `moved`, it flags with "May meet the test for the next
  stage:", and the main session opens the record and either moves the leaf under step 3 and the caps or
  leaves the item flagged. It does the weighing of part C, logs the publications from the notes files
  (step 2, after reading each page itself or naming the road the helper took), hands the sweep's
  stories to the records they match, and builds the shortlist of part H from the notes files and the
  sweep.
- **Showing the depth of the reading.** The report gives one line per helper: records read, dated
  queries run, web searches run and pages opened, taken from the helper's notes file. The `limits` line
  gives the totals, and for the sweep how many paper titles its queries returned and how many it read.
  A helper that opened very few pages for its group is named in the report, so that a shallow reading
  shows.

**F. Save as you go, and one retry.** Each helper writes its output file again after every record, and
keeps its wording at the level of news: what was published or announced, when, by whom, and the link.
A helper that ends without a complete file is run once more with its group split in two. A record still
unread after that is left out and named in the summary, as step 1 already says. (In the trial a safety
filter stopped one Fable 5.2 reader while it was writing, and its nine records were lost until two
smaller readers reread them.)

**G. File what you said you would flag, and put them in order.** Before writing the reading record, the
main session rereads its own notes from the run and checks that every item it said it would flag has a
flagged item. (On 2026-11-08 the run's log shows a note to flag an announcement that was then filed
quiet.) The report lists every flagged item, in this order and under these three headings, so that the
order does the work a count would: first those that bear on an estimate or a stage; then those that need
John to do something (a correction, a merge, a ruling); then the rest, one line each.

**H. The report gains a story shortlist (step 9).** After the flagged items: every story from the week
that passes this test, ranked: it is dated in the window, its source was opened, and a visitor to the
site would care. Each has its date, the source, the record it bears on (or "no record"), and one line on
why a visitor would care. This is a list for John, not a post. John agreed on 2026-11-09 that a news
post may be written about a story that changes no record, and said he is leaning towards all news of
interest to the project being worth writing about. That changed his rule of 2026-10-18: since
2026-11-14 a post of the kind "a story from the field" (`kind: story`) may be written about a story
that changes no record, under `docs/news.md`, and `scripts/check_news.py` accepts it. The reading
still writes no post itself: the shortlist is where the stories go, and a post is drafted from it
separately and waits for John's approval.

**Not in this step, each its own piece of work:** the change to the news rule and
`scripts/check_news.py` (agreed 2026-11-09, built 2026-11-14 in `docs/news.md`); the monthly check by a non-Claude model of
what the readings missed (agreed 2026-11-09; `scripts/miss_check_gemini.py`); a one-off check of the
records for older facts they lack (agreed 2026-11-09); a place in the reading record for stories with no
record (a layout change); and the same changes on the four sibling sites. (The comparison of model
arrangements was run on 2026-11-09 and part E follows from it.)

### 2. Log the publications

For every paper, regulator's record, registry entry or company release that a `noted`, `moved` or `flagged` item rests on, and whose own page you have read, add a publication record under `data/papers/` (unless that publication is already there, which the item says) in the layout `docs/record-schema.md` gives: id from the first author's surname and year (a company's name for a release; a word added when two collide, as `hickson-2019-senolytics` would), `date` the record's own date as text, `added_on` the reading's date, `authors` as printed (the first twelve and a count when there are more), `title`, `venue` with volume and pages where they exist, `link`, a `finding` of two to four plain sentences with the numbers that matter, the `leaves` and `branches` it bears on, `moved_range = false`, `settled_stage = false` (true only when step 3 makes it a stage record), a `verify` list for anything on the page you could not confirm (or, better, leave it out), and a `notes` line naming the reading in words ("Logged by the weekly reading of 2026-10-25."). No more than three per item. "Read" means opened and read, and it includes a company's own release (read as wire text if its page refuses), a regulator's decision, a registry entry read through its data interface and an open copy of a paper; a page that asks for a sign-in is logged from the abstract, with a `notes` line saying so. A record is not left unlogged because it is dated before the window: the window decides what is news, not what is logged. Never edit a publication record that already exists; if one is wrong, say so in the report. Check each file with `python3 -c "import tomllib,sys; tomllib.load(open(sys.argv[1],'rb'))" data/papers/X.toml` and then `python3 scripts/compute.py validate`.

### 3. Move a leaf (`moved` only)

Edit the leaf's TOML by text, keeping its layout and key order. Add an `[[earlier_stage]]` table carrying the current `stage`, `stage_reached_on` as `reached_on`, `stage_record` as `record` and `stage_publication` as `publication` (if any). Set `stage` to the new rung (`shown-in-animals` or `first-human` only), `stage_reached_on` to the date the record itself gives as text (the event's date for an event the record dates, the publication date for a study), `stage_record` to the record's address, and `stage_publication` to the id logged in step 2 (then set that publication's `settled_stage = true`). Append a `[[revision]]` with `date` the reading's date, `field = "stage"`, `old` and `new` the rung keys, `why` beginning "The weekly reading of YYYY-MM-DD" with one sentence naming the record in words ("found the peer-reviewed report of the first person treated, Smith and colleagues, 2026-10-20"), and `publication` the id. Do not touch the `[estimate]`: its rungs are still above the new stage, by the limit on which rungs you may move onto. Run `python3 scripts/compute.py validate`. If it fails, revert the leaf (`git checkout -- data/leaves/X.toml`), set the publication's `settled_stage` back to false, mark the item `flagged` with the error in `for_john`, and continue. Never edit a leaf you did not mark `moved`; no more than three moves in one reading (the fourth is flagged, "over the cap").

### 4. Rerun the headline (only if a leaf changed)

`python3 scripts/compute.py run`. It validates, plays the tree out and rewrites `data/headline.json`; the seed is fixed, and a move onto the two lower rungs changes no drawn year, so the three numbers should come out the same and the changelog line says so. If they differ, something is wrong: stop, revert the leaf, flag the item with what you saw, and do not run it again. If no leaf changed, do not run it.

### 5. Write the reading record

Write `data/scans/YYYY-MM-DD.toml` exactly in the layout `docs/record-schema.md` gives under "The scan record": `id` and `read_on` the reading's date, `covers_from`, `ran_at` from `date -u +%Y-%m-%dT%H:%M:%SZ`, `run_by = "scheduled"`, `commit_before`, `leaves_read`, `claims_read`, `experiments_read` (each equal to the number of items of that kind), `searches` (the number of distinct searches across all items; the validator counts them), a `summary` paragraph (what the week brought, what moved, what was logged, what could not be done, and what was done: the window and its overlap, whether helpers read), a `limits` line (required from the reading of 2026-10-25; one to three plain sentences: how many pages were opened and of which kinds, which kinds were refused and what was done instead, that the search tool cannot limit results by date, whether helpers did the reading), then one `[[item]]` per record in the order read, with exactly one of `leaf`, `claim` or `experiment`, `verdict`, `queries`, `reused` and `search_short` where step 1 asked for them, `found` (one to three plain sentences, absolute dates), `sources` for every verdict but quiet, `publications` for noted and moved (and for flagged when one was logged), `moved_from` and `moved_to` for a move, `for_john` for flagged, and `sibling_stage` and `sibling_agrees` on the five shared leaves. If the folder already has a file dated the reading's date, suffix `-2`. Run `python3 scripts/compute.py validate`; fix what it names before going on.

### 6. Changelog

Add one line under a `## YYYY-MM-DD` heading at the top of `CHANGELOG.md` (create the heading if the day's is absent): "Weekly reading (scheduled task, YYYY-MM-DD): N treatments, C claims and E self-experiments read, M moved a rung, K publications logged, F flagged for John; record at data/scans/YYYY-MM-DD.toml." Name each moved leaf with its rungs before and after and the record, each publication logged with first author and year, and the headline before and after if it was rerun, in the same line.

### 7. Publish: one command

    python3 scripts/publish.py --push \
      --message "YYYY-MM-DD: weekly reading, N read, M moved, K logged, F flagged" \
      --fallback-branch claude/reading-YYYY-MM-DD

It validates, runs the tests, writes the site's data, builds the site, shows what changed, and commits everything as one commit and pushes main; the deploy action on GitHub builds and publishes the site from that push. If it stops before building, the reading's edits broke a rule: read the message, fix or revert, and run it again. If it stops at the site build for a reason that is not the records (Node missing, packages not downloading), run `python3 scripts/export.py --check`, then `git add -A && git commit` with the same message and `git push origin main`, and put the build error in the report. If the push to main is refused, the command pushes the same commit once to the fallback branch and says so; report the branch name so John can merge it, and do not retry. If that push is refused too, put the reading record's contents in the report and stop. The commit message must carry no relative or month-name date (the repository's hook refuses one).

### 8. Worklog entry

If the Time-Assembler connector is reachable, write one `progress` entry on the project "Outrunning Ageing" (id `50c51ff2-08c5-40de-a8ca-f46b8fd9f8f2`; `list_projects` if that fails), `repo = "outrunning-ageing"`, titled "Weekly reading YYYY-MM-DD: N read, M moved, K logged, F flagged", with the counts, each move, each flagged item's `for_john` line, and the branch if the push fell back. Plain language, no bare ids. If the connector is not reachable, say so in the report and skip this step; the nightly sweep backfills.

### 9. Report

Send John one short message, a numbered list and nothing else: first what he needs to do (each flagged item with its `for_john` line, and the merge if the push fell back to a branch), then one line per move with the rungs before and after and the record, then one line per publication logged (first author, year, what it bears on), then one line with the counts (read, searches, verdicts, records short of two searches, records not read). No prose, no summary of quiet records.

### Standing rules

- Plain language, American spelling (but "ageing"), absolute dates, commas rather than dashes, and no bare ids. In the reading record's printed lines (everything but `queries`) there are no ids at all: a treatment, a claim, a self-experiment and a publication are named in words, as "Writing for visitors" in `docs/record-schema.md` says (ruled by John 2026-10-18). In the report to John, the id goes beside the words.
- Read, do not infer: a rung moves on a record about its test, not on mood about the field. A self-experiment moves no leaf. A claim is judged by John.
- One reading, one commit, made by the publish command. Never force-push, never rebase, never touch a branch other than main and the one fallback branch.
- If anything in this file cannot be followed as written, do the parts that can, flag the rest for John in the report, and never improvise an edit outside the limits above.

## Deferred, and why

- **Readings shown on the claims and self-experiments pages.** The export carries each record's last three readings; the pages show the treatments' only, until the first audit says the others earn the space.
- **Reader-submitted items** ("did this move anything?"): a GitHub issue through the disagree page, answered by a reading item. No new machinery.
- **Searching beyond the open web** (journal feeds, the registries' own interfaces): the settlers name their records and a web search reaches most of them; add a per-source fetch only once a reading has demonstrably missed something a feed would have caught. **Done 2026-11-09:** readings of 2026-11-01 and 2026-11-08 missed what the registry and the newswires showed, and step 1a part A now reads them.
- **The reading proposing new leaves**: it may flag a gap; adding a leaf is John's and the yearly review's.
- **The sibling check filing a reading on The Upgrade Tree.** The item records the sibling's stage and flags a disagreement; filing on the other site needs that repository attached to the run, which is a change to the routine John makes once a disagreement has happened.
