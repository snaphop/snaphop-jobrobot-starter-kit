# Security checks

Run `python3 security/check.py` with Python 3.11+ and Docker to run the gate, and
`python3 -m unittest discover -s security -p 'test_*.py' -v` for its policy regression suite. Verify runs both on
every pull request and every commit on main, with a read-only token and no secrets.

The gate runs Trivy 0.74.0, pinned to an image digest, over the repository: HIGH and CRITICAL dependency, secret
and configuration findings fail it, and so does a scanner error. It also writes a CycloneDX SBOM. The kit has no
dependencies of its own and owns no containers, so `images.json` is empty; the scan's work here is mostly secrets
and the workflow's configuration. `trivy.yaml` leaves out `.git`, installed Node modules and the reports.

Reports go to `security-reports/`, which Git ignores, and Verify keeps them for 30 days. Secret matches and source
snippets are redacted before a report is written, and the scanner's raw output is never printed.

## Exceptions

`exceptions.yaml` is strict JSON, which is also YAML, and starts with none. Every entry needs an exact `id`,
`owner`, `rationale`, `mitigation`, `statement` and a future `expired_at` date as `YYYY-MM-DD`; optional `paths`
or `purls` hold exact values, never wildcards, and a secret or configuration exception must name exact paths.
Duplicate keys, unknown fields and expired entries fail before anything is scanned. Never blanket-ignore a finding
or bypass a failed gate.

`check.py` and `test_check.py` are reviewed copies of the scanner shared across SnapHop's projects, with one
difference: Trivy leaves `Results` out of a report that found nothing at all to report on, which is the kit's usual
case, since it has no lockfile. The shared copy reads that as a broken report; this one passes it when the report
still names what it scanned and with which Trivy, and still refuses a bare schema version
(`test_a_clean_scan_with_nothing_to_report_passes_and_a_bare_schema_does_not`). The kit owns its policy here;
nothing is fetched from another repository at run time.
