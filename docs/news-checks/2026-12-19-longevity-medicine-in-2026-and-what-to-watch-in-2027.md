# The year-end post for 2026: sources and checks

The post: `site/src/content/news/2026-12-19-longevity-medicine-in-2026-and-what-to-watch-in-2027.md`,
a "year in review" post (the kind John ruled on 2026-11-15, `docs/news.md`), drafted
2026-11-15 and dated for the publishing week John set (2026-12-28 to 2026-12-31). **Not published.**
It sits on its own branch and pull request, and John approves it first (tracker pattern, rule
4.18). Merging it deploys the site, but the post, dated 2026-12-29, stays off every page until a
build on or after that day. Every entry it names shows a dated change in 2026, as the kind requires.

## Promotion gate

`python3 scripts/compute.py validate` on 2026-11-15: "0 claim(s) marked to verify", every record valid.
But the weekly reading of 2026-11-15 carries 34 items left for John's decision, among them the two
Japanese approvals of 2026-03-06 that the post's first section is about. The post says plainly that
the decision is not yet made. If John rules before publishing, the third paragraph of that section
must be rewritten to say what was decided, and the post may then be about a change to the records as
well as a story.

## Facts, each against its source (all opened 2026-11-15)

- **Sumitomo Pharma, 2026-03-06** (https://www.sumitomo-pharma.com/news/20260306.html): conditional and
  time-limited approval in Japan "as of March 6, 2026"; dopamine-making nerve cell precursors grown from
  donor iPS cells; for Parkinson's disease with an inadequate response to existing drugs; "the world's
  first iPS cell-derived regenerative medicine".
- **Cuorips, 2026-03-06** (https://cuorips.co.jp/news-en/20260306): conditional and time-limited
  approval from Japan's health ministry; heart-muscle cell sheets from donor iPS cells; "patients with
  severe ischemic heart failure who have exhausted conventional treatment options"; "the world's first
  approved therapy using cardiomyocytes derived from iPS cells for the treatment of heart failure".
- **Cuorips, 2026-10-01** (https://www.cuorips.co.jp/news-en/200261001): insurance cover from
  2026-09-01; first insured operation 2026-09-29 at Osaka Police Hospital. The English news list
  redirects to plain http; the notice itself answers on https.
- **Sumitomo Pharma's results presentation, 2026-10-30**
  (https://www.sumitomo-pharma.com/news/assets/pdf/eir20261030.pdf, read as text): first transplant in
  the post-marketing (phase 4) study at Kyoto University Hospital in October 2026; about 1 to 2 patients
  in its financial year 2026, about 10 in 2027, 10 to 20 in 2028; priority to study patients, wider use
  after the study. The post says "its next financial year" rather than giving months, because the
  document does not say when the year starts.
- **Ace Alzheimer Center Barcelona, 2026-04-27**: 71 patients completed the 15-month programme; "under
  routine clinical practice conditions".
- **Life Biosciences, 2026-06-09 and 2026-10-08**: first patient dosed in a phase 1 trial in glaucoma
  and NAION; three glaucoma patients, no dose-limiting toxicity or serious adverse events through day 56;
  visual-field improvement in 2 of 3, which the company calls "preliminary signals"; escalation to the
  second dose level. The register (NCT07290244, through its data interface): 18 planned, primary
  completion 2027-05, completion 2032-03.
- **COSMOS clock paper** (https://doi.org/10.1038/s41591-026-04239-3): the journal's page asks for a
  sign-in; the abstract was read through Europe PMC's data interface (PMID 41803341): prespecified,
  958 participants, PCGrimAge −0.113 and PCPhenoAge −0.214 years a year, cocoa no effect, "small
  effects". The points about five clocks without correction and likely false positives are from the
  full-text reading of 2026-10-19 recorded on the entry. "Older adults" rests on that entry's
  description (about 70 on average). COSMOS register entry NCT02422745 confirmed by data interface.
- **Koning and others** (https://doi.org/10.1038/s42255-026-01643-4): abstract through Europe PMC (PMID
  42823536): phase 2, 31 people, 47 against 7 per cent, "proof-of-principle". The dropouts and the
  least-favourable count (P = 0.068) are from the full-text reading of 2026-10-20 recorded on the
  paper's record.
- **ZEUS**: the journal's page refuses automated visitors; figures from the American College of
  Cardiology's report and Mass General Brigham's release, as in the ZEUS post. HERMES closed: Novo
  Nordisk's report of 2026-11-04 on the securities regulator's site ("ZEUS and HERMES did not meet the
  primary endpoint"; the closure is in the record's reading of the same document).
- **Metformin frailty trial** (https://www.medrxiv.org/content/10.64898/2026.07.27.26359055v1, a
  preprint; abstract read through Europe PMC): 145 people, about 72; no difference on the Fried score
  without the weight-loss item; frailty index and two clocks slightly slower.
- **TAME**: the archived sponsor page of 2026-07-04 reads "Raising Funds to Launch".
- **Reagan-Udall Foundation meeting summary** (read as text): meeting held 2026-05-27; "no FDA-approved
  pathway currently exists for an aging indication"; "no validated aging biomarker".
- **The site's numbers**: `data/headline.json` (computed 2026-11-09): 2058; 4.27 per cent before 2050;
  first run 2026-10-16 at 2.66 per cent; the October 17th runs at 3.35 and 4.09; ends at 2035 (lag 3)
  and 2095 (lag 15); the two slowest groups at 2044. Most-likely years changed since launch: six, five
  later (chromosome-end drug, joint surface, weight-loss drugs' wide use, insulin cells, anti-inflammatory
  wide use) and one earlier (cataract drops).
- **2027 items**: ARTEMIS register entry (NCT06118281: about 10,000, active and not recruiting, primary
  completion 2027-01-29) and Novo Nordisk's release of 2026-07-31 (first half of 2027); Scribe
  Therapeutics' report of 2026-11-12 on the securities regulator's site ("initial clinical data expected
  in the first half of 2027" for STX-1150); Loyal's release of 2026-01-13 as carried by Yahoo Finance
  ("apply for XCA next year") and its page for vets (manufacturing section and conditional approval "In
  progress"); the Loyal claim of 2025-02-26 in the claims log; the San Antonio trial (NCT07923630: phase
  2, 1,200, "Aging", start 2027-01, primary completion 2030-12, collaborator the Department of Health and
  Human Services).

## Link what you name (rule 4.17)

Opened 2026-11-15 and answering: Sumitomo Pharma and Cuorips home pages; Wikipedia on induced
pluripotent stem cells, dasatinib and metformin; Ace Alzheimer Center Barcelona; Life Biosciences; the
COSMOS register entry; Novo Nordisk; the Reagan-Udall Foundation; Scribe Therapeutics; Loyal; UT Health
San Antonio. Kyoto University Hospital is linked to its Wikipedia article; the Osaka hospital is not named in the post. ER-100, STX-1150, ARTEMIS and TAME are linked through their own source in the same
sentence. Intellia's home page refuses automated visitors (it was dropped from the post with its item).

## Plain reading pass

No internal words (node, leaf, rung, scan, ledger, schema, settler); "hallmark", "senolytic" and
"epigenetic" not used. Dates in prose month-first with ordinals, as in John's edits to the ZEUS post. No
tool named. No line on who decided or what waits for whom; the open decision is said in the first
person. `scripts/check_site.py` on a full build: no note addressed to John.

## Not done

The cold-reader check (the lay read) is for John. The share kit is not written.

## Update of 2026-12-10

Redrafted by Claude on 2026-12-10 from the year-in-news report of that day
(`timeassembler/docs/drafts/year-in-news-2026/outrunning-ageing.md`), after merging `origin/main`. The
date stays 2026-12-29. The prose went from about 1,950 to about 2,590 words (link addresses not counted),
within a third of the original. Still **not published**; John approves it first.

### Promotion gate, again

`python3 scripts/compute.py validate` on 2026-12-10: "1 claim(s) marked to verify". The open check is on
the publication record for the 2016 telomere supplement trial (Salvador and others), from the weekly
reading of 2026-12-06: whether the paper's date is 2016-03-30 online or the December 2016 issue. The post
does not use it, but it must be cleared before any post goes live.

### The figures, recomputed

`scripts/compute.py run` on a copy of `data/` (so `data/headline.json` on this branch is untouched),
2026-12-10: 2058; 4.31 per cent before 2050; nothing after 2100; ends at 2035 and 2095. Seven of 45
treatments in clinical use (the amyloid antibody, the heart-protein drug, semaglutide for heart attacks,
cartilage grown from a patient's cells, colchicine, plasma exchange, the heart sheets). The report's
"7 of 45" and "4.31 per cent" are right. Branch middle years: worn-out cells 2043, damaged DNA 2044, the
cell's settings 2044, measuring ageing 2040, energy and fuel 2028, replacing parts 2026, inflammation and
signalling 2026, broken proteins 2023. Groups counted in 2026: replacing parts (cartilage 2016, heart
sheets 2026) and inflammation and signalling (colchicine 2021, plasma exchange 2026). Before the heart
sheets, replacing parts stood at 2032 (headline history of 2026-11-09).

**The two slowest groups.** Unrounded middle years, from a copy of the script that prints them: damaged
DNA 2044.49, the cell's settings 2044.16, worn-out cells 2043.40. Damaged DNA is the slowest group in 36
per cent of runs, the cell's settings in 31, worn-out cells in 24, measuring ageing in 9. So the post's
pair (damaged DNA and the cell's settings) is right. The published post of 2026-11-27 names "worn-out
cells and damaged DNA, which I estimate around 2043 and 2044" as examples of the slowest; it leaves out
the cell's settings, which is slower than worn-out cells. Not changed on this branch.

**Most-likely years changed since launch.** Rechecked from the revisions in `data/leaves/`: still six,
five later (chromosome-end drug 2036 to 2048, insulin cells 2028 to 2032, weight-loss drug's wide use,
cartilage's wide use, anti-inflammatory wide use 2032 to 2035) and one earlier (cataract drops). The
history's first run was 2.66 per cent and the October 17th runs 3.35 and 4.09.

### New facts, each against its source (opened 2026-12-10)

- **Pig kidney bridge.** Mass General Brigham's page: Tim Andrews, 271 days without dialysis, deceased-donor
  human kidney in January 2026, "the first transition to human kidney transplantation". The page gives no
  publication date, so the post dates only the human transplant.
- **Pig heart trial.** United Therapeutics, 2026-05-15: EXPRESS study of UHeart cleared under an IND; an
  initial cohort of up to two. The release does not say it is the first such trial, so the post does not.
- **A year without dialysis.** eGenesis and Mass General Brigham, 2026-11-23; the site's post of
  2026-11-27 for the details. RESTORE: 33 patients, start expected in the first quarter of 2027.
- **ZEUS and the two stopped trials.** pharmaphorum, 2026-09-07: HERMES and ATHENA stopped after an interim
  look suggested they "would be unlikely to show a positive result"; ARTEMIS is the "only one remaining
  shot on goal". ZEUS figures as in the original checks above.
- **Pelacarsen.** American Heart Association newsroom, 2026-11-07: 8,323 adults, Lp(a) down 78 per cent,
  "no change in the time to occurrence" of a major adverse cardiovascular event.
- **Inclisiran.** Novartis, 2026-11-23: ORION-4, over 16,000 randomised; significant reduction in major
  adverse cardiovascular events; no figures; full results in the first half of 2027.
- **STAREE.** European Society of Cardiology, 2026-08-29: atorvastatin 40 mg in 9,971 people aged 70 and
  over without heart disease, diabetes or dementia; major events 6.0 against 8.3 per cent (30 per cent
  lower); death, dementia or persistent disability 12.8 against 13.6 per cent, P = 0.25.
- **The count of trials.** The Lancet Healthy Longevity, 2026-11-23, read in full on the publisher's page:
  193 trials, 152 (79 per cent) in established disease; the authors say the pattern "likely reflect[s]
  regulatory and market approval constraints"; no trials for genomic instability or telomere attrition,
  2 for epigenetic alterations. Full checks in the story post of 2026-12-10 on its own branch.
- **Vertex.** Third-quarter release, 2026-11-02: "decided to focus on accelerating the development of
  VX-017", which can reach more patients than zimislecel; "expects to advance VX-017 into pivotal
  development in 2027". No filing plan for zimislecel is given.
- **Alzheimer's.** Alzheimer's Association, 2026-07-13: subcutaneous starter dose of lecanemab approved, the
  full course can be given under the skin, at home after a provider guides the first two doses (the post
  says "most of it at home"). Alzheimer's Association, 2026-08-24: Elecsys pTau217, "the fourth
  blood-based biomarker test for Alzheimer's disease cleared by the FDA". Alzheimer Europe, 2026-03-20:
  NICE appraisals remitted for reconsideration; no date. medRxiv, posted 2026-12-03, not peer reviewed:
  191,579 adults; "particularly in MGB (0.4% in 2023 to 20.7% in 2025)"; the denominator is not given,
  and the post says so. Mentioned as news only; the wide-use years are not moved.
- **ARTEMIS.** Register NCT06118281 through its data interface: 8,350 enrolled (actual), active and not
  recruiting, primary completion 2027-01-29 (estimated), last updated 2026-11-24. The earlier "about
  10,000" is replaced.
- **Intellia.** Its filing on the securities regulator's site: target action date March 10, 2027 for
  lonvo-z in hereditary angioedema, "the world's first in vivo CRISPR-based therapy" if approved. The
  gene-editing entry's notes already say it would not meet that entry's test.
- **ER-100 register** (NCT07290244): 18 planned, primary completion 2027-05.
- **Loyal.** Release of 2026-01-13 (Yahoo Finance and Loyal's own copy at loyal.com/posts/loy-002-tas-announcement):
  "Loyal expects to complete the final major technical section and apply for XCA next year", that is 2027.
  dvm360 of the same day: "Loyal anticipates the final major technical section to be reviewed in 2027".
  Loyal's post of 2026-02-11: the final major requirement "is in progress" and Loyal "plans to submit it for
  review later this year". The two fit together: the section was to be submitted in 2026, and accepted and
  the application made in 2027. The post now gives both. **The dog-drug record was not changed**: its
  reading of "next year" as 2027 matches the release and dvm360, so there was no misreading to correct.
  Loyal's page for vets on 2026-12-10 still shows the manufacturing section and conditional approval "In
  progress"; whether that means submitted or not is not said, so the post does not call the plan missed.

### Links named for the first time (opened 2026-12-10)

Mass General Brigham and eGenesis (home pages); United Therapeutics, Vertex Pharmaceuticals, Intellia
Therapeutics, NICE and CRISPR gene editing (Wikipedia, since the company home pages of the first three
refuse scripts or loop); Novartis (home page); The Lancet Healthy Longevity (Wikipedia); every source link
above. The site's own pages linked (the posts of 2026-10-18, 2026-11-27 and both branch pages) exist in the
build.

### Records named

Added to `records`: the pig organ entry (dated changes 2026-11-27), the amyloid antibody entry (2026-11-21)
and the in-body gene editing entry (2026-11-27). Each shows a dated change in 2026, as the kind requires.

## Update of 2026-12-16

`origin/main` merged in (the switch to American spelling of 2026-12-13, and the weekly reading of that
date). The date stays 2026-12-29. Still **not published**; John approves it first.

### The figures, read again

`data/headline.json` as it is on `origin/main` (computed 2026-11-27, and the same file the live site
serves): 2058; 4.31 percent before 2050 (2.66 at the first run of 2026-10-16); 7 of 45 treatments in
clinical use; ends at 2035 and 2095; damaged DNA and the cell's settings at 2044; replacing parts, and
inflammation and the body's messaging, at 2026. Most-likely years changed since launch, from the
revisions in `data/leaves/`: six, five later and one earlier. `compute.py validate`: 0 claims marked to
verify.

### Every source opened again, and what changed in the post

Every link in the post answers. The New England Journal of Medicine and the securities regulator refuse
scripts but open in a browser. Each fact was read against its source on 2026-12-16. Changes:

- **The liver trial of dasatinib and quercetin** (full text read on the journal's page). The main result
  (47 against 7 percent, P = 0.021) already counts the four people with no second biopsy as not improved.
  The figure that is not clear of chance (P = 0.068) is the least favorable case: the three missing on
  the drugs counted as not improved and the one missing on placebo as improved. The post had said the
  result failed once the four were "counted as failures", which is the main analysis. Reworded to match
  the treatment's own page.
- **The metformin frailty preprint** (abstract). No difference on the main frailty score without the
  weight-loss item, but the frailty index improved (P = 0.022) and two clocks ran slower. The post had
  said "no benefit on frailty"; it now gives both halves. "Most often named as an ageing drug" had no
  source for "most" and is now "often named". "Large" dropped from TAME, since the archived page linked
  gives no size.
- **STAREE.** The European Society of Cardiology's release says the 9,971 people had no history of
  heart disease, diabetes or dementia; it does not call them healthy. The second measure is death,
  dementia or lasting disability (12.8 against 13.6 percent, P = 0.25), not time lived free of them.
- **The Lancet Healthy Longevity count** (full text read on the journal's page). The authors say the
  pattern "likely reflect[s] regulatory and market approval constraints and the absence of alternative
  endpoints"; "largely" was the post's word and is gone. "No agents targeted genomic instability,
  telomere attrition"; two trials for epigenetic alterations. The trials are those running on 2026-01-01.
- **The pig kidney bridge.** Mass General Brigham's page: 271 days without dialysis on the pig kidney,
  and a human kidney in January 2026. The post had said he "lived 271 days ... before moving to a human
  one" "earlier in the year"; most of the 271 days were in 2025, so the sentence now dates only the human
  kidney. "The longest such a kidney has worked" is the company's and hospital's claim and is said as theirs.
- **The pig kidney trial of early 2027** is eGenesis's own. The post called it "the first formal trial of
  a pig kidney", which the site's own post of 2026-11-27 contradicts (another company's trials are
  running).
- **ER-100.** The company's release is dated 2026-06-09 and does not give the day of the dose, and the
  register gives a study start of 2026-03-02. The post now says what the company said on June 9th, and no
  longer says the genes were "until now tried only in animals". Its register date of May 2027 is when the
  main safety data finish being collected, not when results appear.
- **ARTEMIS.** "The last trial" is now "the one large trial still running", with the report of the two
  stopped trials (pharmaphorum, 2026-09-07) and the company's "first half of 2027" (2026-07-31) linked.
- **Lecanemab under the skin.** The Alzheimer's Association says the full course can be given under the
  skin, at home, with a provider guiding at least the first two doses; the post now says that.
- **The earlier heart-sheet product.** The three regulator documents are linked directly: the review
  report on RiHEART (8 patients, "open-label, uncontrolled"), the list of approved products (HeartSheet,
  2015-09-18) and the decision of 2024-07-24 ("efficacy ... was not demonstrated").
- **Wording.** American spelling ("percent", "program", "favorable"), keeping "ageing". The title ends
  "and what to watch in 2027", and the heading is "What I found", so that the site is not written as if
  it watches or finds things itself; the preview card was redrawn for the new title. Novo Nordisk, the
  Food and Drug Administration and quercetin are linked at first mention. The in-body gene editing entry
  was taken out of `records`, because the post no longer says anything about it.

### Open points the post does not lean on

The post says nothing about the uptake preprint for the Alzheimer's antibodies, gives no wide-use year
for them, names none of the three stories found by the missed-story check of 2026-12-13, and states no
stage for any treatment whose stage is in question. The count of 7 of 45 in clinical use holds whichever
way those questions go, because none of the seven is among them.

### Checks

`export.py --check`, `test_compute.py` (119 tests), `check_news.py` (9 posts), a full build with
`NEWS_BUILD_DATE=2026-12-29` and `check_site.py`: all pass. Every internal link in the post exists in
the build.

## Made ready for John's read (2026-12-19)

Revised against the cold reader's report of 2026-12-16
(`timeassembler/docs/drafts/year-end-2026-share-kits/outrunning-ageing-cold-read.md`), the way The Quiet
Galaxy's year in review was before it was published. No source was added or dropped, and no record changed.

- **Title.** Now "The year in review: longevity medicine in 2026, and what to watch in 2027", under title
  rule 8 (John, 2026-12-17: a year-in-review post opens its title by saying so). Read beside the site's
  ten most recent titles, none of which opens the same way. The file name and address already fit the new
  title, so they keep their wording; the date in them still becomes the publishing day. The preview card
  was redrawn (`node scripts/social-image.mjs --posts ...`).
- **Summary.** Rewritten to name the three things the body leads on (the heart sheets, the pig kidney, the
  two heart drugs) and to say "what it did to my estimate" in place of "what moved on this site".
- **Sentences the cold reader could not follow, rewritten:** the site is named and its purpose said in a
  second paragraph; the five stages are defined, with "in use with patients" as "doctors can give it
  outside a trial"; all eight groups are listed; the post says why the two groups dealt with in 2026 did
  not move the year; a clock of biological age is defined, and the clock test is stated; the liver trial
  gives its group sizes (8 of 17 against 1 of 14, worked from the paper's 47 and 7 percent and its 17 and
  14 people) and says which way the four missing people were counted; STAREE says which figure is the
  statin's (12.8 percent on the statin, 13.6 on placebo, from the European Society of Cardiology's release,
  opened 2026-12-19) and that follow-up was about six years (median 5.9); the way the year is worked out
  is said in four plain sentences; "back earlier" is "earlier again"; "the claims log" is "my record of
  companies' promises"; the San Antonio trial says why "Aging" as its condition matters.
- **Cut:** the sentence "Of the six most likely years I changed for a treatment's next stage, five moved
  later", which the cold reader read as contradicting the rise in the chance before 2050; and, as the
  cold reader advised, the paragraph on the lecanemab injection under the skin and the wide-use rule for
  the antibodies. The antibodies' record stays in the post's list of records.
- **Late news, searched 2026-12-19:** no results yet from ARTEMIS (still due in the first half of 2027); no
  new Loyal filing; eGenesis's trial still expected to start in the first quarter of 2027. United
  Therapeutics' first trial transplant of a pig kidney was on 2025-11-03, so it is not a 2026 event.
- **Length:** about 1,970 words of prose, up from about 1,600, mostly the definitions the cold reader asked for.
- **Checks:** `npm run build` exited 0 (export, news check, build); `scripts/check_site.py` passed; the three
  test scripts passed; `compute.py validate` passed.

## Published (2026-12-19)

John gave the go on 2026-12-19 ("Publish it today"). The post was held on a placeholder date of
2026-12-29; its date, file name, address and preview card now carry 2026-12-19, and this file was
renamed with it. Nothing had linked or shared the placeholder address.
