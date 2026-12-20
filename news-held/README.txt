# Held news posts

This folder holds news posts that are written and checked but **not published**. The site is built
from `site/src/content/news/`, so nothing here appears on outrunningageing.com.

They wait here while John is away (from 2027-01-04). Each week a scheduled job drafts posts from the
weekly sweep and reading, puts them here, and lists them on one task in TimeAssembler. John answers
yes or no per post from his phone. On a yes, a second job moves the post into the site under the day
it goes live, draws its card, runs every one of the site's own checks, and pushes. On a no, it
removes the draft.

- A post here is always of the kind "a story from the field" (`kind: story`): it changes no number,
  stage or estimate on the site. Those still wait for John in the usual way.
- `checks/` holds each post's notes on what was checked, which move to `docs/news-checks/` when the
  post is published.
- `story_date` in a post's frontmatter is the day the news itself happened; the file name's date is
  the day it was drafted, and is replaced on publishing.

The design, the tool and its rules: `docs/held-news.md` and `tools/held-news/` in the timeassembler
repository.
