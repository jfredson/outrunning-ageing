# Held story post of 2026-12-20: an Alzheimer's antibody cleared as much amyloid as the approved drugs, but did not slow decline

The draft: `news-held/2026-12-20-an-alzheimers-antibody-cleared-amyloid-but-did-not-slow-decline.md`.
A "story from the field" post (`kind: story`, `docs/news.md`), drafted 2026-12-20 by Claude from story 2
of the weekly sweep of 2026-12-20 (`docs/readings/sweeps/2026-12-20.md`), with the matching item of the
weekly reading of 2026-12-20 (`data/scans/2026-12-20.toml`, the entry
`antibody-clears-amyloid-from-the-brain-and-slows-decline`). No record changes. **Held, not published:**
John says yes or no from the Outrunning Ageing ballot task in TimeAssembler.

The entry carries a separate open question on its estimate (how widely the approved antibodies are used).
The post stays off it: it says nothing on uptake, wide use or the estimate, and names the entry in one
sentence saying nothing on it moves because it rests on the approved drugs' own trials. It does not argue
with the entry's test.

## Promotion gate (rule 3.3, part 4)

`python3 scripts/compute.py validate` on 2026-12-20: "0 claim(s) marked to verify; 0 record(s) marked as
worked examples". The publishing job runs the site's checks again on the day it publishes.

## Facts, each against its source (opened 2026-12-20)

**Acumen's presentation**, "ALTITUDE-AD Phase 2 Topline Results, December 2026", exhibit 99.1 to the
current report filed 2026-12-18,
https://www.sec.gov/Archives/edgar/data/1576885/000162828026080412/acumen_altitude-adxtlrx2.htm. The
report itself (https://www.sec.gov/Archives/edgar/data/1576885/000162828026080412/abos-20261214.htm, item
7.01) says: "On December 18, 2026, the Company posted a presentation to its website ... The presentation
describes the topline results". So the story date is 2026-12-18. The deck calls itself topline results; the
post calls it "a detailed presentation of its trial's results", not a full report or a paper.
- 542 people, early Alzheimer's: "The study enrolled 542 individuals with early Alzheimer's disease (mild
  cognitive impairment or mild dementia due to AD)". Registry: enrollment 542, actual.
- Every four weeks, 80 weeks, about 18 months, two doses or placebo: design slide "Sabirnetug 35 mg/kg Q4W
  ... Sabirnetug 50 mg/kg Q4W ... Placebo Q4W", "Double Blind Treatment Period (80 weeks)", "Primary Endpoint
  Change in iADRS at 18 months".
- Main and key second measure, neither met: "ALTITUDE-AD trial did not meet primary or key secondary
  clinical endpoints". The registry's primary measure is the iADRS, "a validated composite of cognition and
  function" (so "a score that combines tests of memory and thinking with everyday tasks"); the key secondary
  is the CDR-SB ("a standard rating of dementia").
- 1.3, 1.5, 1.1 points, higher is worse, could be chance: CDR-SB table, "LS Mean change from baseline (SE)
  1.3 (0.18) 1.5 (0.17) 1.1 (0.17) p-value versus placebo 0.309 0.517"; chart label "Higher CDR-SB = greater
  worsening".
- Amyloid about 71 and 77 falling to about 15 at 76 weeks, placebo above 80: observed values table,
  "Baseline ... Mean 83.7 / 70.8 / 76.7", "Visit 76 ... Mean 81.8 / 15.0 / 15.5" (placebo / 35 / 50 mg/kg).
- Lecanemab about 78 to about 23, not head to head, run differently: comparison table "Baseline 77.92 ...
  Endpoint 22.99" for lecanemab (citing van Dyck, NEJM), with the footnote "There have been no head-to-head
  clinical trials ... Study designs and protocols for each product candidate were different, and as a
  result, results may not be comparable".
- "cleared ... about as far as the approved drugs do": "Sabirnetug reduced amyloid plaque as measured by PET
  to levels comparable with approved Anti-Amyloid Treatments (AATs)".
- Blood and spinal fluid markers "by amounts the company calls comparable": closing summary, "consistent
  effects on multiple imaging and fluid biomarkers that were comparable to those of other anti-amyloid
  antibodies".
- Brain swelling in about 1 in 10, none serious: "Incidence of ARIA-E: 10.6% on 50 mg/kg sabirnetug, 10.5% on
  35 mg/kg sabirnetug, and 0% on placebo", "There were no serious ARIA-E events reported during the
  double-blind period".
- About 85 percent at the mildest stage the trial allowed: "~85% CDR-GS 0.5; 15% CDR-GS 1.0"; the trial's
  entry criterion is "Global CDR 0.5 or 1.0 at screening".
- 1.3 against 1.66 and 2.42, read from the other trials' reports: placebo slide, "ALTITUDE-AD Placebo
  decline · Week 80 -1.3 CLARITY-AD Placebo decline · 18 months -1.66 TRAILBLAZER-ALZ-2 Placebo decline ·
  Week 76 -2.42", with "CLARITY-AD: placebo curve re-plotted from published figures (approximate)" and
  "Donanemab (TRAILBLAZER-ALZ 2): placebo change of 2.42 at week 76 (Sims, JAMA 2023)".
- The company's explanation, called a hypothesis: "Emerging hypothesis: lack of clinical effect may have been
  due to the baseline severity of trial population and limited decline observed during 18 mos. placebo
  period"; closing summary, "could be related to a very mild patient population".

**Acumen's report of 2026-10-30**,
https://www.sec.gov/Archives/edgar/data/1576885/000162828026068425/abos-20261030.htm, item 8.01: "On October
30, 2026, the Company announced that ... the clinical trial did not meet its primary endpoint ... the
Company plans to cease development of sabirnetug, including the open-label extension portion".

**Acumen's home page**, https://acumenpharm.com/: "sabirnetug, is a monoclonal antibody that selectively
targets toxic soluble AβOs"; amyloid-beta oligomers "are soluble protein aggregates ... shown to be a primary
and persistent driver of Alzheimer's-associated neurodegeneration". The post: "built to catch the smaller,
loose clumps ... which the company holds to be the main driver of the damage".

**Background.** Two antibodies approved in the United States that clear plaques and slow decline modestly:
the Wikipedia articles on lecanemab and donanemab, and the entry's own description ("The effect is modest").
"Not yet published in a journal": no paper is cited for the results in the deck ("Data on file").

**Left out.** The sweep and the reading call this "a full report"; the filing calls it topline results, so
the post does not say "full report". The deck's subgroup figures (slowing in the small group with milder
dementia) are left out: small, many comparisons, and the deck's chart labels are hard to read reliably. The
reading's notes on uptake, Germany's price, Brazil's clinics and a pooled analysis by sex are left out by
design.

## Links opened 2026-12-20

Answered 200 and read: both Acumen filings on sec.gov, Acumen's home page, the trial registry entry
NCT06335173 (also read through the registry's data interface: ALTITUDE-AD, 542 actual, primary measure
iADRS), and the Wikipedia articles on Alzheimer's disease, amyloid beta, lecanemab and donanemab. The entry's
page on outrunningageing.com answered 200. Not used: the deck's lecanemab citation on nejm.org (403 to a
script) and Acumen's investor presentations page (403).

## Plain reading pass

No tool is named. Dates in prose are written "December 18th, 2026" and "October 30th, 2026". American
spelling; the post does not need the word "ageing". No betting words. No internal words. Every paragraph that
states a figure carries a link. Each company figure is given as the company's, and its own caution on
comparing trials is passed on.
