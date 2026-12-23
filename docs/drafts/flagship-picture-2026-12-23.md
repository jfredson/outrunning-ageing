# One picture of the field at the end of 2026: concept note

Written 2026-12-22 for a draft first dated 2026-12-23. John said to go forward with the picture on 2026-12-22. The news post that carries it goes live when its pull request is merged. No headline number, stage or prediction was changed.

- Picture: `site/public/news/2026-12-22-the-race-against-ageing-at-the-end-of-2026.png` (2160 by 2700)
- Script: `scripts/flagship-picture.mjs` (run `npm ci` in `site/` once, then `node scripts/flagship-picture.mjs`)

## My pick: the race against ageing

An eight-lane running track seen from above. Seven lanes are the kinds of damage that build up with age, and the eighth is for the tools that measure ageing. All 45 treatments and tools on the site are runners, placed by the stage on their record: 5 idea only, 15 shown in animals, 18 tried in people, 7 in use with patients, 0 in wide use. The four with a stage date in 2026 are marked. Two short lists underneath say what those four did and what is due in 2027.

**What a stranger learns in five seconds:** a lot is running, most of it is in the middle, and nothing has crossed the finish line.

**Why this one.** It is the site's name drawn literally, so it needs no explaining. It uses every treatment on the site, and the empty strip past the finish line keeps it from reading as a promise.

## The other two concepts

**193 trials, and none for damaged DNA.** One dot for each of the 193 drug trials counted by Angioni and colleagues, stacked by the kind of damage each aims at: 104 inflammation and messaging, 51 energy and fuel, 26 replacing lost cells, 6 broken proteins, 4 worn-out cells, 2 the cell's settings, 0 damaged DNA. In five seconds a stranger learns that the effort is lopsided. It is the closest to "what is being tested in people right now". I did not pick it because it is another team's count from 2026-01-01, and the site's records do not hold the trials one by one, so no dot could be named. It would make a good second picture.

**The dates people promised.** A timeline of the claims log: each public promise about ageing as a line from the day it was made to the date it named, marked missed, delivered or not yet due, with the site's own spread of years (2050 to 2069 in nine runs of ten) behind it. In five seconds a stranger learns that confident dates keep passing. I did not pick it because it is about what people said, not the state of the field, and it puts named people's misses at the center.

A plain map of every trial and its phase, as first suggested, is not supported: the site records 45 treatments and their stages, not trials.

## What I looked at

- [Alzheimer's drug pipeline, 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC12131090/), figure 1: rings for trial phases, wedges for types of drug, every drug named. The nearest thing to this idea. It is complete, but the names are tiny and it needs two keys.
- [The New York Times vaccine tracker](https://flowingdata.com/2020/06/10/vaccine-tracker/), as shown by FlowingData: five arrows with one big number each, ending in 0 approved. The large counts above the track, and the zero at the end, come from this. The archived Times page itself loaded blank, so I saw only FlowingData's picture of it.
- [Survival ages across the population](https://ourworldindata.org/grapher/survival-ages-across-the-population), Our World in Data: how survival changed over two centuries. Clear, but it shows the past and not what is being tested, so I did not build on it.
- The Belt Equation's map of 47 working spacecraft, for the format: one main picture, two short lists, a plain footer.

## Would an interactive version add something?

Yes, a modest amount. Tapping a runner could open that treatment's page, which the picture cannot do, and a year slider could replay how each one moved, because the records hold dates for earlier stages. The slider needs a check first: I did not test whether every record has all its earlier dates. I would publish the still picture first and build the tappable version only if people share it.

## Choices to accept or change

| Choice | Confidence | Standard or judgment | Strongest alternative |
|---|---|---|---|
| A running track | High: it matches the name and needs no key | Judgment | Rings around a center, as in the Alzheimer's figure. More striking, but 45 names become too small |
| Every treatment named | Moderate: complete, but the names (17 units on a 1080-unit width) come out near 6 pixels on a 390-pixel phone, so most people will zoom | Judgment | Name only the 25 already in people. Larger type, but it hides the longer queue |
| Short names written for the picture | Moderate: several are looser than the record's name | Judgment | The full names, which do not fit |
| No 2058 on the picture | Moderate: the year needs its explanation beside it | Judgment | Add it past the finish line. Stronger hook, but easy to read as a promise |
| "Race" in the title | Moderate: fits the track | Judgment | "Outrunning ageing at the end of 2026" |

## Sources

Every lane, stage, count and 2026 date comes from `data/branches.toml` and `data/leaves/`. The script stops if a treatment has no short name, or if its 2026 list differs from the records. The weekly reading of 2026-12-20 read all 45 records.

The 2026 list, each source opened on 2026-12-22:

- Heart-muscle sheets: [Cuorips, the maker](https://www.cuorips.co.jp/news-en/20260306)
- Slowing an age clock: [the multivitamin paper in Nature Medicine](https://doi.org/10.1038/s41591-026-04239-3)
- Plasma exchange: [Ace Alzheimer Center Barcelona](https://www.acebarcelona.org/en/plasma-exchange-alzheimers-asfa-2026)
- Cell-resetting genes: [Life Biosciences](https://www.lifebiosciences.com/life-biosciences-announces-first-patient-dosed-in-phase-1-trial-of-er-100-for-optic-neuropathies/)

The 2027 list, each opened on 2026-12-22:

- A trial against ageing itself: [the registry entry](https://clinicaltrials.gov/study/NCT07923630) names "Aging" and "Functional Decline" as its conditions, tests semaglutide and dapagliflozin in 1,200 people, and estimates a start in January 2027
- Pig kidneys: [eGenesis](https://egenesisbio.com/news-media/press-releases/egenesis-and-mass-general-brigham-announce-first-patient-to-surpass-one-year-of-dialysis-independence-following-porcine-kidney-transplant) expects to start its 33-patient trial in the first quarter
- Cell-resetting genes: [the registry entry](https://clinicaltrials.gov/study/NCT07290244) estimates its main data will be complete in May
- Ziltivekimab: [Novo Nordisk](https://www.novonordisk.com/news-and-media/news-and-ir-materials/news-details.html?id=916587) expects results in the first half of the year

## Not verified, or worth a second look

- **The age clock did not visibly "move up" in 2026.** Its record was re-dated to the March 2026 paper after an earlier study was ruled out. The picture therefore says "Got this far in 2026", not "moved up".
- **Some short names say less than the record.** "Lab-grown insulin cells" stands for any cells grown from stem cells that restore a lost function, "Lab-grown bladder" for any lab-grown organ, and "Wegovy" for the whole class of weight-loss drugs.
- **Some placements will surprise people.** Metformin sits under animals because the test is delaying age-related disease in people without diabetes. The footer explains this in general terms only.
- **The first dose of the cell-resetting genes may have been earlier.** The company announced it on June 9th, and National Geographic later reported an injection in April. The picture says "reported in June".
- **The 193-trial tallies** above come from the site's post of 2026-12-10. I did not reopen the paper.
- **The Belt Equation's first map used real positions.** Here the distances between stages mean nothing. The post's caption says so; the picture itself does not.
