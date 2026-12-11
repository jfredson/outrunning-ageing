# Story post of 2026-12-10: a count of 193 drug trials aimed at the causes of ageing

The post: `site/src/content/news/2026-12-10-a-count-of-193-trials-of-drugs-aimed-at-ageing.md`
Its share card: `site/public/news/2026-12-10-a-count-of-193-trials-of-drugs-aimed-at-ageing-card.png`
(made with `node scripts/social-image.mjs --posts <the post>`).

A "story from the field" post (`kind: story`, `docs/news.md`), drafted 2026-12-10 by Claude from the first
candidate of the news review of 2026-12-10 (`timeassembler/docs/drafts/news-review-2026-12-10/outrunning-ageing.md`).
No record changes, so the post carries no before-and-after line and says no estimate moved. **Not published.**
It sits on the branch `claude/ageing-trials-count-2026-12-10`, and John approves it before it goes live (tracker
pattern, rule 4.18).

## Promotion gate (rule 3.3, part 4)

`python3 scripts/compute.py validate` on 2026-12-10: "1 claim(s) marked to verify". The open check is on the
publication record for the 2016 telomere supplement trial (Salvador and others), added by the weekly reading
of 2026-12-06: which date the paper was first available, 2016-03-30 online or the December 2016 issue. It does
not touch this post, but under rule 4.11 no post goes live while any record carries an open check, so that item
has to be cleared first.

Cleared 2026-12-11: Europe PMC gives an electronic publication date of 2016-03-30 and Crossref the December 2016
print issue, so the record now dates the paper 2016-03-30 with both in its notes. `compute.py validate`: "0 claim(s)
marked to verify".

## Facts, each against its source (opened 2026-12-10)

