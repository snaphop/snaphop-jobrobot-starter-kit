# Edge-Case Feed Fixtures (`--feed`)

Sample `jobs/full.json` files for testing how your site package handles real-world employer data edge cases with
`site-package check --feed <file>`:

| File | What it tests |
|---|---|
| [`empty.json`](empty.json) | 0 open roles (empty states, missing classification keys in `job.html`) |
| [`messy-long.json`](messy-long.json) | Very long job titles, multi-location roles, missing classifications, and 320px overflow |
| [`multilingual.json`](multilingual.json) | Non-English accented characters and international locations |

Example:

```sh
./site-package check my-package --feed fixtures/messy-long.json
```
