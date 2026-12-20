---
title: Reused samples can make age clocks look more accurate than they are, a preprint finds
date: 2026-12-20
story_date: 2026-12-15
kind: story
summary: On December 15th, 2026, three researchers posted a revised preprint showing that the same blood measurement sometimes appears twice, under different names, in the public collections used to build and test biological age clocks, and that this can make a clock look far more accurate than it is. The size of the effect depends on the kind of model. The study has not yet been peer-reviewed, and nothing on the site moves.
records: [a-blood-test-predicts-a-persons-death-and-disease-better-than-their-age]
sources:
  - label: Charradi, Wang and Zhou, "Hidden reuse of DNA methylation arrays across public datasets can inflate apparent epigenetic clock accuracy", Research Square preprint, version 2, December 15th, 2026
    url: https://doi.org/10.21203/rs.3.rs-11898022/v2
---

A study posted on December 15th, 2026, found that the same blood measurement sometimes appears more than once, under different names, in the public collections used to build and test biological age clocks, and that this can make a clock look more accurate than it is ([the preprint](https://doi.org/10.21203/rs.3.rs-11898022/v2)). It is a preprint, posted on [Research Square](https://www.researchsquare.com/), and has not yet been checked by other scientists for a journal; this is its revised version, after [a first one on December 1st, 2026](https://doi.org/10.21203/rs.3.rs-11898022/v1).

## What a clock reads

The DNA in every cell carries small chemical tags that help switch genes on and off, and their pattern shifts as a person ages. Reading those tags, called [DNA methylation](https://en.wikipedia.org/wiki/DNA_methylation), from a blood sample lets a computer model estimate a person's age, or how fast they seem to be ageing. Because the tags sit on top of the DNA rather than changing it, such models are called [epigenetic clocks](https://en.wikipedia.org/wiki/Epigenetic_clock). Many are built and compared on measurements that research groups have shared in public collections such as the [Gene Expression Omnibus](https://www.ncbi.nlm.nih.gov/geo/), kept by the United States National Institutes of Health.

## What the study found

The authors, at [Xidian University](https://en.wikipedia.org/wiki/Xidian_University) in China and the [Chinese University of Hong Kong](https://www.cuhk.edu.hk/english/index.html), checked 10,006 records in [ComputAgeBench](https://huggingface.co/datasets/computage/computage_bench), a public benchmark that ranks 13 published clocks. They linked between 5.3 and 5.6 percent of them to records in the benchmark's own training data: the same measurement, or one almost identical, shared again under a new name ([the preprint](https://doi.org/10.21203/rs.3.rs-11898022/v2)). Where one simple kind of model had been trained on a record's twin, its error in estimating that person's age fell from 3.54 years to 0.53. A model that has seen the answer is remembering it, not predicting it.

The size of the effect depended on the model ([the preprint](https://doi.org/10.21203/rs.3.rs-11898022/v2)). With more training data, two other models the authors tested gained only about 0.2 years from the twins. When they re-ran the benchmark with the twins taken out, the clock at the top stayed first, and none moved more than two places. But some results that looked like separate confirmations of a link between a clock and a disease came from what may be a single source. The authors ask clock builders to split their data by the physical sample and the person it came from, not by the name a record carries in a collection.

## What it means here

The study bears on [a clock read from blood that predicts a person's death and disease better than their age does](/leaves/a-blood-test-predicts-a-persons-death-and-disease-better-than-their-age/). That entry asks for such a clock to be shown in two or more independent groups of people followed for years, and this study is a reminder that groups which look separate may not be. Its figures are about how closely clocks guess a person's age, not how well they predict death or disease, and it has not been peer-reviewed, so nothing on that entry moves.
