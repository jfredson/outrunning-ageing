# Held story post of 2026-12-20: two steps for cells grown from stem cells

The draft: `news-held/2026-12-20-two-steps-for-cells-grown-from-stem-cells.md`.
A "story from the field" post (`kind: story`, `docs/news.md`), drafted 2026-12-20 by Claude from stories 1
and 9 of the weekly sweep of 2026-12-20 (`docs/readings/sweeps/2026-12-20.md`), combined into one post
because both happened on 2026-12-17 and both bear on the same entry,
`cells-grown-from-stem-cells-restore-a-lost-organ-function`. The matching item in
`data/scans/2026-12-20.toml` gave that entry the verdict "noted", and the publications log holds both
(`aspen-neuroscience-2026-phase-3`, `century-therapeutics-2026`). No record changes. **Held, not
published:** John says yes or no from the Outrunning Ageing ballot task in TimeAssembler. On his yes, the
publishing job moves the post and this note into place under the day it goes live.

Story 12 of the same sweep (Capricor) was read and not written up: see the last section.

## Promotion gate (rule 3.3, part 4)

`python3 scripts/compute.py validate` on 2026-12-20: "0 claim(s) marked to verify". The publishing job runs
the site's checks again on the day it publishes.

## Facts, each against its source (opened 2026-12-20)

**The Aspen trial.** ClinicalTrials.gov record NCT08001721, read through the registry's data interface
(`https://clinicaltrials.gov/api/v2/studies/NCT08001721`); the public page answered 200.
- "posted on December 17th, 2026": `studyFirstPostDateStruct` "2026-12-17" (ACTUAL).
- "late-stage", "INSPIRE-PD", "sasineprocel": `phases` ["PHASE3"]; acronym "INSPIRE-PD"; official title
  "A Phase 3, Natural History and Biopsy Collection Study, Followed by a Blinded, Randomized,
  Sham-controlled, Treatment Phase for the Efficacy and Safety of Sasineprocel in Patients With
  Parkinson's Disease".
- "takes a small sample of a patient's skin, turns the cells back into stem cells, grows dopamine-making
  nerve cells, implants them": intervention description "Investigational autologous cell therapy derived
  from the participant's own skin cells which are reprogrammed into induced pluripotent stem cells. The
  stem cells are differentiated into dopaminergic precursors (dopamine-producing neurons)"; arm "Sasineprocel
  will be implanted on Day 0 of Part B".
- "160 people aged 40 to 73": enrollment 160 (ESTIMATED); minimumAge "40 Years", maximumAge "73 Years".
- "first part, followed for up to a year, gives the skin sample": "Part A involves eligibility screening,
  biopsy collection, and evaluation of longitudinal natural history"; Part A outcome time frame "Up to 12
  months in Part A".
- "assigned at random to the cells or a sham operation; neither they, their doctors nor the people measuring
  are told": "Part B is a randomized double-blind treatment phase wherein eligible participants from Part A
  will be randomly assigned to undergo either surgical implantation of sasineprocel or a sham surgery
  (control surgery without study treatment)"; masking TRIPLE, who masked PARTICIPANT, CARE_PROVIDER,
  OUTCOMES_ASSESSOR.
- "main measure ... after 18 months ... hours a day a person's medicine is working without troublesome
  involuntary movements": primary outcome "Part B: Change from Baseline to Month 18 in the Total Daily Mean
  ON Time Without Troublesome Dyskinesia".
- "first part began on November 3rd, 2026": `startDateStruct` "2026-11-03" (ACTUAL). "recruiting at eight
  centers in the United States": overall status RECRUITING; eight locations listed, each RECRUITING, in
  California (3), Florida, Kansas, Michigan, Tennessee and Washington.
- "a company in San Diego": the company's release of 2026-12-10 is datelined "SAN DIEGO".

