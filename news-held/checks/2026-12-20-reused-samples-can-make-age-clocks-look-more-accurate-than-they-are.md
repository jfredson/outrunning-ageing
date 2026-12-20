# Held story post of 2026-12-20: reused samples can make age clocks look more accurate than they are

The draft: `news-held/2026-12-20-reused-samples-can-make-age-clocks-look-more-accurate-than-they-are.md`.
A "story from the field" post (`kind: story`, `docs/news.md`), drafted 2026-12-20 by Claude from story 11 of the
weekly sweep of 2026-12-20 (`docs/readings/sweeps/2026-12-20.md`). It names one entry,
`a-blood-test-predicts-a-persons-death-and-disease-better-than-their-age`, and no record changes: the post says
the study is a preprint, not yet peer-reviewed, and that nothing on that entry moves. **Held, not published:**
John says yes or no from the Outrunning Ageing ballot task in TimeAssembler.

## Promotion gate (rule 3.3, part 4)

`python3 scripts/compute.py validate` on 2026-12-20: "0 claim(s) marked to verify; 0 record(s) marked as worked
examples". The publishing job runs the site's checks again on the day it publishes.

## Facts, each against its source (opened 2026-12-20)

**The preprint.** Charradi, Wang and Zhou, "Hidden reuse of DNA methylation arrays across public datasets can
inflate apparent epigenetic clock accuracy", Research Square, https://doi.org/10.21203/rs.3.rs-11898022/v2. Read
on its page (answered 200), in full as the version 2 PDF, and through Crossref (version 2 posted 2026-12-15,
version 1 posted 2026-12-01; affiliations Xidian University for Charradi and Wang, Chinese University of Hong
Kong for Zhou).
- Not peer-reviewed: the page says "This is a preprint; it has not been peer reviewed by a journal."
- Public collections: "Epigenetic clocks ... are trained and benchmarked on data pooled from public repositories
  such as the Gene Expression Omnibus (GEO)"; "ComputAgeBench [6] ranks 13 published clocks".
- "between 5.3 and 5.6 percent": "Relationship graphs linked 5.3–5.6% of 10,006 audited ComputAgeBench records to
  the benchmark's released training split".
- "3.54 years to 0.53": "Training exposure to a counterpart reduced ridge-regression mean absolute error from 3.54
  to 0.53 years in 398 barcode-confirmed pairs". The post calls ridge regression "one simple kind of model".
- "about 0.2 years": "two cross-validated elastic nets that gained 1.0 to 2.4 years at 662 records gained about 0.2
  years at 5,504". The post says "with more training data, two other models the authors tested gained only about
  0.2 years".
- The benchmark held: "PhenoAgeV2 stayed first under every policy ... no clock moved more than two ranks".
- "what may be a single source": "some apparently independent disease evidence came from one provisional source
  family".
- The advice: "Training and evaluation data should be split by array and donor, not by accession."
- The authors' own limit, kept in mind: the 5.3 to 5.6 percent "is not an estimate of how common reuse is in GEO".
  The post does not say how common reuse is.

**The entry.** "two or more independent groups of people followed for years": the entry's test, "in two or more
independent groups of at least a thousand people followed for years". The preprint names no death- or
disease-predicting clock among those it tested for error (no GrimAge or DunedinPACE in its text), so the post
says its figures concern how closely clocks guess age.

**ComputAgeBench.** The Hugging Face dataset page (answered 200) is titled "ComputAgeBench: Epigenetic Aging
Clocks Benchmark" and cites the benchmark's paper; the preprint cites the same dataset.

## Dropped or left out

- The sweep's "About 5 percent" is given as the preprint's own "5.3 to 5.6 percent".
- The 4.06 to 0.67 years figure for near-identical pairs, and the reconstructed MAPLE pool result, were read and
  left out for length.

## Links opened 2026-12-20

Answered 200: the preprint's version 2 and version 1 DOIs; researchsquare.com; Wikipedia on DNA methylation, the
epigenetic clock and Xidian University; the Chinese University of Hong Kong's English home page; the Gene
Expression Omnibus; the ComputAgeBench dataset page; the entry's page on outrunningageing.com. The benchmark
paper's DOIs (ACM and bioRxiv) refused an automated reader (403 and 429) and are not linked.

## Plain reading pass

No tool is named. Dates in prose are written "December 15th, 2026" and "December 1st, 2026". American spelling
except "ageing". "Methylation" and "epigenetic" are each given a plain meaning before the word. Every paragraph
with a figure carries a link. No internal words.