**The review.** Angioni and others, The Lancet Healthy Longevity, https://doi.org/10.1016/j.lanhl.2026.100943.
The full text is open access and was read in full on the publisher's page
(https://www.thelancet.com/journals/lanhl/article/PIIS2666-7568(26)00127-3/fulltext) in the browser; the
publisher refuses scripts with 403. Europe PMC gives the abstract and the date (first published 2026-11-23); the
paper is not in PubMed Central. The page marks it "Review", "Online first", "Open Access", November 23, 2026.
- Affiliations: the first authors are at IHU HealthAge and the Gérontopôle, Toulouse University Hospital
  ("a team led from Toulouse, in France"). Other authors are in Nice, Milan, Baltimore and Las Vegas.
- "To our knowledge, no previous study has systematically reported the landscape of active clinical trials of
  geroscience agents": the post says "what its authors believe is the first full count".
- Method: ClinicalTrials.gov only, index date 2026-01-01; statuses not yet recruiting, recruiting, enrolling by
  invitation, active not recruiting; adults; drug or biological agents mapped to the hallmarks; three search
  steps; behavioural, lifestyle and caloric restriction trials excluded; standalone dietary supplements
  excluded; acute conditions and severe conditions such as cancer and HIV excluded; Phase 4 and completed trials
  excluded. "Modelled on the well established annual reports on the Alzheimer's disease drug development
  pipeline"; "in this first version of the pipeline".
- 193 trials, 131 candidate treatments; 41 (21%) in healthy people or people at risk of functional decline; 152
  (79%) in established age-related diseases (the 12 most prevalent, listed in the methods). Parkinson's disease and
  osteoarthritis 34 each, Alzheimer's 31: "most often Parkinson's disease, osteoarthritis or Alzheimer's disease".
- Phases: 61 Phase 1, 91 Phase 2, 41 Phase 3. Among the 41 healthy-population trials: 21, 14 and 6. Seven (17%)
  explicitly targeted ageing or healthspan (category A).
- Classes: stem cell-based therapies and cell-derived secretomes 78 (40%), metformin 15, colchicine 11,
  semaglutide 10. All three drugs are approved for other uses (the paper calls them repurposed).
- Hallmark counts across all 193: altered intercellular communication 64, deregulated nutrient sensing 48,
  chronic inflammation 32, stem cell exhaustion 26, dysbiosis 8, loss of proteostasis 6, cellular senescence 4,
  mitochondrial dysfunction 3, epigenetic alterations 2; none for genomic instability, telomere attrition or
  impaired macroautophagy (discussion). The totals add to 193.
- Quote: "our findings do not provide evidence of widespread clinical development in geroscience" (the post
  quotes the words up to "development" and says "of drugs aimed at ageing").
- Regulation: "Agencies such as the US Food and Drug Administration and the European Medicines Agency currently
  define therapeutic indications in terms of specific diseases ... Since ageing is not formally defined as a
  disease, it cannot be directly targeted as a regulatory indication."
- Limits: each intervention assigned to its primary hallmark "for expositional purposes", while most act on
  several; only ClinicalTrials.gov; completed and Phase 4 trials excluded; not all age-related conditions
  included.

**The mapping to the site's groups.** The post's per-group counts are my own sums of the review's hallmark
counts, using the hallmarks each branch lists in `data/branches.toml`: inflammation and signalling (altered
intercellular communication, chronic inflammation, dysbiosis) 64 + 32 + 8 = 104; energy and fuel (nutrient
sensing, mitochondrial dysfunction) 48 + 3 = 51; replacing parts (stem cell exhaustion) 26; broken proteins
(proteostasis, macroautophagy) 6 + 0 = 6; worn-out cells (senescence) 4; damaged DNA (genomic instability,
telomere attrition) 0; cell settings (epigenetic alterations) 2. The post says the sums use "the review's own
tally of the main kind of damage each trial aims at".

**The three slowest groups.** `data/headline.json` (computed 2026-11-27): worn-out cells 2043, damaged DNA
2044, the cell's settings 2044, measuring ageing 2040, and the rest earlier. So "the three groups I expect to be
dealt with last" are those three. The groups are counted when two treatments each are in clinical use
(`handled_when = 2` for every branch).

**The newer trial.** ClinicalTrials.gov NCT07923630, read through the registry's data interface:
"Validation & Intervention Testing for Aging, Longevity and Healthspan"; first posted 2026-11-06; not yet
recruiting, start estimated 2027-01; 1,200 people aged 60 to 75, healthy volunteers accepted; conditions
"Aging" and "Functional Decline"; dapagliflozin, oral semaglutide, placebo; main measure the Short Physical
Performance Battery (standing balance, gait speed, repeated chair stands). The post says "balance, walking speed
and rising from a chair".

**The site's own entries.** The regulator entry is at idea only, and its notes already record the Reagan-Udall
meeting and the new trial. The healthy-years entry's notes of 2026-11-27 already cite this review. The
aged-cell entry describes the finished knee and liver trials, which the post points to as trials outside the count.

## Link what you name (rule 4.17)

Opened 2026-12-10: the review (DOI, publisher page in the browser); The Lancet Healthy Longevity (Wikipedia,
since the journal's home page refuses scripts); the hallmarks of ageing (Wikipedia, and the 2023 list in Cell
through its DOI); ClinicalTrials.gov (home page); metformin, colchicine and semaglutide (Wikipedia); the
registry entry NCT07923630. Davide Angioni has no public page beyond the paper, so his name sits beside the
paper's link. The site's own pages (three entries and the branches page) exist in the build.

## Plain reading pass

Done by hand:
- "Geroscience" is not used in the post's prose; "hallmarks of ageing" gets its plain meaning (twelve kinds of
  damage that build up with age) before the term.
- Trial phases are explained as three stages before the numbers are given.
- No tool is named. Dates are spelt out in the prose. The post says "I" and "my", never "the site".
- Per-group counts say how they were made, and the two limits of the mapping follow them.

## Choices left for John

- Whether to say the per-group sums at all. They are my mapping, not the authors'. The sentence that would go:
  "Using the review's own tally ... had 4, 0 and 2 trials."