**Aspen's earlier report.** Aspen Neuroscience, third-quarter results and business update, 2026-12-10, exhibit
99.1 filed with the Securities and Exchange Commission
(https://www.sec.gov/Archives/edgar/data/2124080/000212408026000003/na-ex99_1.htm). Every fact from it is
given as the company's words.
- "15 people have had the cells in an earlier trial with no comparison group": "15 patients ... have received
  sasineprocel in the ongoing open-label Phase 1/2a ASPIRO trial".
- "improved by more than it considers meaningful at 18 months": "mean improvements in Good On Time and
  [MDS-UPDRS] Part III OFF exceeding what Aspen believes to be clinically meaningful change benchmarks at 18
  months in both dose cohorts"; the release adds that these benchmarks "have not been discussed with the
  FDA or independently validated".
- "no rejection was seen ... no immune-suppressing drugs are needed": "No evidence of graft-induced
  dyskinesias or graft rejection was observed, and, as an autologous therapy, sasineprocel does not require
  immunosuppression".
- "expects to treat the first patients in the second part in the second half of 2027": "The Company currently
  expects initial patient dosing in the second half of 2027" (of the Phase 3 trial).

**Century's application.** Century Therapeutics, release of 2026-12-17, exhibit 99.1 filed with the Securities
and Exchange Commission
(https://www.sec.gov/Archives/edgar/data/1850119/000110465926138072/tm2632085d1_ex99-1.htm).
- "in Philadelphia, said on December 17th, 2026": datelined "PHILADELPHIA, December 17, 2026".
- "asked the Food and Drug Administration for leave to start a first trial ... investigational new drug
  application": "today announced it has submitted an Investigational New Drug ("IND") application to the
  U.S. Food and Drug Administration ("FDA") for CNTY-813, Century's iPSC-derived islet replacement therapy
  for T1D"; "the first-in-human CNTY-813 study".
- "insulin-making cells grown from donor stem cells": "an off-the-shelf, iPSC-derived therapy", "islet
  replacement therapy"; the mouse results describe "C-peptide secretion" (a marker of insulin made by the
  cells). "Donor" is from "off-the-shelf" and "allogeneic graft", the opposite of a patient's own cells.
- "the company says the cells are edited to hide from the immune system, so that patients would not need
  long-term drugs that suppress the immune system": "engineered with Allo-Evasion 5.0 to evade the immune
  system, providing the potential to deliver a functional cure for T1D without the need for chronic
  immunosuppression".
- "The results it reports so far are in mice": the release's evidence is a study in "a diabetic mouse model"
  and "a humanized mouse allogeneic graft rejection model", plus manufacturing batches.
- "expects first results in people in the second half of 2027": "Initial safety and early efficacy data from
  the first-in-human CNTY-813 study are anticipated in the second half of 2027".

**The 2025 trial.** "10 of 12 people with type 1 diabetes given insulin-making cells grown from donor stem
cells no longer needed insulin a year later, while taking immune-suppressing drugs": the trial report,
https://doi.org/10.1056/NEJMoa2506549 (the journal's page refuses automated readers, 403; the abstract was read
on Europe PMC, first published 2025-06-20): "Zimislecel is an allogeneic stem cell-derived islet-cell therapy";
"All the participants also received glucocorticoid-free immunosuppressive therapy"; "Ten of the 12 participants
(83%) had insulin independence and were not using exogenous insulin at day 365". It is the entry's
`stage_record`.

**The record.** Stage "first-human" (shown on the page as "First human"); the test's clinic rung, "a regulator
approves such a cell therapy for use outside a trial"; the clinical-use estimate `likely = 2032` (shown on the
entry's page as "2032"). The post says none of these changed; `compute.py validate` was run and the record
files were not touched.

## Links opened 2026-12-20

All answered 200: the trial's registry page, both filings on the Securities and Exchange Commission's site,
aspenneuroscience.com (redirected from www.), centurytx.com, fda.gov, and the Wikipedia articles on
Parkinson's disease, induced pluripotent stem cell, sham surgery, type 1 diabetes, Investigational New Drug and
immunosuppression. The entry's page on outrunningageing.com answered 200 and shows "First human" and 2032. The
trial report's DOI resolves to the journal, which answered 403 to the automated check; the abstract was read
on Europe PMC instead, as above.

## Plain reading pass

No tool is named. Dates in prose are written "December 17th, 2026". American spelling ("centers"); "ageing"
does not appear in the body. No internal words; "stem cells", "sham operation" and "immune-suppressing drugs"
are explained or linked. The company's claims are given as its own words ("the company says", "it says").
Every paragraph that states a figure carries a link. No sentence says this is the first such trial: the sweep
called it the first registered late-stage, sham-controlled trial of a person's own reprogrammed cells for a
disease of ageing, which was not checked, so it was left out.

## Story 12, not written

Capricor Therapeutics' release of 2026-12-14 (filed as exhibit 99.1,
https://www.sec.gov/Archives/edgar/data/1133869/000110465926136787/capr-ex99d1.htm) was opened and read. It
names an interim chief executive, cuts about 45% of the staff, and plans a meeting with the regulator after
its refusal of deramiocel, a treatment made from donor heart cells for Duchenne muscular dystrophy. It was
not written up: the news is the company's management and money, the disease is an inherited one of boys
and young men, not of ageing, no entry here tracks the treatment, and the release does not give the date
or the reasons of the regulator's refusal, so a post would have little to tell a visitor to this site.
