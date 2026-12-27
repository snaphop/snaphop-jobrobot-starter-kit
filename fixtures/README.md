# Edge-Case Feed Fixtures (`--feed`)

Sample `jobs/full.json` files with the edge cases real employers' feeds have. `site-package check --feed <file>` reads
one in place of the tool's sample roles to report each `{{job.fact:KEY}}` in your `job.html` that no role states, so
it would show nothing. It renders no pages, and `preview` always uses the sample roles, so the long titles and
accented text are there to design against, not something the tool checks for you.

| File | What it tests |
|---|---|
| [`empty.json`](empty.json) | 0 open roles, so every `{{job.fact:KEY}}` is reported as stated by no role |
| [`messy-long.json`](messy-long.json) | Very long job titles, multi-location roles and missing classifications |
| [`multilingual.json`](multilingual.json) | Non-English accented characters and international locations |

Example:

```sh
./site-package check my-package --feed fixtures/messy-long.json
```
